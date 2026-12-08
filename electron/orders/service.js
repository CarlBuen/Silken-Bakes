const { createOrderRepository } = require('./repository');
const {
  deliveryStatuses,
  pickupStatuses,
  validateFulfillmentUpdate,
  validateOrderFilters,
  validateOrderId,
  validateOrderInput,
  validatePaymentInput
} = require('./validation');

function localDateString(date = new Date()) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createOrderService(database, { recipes, costing }) {
  const repository = createOrderRepository(database);

  function productCatalog() {
    const priceOptions = costing.orderPriceOptions();
    const pricesByContext = new Map();
    for (const price of priceOptions) {
      const key = `${price.productId}:${price.variantId === null ? '' : price.variantId}`;
      if (!pricesByContext.has(key)) {
        pricesByContext.set(key, []);
      }
      pricesByContext.get(key).push(price);
    }

    return recipes.getCostingCatalog().map((product) => {
      const variantRows = product.versions.length > 0
        ? product.versions.map((version) => ({
            variantId: version.id,
            variantName: version.name,
            status: version.status
          }))
        : [{ variantId: null, variantName: '', status: 'active' }];
      return {
        productId: product.id,
        productName: product.name,
        variants: variantRows.map((variant) => ({
          ...variant,
          prices: pricesByContext.get(
            `${product.id}:${variant.variantId === null ? '' : variant.variantId}`
          ) || []
        }))
      };
    });
  }

  function getCurrentPrice(orderItem, catalog) {
    const product = catalog.find((item) => item.productId === orderItem.productId);
    const variant = product && product.variants.find(
      (item) => item.variantId === orderItem.variantId
    );
    const price = variant && variant.prices.find(
      (item) => item.costingId === orderItem.costingId
    );
    if (!price) {
      throw new Error(
        'Choose an active product version and a saved costing price before adding this order line.'
      );
    }
    return price;
  }

  function addLineTotal(price, quantity) {
    const lineSubtotalCents = price * quantity;
    if (!Number.isSafeInteger(lineSubtotalCents)) {
      throw new Error('The order line total is too large.');
    }
    return lineSubtotalCents;
  }

  function requireOrder(id) {
    const order = repository.details(id);
    if (!order) {
      throw new Error('Order was not found.');
    }
    return order;
  }

  return {
    productCatalog,

    list(filters) {
      return repository.list(validateOrderFilters(filters));
    },

    summary() {
      return repository.summary();
    },

    dashboard() {
      const today = localDateString();
      return {
        ...repository.summary(),
        upcomingPickups: repository.upcoming(today, 'pickup'),
        upcomingDeliveries: repository.upcoming(today, 'delivery')
      };
    },

    details(id) {
      const orderId = validateOrderId(id);
      return requireOrder(orderId);
    },

    save(input) {
      const order = validateOrderInput(input);
      return repository.transaction(() => {
        const existing = order.id === null ? null : requireOrder(order.id);
        const existingItems = new Map(
          existing ? existing.items.map((item) => [item.id, item]) : []
        );
        for (const item of order.items) {
          if (item.id !== null && !existingItems.has(item.id)) {
            throw new Error('An order product line does not belong to this order.');
          }
        }

        const catalog = productCatalog();
        let subtotalCents = 0;
        const savedItems = order.items.map((item) => {
          const previous = item.id === null ? null : existingItems.get(item.id);
          const unchangedSelection = previous &&
            previous.productId === item.productId &&
            previous.variantId === item.variantId &&
            previous.costingId === item.costingId;
          const price = unchangedSelection
            ? {
                productName: previous.productName,
                variantName: previous.variantName,
                recipeName: previous.recipeName,
                costingCreatedAt: previous.costingCreatedAt,
                sellingPriceCents: previous.unitPriceCents
              }
            : getCurrentPrice(item, catalog);
          const lineSubtotalCents = addLineTotal(price.sellingPriceCents, item.quantity);
          subtotalCents += lineSubtotalCents;
          if (!Number.isSafeInteger(subtotalCents)) {
            throw new Error('The order subtotal is too large.');
          }
          return {
            ...item,
            productName: price.productName,
            variantName: price.variantName || '',
            recipeName: price.recipeName,
            costingCreatedAt: price.createdAt || price.costingCreatedAt,
            unitPriceCents: price.sellingPriceCents,
            lineSubtotalCents
          };
        });

        if (order.discountCents > subtotalCents) {
          throw new Error('The discount cannot be greater than the item subtotal.');
        }
        const totalCents = subtotalCents - order.discountCents + order.deliveryFeeCents;
        if (!Number.isSafeInteger(totalCents)) {
          throw new Error('The order total is too large.');
        }
        const savedOrder = {
          ...order,
          subtotalCents,
          totalCents
        };
        const orderId = existing
          ? existing.id
          : repository.insert(savedOrder, repository.nextOrderNumber(localDateString()));
        if (existing) {
          repository.update(orderId, savedOrder);
        }

        const retainedIds = [];
        for (const item of savedItems) {
          if (item.id === null) {
            const id = repository.insertItem(orderId, item);
            retainedIds.push(id);
          } else if (
            existingItems.get(item.id).productId === item.productId &&
            existingItems.get(item.id).variantId === item.variantId &&
            existingItems.get(item.id).costingId === item.costingId
          ) {
            repository.updateItem(orderId, item);
            retainedIds.push(item.id);
          } else {
            repository.replaceItem(orderId, item);
            retainedIds.push(item.id);
          }
        }
        if (existing) {
          repository.removeItemsExcept(orderId, retainedIds);
        }
        return repository.details(orderId);
      });
    },

    setPayment(id, input) {
      const orderId = validateOrderId(id);
      const payment = validatePaymentInput(input);
      return repository.transaction(() => {
        requireOrder(orderId);
        repository.updatePayment(orderId, payment);
        return repository.details(orderId);
      });
    },

    setFulfillmentStatus(id, status) {
      const orderId = validateOrderId(id);
      return repository.transaction(() => {
        const order = requireOrder(orderId);
        const nextStatus = validateFulfillmentUpdate(order.fulfillmentMethod, status);
        repository.updateFulfillment(orderId, nextStatus);
        return repository.details(orderId);
      });
    },

    allowedStatuses(method) {
      if (method === 'pickup') {
        return [...pickupStatuses];
      }
      if (method === 'delivery') {
        return [...deliveryStatuses];
      }
      throw new Error('Choose a valid fulfillment method.');
    },

    paymentMethods() {
      return ['cash', 'gcash', 'bank_transfer', 'other'];
    }
  };
}

module.exports = { createOrderService, localDateString };
