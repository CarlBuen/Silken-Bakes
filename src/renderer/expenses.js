// Silken Bakes - Expenses Module
import { query, run, generateId } from './db.js';

const expensesModule = {
  async render(container) {
    const today = new Date().toISOString().split('T')[0];
    const expenses = query("SELECT * FROM expenses ORDER BY date DESC");
    const todayTotal = query("SELECT COALESCE(SUM(amount_php), 0) as total FROM expenses WHERE date = ?", [today])[0].total || 0;
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    const weekTotal = query("SELECT COALESCE(SUM(amount_php), 0) as total FROM expenses WHERE date >= ?", [weekStart.toISOString().split('T')[0]])[0].total || 0;
    const allTotal = query("SELECT COALESCE(SUM(amount_php), 0) as total FROM expenses")[0].total || 0;
    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>Expenses</h2>
          <button class="btn btn-primary" onclick="expensesModule.openExpenseModal()">+ Add Expense</button>
        </div>
        <div style="display: flex; gap: 16px; margin-bottom: 20px;">
          <div class="card" style="padding: 16px; flex: 1;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">Today</div>
            <div style="font-family: var(--font-serif); font-size: 20px; font-weight: 600; color: var(--color-ink);">₱${todayTotal.toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
          </div>
          <div class="card" style="padding: 16px; flex: 1;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">This Week</div>
            <div style="font-family: var(--font-serif); font-size: 20px; font-weight: 600; color: var(--color-ink);">₱${weekTotal.toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
          </div>
          <div class="card" style="padding: 16px; flex: 1;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ink-muted); margin-bottom: 8px;">All Time</div>
            <div style="font-family: var(--font-serif); font-size: 20px; font-weight: 600; color: var(--color-ink);">₱${allTotal.toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Date</th><th>Category</th><th>Amount (₱)</th><th>Description</th><th>Actions</th></tr>
            </thead>
            <tbody id="expensesTbody"></tbody>
          </table>
        </div>
      </div>
    `;
    this.renderExpenses();
  },

  renderExpenses() {
    const tbody = document.getElementById('expensesTbody');
    if (!tbody) return;
    const expenses = query("SELECT * FROM expenses ORDER BY date DESC");
    tbody.innerHTML = expenses.map(e => `
      <tr>
        <td>${new Date(e.date).toLocaleDateString('en-PH')}</td>
        <td>${e.category}</td>
        <td>₱${Number(e.amount_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}</td>
        <td>${e.description}</td>
        <td>
          <button class="btn btn-outline small" onclick="expensesModule.deleteExpense('${e.id}')" style="padding: 4px 8px;">Delete</button>
        </td>
      </tr>
    `).join('');
  }
};

  openExpenseModal(id = null) {
    const expense = id ? query("SELECT * FROM expenses WHERE id = ?", [id])[0] : null;
    document.getElementById('expModalId').value = id || '';
    document.getElementById('expCategory').value = expense?.category || 'Supplies';
    document.getElementById('expAmount').value = expense?.amount_php || '';
    document.getElementById('expDescription').value = expense?.description || '';
    document.getElementById('expDate').value = expense?.date || new Date().toISOString().split('T')[0];
    document.getElementById('expModalTitle').textContent = id ? 'Edit Expense' : 'Add Expense';
    let modal = document.getElementById('expenseModal');
    if (!modal) { this.createExpenseModal(); modal = document.getElementById('expenseModal'); }
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
  },

  createExpenseModal() {
    const modal = document.createElement('div');
    modal.id = 'expenseModal';
    modal.className = 'modal backdrop';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal-overlay" onclick="expensesModule.closeExpenseModal()"></div>
      <div class="modal-box" style="max-width: 520px;" onclick="event.stopPropagation();">
        <div class="modal-header">
          <h3 id="expModalTitle">Add Expense</h3>
          <button class="btn-close" onclick="expensesModule.closeExpenseModal()">&times;</button>
        </div>
        <div class="modal-content-area">
          <form id="expenseForm" onsubmit="expensesModule.saveExpense(event)">
            <input type="hidden" id="expModalId">
            <div class="form-group">
              <label>Category</label>
              <select id="expCategory"><option>Supplies</option><option>Electricity</option><option>Rent</option><option>Packaging</option><option>Transport</option><option>Other</option></select>
            </div>
            <div class="form-group">
              <label>Amount (₱)</label>
              <input type="number" id="expAmount" step="0.01" min="0" required placeholder="0.00">
            </div>
            <div class="form-group">
              <label>Description</label>
              <input type="text" id="expDescription" placeholder="e.g. Electricity bill">
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" id="expDate" required>
            </div>
            <div class="form-actions">
              <button type="button" class="btn btn-outline" onclick="expensesModule.closeExpenseModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Expense</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  closeExpenseModal() {
    const modal = document.getElementById('expenseModal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
    }
  },

  async saveExpense(event) {
    event.preventDefault();
    const id = document.getElementById('expModalId').value || generateId();
    const category = document.getElementById('expCategory').value;
    const amount = parseFloat(document.getElementById('expAmount').value) || 0;
    const description = document.getElementById('expDescription').value.trim();
    const date = document.getElementById('expDate').value;
    if (!category || !amount || !date) { alert('Please fill all required fields'); return; }
    const existing = query("SELECT id FROM expenses WHERE id = ?", [id]);
    if (existing.length) {
      run("UPDATE expenses SET category=?, amount_php=?, description=?, date=? WHERE id=?",
        [category, amount, description, date, id]);
    } else {
      run("INSERT INTO expenses(id, category, amount_php, description, date) VALUES (?,?,?,?,?)",
        [id, category, amount, description, date]);
    }
    this.closeExpenseModal();
    this.render();
  },

  async deleteExpense(id) {
    if (!confirm('Delete this expense?')) return;
    run("DELETE FROM expenses WHERE id = ?", [id]);
    this.render();
  }
};

window.registerModule('expenses', expensesModule);