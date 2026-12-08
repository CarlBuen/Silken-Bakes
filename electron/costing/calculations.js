const { measurementUnits, normalizeQuantity } = require('../ingredients/calculations');

const PERCENTAGE_DENOMINATOR = 10_000n;
const QUANTITY_SCALE = 1_000_000n;
const MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);

function roundHalfUp(numerator, denominator) {
  if (numerator < 0n || denominator <= 0n) {
    throw new Error('Costing calculation is outside the supported range.');
  }
  return (numerator + denominator / 2n) / denominator;
}

function toSafeNumber(value, fieldName) {
  if (value < 0n || value > MAX_SAFE_INTEGER) {
    throw new Error(`${fieldName} is outside the supported range.`);
  }
  return Number(value);
}

function formatScaled(value, scale) {
  const scaled = BigInt(value);
  const divisor = 10n ** BigInt(scale);
  const whole = scaled / divisor;
  const fraction = (scaled % divisor).toString().padStart(scale, '0');
  return `${whole}.${fraction}`;
}

function lineCostCents(purchasePriceCents, normalizedPurchaseQuantityMicros, normalizedQuantityMicros) {
  return toSafeNumber(
    roundHalfUp(
      BigInt(purchasePriceCents) * BigInt(normalizedQuantityMicros),
      BigInt(normalizedPurchaseQuantityMicros)
    ),
    'Ingredient cost'
  );
}

