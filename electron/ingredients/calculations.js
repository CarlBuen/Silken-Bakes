const QUANTITY_SCALE = 1_000_000n;
const UNIT_COST_NUMERATOR_SCALE = (QUANTITY_SCALE * 10_000n) / 100n;
const MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);

const measurementUnits = Object.freeze({
  g: Object.freeze({ group: 'weight', baseUnit: 'g', factor: 1n }),
  kg: Object.freeze({ group: 'weight', baseUnit: 'g', factor: 1_000n }),
  ml: Object.freeze({ group: 'volume', baseUnit: 'ml', factor: 1n }),
  L: Object.freeze({ group: 'volume', baseUnit: 'ml', factor: 1_000n }),
  piece: Object.freeze({ group: 'count', baseUnit: 'piece', factor: 1n }),
  dozen: Object.freeze({ group: 'count', baseUnit: 'piece', factor: 12n })
});

function parseFixedDecimal(value, decimalPlaces, fieldName) {
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} must be entered as a decimal number.`);
  }

  const input = value.trim();
  if (input.length > 32) {
    throw new Error(`${fieldName} is too large.`);
  }

  const match = /^(\d+)(?:\.(\d*))?$/.exec(input);

  if (!match || (match[2] || '').length > decimalPlaces) {
    throw new Error(
      `${fieldName} must be a non-negative number with no more than ${decimalPlaces} decimal places.`
    );
  }

  const wholePart = BigInt(match[1]);
  const fractionPart = BigInt((match[2] || '').padEnd(decimalPlaces, '0') || '0');
  const scale = 10n ** BigInt(decimalPlaces);
  const scaledValue = wholePart * scale + fractionPart;

  if (scaledValue > MAX_SAFE_INTEGER) {
    throw new Error(`${fieldName} is too large.`);
  }

  return Number(scaledValue);
}

function normalizeQuantity(quantityMicros, unitName) {
  const unit = measurementUnits[unitName];
  if (!unit) {
    throw new Error('Select a supported measurement unit.');
  }
  if (!Number.isSafeInteger(quantityMicros) || quantityMicros <= 0) {
    throw new Error('Quantity must be a positive fixed-point value.');
  }

  const normalizedQuantityMicros = BigInt(quantityMicros) * unit.factor;
  if (normalizedQuantityMicros <= 0n || normalizedQuantityMicros > MAX_SAFE_INTEGER) {
    throw new Error('Normalized purchase quantity is too large.');
  }
  return {
    normalizedQuantityMicros: Number(normalizedQuantityMicros),
    baseUnit: unit.baseUnit
  };
}

function calculatePurchaseValues(purchaseQuantity, purchaseUnit, purchasePrice) {
  const unit = measurementUnits[purchaseUnit];

  if (!unit) {
    throw new Error('Select a supported purchase unit.');
  }

  const quantityMicros = parseFixedDecimal(purchaseQuantity, 6, 'Purchase quantity');
  if (quantityMicros <= 0) {
    throw new Error('Purchase quantity must be greater than zero.');
  }

  const priceCents = parseFixedDecimal(purchasePrice, 2, 'Purchase price');
  const normalized = normalizeQuantity(quantityMicros, purchaseUnit);
  const normalizedQuantityMicrosBigInt = BigInt(normalized.normalizedQuantityMicros);

  const unitCostScaledBigInt =
    (BigInt(priceCents) * UNIT_COST_NUMERATOR_SCALE + normalizedQuantityMicrosBigInt / 2n) /
    normalizedQuantityMicrosBigInt;

  if (unitCostScaledBigInt > MAX_SAFE_INTEGER) {
    throw new Error('The calculated unit cost is outside the supported range.');
  }

  return {
    purchaseQuantityMicros: quantityMicros,
    purchaseUnit,
    normalizedQuantityMicros: normalized.normalizedQuantityMicros,
    purchasePriceCents: priceCents,
    unitCostScaled: Number(unitCostScaledBigInt),
    baseUnit: normalized.baseUnit
  };
}

module.exports = { calculatePurchaseValues, measurementUnits, normalizeQuantity };
