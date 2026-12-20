// Silken Bakes - App Controller
import { initDB, query, run, formatPHP } from './db.js';

const MODULES = ['dashboard', 'products', 'ingredients', 'recipes', 'costing', 'orders', 'expenses', 'settings'];
const contentEl = document.getElementById('page-content');
const titleEl = document.getElementById('page-title');
const subtitleEl = document.getElementById('page-subtitle');
const navLinks = document.querySelectorAll('.nav-link');
const toastEl = document.getElementById('toast');

let currentModule = 'dashboard';

function showToast(msg, type = 'info') {
  toastEl.textContent = msg;
  toastEl.className = 'toast show';
  setTimeout(() => { toastEl.classList.remove('show'); }, 3000);
}

function setActiveNav(moduleId) {
  navLinks.forEach(link => {
    const active = link.dataset.module === moduleId;
    link.classList.toggle('active', active);
  });
}

function renderModule(moduleId) {
  currentModule = moduleId;
  setActiveNav(moduleId);

  const labels = {
    dashboard: ['Dashboard', 'Overview of your bakery business'],
    products: ['Products', 'Manage your product catalog'],
    ingredients: ['Ingredients', 'Track ingredient stock and costs'],
    recipes: ['Recipes', 'Link ingredients to products'],
    costing: ['Costing', 'Calculate product costs and pricing'],
    orders: ['Orders', 'Enter and track customer orders'],
    expenses: ['Expenses', 'Track business expenses'],
    settings: ['Settings', 'Business configuration']
  };
  const [t, s] = labels[moduleId] || ['Dashboard', 'Overview'];
  titleEl.textContent = t;
  subtitleEl.textContent = s;

  contentEl.innerHTML = '';

  if (window[moduleId + 'Module'] && typeof window[moduleId + 'Module'].render === 'function') {
    window[moduleId + 'Module'].render(contentEl);
  } else {
    contentEl.innerHTML = `
      <div class="card">
        <h2>${t}</h2>
        <p>${s}</p>
      </div>
    `;
  }
}

async function initApp() {
  try {
    await initDB();
    showToast('Database ready', 'success');
  } catch (e) {
    console.error('DB init failed:', e);
    showToast('Database error', 'error');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const mod = link.dataset.module;
      if (mod && mod !== currentModule) {
        renderModule(mod);
      }
    });
  });

  renderModule('dashboard');
}

window.addEventListener('DOMContentLoaded', initApp);

// Global expose for modules to register themselves
window.registerModule = function(name, mod) {
  window[name + 'Module'] = mod;
};