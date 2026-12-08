const assert = require('node:assert/strict');
const test = require('node:test');
const { calculatePurchaseValues } = require('../electron/ingredients/calculations');

test('calculates normalized unit costs for weight, volume, and count purchases', () => {
  const gramPurchase = calculatePurchaseValues('1000', 'g', '500.00');
  assert.equal(gramPurchase.normalizedQuantityMicros, 1_000_000_000);
  assert.equal(gramPurchase.unitCostScaled, 5_000);
  assert.equal(gramPurchase.baseUnit, 'g');

  const kilogramPurchase = calculatePurchaseValues('1', 'kg', '500.00');
  assert.equal(kilogramPurchase.normalizedQuantityMicros, gramPurchase.normalizedQuantityMicros);
  assert.equal(kilogramPurchase.unitCostScaled, gramPurchase.unitCostScaled);

  const milliliterPurchase = calculatePurchaseValues('1', 'L', '400.00');
  assert.equal(milliliterPurchase.normalizedQuantityMicros, 1_000_000_000);
  assert.equal(milliliterPurchase.unitCostScaled, 4_000);
  assert.equal(milliliterPurchase.baseUnit, 'ml');

  const dozenPurchase = calculatePurchaseValues('1', 'dozen', '144.00');
  assert.equal(dozenPurchase.normalizedQuantityMicros, 12_000_000);
  assert.equal(dozenPurchase.unitCostScaled, 120_000);
  assert.equal(dozenPurchase.baseUnit, 'piece');
});

test('uses fixed-point rounding and rejects invalid quantities, units, and prices', () => {
  assert.equal(calculatePurchaseValues('3', 'piece', '1.00').unitCostScaled, 3_333);
  assert.equal(calculatePurchaseValues('200', 'g', '0.01').unitCostScaled, 1);
  assert.throws(() => calculatePurchaseValues('0', 'g', '2.00'), /greater than zero/);
  assert.throws(() => calculatePurchaseValues('1', 'cup', '2.00'), /supported purchase unit/);
  assert.throws(() => calculatePurchaseValues('1', 'g', '-1.00'), /non-negative number/);
  assert.throws(() => calculatePurchaseValues('1.0000001', 'g', '1.00'), /decimal places/);
  assert.throws(() => calculatePurchaseValues('1', 'g', '1.001'), /decimal places/);
});
