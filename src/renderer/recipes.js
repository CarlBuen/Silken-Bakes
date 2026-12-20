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
          <p style="font-size: 12px; color: var(--color-ink-muted); margin-top: 4px;">Link ingredients to products with quantities per unit.</p>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Product</th><th>Ingredient</th><th>Qty per Unit</th><th>Unit</th><th>Cost/Unit (₱)</th><th>Actions</th></tr>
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
              <select id="recipeProduct">
                <option value="">Select product</option>
                ${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
              </select>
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
              <input type="number" id="recipeQty" step="0.01" min="0" placeholder="0.00">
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

  renderRecipeList() {
    const recipes = query(`
      SELECT ri.*, p.name as product_name, i.name as ingredient_name, i.unit, i.cost_per_unit_php
      FROM recipe_items ri
      JOIN products p ON ri.product_id = p.id
      JOIN ingredients i ON ri.ingredient_id = i.id
      ORDER BY p.name, i.name
    `);
    const tbody = document.getElementById('recipesTbody');
    if (!tbody) return;
    tbody.innerHTML = recipes.map(r => {
      const costContribution = Number(r.qty_needed) * Number(r.cost_per_unit_php);
      return `
        <tr>
          <td><strong>${r.product_name}</strong></td>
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

  async addRecipeItem() {
    const productId = document.getElementById('recipeProduct').value;
    const ingredientId = document.getElementById('recipeIngredient').value;
    const qty = parseFloat(document.getElementById('recipeQty').value);
    if (!productId || !ingredientId || !qty) {
      alert('Please fill all fields');
      return;
    }
    const id = generateId();
    run("INSERT INTO recipe_items(id, product_id, ingredient_id, qty_needed) VALUES (?,?,?,?)",
      [id, productId, ingredientId, qty]);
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