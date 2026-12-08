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