function validateCount(value, fieldName) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${fieldName} must be a non-negative whole number.`);
  }
  return BigInt(value);
}

function calculateIngredientRequirements(recipe, orderCount, piecesPerOrder) {
  const orders = validateCount(orderCount, 'Number of orders');
  const pieces = validateCount(piecesPerOrder, 'Pieces per order');
  const totalPieces = orders * pieces;
  const totalPiecesNumber = toSafeNumber(totalPieces, 'Total required pieces');
  const yieldMicros = BigInt(recipe.yieldQuantityMicros);
  if (yieldMicros <= 0n) {
    throw new Error('Recipe yield must be greater than zero.');
  }

  const requiredBatchesMicros = roundHalfUp(
    totalPieces * QUANTITY_SCALE * QUANTITY_SCALE,
    yieldMicros
  );
  const wholeBatches = totalPieces === 0n
    ? 0n
    : (totalPieces * QUANTITY_SCALE + yieldMicros - 1n) / yieldMicros;
  const wholeBatchesNumber = toSafeNumber(wholeBatches, 'Full batches to prepare');

  return {
    orderCount: Number(orders),
    piecesPerOrder: Number(pieces),
    totalPieces: totalPiecesNumber,
    recipeYieldMicros: recipe.yieldQuantityMicros,
    recipeYield: formatScaled(recipe.yieldQuantityMicros, 6).replace(/\.?0+$/, ''),
    yieldUnit: recipe.yieldUnit,
    requiredBatchesMicros: toSafeNumber(requiredBatchesMicros, 'Required batches'),
    requiredBatches: formatScaled(
      toSafeNumber(requiredBatchesMicros, 'Required batches'),
      6
    ).replace(/\.?0+$/, ''),
    wholeBatches: wholeBatchesNumber,
    ingredients: recipe.ingredients.map((ingredient) => {
      const quantityMicros = BigInt(ingredient.quantityMicros);
      return {
        ingredientId: ingredient.ingredientId,
        ingredientName: ingredient.ingredientName,
        recipeQuantityMicros: ingredient.quantityMicros,
        unit: ingredient.unit,
        requiredQuantityMicros: toSafeNumber(
          roundHalfUp(quantityMicros * totalPieces * QUANTITY_SCALE, yieldMicros),
          `Required ${ingredient.ingredientName} quantity`
        ),
        wholeBatchQuantityMicros: toSafeNumber(
          quantityMicros * wholeBatches,
          `Whole-batch ${ingredient.ingredientName} quantity`
        )
      };
    })
  };
}

function calculateAdditionalCosts(costs, yieldQuantityMicros, ingredientCostCents) {
  const fixedCosts = [];
  const percentageCosts = [];
  let fixedSubtotalCents = 0n;

  for (const cost of costs) {
    let calculatedAmountCents;
    if (cost.applicationMethod === 'batch_fixed') {
      calculatedAmountCents = BigInt(cost.amountCents);
    } else if (cost.applicationMethod === 'per_unit') {
      calculatedAmountCents = roundHalfUp(
        BigInt(cost.amountCents) * BigInt(yieldQuantityMicros),
        QUANTITY_SCALE
      );
    } else {
      percentageCosts.push(cost);
      continue;
    }

    fixedSubtotalCents += calculatedAmountCents;
    fixedCosts.push({ ...cost, calculatedAmountCents: toSafeNumber(calculatedAmountCents, 'Additional cost') });
  }

  const baseProductionCents = BigInt(ingredientCostCents) + fixedSubtotalCents;
  for (const cost of percentageCosts) {
    const basisCents = cost.percentageBasis === 'ingredients'
      ? BigInt(ingredientCostCents)
      : baseProductionCents;
    const calculatedAmountCents = roundHalfUp(
      basisCents * BigInt(cost.percentageBps),
      PERCENTAGE_DENOMINATOR
    );
    fixedCosts.push({
      ...cost,
      calculatedAmountCents: toSafeNumber(calculatedAmountCents, 'Percentage cost')
    });
  }

  const totalCents = fixedCosts.reduce(
    (total, cost) => total + BigInt(cost.calculatedAmountCents),
    0n
  );
  return {
    costs: fixedCosts,
    totalCents: toSafeNumber(totalCents, 'Total additional cost'),
    baseProductionCents: toSafeNumber(baseProductionCents, 'Base production cost')
  };
}

function roundPrice(priceCents, method) {
  const price = BigInt(priceCents);
  const increments = {
    none: 1n,
    nearest_1: 100n,
    nearest_5: 500n,
    nearest_10: 1_000n,
    up_5: 500n,
    up_10: 1_000n
  };
  const increment = increments[method];
  if (!increment) {
    throw new Error('Select a supported selling-price rounding method.');
  }
  if (method === 'none') {
    return toSafeNumber(price, 'Selling price');
  }
  const rounded = method.startsWith('up_')
    ? ((price + increment - 1n) / increment) * increment
    : roundHalfUp(price, increment) * increment;
  return toSafeNumber(rounded, 'Selling price');
}

function priceForMargin(costPerUnitCents, marginBps) {
  return toSafeNumber(
    roundHalfUp(
      BigInt(costPerUnitCents) * PERCENTAGE_DENOMINATOR,
      PERCENTAGE_DENOMINATOR - BigInt(marginBps)
    ),
    'Suggested selling price'
  );
}

function priceForMarkup(costPerUnitCents, markupBps) {
  return toSafeNumber(
    roundHalfUp(
      BigInt(costPerUnitCents) * (PERCENTAGE_DENOMINATOR + BigInt(markupBps)),
      PERCENTAGE_DENOMINATOR
    ),
    'Suggested selling price'
  );
}

function percentageOfProfit(profitCents, denominatorCents) {
  if (denominatorCents === 0) {
    return null;
  }
  const numerator = BigInt(profitCents) * PERCENTAGE_DENOMINATOR;
  const denominator = BigInt(denominatorCents);
  const result = numerator < 0n
    ? -roundHalfUp(-numerator, denominator)
    : roundHalfUp(numerator, denominator);
  if (result > MAX_SAFE_INTEGER || result < -MAX_SAFE_INTEGER) {
    throw new Error('Profit percentage is outside the supported range.');
  }
  return Number(result);
}

function calculatePricing(costPerUnitCents, totalProductionCostCents, yieldQuantityMicros, pricing) {
  let suggestedPriceCents = null;
  if (pricing.method === 'target_margin') {
    suggestedPriceCents = roundPrice(
      priceForMargin(costPerUnitCents, pricing.inputPercentageBps),
      pricing.roundingMethod
    );
  } else if (pricing.method === 'markup') {
    suggestedPriceCents = roundPrice(
      priceForMarkup(costPerUnitCents, pricing.inputPercentageBps),
      pricing.roundingMethod
    );
  }

  const sellingPriceCents = pricing.method === 'manual'
    ? pricing.manualPriceCents
    : suggestedPriceCents;
  const profitPerUnitCents = sellingPriceCents - costPerUnitCents;
  const batchRevenueCents = toSafeNumber(
    roundHalfUp(
      BigInt(sellingPriceCents) * BigInt(yieldQuantityMicros),
      QUANTITY_SCALE
    ),
    'Batch revenue'
  );
  const profitPerBatchCents = batchRevenueCents - totalProductionCostCents;

  return {
    pricingMethod: pricing.method,
    inputPercentageBps: pricing.inputPercentageBps,
    manualPriceCents: pricing.method === 'manual' ? pricing.manualPriceCents : null,
    suggestedPriceCents,
    roundingMethod: pricing.roundingMethod,
    sellingPriceCents,
    batchRevenueCents,
    profitPerUnitCents,
    profitPerBatchCents,
    marginBps: percentageOfProfit(profitPerUnitCents, sellingPriceCents),
    markupBps: percentageOfProfit(profitPerUnitCents, costPerUnitCents)
  };
}

function calculateCosting(source, additionalCosts, pricing) {
  let ingredientCost = 0n;
  const ingredients = source.recipe.ingredients.map((recipeIngredient) => {
    const ingredient = source.ingredientById.get(recipeIngredient.ingredientId);
    if (!ingredient) {
      throw new Error(`Ingredient "${recipeIngredient.ingredientName}" is no longer available.`);
    }
    const purchaseMeasurement = measurementUnits[ingredient.purchaseUnit];
    const recipeMeasurement = measurementUnits[recipeIngredient.unit];
    if (!purchaseMeasurement || !recipeMeasurement || purchaseMeasurement.group !== recipeMeasurement.group) {
      throw new Error(`Ingredient "${ingredient.name}" has an incompatible measurement unit.`);
    }
    if (
      !Number.isSafeInteger(ingredient.normalizedQuantityMicros) ||
      ingredient.normalizedQuantityMicros <= 0 ||
      !Number.isSafeInteger(ingredient.purchaseQuantityMicros) ||
      ingredient.purchaseQuantityMicros <= 0 ||
      !Number.isSafeInteger(ingredient.purchasePriceCents) ||
      ingredient.purchasePriceCents < 0 ||
      !Number.isSafeInteger(ingredient.unitCostScaled) ||
      ingredient.unitCostScaled < 0
    ) {
      throw new Error(`Ingredient "${ingredient.name}" has no valid purchase cost.`);
    }

    const normalized = normalizeQuantity(recipeIngredient.quantityMicros, recipeIngredient.unit);
    if (normalized.baseUnit !== purchaseMeasurement.baseUnit) {
      throw new Error(`Ingredient "${ingredient.name}" has an incompatible base unit.`);
    }
    const amountCents = lineCostCents(
      ingredient.purchasePriceCents,
      ingredient.normalizedQuantityMicros,
      normalized.normalizedQuantityMicros
    );
    ingredientCost += BigInt(amountCents);
    return {
      ingredientId: ingredient.id,
      ingredientName: ingredient.name,
      ingredientStatus: ingredient.status,
      quantityMicros: recipeIngredient.quantityMicros,
      unit: recipeIngredient.unit,
      normalizedQuantityMicros: normalized.normalizedQuantityMicros,
      baseUnit: normalized.baseUnit,
      purchaseQuantityMicros: ingredient.purchaseQuantityMicros,
      purchaseUnit: ingredient.purchaseUnit,
      purchasePriceCents: ingredient.purchasePriceCents,
      normalizedPurchaseQuantityMicros: ingredient.normalizedQuantityMicros,
      unitCostScaled: ingredient.unitCostScaled,
      lineCostCents: amountCents
    };
  });

  const totalIngredientCostCents = toSafeNumber(ingredientCost, 'Ingredient cost');
  const additional = calculateAdditionalCosts(
    additionalCosts,
    source.recipe.yieldQuantityMicros,
    totalIngredientCostCents
  );
  const totalProductionCostCents = toSafeNumber(
    BigInt(totalIngredientCostCents) + BigInt(additional.totalCents),
    'Production cost'
  );
  const costPerUnitCents = toSafeNumber(
    roundHalfUp(
      BigInt(totalProductionCostCents) * QUANTITY_SCALE,
      BigInt(source.recipe.yieldQuantityMicros)
    ),
    'Cost per finished unit'
  );
  const categoryTotals = new Map();
  for (const cost of additional.costs) {
    const current = categoryTotals.get(cost.categoryName) || 0;
    categoryTotals.set(cost.categoryName, current + cost.calculatedAmountCents);
  }

  const pricingResult = calculatePricing(
    costPerUnitCents,
    totalProductionCostCents,
    source.recipe.yieldQuantityMicros,
    pricing
  );

  return {
    productId: source.product.id,
    productName: source.product.name,
    variantId: source.variant ? source.variant.id : null,
    variantName: source.variant ? source.variant.name : null,
    recipeId: source.recipe.id,
    recipeName: source.recipe.name,
    yieldQuantityMicros: source.recipe.yieldQuantityMicros,
    yieldQuantity: formatScaled(source.recipe.yieldQuantityMicros, 6).replace(/\.?0+$/, ''),
    yieldUnit: source.recipe.yieldUnit,
    ingredients,
    totalIngredientCostCents,
    additionalCosts: additional.costs,
    categoryTotals: [...categoryTotals].map(([categoryName, amountCents]) => ({
      categoryName,
      amountCents
    })),
    totalAdditionalCostCents: additional.totalCents,
    totalProductionCostCents,
    costPerUnitCents,
    pricing: pricingResult
  };
}

function marginComparisons(costPerUnitCents, margins = [3000, 3500, 4000, 4500, 5000]) {
  return margins.map((marginBps) => ({
    marginBps,
    priceCents: priceForMargin(costPerUnitCents, marginBps)
  }));
}

module.exports = {
  calculateCosting,
  calculateIngredientRequirements,
  formatScaled,
  marginComparisons,
  roundHalfUp,
  roundPrice
};
