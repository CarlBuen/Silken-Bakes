(() => {
  const paymentLabels = Object.freeze({
    cash: 'Cash',
    gcash: 'GCash',
    bank_transfer: 'Bank Transfer',
    other: 'Other'
  });

  const fulfillmentLabels = Object.freeze({
    pending: 'Pending',
    confirmed: 'Confirmed',
    preparing: 'Preparing',
    ready_for_pickup: 'Ready for Pickup',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    completed: 'Completed',
    cancelled: 'Cancelled'
  });

  const fulfillmentOptions = Object.freeze({
    pickup: ['pending', 'confirmed', 'preparing', 'ready_for_pickup', 'completed', 'cancelled'],
    delivery: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'completed', 'cancelled']
  });

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function appendOption(select, value, label, selected = false) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    option.selected = selected;
    select.append(option);
    return option;
  }

  function formatCurrency(cents) {
    const pesos = new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0
    }).format(Math.floor(cents / 100));
    return `${pesos}.${String(cents % 100).padStart(2, '0')}`;
  }

  function formatDate(value) {
    if (!value) {
      return '—';
    }
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium' }).format(date);
  }

  function formatTimestamp(value) {
    if (!value) {
      return '—';
    }
    const date = new Date(`${value.replace(' ', 'T')}Z`);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return new Intl.DateTimeFormat('en-PH', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  }

  function paymentLabel(order) {
    if (!order.paymentMethod) {
      return 'Not recorded';
    }
    return order.paymentMethod === 'other'
      ? order.paymentMethodOther
      : paymentLabels[order.paymentMethod];
  }

  function statusBadge(status, kind) {
    const label = kind === 'payment'
      ? status === 'paid' ? 'Paid' : 'Unpaid'
      : fulfillmentLabels[status] || status;
    return createElement('span', `order-status order-status-${status}`, label);
  }

  function createSummaryCard(label, value, detail) {
    const card = createElement('article', 'order-summary-card');
    card.append(
      createElement('span', 'order-summary-label', label),
      createElement('strong', 'order-summary-value', String(value)),
      createElement('small', 'order-summary-detail', detail)
    );
    return card;
  }

  function localToday() {
    const today = new Date();
    return [
      String(today.getFullYear()).padStart(4, '0'),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');
  }

  function createOrderPage() {
    let searchTimer = null;
    let busy = false;
    let filters = {
      search: '',
      dateFrom: '',
      dateTo: '',
      paymentStatus: 'all',
      fulfillmentStatus: 'all',
      fulfillmentMethod: 'all',
      sortDirection: 'desc'
    };

    function renderDashboard(dashboardContainer) {
      const panel = createElement('section', 'dashboard-orders');
      panel.append(
        createElement('p', 'eyebrow', 'CUSTOMER ORDERS'),
        createElement('h2', '', 'Orders at a glance')
      );
      const summaryGrid = createElement('div', 'dashboard-order-summary');
      const upcomingGrid = createElement('div', 'dashboard-upcoming-grid');
      panel.append(summaryGrid, upcomingGrid);
      dashboardContainer.append(panel);
      window.businessManager.getOrderDashboard().then((summary) => {
        const cards = [
          ['TOTAL ORDERS', summary.totalOrders],
          ['PENDING', summary.pendingOrders],
          ['PREPARING', summary.preparingOrders],
          ['UPCOMING PICKUPS', summary.upcomingPickups.length],
          ['UPCOMING DELIVERIES', summary.upcomingDeliveries.length],
          ['PAID', summary.paidOrders],
          ['UNPAID', summary.unpaidOrders]
        ];
        summaryGrid.replaceChildren(...cards.map(([label, value]) =>
          createSummaryCard(label, value, 'Order records')
        ));
        [
          ['Upcoming pickups', summary.upcomingPickups],
          ['Upcoming deliveries', summary.upcomingDeliveries]
        ].forEach(([heading, orders]) => {
          const listPanel = createElement('section', 'dashboard-upcoming-panel');
          listPanel.append(createElement('h3', '', heading));
          const list = createElement('ul', 'dashboard-upcoming-list');
          if (orders.length === 0) {
            list.append(createElement('li', 'dashboard-upcoming-empty', 'None scheduled.'));
          } else {
            orders.forEach((order) => {
              const item = createElement('li', 'dashboard-upcoming-item');
              const orderCopy = createElement('div', '');
              orderCopy.append(
                createElement('strong', '', order.orderNumber),
                createElement('span', '', order.customerName)
              );
              item.append(
                orderCopy,
                createElement('span', 'dashboard-upcoming-date', formatDate(order.fulfillmentDate))
              );
              list.append(item);
            });
          }
          listPanel.append(list);
          upcomingGrid.append(listPanel);
        });
      }).catch((error) => {
        panel.append(createElement(
          'p',
          'order-message is-error',
          `Order summary could not be loaded: ${error.message}`
        ));
      });
    }

    function mount(container) {
      container.innerHTML = `
        <div class="order-module">
          <p class="order-message" role="alert" hidden></p>
          <div class="orders-content">
            <section class="page-heading orders-heading">
              <div>
                <p class="eyebrow">CUSTOMER ORDERS</p>
                <h1>Orders</h1>
                <p class="page-description">Manage customer details, saved selling prices, payment, and fulfillment.</p>
              </div>
              <button class="button button-primary" type="button" data-action="add-order">
                <span aria-hidden="true">+</span>
                <span>New order</span>
              </button>
            </section>
            <section class="orders-summary" aria-label="Order summary"></section>
            <section class="orders-panel" aria-label="Customer orders">
              <div class="orders-toolbar">
                <label class="search-control">
                  <svg class="icon" aria-hidden="true"><use href="#icon-search"></use></svg>
                  <span class="visually-hidden">Search orders</span>
                  <input data-filter="search" type="search" placeholder="Search order number or customer" />
                </label>
                <label class="order-filter">
                  <span>From</span>
                  <input data-filter="dateFrom" type="date" />
                </label>
                <label class="order-filter">
                  <span>To</span>
                  <input data-filter="dateTo" type="date" />
                </label>
                <label class="order-filter">
                  <span>Payment</span>
                  <select data-filter="paymentStatus">
                    <option value="all">All</option>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                  </select>
                </label>
                <label class="order-filter">
                  <span>Fulfillment</span>
                  <select data-filter="fulfillmentStatus">
                    <option value="all">All statuses</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready_for_pickup">Ready for Pickup</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </label>
                <label class="order-filter">
                  <span>Method</span>
                  <select data-filter="fulfillmentMethod">
                    <option value="all">Pickup & delivery</option>
                    <option value="pickup">Pickup</option>
                    <option value="delivery">Delivery</option>
                  </select>
                </label>
                <label class="order-filter order-sort">
                  <span>Order date</span>
                  <select data-filter="sortDirection">
                    <option value="desc">Newest first</option>
                    <option value="asc">Oldest first</option>
                  </select>
                </label>
              </div>
              <div class="orders-table-scroll">
                <table class="orders-table">
                  <thead>
                    <tr>
                      <th scope="col">Order</th>
                      <th scope="col">Customer</th>
                      <th scope="col">Order date</th>
                      <th scope="col">Pickup / delivery</th>
                      <th scope="col">Method</th>
                      <th scope="col">Total</th>
                      <th scope="col">Payment</th>
                      <th scope="col">Payment method</th>
                      <th scope="col">Fulfillment</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody data-order-rows></tbody>
                </table>
                <p class="orders-empty" data-orders-empty hidden>No orders match these filters.</p>
              </div>
            </section>
          </div>
          <dialog class="order-dialog" data-order-dialog aria-labelledby="order-form-title">
            <form data-order-form>
              <div class="dialog-heading">
                <div>
                  <p class="eyebrow">CUSTOMER ORDER</p>
                  <h2 data-order-form-title id="order-form-title">New order</h2>
                </div>
                <button class="icon-button" type="button" data-action="close-order" aria-label="Close dialog">
                  <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
                </button>
              </div>
              <input name="id" type="hidden" />
              <section class="order-form-section">
                <h3>Customer information</h3>
                <div class="order-form-grid">
                  <label class="form-field">
                    <span>Customer name <b>Required</b></span>
                    <input name="customerName" type="text" maxlength="120" autocomplete="name" required />
                  </label>
                  <label class="form-field">
                    <span>Contact number <em>Optional</em></span>
                    <input name="contactNumber" type="tel" maxlength="80" autocomplete="tel" />
                  </label>
                  <label class="form-field order-form-wide" data-delivery-address-field>
                    <span>Delivery address <b data-address-required>Required for delivery</b></span>
                    <textarea name="deliveryAddress" rows="2" maxlength="800"></textarea>
                  </label>
                  <label class="form-field order-form-wide">
                    <span>Customer notes <em>Optional</em></span>
                    <textarea name="customerNotes" rows="2" maxlength="2000"></textarea>
                  </label>
                </div>
              </section>
              <section class="order-form-section">
                <h3>Order and fulfillment</h3>
                <div class="order-form-grid">
                  <label class="form-field">
                    <span>Order date <b>Required</b></span>
                    <input name="orderDate" type="date" required />
                  </label>
                  <label class="form-field">
                    <span>Pickup or delivery date <b>Required</b></span>
                    <input name="fulfillmentDate" type="date" required />
                  </label>
                  <label class="form-field">
                    <span>Fulfillment method <b>Required</b></span>
                    <select name="fulfillmentMethod" required>
                      <option value="pickup">Pickup</option>
                      <option value="delivery">Delivery</option>
                    </select>
                  </label>
                  <label class="form-field">
                    <span>Fulfillment status</span>
                    <select name="fulfillmentStatus"></select>
                  </label>
                </div>
              </section>
              <section class="order-form-section">
                <div class="order-form-section-heading">
                  <div>
                    <h3>Products ordered</h3>
                    <p>Select a saved costing price. Existing order prices stay unchanged when costings are revised.</p>
                  </div>
                  <button class="button button-secondary" type="button" data-action="add-order-item">Add product</button>
                </div>
                <div class="order-item-list" data-order-items></div>
                <p class="order-form-hint" data-price-review-hint hidden>
                  A selected price uses a costing marked for review. Confirm that it is still appropriate before saving.
                </p>
              </section>
              <section class="order-form-section">
                <h3>Pricing summary</h3>
                <div class="order-form-grid">
                  <label class="form-field">
                    <span>Discount (PHP)</span>
                    <input name="discount" type="number" min="0" step="0.01" inputmode="decimal" value="0.00" />
                  </label>
                  <label class="form-field" data-delivery-fee-field>
                    <span>Delivery fee (PHP)</span>
                    <input name="deliveryFee" type="number" min="0" step="0.01" inputmode="decimal" value="0.00" />
                  </label>
                </div>
                <div class="order-form-totals" data-order-totals></div>
              </section>
              <section class="order-form-section">
                <h3>Payment information</h3>
                <div class="order-form-grid">
                  <label class="form-field">
                    <span>Payment status</span>
                    <select name="paymentStatus">
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </label>
                  <label class="form-field" data-form-payment-method-field>
                    <span>Payment method</span>
                    <select name="paymentMethod">
                      <option value="">Not recorded</option>
                      <option value="cash">Cash</option>
                      <option value="gcash">GCash</option>
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                  <label class="form-field" data-form-payment-other-field hidden>
                    <span>Other payment method <b>Required</b></span>
                    <input name="paymentMethodOther" type="text" maxlength="80" />
                  </label>
                </div>
              </section>
              <section class="order-form-section">
                <h3>Order notes</h3>
                <label class="form-field">
                  <span>Special instructions <em>Optional</em></span>
                  <textarea name="orderNotes" rows="3" maxlength="3000"></textarea>
                </label>
              </section>
              <p class="form-error" data-order-form-error role="alert" hidden></p>
              <div class="dialog-actions">
                <button class="button button-secondary" type="button" data-action="close-order">Cancel</button>
                <button class="button button-primary" type="submit">Save order</button>
              </div>
            </form>
          </dialog>
        </div>
      `;

      const workspace = container.querySelector('.order-module');
      const content = workspace.querySelector('.orders-content');
      const catalogSections = [...content.children];
      const message = workspace.querySelector('.order-message');
      const summaryContainer = workspace.querySelector('.orders-summary');
      const rows = workspace.querySelector('[data-order-rows]');
      const emptyState = workspace.querySelector('[data-orders-empty]');
      const dialog = workspace.querySelector('[data-order-dialog]');
      const form = workspace.querySelector('[data-order-form]');
      const formError = workspace.querySelector('[data-order-form-error]');
      const itemList = workspace.querySelector('[data-order-items]');
      const totals = workspace.querySelector('[data-order-totals]');
      let productCatalog = [];
      let catalogError = '';
      let currentFilters = { ...filters };
      let currentOrder = null;

      function showMessage(text, isError = true) {
        message.textContent = text;
        message.hidden = !text;
        message.classList.toggle('is-error', isError);
      }

      function formErrorMessage(text) {
        formError.textContent = text;
        formError.hidden = !text;
      }

      function paymentFieldsChanged() {
        const isPaid = form.elements.paymentStatus.value === 'paid';
        const paymentMethod = form.elements.paymentMethod;
        const other = form.elements.paymentMethodOther;
        const methodField = workspace.querySelector('[data-form-payment-method-field]');
        const otherField = workspace.querySelector('[data-form-payment-other-field]');
        methodField.hidden = !isPaid;
        otherField.hidden = !isPaid || paymentMethod.value !== 'other';
        paymentMethod.required = isPaid;
        other.required = isPaid && paymentMethod.value === 'other';
        if (!isPaid) {
          paymentMethod.value = '';
          other.value = '';
        } else if (paymentMethod.value === '') {
          paymentMethod.value = 'cash';
        }
      }

      function fulfillmentFieldsChanged() {
        const method = form.elements.fulfillmentMethod.value;
        const delivery = method === 'delivery';
        const address = form.elements.deliveryAddress;
        const addressField = workspace.querySelector('[data-delivery-address-field]');
        const feeField = workspace.querySelector('[data-delivery-fee-field]');
        addressField.hidden = !delivery;
        address.required = delivery;
        feeField.hidden = !delivery;
        form.elements.deliveryFee.disabled = !delivery;
        if (!delivery) {
          address.value = '';
          form.elements.deliveryFee.value = '0.00';
        }
        const status = form.elements.fulfillmentStatus;
        const statuses = fulfillmentOptions[method];
        const selected = statuses.includes(status.value) ? status.value : 'pending';
        status.replaceChildren();
        statuses.forEach((value) => appendOption(
          status,
          value,
          fulfillmentLabels[value],
          value === selected
        ));
      }

      function findProduct(productId) {
        return productCatalog.find((product) => product.productId === Number(productId));
      }

      function fillProducts(select, selectedId, existingItem = null) {
        select.replaceChildren();
        appendOption(select, '', 'Select a product');
        productCatalog.forEach((product) => {
          appendOption(
            select,
            String(product.productId),
            product.productName,
            product.productId === selectedId
          );
        });
        if (
          existingItem &&
          existingItem.productId === selectedId &&
          !productCatalog.some((product) => product.productId === selectedId)
        ) {
          appendOption(
            select,
            String(selectedId),
            `${existingItem.productName} (archived; existing order)`,
            true
          );
        }
      }

      function fillVariants(row, selectedId, existingItem = null) {
        const productSelect = row.querySelector('[data-item-product]');
        const variantSelect = row.querySelector('[data-item-variant]');
        const product = findProduct(productSelect.value);
        const variants = product ? [...product.variants] : [];
        if (
          existingItem &&
          existingItem.productId === Number(productSelect.value) &&
          !variants.some((variant) => variant.variantId === existingItem.variantId)
        ) {
          variants.push({
            variantId: existingItem.variantId,
            variantName: existingItem.variantName || 'Archived version',
            status: 'archived',
            prices: []
          });
        }
        variantSelect.replaceChildren();
        if (variants.length === 0) {
          appendOption(variantSelect, '', 'Select a product first');
          return;
        }
        const selectPlaceholder = variants.some((variant) => variant.variantId === null)
          ? null
          : 'Select a size or version';
        if (selectPlaceholder) {
          appendOption(variantSelect, '', selectPlaceholder);
        }
        variants.forEach((variant) => {
          const value = variant.variantId === null ? '' : String(variant.variantId);
          const label = variant.variantName || 'Standard (no separate version)';
          appendOption(
            variantSelect,
            value,
            variant.status === 'archived' ? `${label} (archived; existing order)` : label,
            variant.variantId === selectedId
          );
        });
      }

      function selectedVariant(row) {
        const product = findProduct(row.querySelector('[data-item-product]').value);
        const selected = row.querySelector('[data-item-variant]').value;
        return product
          ? product.variants.find((variant) =>
              String(variant.variantId === null ? '' : variant.variantId) === selected
            ) || null
          : null;
      }

      function fillPrices(row, selectedCostingId, existingItem = null) {
        const select = row.querySelector('[data-item-price]');
        const variant = selectedVariant(row);
        const prices = variant ? [...variant.prices] : [];
        if (
          existingItem &&
          existingItem.costingId === selectedCostingId &&
          !prices.some((price) => price.costingId === existingItem.costingId)
        ) {
          prices.push({
            costingId: existingItem.costingId,
            recipeName: existingItem.recipeName,
            sellingPriceCents: existingItem.unitPriceCents,
            createdAt: existingItem.costingCreatedAt,
            status: 'historical'
          });
        }
        select.replaceChildren();
        appendOption(select, '', prices.length ? 'Select a saved price' : 'No saved price available');
        prices.forEach((price) => {
          const review = price.status === 'needs_review' ? ' · Review cost' : '';
          const historical = price.status === 'historical' ? ' · Saved with this order' : '';
          const label = `${price.recipeName} · ${formatCurrency(price.sellingPriceCents)} · ${formatTimestamp(price.createdAt)}${review}${historical}`;
          const option = appendOption(
            select,
            String(price.costingId),
            label,
            price.costingId === selectedCostingId
          );
          option.dataset.priceCents = String(price.sellingPriceCents);
          option.dataset.costingStatus = price.status;
        });
        updateLineTotal(row);
      }

      function updateLineTotal(row) {
        const selected = row.querySelector('[data-item-price]').selectedOptions[0];
        const quantity = Number(row.querySelector('[data-item-quantity]').value);
        const amount = selected && selected.value && Number.isSafeInteger(quantity) && quantity > 0
          ? Number(selected.dataset.priceCents) * quantity
          : null;
        const lineTotal = row.querySelector('[data-item-total]');
        lineTotal.textContent = Number.isSafeInteger(amount) ? formatCurrency(amount) : '—';
        return Number.isSafeInteger(amount) ? amount : 0;
      }

      function updateTotals() {
        let subtotal = 0;
        let hasInvalidLine = false;
        itemList.querySelectorAll('.order-item-row').forEach((row) => {
          const selected = row.querySelector('[data-item-price]').selectedOptions[0];
          const quantity = Number(row.querySelector('[data-item-quantity]').value);
          const lineTotal = selected && selected.value && Number.isSafeInteger(quantity) && quantity > 0
            ? Number(selected.dataset.priceCents) * quantity
            : null;
          if (!Number.isSafeInteger(lineTotal)) {
            hasInvalidLine = true;
          } else {
            subtotal += lineTotal;
          }
        });
        const parseCents = (value) => {
          if (!/^\d+(?:\.\d{1,2})?$/.test(value)) {
            return null;
          }
          const [whole, fraction = ''] = value.split('.');
          const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
          return Number.isSafeInteger(cents) ? cents : null;
        };
        const discount = parseCents(form.elements.discount.value || '0');
        const deliveryFee = parseCents(form.elements.deliveryFee.value || '0');
        totals.replaceChildren();
        const values = [
          ['Item subtotal', hasInvalidLine ? null : subtotal],
          ['Discount', discount],
          ['Delivery fee', form.elements.fulfillmentMethod.value === 'delivery' ? deliveryFee : 0],
          ['Grand total', !hasInvalidLine && discount !== null && deliveryFee !== null && discount <= subtotal
            ? subtotal - discount + (form.elements.fulfillmentMethod.value === 'delivery' ? deliveryFee : 0)
            : null]
        ];
        values.forEach(([label, amount], index) => {
          const row = createElement(
            'div',
            index === values.length - 1 ? 'order-form-total order-form-grand-total' : 'order-form-total'
          );
          row.append(
            createElement('span', '', label),
            createElement('strong', '', Number.isSafeInteger(amount) ? formatCurrency(amount) : '—')
          );
          totals.append(row);
        });
        const reviewWarning = [...itemList.querySelectorAll('[data-item-price]')]
          .some((select) => select.selectedOptions[0]?.dataset.costingStatus === 'needs_review');
        workspace.querySelector('[data-price-review-hint]').hidden = !reviewWarning;
      }

      function createItemRow(item = null) {
        const row = createElement('div', 'order-item-row');
        if (item) {
          row.dataset.itemId = String(item.id);
          row.orderItem = item;
        }
        const product = createElement('select', 'order-item-product');
        product.setAttribute('aria-label', 'Product');
        product.dataset.itemProduct = '';
        fillProducts(product, item ? item.productId : undefined, item);

        const variant = createElement('select', 'order-item-variant');
        variant.setAttribute('aria-label', 'Product size or version');
        variant.dataset.itemVariant = '';

        const price = createElement('select', 'order-item-price');
        price.setAttribute('aria-label', 'Saved selling price');
        price.dataset.itemPrice = '';

        const quantity = createElement('input', 'order-item-quantity');
        quantity.type = 'number';
        quantity.min = '1';
        quantity.max = '100000';
        quantity.step = '1';
        quantity.value = item ? String(item.quantity) : '1';
        quantity.inputMode = 'numeric';
        quantity.setAttribute('aria-label', 'Quantity');
        quantity.dataset.itemQuantity = '';

        const total = createElement('strong', 'order-item-total', '—');
        total.dataset.itemTotal = '';
        const remove = createElement('button', 'table-action order-item-remove', 'Remove');
        remove.type = 'button';
        remove.dataset.action = 'remove-order-item';
        remove.setAttribute('aria-label', 'Remove product from order');

        row.append(product, variant, price, quantity, total, remove);
        itemList.append(row);
        if (item) {
          fillVariants(row, item.variantId, item);
          const selectedVariantValue = item.variantId === null ? '' : String(item.variantId);
          variant.value = selectedVariantValue;
          fillPrices(row, item.costingId, item);
        } else {
          variant.replaceChildren();
          appendOption(variant, '', 'Select a product first');
          price.replaceChildren();
          appendOption(price, '', 'Select a product first');
          updateLineTotal(row);
        }
        return row;
      }

      function addOrderItem(item = null) {
        return createItemRow(item);
      }

      function setFormValues(order = null) {
        form.reset();
        formErrorMessage('');
        itemList.replaceChildren();
        form.elements.id.value = order ? String(order.id) : '';
        form.elements.customerName.value = order ? order.customerName : '';
        form.elements.contactNumber.value = order ? order.contactNumber : '';
        form.elements.deliveryAddress.value = order ? order.deliveryAddress : '';
        form.elements.customerNotes.value = order ? order.customerNotes : '';
        form.elements.orderDate.value = order ? order.orderDate : localToday();
        form.elements.fulfillmentDate.value = order ? order.fulfillmentDate : '';
        form.elements.fulfillmentMethod.value = order ? order.fulfillmentMethod : 'pickup';
        fulfillmentFieldsChanged();
        form.elements.fulfillmentStatus.value = order ? order.fulfillmentStatus : 'pending';
        form.elements.paymentStatus.value = order ? order.paymentStatus : 'unpaid';
        form.elements.paymentMethod.value = order ? order.paymentMethod : '';
        form.elements.paymentMethodOther.value = order ? order.paymentMethodOther : '';
        form.elements.discount.value = order ? (order.discountCents / 100).toFixed(2) : '0.00';
        form.elements.deliveryFee.value = order ? (order.deliveryFeeCents / 100).toFixed(2) : '0.00';
        form.elements.orderNotes.value = order ? order.orderNotes : '';
        if (order) {
          order.items.forEach((item) => addOrderItem(item));
        } else {
          addOrderItem();
        }
        paymentFieldsChanged();
        updateTotals();
      }

      function renderSummary(summary) {
        const cards = [
          ['TOTAL ORDERS', summary.totalOrders, 'All orders on record'],
          ['PENDING', summary.pendingOrders, 'Awaiting confirmation'],
          ['PREPARING', summary.preparingOrders, 'In production'],
          ['READY FOR PICKUP', summary.readyForPickup, 'Customer pickup'],
          ['OUT FOR DELIVERY', summary.outForDelivery, 'On the way'],
          ['DELIVERED', summary.deliveredOrders, 'Delivery completed'],
          ['PAID', summary.paidOrders, 'Marked as paid'],
          ['UNPAID', summary.unpaidOrders, 'Payment not recorded']
        ];
        summaryContainer.replaceChildren(...cards.map((item) =>
          createSummaryCard(item[0], item[1], item[2])
        ));
      }

      function renderRows(orders) {
        rows.replaceChildren();
        emptyState.hidden = orders.length > 0;
        orders.forEach((order) => {
          const row = document.createElement('tr');
          const orderCell = document.createElement('td');
          const open = createElement('button', 'order-number-link', order.orderNumber);
          open.type = 'button';
          open.dataset.action = 'view-order';
          open.dataset.id = String(order.id);
          orderCell.append(open);
          row.append(
            orderCell,
            createElement('td', 'order-customer-cell', order.customerName),
            createElement('td', '', formatDate(order.orderDate)),
            createElement('td', '', formatDate(order.fulfillmentDate)),
            createElement('td', '', order.fulfillmentMethod === 'pickup' ? 'Pickup' : 'Delivery'),
            createElement('td', 'order-money-cell', formatCurrency(order.totalCents))
          );
          const paymentCell = document.createElement('td');
          paymentCell.append(statusBadge(order.paymentStatus, 'payment'));
          row.append(paymentCell, createElement('td', '', paymentLabel(order)));
          const fulfillmentCell = document.createElement('td');
          fulfillmentCell.append(statusBadge(order.fulfillmentStatus, 'fulfillment'));
          row.append(fulfillmentCell);
          const actions = document.createElement('td');
          actions.className = 'order-row-actions';
          const view = createElement('button', 'table-action', 'View');
          view.type = 'button';
          view.dataset.action = 'view-order';
          view.dataset.id = String(order.id);
          actions.append(view);
          row.append(actions);
          rows.append(row);
        });
      }

      async function loadCatalog() {
        try {
          productCatalog = await window.businessManager.getOrderProductCatalog();
          catalogError = '';
        } catch (error) {
          catalogError = `Unable to load current product prices: ${error.message}`;
          productCatalog = [];
        }
      }

      async function loadOrders() {
        try {
          const [orderRows, summary] = await Promise.all([
            window.businessManager.listOrders({ ...currentFilters }),
            window.businessManager.getOrderSummary()
          ]);
          if (!workspace.isConnected) {
            return;
          }
          renderSummary(summary);
          renderRows(orderRows);
          showMessage(catalogError);
        } catch (error) {
          if (workspace.isConnected) {
            showMessage(`Unable to load orders: ${error.message}`);
          }
        }
      }

      async function loadDetails(id) {
        showMessage(catalogError);
        try {
          const order = await window.businessManager.getOrderDetails(id);
          if (!workspace.isConnected) {
            return;
          }
          currentOrder = order;
          renderDetails(order);
        } catch (error) {
          if (workspace.isConnected) {
            showMessage(`Unable to load order details: ${error.message}`);
          }
        }
      }

      function renderDetails(order) {
        content.replaceChildren();
        const header = createElement('section', 'order-detail-heading');
        const back = createElement('button', 'button button-secondary', 'Back to orders');
        back.type = 'button';
        back.dataset.action = 'back-to-orders';
        const title = createElement('div', 'order-detail-title');
        title.append(
          createElement('p', 'eyebrow', 'ORDER DETAILS'),
          createElement('h1', '', order.orderNumber),
          createElement('p', 'page-description', `${formatDate(order.orderDate)} · ${formatCurrency(order.totalCents)}`)
        );
        const headingActions = createElement('div', 'order-detail-actions');
        const edit = createElement('button', 'button button-primary', 'Edit order');
        edit.type = 'button';
        edit.dataset.action = 'edit-order';
        edit.dataset.id = String(order.id);
        const cancel = createElement('button', 'button button-quiet', 'Cancel order');
        cancel.type = 'button';
        cancel.dataset.action = 'cancel-order';
        cancel.dataset.id = String(order.id);
        cancel.hidden = order.fulfillmentStatus === 'cancelled';
        headingActions.append(edit, cancel);
        header.append(back, title, statusBadge(order.fulfillmentStatus, 'fulfillment'), headingActions);
        content.append(header);

        const grid = createElement('div', 'order-details-grid');
        const customer = createElement('section', 'order-detail-panel');
        customer.append(createElement('h2', '', '1. Customer information'));
        const customerFields = createElement('dl', 'order-detail-fields');
        [
          ['Customer', order.customerName],
          ['Contact', order.contactNumber || '—'],
          ['Delivery address', order.deliveryAddress || 'Pickup order'],
          ['Customer notes', order.customerNotes || '—']
        ].forEach(([label, value]) => appendDetail(customerFields, label, value));
        customer.append(customerFields);

        const itemsPanel = createElement('section', 'order-detail-panel order-detail-items');
        itemsPanel.append(createElement('h2', '', '2. Order items'));
        const itemScroll = createElement('div', 'order-item-table-scroll');
        const itemTable = document.createElement('table');
        itemTable.className = 'order-item-table';
        const itemHead = document.createElement('thead');
        const headRow = document.createElement('tr');
        ['Product', 'Saved price source', 'Quantity', 'Unit price', 'Subtotal']
          .forEach((label) => headRow.append(createElement('th', '', label)));
        itemHead.append(headRow);
        itemTable.append(itemHead);
        const itemBody = document.createElement('tbody');
        order.items.forEach((item) => {
          const row = document.createElement('tr');
          row.append(
            createElement(
              'td',
              '',
              `${item.productName}${item.variantName ? ` · ${item.variantName}` : ''}`
            ),
            createElement('td', '', item.recipeName),
            createElement('td', '', String(item.quantity)),
            createElement('td', '', formatCurrency(item.unitPriceCents)),
            createElement('td', 'order-money-cell', formatCurrency(item.lineSubtotalCents))
          );
          itemBody.append(row);
        });
        itemTable.append(itemBody);
        itemScroll.append(itemTable);
        itemsPanel.append(itemScroll);

        const pricing = createElement('section', 'order-detail-panel');
        pricing.append(createElement('h2', '', '3. Pricing summary'));
        const pricingFields = createElement('dl', 'order-pricing-details');
        [
          ['Item subtotal', formatCurrency(order.subtotalCents)],
          ['Discount', `−${formatCurrency(order.discountCents)}`],
          ['Delivery fee', formatCurrency(order.deliveryFeeCents)],
          ['Grand total', formatCurrency(order.totalCents)]
        ].forEach(([label, value], index) => {
          appendDetail(pricingFields, label, value, index === 3);
        });
        pricing.append(pricingFields);

        const payment = createElement('section', 'order-detail-panel');
        payment.append(createElement('h2', '', '4. Payment information'));
        const paymentForm = createElement('form', 'order-inline-form');
        paymentForm.dataset.orderPaymentForm = '';
        const paymentGrid = createElement('div', 'order-detail-form-grid');
        const paymentStatus = createElement('select');
        paymentStatus.dataset.paymentStatus = '';
        appendOption(paymentStatus, 'unpaid', 'Unpaid', order.paymentStatus === 'unpaid');
        appendOption(paymentStatus, 'paid', 'Paid', order.paymentStatus === 'paid');
        const paymentMethod = createElement('select');
        paymentMethod.dataset.paymentMethod = '';
        appendOption(paymentMethod, '', 'Not recorded', order.paymentMethod === '');
        Object.entries(paymentLabels).forEach(([value, label]) => {
          appendOption(paymentMethod, value, label, order.paymentMethod === value);
        });
        paymentMethod.disabled = order.paymentStatus === 'unpaid';
        const customMethod = createElement('input');
        customMethod.type = 'text';
        customMethod.maxLength = 80;
        customMethod.placeholder = 'Other payment method';
        customMethod.value = order.paymentMethodOther;
        customMethod.dataset.paymentOther = '';
        customMethod.hidden = order.paymentMethod !== 'other';
        const statusLabel = createElement('label', 'order-inline-field');
        statusLabel.append(createElement('span', '', 'Status'), paymentStatus);
        const methodLabel = createElement('label', 'order-inline-field');
        methodLabel.append(createElement('span', '', 'Method'), paymentMethod);
        const customLabel = createElement('label', 'order-inline-field');
        customLabel.append(createElement('span', '', 'Other'), customMethod);
        paymentGrid.append(statusLabel, methodLabel, customLabel);
        const paymentSave = createElement('button', 'button button-secondary', 'Save payment');
        paymentSave.type = 'submit';
        paymentForm.append(paymentGrid, paymentSave);
        payment.append(statusBadge(order.paymentStatus, 'payment'), paymentForm);

        const fulfillment = createElement('section', 'order-detail-panel');
        fulfillment.append(createElement('h2', '', '5. Fulfillment information'));
        const fulfillmentFields = createElement('dl', 'order-detail-fields');
        [
          ['Method', order.fulfillmentMethod === 'pickup' ? 'Pickup' : 'Delivery'],
          ['Date', formatDate(order.fulfillmentDate)],
          ['Address', order.deliveryAddress || 'Pickup order']
        ].forEach(([label, value]) => appendDetail(fulfillmentFields, label, value));
        const fulfillmentForm = createElement('form', 'order-inline-form');
        fulfillmentForm.dataset.orderFulfillmentForm = '';
        const fulfillmentGrid = createElement('div', 'order-detail-form-grid');
        const fulfillmentStatus = createElement('select');
        fulfillmentStatus.dataset.fulfillmentStatus = '';
        fulfillmentOptions[order.fulfillmentMethod].forEach((value) => {
          appendOption(
            fulfillmentStatus,
            value,
            fulfillmentLabels[value],
            value === order.fulfillmentStatus
          );
        });
        const fulfillmentLabel = createElement('label', 'order-inline-field');
        fulfillmentLabel.append(createElement('span', '', 'Status'), fulfillmentStatus);
        fulfillmentGrid.append(fulfillmentLabel);
        const fulfillmentSave = createElement('button', 'button button-secondary', 'Update status');
        fulfillmentSave.type = 'submit';
        fulfillmentForm.append(fulfillmentGrid, fulfillmentSave);
        fulfillment.append(fulfillmentFields, fulfillmentForm);

        const notes = createElement('section', 'order-detail-panel order-detail-notes');
        notes.append(createElement('h2', '', '6. Order notes'));
        notes.append(createElement('p', 'order-notes-copy', order.orderNotes || 'No special instructions.'));
        grid.append(customer, itemsPanel, pricing, payment, fulfillment, notes);
        content.append(grid);

        paymentStatus.addEventListener('change', () => {
          if (paymentStatus.value === 'unpaid') {
            paymentMethod.value = '';
            customMethod.value = '';
          }
          paymentMethod.disabled = paymentStatus.value === 'unpaid';
          customMethod.hidden = paymentStatus.value !== 'paid' || paymentMethod.value !== 'other';
        });
        paymentMethod.addEventListener('change', () => {
          customMethod.hidden = paymentStatus.value !== 'paid' || paymentMethod.value !== 'other';
        });
        paymentForm.addEventListener('submit', async (event) => {
          event.preventDefault();
          if (busy) {
            return;
          }
          busy = true;
          try {
            await window.businessManager.setOrderPayment(order.id, {
              paymentStatus: paymentStatus.value,
              paymentMethod: paymentStatus.value === 'paid' ? paymentMethod.value : '',
              paymentMethodOther: paymentStatus.value === 'paid' && paymentMethod.value === 'other'
                ? customMethod.value
                : ''
            });
            await loadDetails(order.id);
            await loadOrders();
          } catch (error) {
            showMessage(`Unable to update payment: ${error.message}`);
          } finally {
            busy = false;
          }
        });
        fulfillmentForm.addEventListener('submit', async (event) => {
          event.preventDefault();
          if (busy) {
            return;
          }
          busy = true;
          try {
            await window.businessManager.setOrderFulfillmentStatus(
              order.id,
              fulfillmentStatus.value
            );
            await loadDetails(order.id);
            await loadOrders();
          } catch (error) {
            showMessage(`Unable to update fulfillment: ${error.message}`);
          } finally {
            busy = false;
          }
        });
      }

      function appendDetail(list, label, value, emphasized = false) {
        const wrapper = createElement('div', emphasized ? 'order-detail-value is-emphasized' : 'order-detail-value');
        wrapper.append(
          createElement('dt', '', label),
          createElement('dd', '', value)
        );
        list.append(wrapper);
      }

      function fillFilterControls() {
        workspace.querySelectorAll('[data-filter]').forEach((control) => {
          control.value = currentFilters[control.dataset.filter] || '';
        });
      }

      async function openForm(order = null) {
        currentOrder = order;
        await loadCatalog();
        showMessage(catalogError);
        setFormValues(order);
        workspace.querySelector('[data-order-form-title]').textContent = order
          ? `Edit ${order.orderNumber}`
          : 'New order';
        dialog.showModal();
      }

      function closeForm() {
        if (dialog.open) {
          dialog.close();
        }
      }

      async function setBusyState(nextBusy) {
        busy = nextBusy;
        workspace.querySelectorAll('button').forEach((button) => {
          button.disabled = busy;
        });
      }

      async function saveForm(event) {
        event.preventDefault();
        if (busy) {
          return;
        }
        formErrorMessage('');
        const items = [...itemList.querySelectorAll('.order-item-row')].map((row) => {
          const selectedPrice = row.querySelector('[data-item-price]').value;
          const item = {
            productId: Number(row.querySelector('[data-item-product]').value),
            variantId: row.querySelector('[data-item-variant]').value || null,
            costingId: Number(selectedPrice),
            quantity: Number(row.querySelector('[data-item-quantity]').value)
          };
          if (row.dataset.itemId) {
            item.id = Number(row.dataset.itemId);
          }
          if (item.variantId !== null) {
            item.variantId = Number(item.variantId);
          }
          return item;
        });
        const input = {
          id: form.elements.id.value ? Number(form.elements.id.value) : undefined,
          customerName: form.elements.customerName.value,
          contactNumber: form.elements.contactNumber.value,
          deliveryAddress: form.elements.deliveryAddress.value,
          customerNotes: form.elements.customerNotes.value,
          orderDate: form.elements.orderDate.value,
          fulfillmentDate: form.elements.fulfillmentDate.value,
          fulfillmentMethod: form.elements.fulfillmentMethod.value,
          fulfillmentStatus: form.elements.fulfillmentStatus.value,
          paymentStatus: form.elements.paymentStatus.value,
          paymentMethod: form.elements.paymentStatus.value === 'paid'
            ? form.elements.paymentMethod.value
            : '',
          paymentMethodOther: form.elements.paymentStatus.value === 'paid' &&
            form.elements.paymentMethod.value === 'other'
            ? form.elements.paymentMethodOther.value
            : '',
          discount: form.elements.discount.value || '0',
          deliveryFee: form.elements.fulfillmentMethod.value === 'delivery'
            ? form.elements.deliveryFee.value || '0'
            : '0',
          orderNotes: form.elements.orderNotes.value,
          items
        };
        await setBusyState(true);
        try {
          const saved = await window.businessManager.saveOrder(input);
          closeForm();
          await loadCatalog();
          if (currentOrder) {
            await loadDetails(saved.id);
          } else {
            await loadOrders();
            await loadDetails(saved.id);
          }
        } catch (error) {
          formErrorMessage(error.message || 'The order could not be saved.');
        } finally {
          await setBusyState(false);
        }
      }

      workspace.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-action]');
        if (!button || busy) {
          return;
        }
        const { action } = button.dataset;
        if (action === 'add-order') {
          await openForm();
        } else if (action === 'close-order') {
          closeForm();
        } else if (action === 'add-order-item') {
          addOrderItem();
        } else if (action === 'remove-order-item') {
          if (itemList.querySelectorAll('.order-item-row').length <= 1) {
            formErrorMessage('An order must contain at least one product.');
            return;
          }
          button.closest('.order-item-row').remove();
          updateTotals();
        } else if (action === 'view-order') {
          await loadDetails(Number(button.dataset.id));
        } else if (action === 'back-to-orders') {
          currentOrder = null;
          await loadOrders();
          content.replaceChildren(...catalogSections);
        } else if (action === 'edit-order') {
          try {
            const order = await window.businessManager.getOrderDetails(Number(button.dataset.id));
            await openForm(order);
          } catch (error) {
            showMessage(`Unable to open order for editing: ${error.message}`);
          }
        } else if (action === 'cancel-order') {
          let order;
          try {
            order = await window.businessManager.getOrderDetails(Number(button.dataset.id));
          } catch (error) {
            showMessage(`Unable to load order before cancellation: ${error.message}`);
            return;
          }
          if (!window.confirm(`Cancel order ${order.orderNumber}? This will not change its payment status.`)) {
            return;
          }
          busy = true;
          try {
            await window.businessManager.setOrderFulfillmentStatus(order.id, 'cancelled');
            await loadDetails(order.id);
            await loadOrders();
          } catch (error) {
            showMessage(`Unable to cancel order: ${error.message}`);
          } finally {
            busy = false;
          }
        }
      });

      workspace.addEventListener('input', (event) => {
        if (event.target.matches('[data-filter="search"]')) {
          currentFilters.search = event.target.value;
          clearTimeout(searchTimer);
          searchTimer = setTimeout(loadOrders, 180);
          return;
        }
        if (event.target.matches('[data-item-quantity], [name="discount"], [name="deliveryFee"]')) {
          if (event.target.matches('[data-item-quantity]')) {
            updateLineTotal(event.target.closest('.order-item-row'));
          }
          updateTotals();
        }
      });

      workspace.addEventListener('change', (event) => {
        const { target } = event;
        if (target.matches('[data-filter]')) {
          currentFilters[target.dataset.filter] = target.value;
          loadOrders();
          return;
        }
        const row = target.closest('.order-item-row');
        if (row && target.matches('[data-item-product]')) {
          const product = findProduct(target.value);
          fillVariants(row, product && product.variants.length === 1
            ? product.variants[0].variantId
            : undefined);
          if (product && product.variants.length === 1) {
            row.querySelector('[data-item-variant]').value =
              product.variants[0].variantId === null ? '' : String(product.variants[0].variantId);
          }
          fillPrices(row);
          updateTotals();
          return;
        }
        if (row && target.matches('[data-item-variant]')) {
          fillPrices(row);
          updateTotals();
          return;
        }
        if (row && target.matches('[data-item-price]')) {
          updateLineTotal(row);
          updateTotals();
        }
      });

      form.addEventListener('submit', saveForm);
      form.elements.fulfillmentMethod.addEventListener('change', fulfillmentFieldsChanged);
      form.elements.paymentStatus.addEventListener('change', paymentFieldsChanged);
      form.elements.paymentMethod.addEventListener('change', paymentFieldsChanged);
      form.elements.discount.addEventListener('input', updateTotals);
      form.elements.deliveryFee.addEventListener('input', updateTotals);

      async function applyFilters() {
        currentFilters = { ...filters };
        fillFilterControls();
        await loadCatalog();
        await loadOrders();
      }

      applyFilters();

      return () => {
        clearTimeout(searchTimer);
      };
    }

    return {
      mount,
      renderDashboard
    };
  }

  window.orderPage = createOrderPage();
})();
