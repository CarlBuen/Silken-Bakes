CREATE SEQUENCE IF NOT EXISTS public.sync_records_change_seq;

CREATE TABLE IF NOT EXISTS public.sync_records (
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  entity_type text NOT NULL,
  sync_id uuid NOT NULL,
  last_mutation_id text NOT NULL,
  revision bigint NOT NULL CHECK (revision > 0),
  change_seq bigint NOT NULL DEFAULT nextval('public.sync_records_change_seq'),
  payload jsonb NOT NULL,
  deleted boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_id, entity_type, sync_id)
);

ALTER TABLE public.sync_records
  DROP CONSTRAINT IF EXISTS sync_records_entity_type_check;
ALTER TABLE public.sync_records
  ADD CONSTRAINT sync_records_entity_type_check CHECK (entity_type IN (
    'ingredients',
    'ingredient_price_history',
    'product_categories',
    'products',
    'product_versions',
    'recipes',
    'recipe_ingredients',
    'costing_cost_categories',
    'costings',
    'costing_ingredient_snapshots',
    'costing_additional_cost_snapshots',
    'costing_pricing_snapshots',
    'orders',
    'order_items'
  ));

CREATE INDEX IF NOT EXISTS idx_sync_records_owner_change
  ON public.sync_records(owner_id, change_seq);

