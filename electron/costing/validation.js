const MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);

const roundingMethods = new Set([
  'none',
  'nearest_1',
  'nearest_5',
  'nearest_10',
  'up_5',
  'up_10'
]);

function validateId(value, fieldName) {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(`${fieldName} is invalid.`);
  }
  return value;
}

function optionalId(value, fieldName) {
  return value === undefined || value === null || value === ''
    ? null
    : validateId(value, fieldName);
}

function text(value, fieldName, maxLength, required = false) {
  if (value === undefined || value === null) {
    if (required) {
      throw new Error(`${fieldName} is required.`);
    }
    return '';
  }
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} must be text.`);
  }
  const result = value.trim();
  if ((required && result.length === 0) || result.length > maxLength) {
    throw new Error(required
      ? `${fieldName} must be between 1 and ${maxLength} characters.`
      : `${fieldName} cannot exceed ${maxLength} characters.`);
  }
  return result;
}

function parseScaled(value, places, fieldName, maximum) {
  if (typeof value !== 'string' || value.length > 32) {
    throw new Error(`${fieldName} must be entered as a decimal number.`);
  }
  const input = value.trim();
  const match = /^(\d+)(?:\.(\d*))?$/.exec(input);
  if (!match || (match[2] || '').length > places) {
    throw new Error(`${fieldName} must be a non-negative number with up to ${places} decimal places.`);
  }
  const scale = 10n ** BigInt(places);
  const fraction = BigInt((match[2] || '').padEnd(places, '0') || '0');
  const scaled = BigInt(match[1]) * scale + fraction;
  if (scaled > MAX_SAFE_INTEGER || (maximum !== undefined && scaled > BigInt(maximum))) {
    throw new Error(`${fieldName} is outside the supported range.`);
  }
  return Number(scaled);
}

function validateCostingCategory(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Cost category details are required.');
  }
  return {
    id: optionalId(input.id, 'Cost category identifier'),
    name: text(input.name, 'Cost category name', 80, true)
  };
}

function validateCostingInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Costing details are required.');
  }
  if (!Array.isArray(input.additionalCosts) || input.additionalCosts.length > 100) {
    throw new Error('Additional costs must be a list of no more than 100 items.');
  }
  if (!input.pricing || typeof input.pricing !== 'object' || Array.isArray(input.pricing)) {
    throw new Error('Pricing details are required.');
  }

  const additionalCosts = input.additionalCosts.map((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error(`Additional cost ${index + 1} is invalid.`);
    }
    const applicationMethod = item.applicationMethod;
    if (!['batch_fixed', 'per_unit', 'percentage'].includes(applicationMethod)) {
      throw new Error(`Additional cost ${index + 1} has an unsupported application method.`);
    }
    const cost = {
      categoryId: validateId(item.categoryId, `Additional cost ${index + 1} category`),
      name: text(item.name, `Additional cost ${index + 1} name`, 120, true),
      applicationMethod,
      notes: text(item.notes, `Additional cost ${index + 1} notes`, 500)
    };

    if (applicationMethod === 'percentage') {
      if (!['ingredients', 'base_production'].includes(item.percentageBasis)) {
        throw new Error(`Additional cost ${index + 1} must have a valid percentage basis.`);
      }
      cost.percentageBps = parseScaled(
        item.percentage,
        2,
        `Additional cost ${index + 1} percentage`,
        10_000
      );
      cost.percentageBasis = item.percentageBasis;
      cost.amountCents = null;
    } else {
      cost.amountCents = parseScaled(item.amount, 2, `Additional cost ${index + 1} amount`);
      cost.percentageBps = null;
      cost.percentageBasis = null;
    }
    return cost;
  });

  const method = input.pricing.method;
  if (!['target_margin', 'markup', 'manual'].includes(method)) {
    throw new Error('Select a supported pricing method.');
  }
  const roundingMethod = input.pricing.roundingMethod;
  if (!roundingMethods.has(roundingMethod)) {
    throw new Error('Select a supported selling-price rounding method.');
  }

  let inputPercentageBps = null;
  let manualPriceCents = null;
  if (method === 'target_margin') {
    inputPercentageBps = parseScaled(
      input.pricing.targetMargin,
      2,
      'Target margin',
      9_999
    );
  } else if (method === 'markup') {
    inputPercentageBps = parseScaled(
      input.pricing.markup,
      2,
      'Markup',
      1_000_000
    );
  } else {
    manualPriceCents = parseScaled(input.pricing.manualPrice, 2, 'Manual selling price');
  }

  return {
    productId: validateId(input.productId, 'Product identifier'),
    variantId: optionalId(input.variantId, 'Product version identifier'),
    recipeId: validateId(input.recipeId, 'Recipe identifier'),
    additionalCosts,
    pricing: {
      method,
      inputPercentageBps,
      manualPriceCents,
      roundingMethod
    }
  };
}

function validateCostingContext(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Costing context is required.');
  }
  return {
    productId: validateId(input.productId, 'Product identifier'),
    variantId: optionalId(input.variantId, 'Product version identifier'),
    recipeId: validateId(input.recipeId, 'Recipe identifier')
  };
}

module.exports = {
  validateCostingCategory,
  validateCostingContext,
  validateCostingInput,
  validateId
};
