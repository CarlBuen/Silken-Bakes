const pickupStatuses = Object.freeze([
  'pending',
  'confirmed',
  'preparing',
  'ready_for_pickup',
  'completed',
  'cancelled'
]);

const deliveryStatuses = Object.freeze([
  'pending',
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
  'completed',
  'cancelled'
]);

const allFulfillmentStatuses = Object.freeze([...new Set([
  ...pickupStatuses,
  ...deliveryStatuses
])]);

function assertText(value, label, maximum, required = false) {
  if (typeof value !== 'string') {
    throw new Error(`${label} must be text.`);
  }
  const text = value.trim();
  if (required && text.length === 0) {
    throw new Error(`${label} is required.`);
  }
  if (text.length > maximum) {
    throw new Error(`${label} cannot exceed ${maximum} characters.`);
  }
  return text;
}

function validateId(value, label) {
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new Error(`${label} is invalid.`);
  }
  return value;
}

function optionalId(value, label) {
  return value === undefined || value === null || value === ''
    ? null
    : validateId(value, label);
}

function validateDate(value, label, optional = false) {
  if (optional && (value === undefined || value === null || value === '')) {
    return '';
  }
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`${label} must be a valid calendar date.`);
  }
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Error(`${label} must be a valid calendar date.`);
  }
  return value;
}

function moneyToCents(value, label) {
  if (value === undefined || value === '') {
    return 0;
  }
  if (typeof value !== 'string' || value.length > 15 || !/^\d+(?:\.\d{1,2})?$/.test(value)) {
    throw new Error(`${label} must be a non-negative amount with up to two decimal places.`);
  }
  const [wholePart, fractionPart = ''] = value.split('.');
  const whole = Number(wholePart);
  const cents = whole * 100 + Number(fractionPart.padEnd(2, '0'));
  if (!Number.isSafeInteger(cents)) {
    throw new Error(`${label} is too large.`);
  }
  return cents;
}

function validateMethod(method) {
  if (!['', 'cash', 'gcash', 'bank_transfer', 'other'].includes(method)) {
    throw new Error('Choose a supported payment method.');
  }
  return method;
}

function validatePayment(status, method, other) {
  if (!['paid', 'unpaid'].includes(status)) {
    throw new Error('Choose Paid or Unpaid for the payment status.');
  }
  const paymentMethod = validateMethod(method);
  const paymentMethodOther = assertText(other, 'Other payment method', 80);
  if (status === 'paid' && paymentMethod === '') {
    throw new Error('Choose how the customer paid.');
  }
  if (status === 'unpaid' && paymentMethod !== '') {
    throw new Error('Unpaid orders cannot have a payment method.');
  }
  if (paymentMethod === 'other' && paymentMethodOther.length === 0) {
    throw new Error('Enter the name of the other payment method.');
  }
  if (paymentMethod !== 'other' && paymentMethodOther.length > 0) {
    throw new Error('A custom payment method name is only allowed when Other is selected.');
  }
  return { paymentStatus: status, paymentMethod, paymentMethodOther };
}

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
    throw new Error('An order must contain between 1 and 100 product lines.');
  }
  const seenIds = new Set();
  return items.map((item) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error('Order product details are invalid.');
    }
    const id = optionalId(item.id, 'Order item identifier');
    if (id !== null && seenIds.has(id)) {
      throw new Error('An order product line cannot be included more than once.');
    }
    if (id !== null) {
      seenIds.add(id);
    }
    const quantity = item.quantity;
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100000) {
      throw new Error('Product quantity must be a whole number between 1 and 100,000.');
    }
    return {
      id,
      productId: validateId(item.productId, 'Product identifier'),
      variantId: optionalId(item.variantId, 'Product version identifier'),
      costingId: validateId(item.costingId, 'Saved selling price identifier'),
      quantity
    };
  });
}

function validateOrderInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Order details are required.');
  }
  const fulfillmentMethod = input.fulfillmentMethod;
  if (!['pickup', 'delivery'].includes(fulfillmentMethod)) {
    throw new Error('Choose Pickup or Delivery.');
  }
  const fulfillmentStatus = input.fulfillmentStatus === undefined
    ? 'pending'
    : input.fulfillmentStatus;
  const allowedStatuses = fulfillmentMethod === 'pickup' ? pickupStatuses : deliveryStatuses;
  if (!allowedStatuses.includes(fulfillmentStatus)) {
    throw new Error('That fulfillment status is not available for this order method.');
  }

  const payment = validatePayment(
    input.paymentStatus === undefined ? 'unpaid' : input.paymentStatus,
    input.paymentMethod === undefined ? '' : input.paymentMethod,
    input.paymentMethodOther === undefined ? '' : input.paymentMethodOther
  );
  const deliveryAddress = assertText(
    input.deliveryAddress === undefined ? '' : input.deliveryAddress,
    'Delivery address',
    800
  );
  if (fulfillmentMethod === 'delivery' && deliveryAddress.length === 0) {
    throw new Error('A delivery address is required for delivery orders.');
  }
  if (fulfillmentMethod === 'pickup' && deliveryAddress.length > 0) {
    throw new Error('Pickup orders do not need a delivery address.');
  }
  const deliveryFeeCents = moneyToCents(input.deliveryFee, 'Delivery fee');
  if (fulfillmentMethod === 'pickup' && deliveryFeeCents !== 0) {
    throw new Error('Pickup orders cannot include a delivery fee.');
  }

  return {
    id: optionalId(input.id, 'Order identifier'),
    customerName: assertText(input.customerName, 'Customer name', 120, true),
    contactNumber: assertText(
      input.contactNumber === undefined ? '' : input.contactNumber,
      'Contact number',
      80
    ),
    deliveryAddress,
    customerNotes: assertText(
      input.customerNotes === undefined ? '' : input.customerNotes,
      'Customer notes',
      2000
    ),
    orderDate: validateDate(input.orderDate, 'Order date'),
    fulfillmentDate: validateDate(input.fulfillmentDate, 'Pickup or delivery date'),
    fulfillmentMethod,
    fulfillmentStatus,
    ...payment,
    discountCents: moneyToCents(input.discount, 'Discount'),
    deliveryFeeCents,
    orderNotes: assertText(
      input.orderNotes === undefined ? '' : input.orderNotes,
      'Order notes',
      3000
    ),
    items: validateItems(input.items)
  };
}

function validateOrderFilters(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Order filters are invalid.');
  }
  const search = input.search === undefined ? '' : input.search;
  if (typeof search !== 'string' || search.length > 120) {
    throw new Error('Order search cannot exceed 120 characters.');
  }
  const dateFrom = validateDate(input.dateFrom, 'Start date', true);
  const dateTo = validateDate(input.dateTo, 'End date', true);
  if (dateFrom && dateTo && dateFrom > dateTo) {
    throw new Error('The start date must be on or before the end date.');
  }
  const paymentStatus = input.paymentStatus === undefined ? 'all' : input.paymentStatus;
  const fulfillmentStatus = input.fulfillmentStatus === undefined
    ? 'all'
    : input.fulfillmentStatus;
  const fulfillmentMethod = input.fulfillmentMethod === undefined
    ? 'all'
    : input.fulfillmentMethod;
  const sortDirection = input.sortDirection === undefined ? 'desc' : input.sortDirection;
  if (!['all', 'paid', 'unpaid'].includes(paymentStatus)) {
    throw new Error('The payment status filter is invalid.');
  }
  if (fulfillmentStatus !== 'all' && !allFulfillmentStatuses.includes(fulfillmentStatus)) {
    throw new Error('The fulfillment status filter is invalid.');
  }
  if (!['all', 'pickup', 'delivery'].includes(fulfillmentMethod)) {
    throw new Error('The fulfillment method filter is invalid.');
  }
  if (!['asc', 'desc'].includes(sortDirection)) {
    throw new Error('The order date sort direction is invalid.');
  }
  return {
    search: search.trim(),
    dateFrom,
    dateTo,
    paymentStatus,
    fulfillmentStatus,
    fulfillmentMethod,
    sortDirection
  };
}

function validateOrderId(id) {
  return validateId(id, 'Order identifier');
}

function validatePaymentInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Payment details are required.');
  }
  return validatePayment(
    input.paymentStatus,
    input.paymentMethod || '',
    input.paymentMethodOther || ''
  );
}

function validateFulfillmentUpdate(method, status) {
  const allowedStatuses = method === 'pickup' ? pickupStatuses : deliveryStatuses;
  if (!allowedStatuses.includes(status)) {
    throw new Error('That fulfillment status is not available for this order method.');
  }
  return status;
}

module.exports = {
  allFulfillmentStatuses,
  deliveryStatuses,
  pickupStatuses,
  validateFulfillmentUpdate,
  validateOrderFilters,
  validateOrderId,
  validateOrderInput,
  validatePaymentInput
};
