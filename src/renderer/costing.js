// Silken Bakes - Costing Module
import { query, run, generateId } from './db.js';

const costingModule = {
  currentProductId: null,

  async render(container) {
    const products = query("SELECT * FROM products WHERE active = 1 ORDER BY name ASC");
    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>Product Costing</h2>
          <p style="font-size: 12px; color: var(--color-ink-muted); margin-top: 4px;">Calculate base cost from recipe, add waste/buffer, set price by margin or manual entry.</p>
        </div>
        <div class="form-group">
          <label>Select Product</label>
          <select id="costingProduct" onchange="costingModule.loadProductCosting()">
            <option value="">Select a product</option>
            ${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
          </select>
        </div>
        <div id="costingForm" style="display: none;"></div>
      </div>
    `;
  },

  loadProductCosting() {
    const productId = document.getElementById('costingProduct').value;
    const form = document.getElementById('costingForm');
    if (!productId) { form.style.display = 'none'; return; }
    this.currentProductId = productId;
    form.style.display = 'block';
    const product = query("SELECT * FROM products WHERE id = ?", [productId])[0];
    const recipeItems = query(`
      SELECT ri.*, i.name, i.cost_per_unit_php
      FROM recipe_items ri
      JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE ri.product_id = ?
    `, [productId]);
    let baseCost = 0;
    recipeItems.forEach(r => { baseCost += Number(r.qty_needed) * Number(r.cost_per_unit_php); });
    form.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 20px;">
        <div class="card" style="padding: 16px;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Recipe Base Cost</div>
          <div id="costingBaseCost" style="font-family: var(--font-serif); font-size: 20px; font-weight: 600; color: var(--color-ink);">₱${baseCost.toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
        </div>
        <div class="form-group"><label>Waste %</label><input type="number" id="costingWaste" step="0.1" min="0" value="5" oninput="costingModule.calculate()"></div>
        <div class="form-group"><label>Buffer %</label><input type="number" id="costingBuffer" step="0.1" min="0" value="10" oninput="costingModule.calculate()"></div>
        <div class="card" style="padding: 16px;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Total Base Cost</div>
          <div id="costingTotalCost" style="font-family: var(--font-serif); font-size: 20px; font-weight: 600; color: var(--color-deep-berry);">₱0.00</div>
        </div>
      </div>
    `;
    this.calculate();
  }
};

  calculate() {
    const baseCostEl = document.getElementById('costingBaseCost');
    const baseCost = parseFloat(baseCostEl.textContent.replace('₱', '').replace(/,/g, '')) || 0;
    const waste = parseFloat(document.getElementById('costingWaste').value) || 0;
    const buffer = parseFloat(document.getElementById('costingBuffer').value) || 0;
    const withWaste = baseCost * (1 + waste / 100);
    const totalCost = withWaste * (1 + buffer / 100);
    document.getElementById('costingTotalCost').textContent = '₱' + totalCost.toLocaleString('en-PH', {minimumFractionDigits: 2});
    const addonCheckboxes = document.querySelectorAll('input[name="addon"]:checked');
    let addonTotal = 0;
    addonCheckboxes.forEach(cb => {
      const addon = query("SELECT * FROM product_addons WHERE id = ?", [cb.value])[0];
      if (addon) addonTotal += Number(addon.addon_price_php);
    });
    const finalCost = totalCost + addonTotal;
    document.getElementById('costingTotalCost').textContent = '₱' + finalCost.toLocaleString('en-PH', {minimumFractionDigits: 2});
    this.calculatePrice();
  },

  calculatePrice() {
    const totalCostEl = document.getElementById('costingTotalCost');
    const totalCost = parseFloat(totalCostEl.textContent.replace('₱', '').replace(/,/g, '')) || 0;
    const margin = parseFloat(document.getElementById('costingMargin').value) || 0;
    const suggestedPrice = totalCost / (1 - margin / 100);
    document.getElementById('costingSuggestedPrice').textContent = '₱' + suggestedPrice.toLocaleString('en-PH', {minimumFractionDigits: 2});
  },

  calculateMargin() {
    const manualPrice = parseFloat(document.getElementById('costingManualPrice').value) || 0;
    const totalCostEl = document.getElementById('costingTotalCost');
    const totalCost = parseFloat(totalCostEl.textContent.replace('₱', '').replace(/,/g, '')) || 0;
    const margin = totalCost > 0 ? ((manualPrice - totalCost) / manualPrice * 100) : 0;
    document.getElementById('costingActualMargin').textContent = margin.toFixed(1) + '%';
  },

  togglePricingMethod() {
    const marginGroup = document.getElementById('costingMarginGroup');
    const manualGroup = document.getElementById('costingManualGroup');
    const marginRadio = document.querySelector('input[name="costingMethod"][value="margin"]');
    if (marginRadio.checked) {
      marginGroup.style.display = 'block';
      manualGroup.style.display = 'none';
      this.calculatePrice();
    } else {
      marginGroup.style.display = 'none';
      manualGroup.style.display = 'block';
      this.calculateMargin();
    }

  addAddonRow() {
    const name = prompt('Add-on name (e.g. Extra Chocolate):');
    if (!name) return;
    const price = parseFloat(prompt('Add-on price (₱):'));
    if (!price) return;
    const id = generateId();
    run("INSERT INTO product_addons(id, product_id, addon_name, addon_price_php) VALUES (?,?,?,?)",
      [id, this.currentProductId, name, price]);
    this.loadProductCosting();
  },

  renderAddonsList() {
    if (!this.currentProductId) return;
    const addons = query("SELECT * FROM product_addons WHERE product_id = ?", [this.currentProductId]);
    const container = document.getElementById('costingAddonsList');
    if (!container) return;
    container.innerHTML = addons.length ? `
      <table class="data-table" style="margin-top: 8px;">
        <thead><tr><th>Add-on</th><th>Price (₱)</th><th>Actions</th></tr></thead>
        <tbody>
          ${addons.map(a => `
            <tr>
              <td>${a.addon_name}</td>
              <td>₱${Number(a.addon_price_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}</td>
              <td><button class="btn btn-outline small" onclick="costingModule.deleteAddon('${a.id}')" style="padding: 4px 8px;">Delete</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    ` : '<p style="font-size: 12px; color: var(--color-ink-muted);">No add-ons yet.</p>';
  },

  async deleteAddon(id) {
    if (!confirm('Delete this add-on?')) return;
    run("DELETE FROM product_addons WHERE id = ?", [id]);
    this.loadProductCosting();
  },

  async savePricing() {
    const productId = this.currentProductId;
    const manualPrice = parseFloat(document.getElementById('costingManualPrice').value) || 0;
    const margin = parseFloat(document.getElementById('costingMargin').value) || 0;
    const totalCostEl = document.getElementById('costingTotalCost');
    const totalCost = parseFloat(totalCostEl.textContent.replace('₱', '').replace(/,/g, '')) || 0;
    const sellingPrice = document.querySelector('input[name="costingMethod"][value="margin"]').checked
      ? totalCost / (1 - margin / 100)
      : manualPrice;
    run("UPDATE products SET price_php = ? WHERE id = ?", [sellingPrice, productId]);
    alert('Pricing saved! New price: ₱' + sellingPrice.toLocaleString('en-PH', {minimumFractionDigits: 2}));
  }
};

window.registerModule('costing', costingModule);
  }
};