ALTER TABLE public.sync_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS sync_records_owner_select ON public.sync_records;
CREATE POLICY sync_records_owner_select
  ON public.sync_records
  FOR SELECT
  TO authenticated
  USING (owner_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS sync_records_owner_insert ON public.sync_records;
CREATE POLICY sync_records_owner_insert
  ON public.sync_records
  FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS sync_records_owner_update ON public.sync_records;
CREATE POLICY sync_records_owner_update
  ON public.sync_records
  FOR UPDATE
  TO authenticated
  USING (owner_id = (SELECT auth.uid()))
  WITH CHECK (owner_id = (SELECT auth.uid()));

GRANT SELECT, INSERT, UPDATE ON public.sync_records TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.sync_records_change_seq TO authenticated;

CREATE OR REPLACE FUNCTION public.is_supported_sync_entity(p_entity_type text)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = ''
AS $$
  SELECT COALESCE(p_entity_type = ANY(ARRAY[
    'ingredients',
    'ingredient_price_history',
    'product_categories',
    'products',
    'product_versions',
    'recipes',
    'recipe_ingredients',
    'costing_cost_categories',
    'costings',
    'costing_ingredient_snapshots',
    'costing_additional_cost_snapshots',
    'costing_pricing_snapshots',
    'orders',
    'order_items'
  ]::text[]), false);
$$;

REVOKE ALL ON FUNCTION public.is_supported_sync_entity(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_supported_sync_entity(text) TO authenticated;

CREATE OR REPLACE FUNCTION public.apply_sync_records(p_records jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_owner_id uuid := auth.uid();
  v_item jsonb;
  v_entity_type text;
  v_sync_id uuid;
  v_operation text;
  v_mutation_id text;
  v_base_revision bigint;
  v_payload jsonb;
  v_current public.sync_records%ROWTYPE;
  v_result jsonb := '[]'::jsonb;
BEGIN
  IF v_owner_id IS NULL THEN
    RAISE EXCEPTION 'Authentication is required.';
  END IF;
  IF p_records IS NULL OR jsonb_typeof(p_records) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'A sync batch must be an array.';
  END IF;
  IF jsonb_array_length(p_records) > 100 THEN
    RAISE EXCEPTION 'A sync batch must contain no more than 100 records.';
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_records)
  LOOP
    v_entity_type := v_item->>'entity_type';
    v_sync_id := (v_item->>'sync_id')::uuid;
    v_operation := v_item->>'operation';
    v_mutation_id := v_item->>'mutation_id';
    v_base_revision := COALESCE((v_item->>'base_revision')::bigint, 0);
    v_payload := COALESCE(v_item->'payload', '{}'::jsonb);

    IF NOT public.is_supported_sync_entity(v_entity_type) THEN
      RAISE EXCEPTION 'Unsupported synchronized record type.';
    END IF;
    IF v_sync_id IS NULL OR v_operation IS NULL OR v_operation NOT IN ('upsert', 'delete') THEN
      RAISE EXCEPTION 'Unsupported sync operation.';
    END IF;
    IF v_base_revision < 0 THEN
      RAISE EXCEPTION 'A sync revision cannot be negative.';
    END IF;
    IF v_mutation_id IS NULL OR v_mutation_id !~ '^[0-9a-f]{32}$' THEN
      RAISE EXCEPTION 'A sync mutation identifier is invalid.';
    END IF;
    IF v_operation = 'upsert' AND jsonb_typeof(v_payload) <> 'object' THEN
      RAISE EXCEPTION 'A synced record payload must be an object.';
    END IF;

    SELECT *
      INTO v_current
      FROM public.sync_records
      WHERE owner_id = v_owner_id
        AND entity_type = v_entity_type
        AND sync_id = v_sync_id
      FOR UPDATE;

    IF NOT FOUND THEN
      IF v_operation = 'delete' THEN
        v_result := v_result || jsonb_build_array(jsonb_build_object(
          'entity_type', v_entity_type,
          'sync_id', v_sync_id,
          'status', 'applied',
          'revision', 0,
          'deleted', true
        ));
        CONTINUE;
      END IF;

      INSERT INTO public.sync_records (
        owner_id, entity_type, sync_id, last_mutation_id, revision, payload, deleted
      ) VALUES (
        v_owner_id, v_entity_type, v_sync_id, v_mutation_id, 1, v_payload, false
      );
      v_result := v_result || jsonb_build_array(jsonb_build_object(
        'entity_type', v_entity_type,
        'sync_id', v_sync_id,
        'status', 'applied',
        'revision', 1,
        'deleted', false
      ));
      CONTINUE;
    END IF;

    IF v_current.revision <> v_base_revision THEN
      IF v_current.last_mutation_id = v_mutation_id THEN
        v_result := v_result || jsonb_build_array(jsonb_build_object(
          'entity_type', v_entity_type,
          'sync_id', v_sync_id,
          'status', 'applied',
          'revision', v_current.revision,
          'deleted', v_current.deleted
        ));
        CONTINUE;
      END IF;
      v_result := v_result || jsonb_build_array(jsonb_build_object(
        'entity_type', v_entity_type,
        'sync_id', v_sync_id,
        'status', 'conflict',
        'revision', v_current.revision,
        'payload', v_current.payload,
        'deleted', v_current.deleted
      ));
      CONTINUE;
    END IF;

    UPDATE public.sync_records
      SET last_mutation_id = v_mutation_id,
          revision = v_current.revision + 1,
          change_seq = nextval('public.sync_records_change_seq'),
          payload = CASE WHEN v_operation = 'delete' THEN '{}'::jsonb ELSE v_payload END,
          deleted = (v_operation = 'delete'),
          updated_at = now()
      WHERE owner_id = v_owner_id
        AND entity_type = v_entity_type
        AND sync_id = v_sync_id;

    v_result := v_result || jsonb_build_array(jsonb_build_object(
      'entity_type', v_entity_type,
      'sync_id', v_sync_id,
      'status', 'applied',
      'revision', v_current.revision + 1,
      'deleted', (v_operation = 'delete')
    ));
  END LOOP;

  RETURN v_result;
END;
$$;

CREATE OR REPLACE FUNCTION public.pull_sync_records(p_after_seq bigint, p_limit integer DEFAULT 100)
RETURNS TABLE (
  entity_type text,
  sync_id uuid,
  revision bigint,
  change_seq bigint,
  payload jsonb,
  deleted boolean
)
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT
    record.entity_type,
    record.sync_id,
    record.revision,
    record.change_seq,
    record.payload,
    record.deleted
  FROM public.sync_records AS record
  WHERE record.owner_id = auth.uid()
    AND record.change_seq > GREATEST(p_after_seq, 0)
  ORDER BY record.change_seq
  LIMIT LEAST(GREATEST(p_limit, 1), 500);
$$;

REVOKE ALL ON FUNCTION public.apply_sync_records(jsonb) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.pull_sync_records(bigint, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.apply_sync_records(jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.pull_sync_records(bigint, integer) TO authenticated;
