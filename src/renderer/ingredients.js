// Silken Bakes - Ingredients Module
import { query, run, generateId } from './db.js';

const ingredientsModule = {
  async render(container) {
    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>Ingredients</h2>
          <button class="btn btn-primary" onclick="ingredientsModule.openIngredientModal()">+ Add Ingredient</button>
        </div>
        <div style="margin-bottom: 16px;">
          <input type="text" id="ingSearch" placeholder="Search ingredients…" oninput="ingredientsModule.renderIngredients()" style="padding: 8px 12px; border: 1px solid var(--color-line); border-radius: var(--radius-sm); width: 260px;">
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Name</th><th>Unit</th><th>Cost/Unit (₱)</th><th>Stock</th><th>Min Stock</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody id="ingredientsTbody"></tbody>
          </table>
        </div>
      </div>
    `;
    this.renderIngredients();
  },

  renderIngredients() {
    const search = document.getElementById('ingSearch')?.value?.toLowerCase() || '';
    let ingredients = query("SELECT * FROM ingredients ORDER BY name ASC");
    ingredients = ingredients.filter(i => i.name.toLowerCase().includes(search));
    const tbody = document.getElementById('ingredientsTbody');
    if (!tbody) return;
    tbody.innerHTML = ingredients.map(i => {
      const lowStock = i.stock_qty <= i.min_stock_qty;
      return `
        <tr>
          <td><strong>${i.name}</strong></td>
          <td>${i.unit}</td>
          <td>₱${Number(i.cost_per_unit_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}</td>
          <td>${i.stock_qty} ${i.unit}</td>
          <td>${i.min_stock_qty} ${i.unit}</td>
          <td><span class="badge ${lowStock ? 'badge-error' : 'badge-success'}">${lowStock ? 'LOW STOCK' : 'OK'}</span></td>
          <td>
            <button class="btn btn-outline small" onclick="ingredientsModule.editIngredient('${i.id}')" style="padding: 4px 8px;">Edit</button>
            <button class="btn btn-outline small" onclick="ingredientsModule.deleteIngredient('${i.id}')" style="padding: 4px 8px;">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
  },

  openIngredientModal(id = null) {
    const ingredient = id ? query("SELECT * FROM ingredients WHERE id = ?", [id])[0] : null;
    document.getElementById('ingModalId').value = id || '';
    document.getElementById('ingName').value = ingredient?.name || '';
    document.getElementById('ingUnit').value = ingredient?.unit || 'pcs';
    document.getElementById('ingCost').value = ingredient?.cost_per_unit_php || '';
    document.getElementById('ingStock').value = ingredient?.stock_qty || '';
    document.getElementById('ingMinStock').value = ingredient?.min_stock_qty || '';
    document.getElementById('ingSupplier').value = ingredient?.supplier || '';
    document.getElementById('ingModalTitle').textContent = id ? 'Edit Ingredient' : 'Add Ingredient';
    let modal = document.getElementById('ingredientModal');
    if (!modal) { this.createIngredientModal(); modal = document.getElementById('ingredientModal'); }
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
  }
};

  createIngredientModal() {
    const modal = document.createElement('div');
    modal.id = 'ingredientModal';
    modal.className = 'modal backdrop';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal-overlay" onclick="ingredientsModule.closeIngredientModal()"></div>
      <div class="modal-box" style="max-width: 520px;" onclick="event.stopPropagation();">
        <div class="modal-header">
          <h3 id="ingModalTitle">Add Ingredient</h3>
          <button class="btn-close" onclick="ingredientsModule.closeIngredientModal()">&times;</button>
        </div>
        <div class="modal-content-area">
          <form id="ingredientForm" onsubmit="ingredientsModule.saveIngredient(event)">
            <input type="hidden" id="ingModalId">
            <div class="form-group">
              <label>Ingredient Name</label>
              <input type="text" id="ingName" required placeholder="e.g. Flour">
            </div>
            <div class="form-group">
              <label>Unit</label>
              <select id="ingUnit"><option>kg</option><option>g</option><option>pcs</option><option>ml</option><option>l</option></select>
            </div>
            <div class="form-group">
              <label>Cost per Unit (₱)</label>
              <input type="number" id="ingCost" step="0.01" min="0" required placeholder="0.00">
            </div>
            <div class="form-group">
              <label>Current Stock</label>
              <input type="number" id="ingStock" step="0.01" min="0" required placeholder="0">
            </div>
            <div class="form-group">
              <label>Minimum Stock Alert</label>
              <input type="number" id="ingMinStock" step="0.01" min="0" required placeholder="0">
            </div>
            <div class="form-group">
              <label>Supplier</label>
              <input type="text" id="ingSupplier" placeholder="e.g. Local Supplier">
            </div>
            <div class="form-actions">
              <button type="button" class="btn btn-outline" onclick="ingredientsModule.closeIngredientModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Ingredient</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  closeIngredientModal() {
    const modal = document.getElementById('ingredientModal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
    }
  },

  async saveIngredient(event) {
    event.preventDefault();
    const id = document.getElementById('ingModalId').value || generateId();
    const name = document.getElementById('ingName').value.trim();
    const unit = document.getElementById('ingUnit').value;
    const cost = parseFloat(document.getElementById('ingCost').value) || 0;
    const stock = parseFloat(document.getElementById('ingStock').value) || 0;
    const minStock = parseFloat(document.getElementById('ingMinStock').value) || 0;
    const supplier = document.getElementById('ingSupplier').value.trim();
    if (!name) { alert('Ingredient name is required'); return; }
    const existing = query("SELECT id FROM ingredients WHERE id = ?", [id]);
    if (existing.length) {
      run("UPDATE ingredients SET name=?, unit=?, cost_per_unit_php=?, stock_qty=?, min_stock_qty=?, supplier=? WHERE id=?",
        [name, unit, cost, stock, minStock, supplier, id]);
    } else {
      run("INSERT INTO ingredients(id, name, unit, cost_per_unit_php, stock_qty, min_stock_qty, supplier) VALUES (?,?,?,?,?,?,?)",
        [id, name, unit, cost, stock, minStock, supplier]);
    }
    this.closeIngredientModal();
    this.render();
  },

  editIngredient(id) { this.openIngredientModal(id); },

  async deleteIngredient(id) {
    if (!confirm('Delete this ingredient? This cannot be undone.')) return;
    run("DELETE FROM ingredients WHERE id = ?", [id]);
    this.render();
  }
};

window.registerModule('ingredients', ingredientsModule);