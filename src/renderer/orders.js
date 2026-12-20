// Silken Bakes - Orders Module
import { query, run, generateId, formatPHP } from './db.js';

const ordersModule = {
  cart: [],

  async render(container) {
    const products = query("SELECT * FROM products WHERE active = 1 ORDER BY name ASC");
    const orders = query("SELECT * FROM orders ORDER BY created_at DESC LIMIT 20");
    container.innerHTML = `
      <div class="section" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
        <div>
          <div class="section-header"><h2>New Order</h2></div>
          <div class="card" style="padding: 20px;">
            <div class="form-group">
              <label>Customer Name</label>
              <input type="text" id="orderCustomer" placeholder="Walk-in customer">
            </div>
            <div class="form-group">
              <label>Product</label>
              <select id="orderProduct">
                <option value="">Select product</option>
                ${products.map(p => `<option value="${p.id}">${p.name} - ₱${Number(p.price_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Quantity</label>
              <input type="number" id="orderQty" value="1" min="1">
            </div>
            <div class="form-group" style="margin-top: 16px;">
              <label>Add-ons</label>
              <div id="orderAddons" style="margin-top: 8px;"></div>
            </div>
            <button class="btn btn-primary" onclick="ordersModule.addToCart()">Add to Cart</button>
            <div id="cartItems" style="margin-top: 20px;"></div>
            <div style="margin-top: 20px; display: flex; justify-content: space-between; font-size: 18px; font-weight: 600;">
              <span>Total:</span>
              <span id="orderTotal">₱0.00</span>
            </div>
            <button class="btn btn-primary btn-large" onclick="ordersModule.completeOrder()" style="width: 100%; margin-top: 16px;">Complete Order</button>
          </div>
        </div>
        <div>
          <div class="section-header"><h2>Recent Orders</h2></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order #</th><th>Customer</th><th>Status</th><th>Total</th><th>Date</th></tr></thead>
              <tbody id="ordersTbody">
                ${orders.map(o => `
                  <tr>
                    <td>#${o.order_number.slice(-6)}</td>
                    <td>${o.customer_name || 'Walk-in'}</td>
                    <td><span class="badge badge-${o.status.toLowerCase()}">${o.status}</span></td>
                    <td>₱${Number(o.total_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}</td>
                    <td>${new Date(o.created_at).toLocaleDateString('en-PH')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    this.updateCartDisplay();
  },

  addToCart() {
    const productId = document.getElementById('orderProduct').value;
    const qty = parseInt(document.getElementById('orderQty').value) || 1;
    if (!productId) { alert('Select a product'); return; }
    const product = query("SELECT * FROM products WHERE id = ?", [productId])[0];
    const addonCheckboxes = document.querySelectorAll('#orderAddons input[name="addon"]:checked');
    let addonTotal = 0;
    const addonNames = [];
    addonCheckboxes.forEach(cb => {
      const addon = query("SELECT * FROM product_addons WHERE id = ?", [cb.value])[0];
      if (addon) { addonTotal += Number(addon.addon_price_php); addonNames.push(addon.addon_name); }
    });
    const unitPrice = Number(product.price_php) + addonTotal;
    this.cart.push({
      id: generateId(),
      productId,
      name: product.name,
      price: unitPrice,
      qty,
      addons: addonNames,
      lineTotal: unitPrice * qty
    });
    document.getElementById('orderQty').value = '1';
    this.updateCartDisplay();
  },

  updateCartDisplay() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('orderTotal');
    if (!container) return;
    let total = 0;
    container.innerHTML = this.cart.map(item => {
      total += item.lineTotal;
      return `
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-line);">
          <div>
            <div style="font-weight: 600;">${item.name} x${item.qty}</div>
            <div style="font-size: 12px; color: var(--color-ink-muted);">${item.addons.join(', ') || '—'}</div>
          </div>
          <div>₱${item.lineTotal.toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
        </div>
      `;
    }).join('');
    totalEl.textContent = '₱' + total.toLocaleString('en-PH', {minimumFractionDigits: 2});
  }
};

  async completeOrder() {
    if (this.cart.length === 0) { alert('Cart is empty'); return; }
    const customer = document.getElementById('orderCustomer').value.trim() || 'Walk-in';
    const subtotal = this.cart.reduce((sum, i) => sum + i.lineTotal, 0);
    const orderNumber = 'ORD-' + Date.now().toString(36).slice(-6).toUpperCase();
    const id = generateId();
    const now = new Date().toISOString();
    run("INSERT INTO orders(id, order_number, customer_name, status, subtotal_php, total_php, payment_method, created_at) VALUES (?,?,?,?,?,?,?,?)",
      [id, orderNumber, customer, 'Pending', subtotal, subtotal, 'Cash', now]);
    for (const item of this.cart) {
      const itemId = generateId();
      run("INSERT INTO order_items(id, order_id, product_id, name, price_php, qty, addons_json, line_total_php) VALUES (?,?,?,?,?,?,?,?)",
        [itemId, id, item.productId, item.name, item.price, item.qty, JSON.stringify(item.addons), item.lineTotal]);
    }
    const today = now.split('T')[0];
    const existing = query("SELECT * FROM sales_daily WHERE date = ?", [today]);
    if (existing.length) {
      run("UPDATE sales_daily SET total_php = total_php + ?, order_count = order_count + 1 WHERE date = ?", [subtotal, today]);
    } else {
      run("INSERT INTO sales_daily(date, total_php, order_count) VALUES (?,?,?)", [today, subtotal, 1]);
    }
    this.cart = [];
    document.getElementById('orderCustomer').value = '';
    this.updateCartDisplay();
    alert('Order completed! Order #: ' + orderNumber);
  }
};

window.registerModule('orders', ordersModule);