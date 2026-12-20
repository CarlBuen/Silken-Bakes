// Silken Bakes - Recipes Module
import { query, run, generateId } from './db.js';

const recipesModule = {
  async render(container) {
    const products = query("SELECT * FROM products WHERE active = 1 ORDER BY name ASC");
    const ingredients = query("SELECT * FROM ingredients ORDER BY name ASC");

    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>Recipes</h2>
          <p style="font-size: 12px; color: var(--color-ink-muted); margin-top: 4px;">Link ingredients to product versions with batch yield and quantities.</p>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Product / Version</th><th>Batch Yield</th><th>Ingredient</th><th>Qty per Batch</th><th>Unit</th><th>Cost/Unit (₱)</th><th>Actions</th></tr>
            </thead>
            <tbody id="recipesTbody"></tbody>
          </table>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Add Recipe Item</h2>
        </div>
        <div class="card" style="padding: 20px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; align-items: end;">
            <div class="form-group">
              <label>Product</label>
              <select id="recipeProduct" onchange="recipesModule.loadVersions()">
                <option value="">Select product</option>
                ${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Version</label>
              <select id="recipeVersion">
                <option value="">Select version</option>
              </select>
            </div>
            <div class="form-group">
              <label>Batch Yield</label>
              <input type="number" id="recipeBatchYield" step="0.01" min="0.01" placeholder="1.00">
            </div>
            <div class="form-group">
              <label>Batch Yield Unit</label>
              <input type="text" id="recipeBatchYieldUnit" placeholder="e.g. whole cake">
            </div>
            <div class="form-group">
              <label>Ingredient</label>
              <select id="recipeIngredient">
                <option value="">Select ingredient</option>
                ${ingredients.map(i => `<option value="${i.id}">${i.name} (${i.unit})</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Quantity Needed</label>
              <input type="number" id="recipeQty" step="0.01" min="0.01" placeholder="0.00">
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-primary" onclick="recipesModule.addRecipeItem()">Add to Recipe</button>
            </div>
          </div>
        </div>
      </div>
    `;
    this.renderRecipeList();
  },

  loadVersions() {
    const productId = document.getElementById('recipeProduct').value;
    const versionSelect = document.getElementById('recipeVersion');
    if (!productId) {
      versionSelect.innerHTML = '<option value="">Select version</option>';
      return;
    }
    const versions = query("SELECT * FROM product_versions WHERE product_id = ? AND active = 1 ORDER BY name ASC", [productId]);
    versionSelect.innerHTML = '<option value="">Select version</option>' +
      versions.map(v => `<option value="${v.id}">${v.name} (₱${Number(v.price_php).toLocaleString('en-PH', {minimumFractionDigits: 2})})</option>`).join('');
  },

  renderRecipeList() {
    const recipes = query(`
      SELECT ri.*, p.name as product_name, v.name as version_name, i.name as ingredient_name, i.unit, i.cost_per_unit_php
      FROM recipe_items ri
      JOIN products p ON ri.product_id = p.id
      LEFT JOIN product_versions v ON ri.version_id = v.id
      JOIN ingredients i ON ri.ingredient_id = i.id
      ORDER BY p.name, i.name
    `);
    const tbody = document.getElementById('recipesTbody');
    if (!tbody) return;
    tbody.innerHTML = recipes.map(r => {
      const costContribution = Number(r.qty_needed) * Number(r.cost_per_unit_php);
      const versionLabel = r.version_name ? ` / ${r.version_name}` : ' (whole product)';
      const yieldDisplay = r.batch_yield && r.batch_yield_unit
        ? `${Number(r.batch_yield).toFixed(2)} ${r.batch_yield_unit}`
        : '—';
      return `
        <tr>
          <td><strong>${r.product_name}</strong>${versionLabel}</td>
          <td>${yieldDisplay}</td>
          <td>${r.ingredient_name}</td>
          <td>${Number(r.qty_needed).toFixed(2)}</td>
          <td>${r.unit}</td>
          <td>₱${costContribution.toLocaleString('en-PH', {minimumFractionDigits: 2})}</td>
          <td>
            <button class="btn btn-outline small" onclick="recipesModule.deleteRecipeItem('${r.id}')" style="padding: 4px 8px;">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
  },

  addRecipeItem() {
    const productId = document.getElementById('recipeProduct').value;
    const versionId = document.getElementById('recipeVersion').value || null;
    const ingredientId = document.getElementById('recipeIngredient').value;
    const batchYield = parseFloat(document.getElementById('recipeBatchYield').value);
    const batchYieldUnit = document.getElementById('recipeBatchYieldUnit').value.trim();
    const qty = parseFloat(document.getElementById('recipeQty').value);

    if (!productId || !versionId) {
      alert('Please select product and version');
      return;
    }
    if (!ingredientId) {
      alert('Please select an ingredient');
      return;
    }
    if (!batchYield || batchYield <= 0) {
      alert('Batch yield must be a positive number');
      return;
    }
    if (!batchYieldUnit) {
      alert('Please enter a batch yield unit (e.g. whole cake, pieces)');
      return;
    }
    if (!qty || qty <= 0) {
      alert('Quantity must be a positive number');
      return;
    }

    const id = generateId();
    run("INSERT INTO recipe_items(id, product_id, version_id, ingredient_id, qty_needed, batch_yield, batch_yield_unit) VALUES (?,?,?,?,?,?,?)",
      [id, productId, versionId, ingredientId, qty, batchYield, batchYieldUnit]);
    document.getElementById('recipeBatchYield').value = '';
    document.getElementById('recipeBatchYieldUnit').value = '';
    document.getElementById('recipeQty').value = '';
    this.renderRecipeList();
  },

  async deleteRecipeItem(id) {
    if (!confirm('Remove this recipe item?')) return;
    run("DELETE FROM recipe_items WHERE id = ?", [id]);
    this.renderRecipeList();
  }
};

window.registerModule('recipes', recipesModule);