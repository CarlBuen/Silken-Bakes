// Silken Bakes - Dashboard Module
import { query, formatPHP } from './db.js';

const dashboardModule = {
  async render(container) {
    const today = new Date().toISOString().split('T')[0];

    // Get stats
    const totalSales = query("SELECT COALESCE(SUM(total_php), 0) as total FROM orders WHERE date(created_at) = ?", [today])[0].total || 0;
    const orderCount = query("SELECT COUNT(*) as cnt FROM orders")[0].cnt || 0;
    const pendingOrders = query("SELECT COUNT(*) as cnt FROM orders WHERE status = 'Pending'")[0].cnt || 0;
    const lowStock = query("SELECT COUNT(*) as cnt FROM ingredients WHERE stock_qty <= min_stock_qty")[0].cnt || 0;
    const productCount = query("SELECT COUNT(*) as cnt FROM products WHERE active = 1")[0].cnt || 0;

    // Recent orders
    const recentOrders = query("SELECT * FROM orders ORDER BY created_at DESC LIMIT 5");

    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>Today's Overview</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
          <div class="card" style="padding: 20px;">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Total Sales (Today)</div>
            <div style="font-family: var(--font-serif); font-size: 28px; font-weight: 500; color: var(--color-ink);">₱${totalSales.toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
          </div>
          <div class="card" style="padding: 20px;">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Orders (All Time)</div>
            <div style="font-family: var(--font-serif); font-size: 28px; font-weight: 500; color: var(--color-ink);">${orderCount}</div>
          </div>
          <div class="card" style="padding: 20px;">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Pending Orders</div>
            <div style="font-family: var(--font-serif); font-size: 28px; font-weight: 500; color: var(--color-cherry-red);">${pendingOrders}</div>
          </div>
          <div class="card" style="padding: 20px;">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Low Stock Alerts</div>
            <div style="font-family: var(--font-serif); font-size: 28px; font-weight: 500; color: var(--color-gold);">${lowStock}</div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Quick Actions</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px;">
          <button class="btn btn-primary" onclick="window.navigateTo('products')">Add Product</button>
          <button class="btn btn-primary" onclick="window.navigateTo('orders')">New Order</button>
          <button class="btn btn-primary" onclick="window.navigateTo('ingredients')">Manage Ingredients</button>
          <button class="btn btn-primary" onclick="window.navigateTo('costing')">Calculate Costing</button>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Recent Orders</h2>
        </div>
        ${recentOrders.length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Order #</th><th>Customer</th><th>Status</th><th>Total</th><th>Date</th></tr>
              </thead>
              <tbody>
                ${recentOrders.map(o => `
                  <tr>
                    <td>#${o.order_number.slice(-6)}</td>
                    <td>${o.customer_name || 'Walk-in'}</td>
                    <td><span class="badge badge-${o.status.toLowerCase()}">${o.status}</span></td>
                    <td>₱${o.total_php.toLocaleString('en-PH', {minimumFractionDigits: 2})}</td>
                    <td>${new Date(o.created_at).toLocaleDateString('en-PH')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty-state">
            <div style="font-size: 32px; margin-bottom: 12px;">🍰</div>
            <h2>No orders yet</h2>
            <p>Start by adding a new order from the Orders tab.</p>
          </div>
        `}
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Low Stock Ingredients</h2>
        </div>
        ${lowStock > 0 ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Ingredient</th><th>Stock</th><th>Min</th><th>Unit</th><th>Supplier</th></tr>
              </thead>
              <tbody>
                ${query("SELECT * FROM ingredients WHERE stock_qty <= min_stock_qty ORDER BY stock_qty ASC").map(i => `
                  <tr>
                    <td>${i.name}</td>
                    <td>${i.stock_qty} ${i.unit}</td>
                    <td>${i.min_stock_qty} ${i.unit}</td>
                    <td>${i.unit}</td>
                    <td>${i.supplier}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty-state">
            <h2>All stocked up!</h2>
            <p>No ingredients below minimum stock levels.</p>
          </div>
        `}
      </div>
    `;
  }
};

window.registerModule('dashboard', dashboardModule);

// Global navigation helper
window.navigateTo = function(moduleId) {
  const link = document.querySelector(`[data-module="${moduleId}"]`);
  if (link) link.click();
};