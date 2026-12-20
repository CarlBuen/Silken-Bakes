// Silken Bakes - Products Module
import { query, run, generateId } from './db.js';

const productsModule = {
  currentProductId: null,
  cropImageData: null,
  currentVersionId: null,

  async render(container) {
    const products = query("SELECT * FROM products ORDER BY name ASC");
    const categories = [...new Set(products.map(p => p.category))];
    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>Product Catalog</h2>
          <button class="btn btn-primary" onclick="productsModule.openProductModal()">+ Add Product</button>
        </div>
        <div style="display: flex; gap: 12px; margin-bottom: 16px; flex-wrap: wrap;">
          <input type="text" id="prodSearch" placeholder="Search products…" oninput="productsModule.renderProducts()" style="padding: 8px 12px; border: 1px solid var(--color-line); border-radius: var(--radius-sm); width: 240px;">
          <select id="prodCategoryFilter" onchange="productsModule.renderProducts()" style="padding: 8px 12px; border: 1px solid var(--color-line); border-radius: var(--radius-sm);">
            <option value="">All Categories</option>
            ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
        <div id="productsGrid" class="products-grid"></div>
      </div>
    `;
    this.renderProducts();
  },

  renderProducts() {
    const search = document.getElementById('prodSearch')?.value?.toLowerCase() || '';
    const category = document.getElementById('prodCategoryFilter')?.value || '';
    let products = query("SELECT * FROM products ORDER BY name ASC");
    products = products.filter(p => p.name.toLowerCase().includes(search) && (!category || p.category === category));
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    if (products.length === 0) {
      grid.innerHTML = '<div class="empty-state"><h2>No products found</h2><p>Add your first product to get started.</p></div>';
      return;
    }
    grid.innerHTML = products.map(p => {
      const versions = query("SELECT * FROM product_versions WHERE product_id = ? AND active = 1 ORDER BY name ASC", [p.id]);
      const versionsHtml = versions.length
        ? versions.map(v => `
          <div style="font-size: 12px; color: var(--color-ink-muted); margin: 2px 0;">
            • ${v.name}: ₱${Number(v.price_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}
            <button class="btn btn-outline small" onclick="productsModule.editVersion('${v.id}')" style="padding: 2px 6px; font-size: 11px; margin-left: 6px;">Edit</button>
            <button class="btn btn-outline small" onclick="productsModule.deleteVersion('${v.id}')" style="padding: 2px 6px; font-size: 11px; margin-left: 4px;">Del</button>
          </div>
        `).join('')
        : '<div style="font-size: 12px; color: var(--color-ink-muted); margin: 2px 0;">• No versions yet — add one to set per-version pricing</div>';
      return `
        <div class="card product-card" style="padding: 16px; display: flex; gap: 16px; align-items: flex-start;">
          <div style="width: 70px; height: 70px; border-radius: var(--radius-md); border: 1px solid var(--color-line); background: var(--color-canvas); flex: 0 0 auto; overflow: hidden; display: flex; align-items: center; justify-content: center;">
            ${p.image_base64 ? `<img src="${p.image_base64}" style="width: 100%; height: 100%; object-fit: cover;">` : `<div class="photo-placeholder">No Image</div>`}
          </div>
          <div style="flex: 1;">
            <div style="font-weight: 600; color: var(--color-ink);">${p.name}</div>
            <div style="font-size: 12px; color: var(--color-ink-muted);">${p.category} • SKU: ${p.sku || '—'}</div>
            <div style="font-family: var(--font-serif); font-size: 16px; font-weight: 600; color: var(--color-deep-berry); margin-top: 4px;">₱${Number(p.price_php).toLocaleString('en-PH', {minimumFractionDigits: 2})}</div>
            <div style="margin-top: 8px; font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--color-ink-muted);">Versions</div>
            <div style="margin-top: 4px;">${versionsHtml}</div>
            <button type="button" class="btn btn-outline small" onclick="productsModule.openVersionModal(null, '${p.id}')" style="margin-top: 6px; padding: 4px 10px; font-size: 11px;">+ Add Version</button>
          </div>
          <div style="display: flex; gap: 8px; flex-direction: column;">
            <span class="badge badge-${p.active ? 'success' : 'error'}">${p.active ? 'Active' : 'Inactive'}</span>
            <button class="btn btn-outline small" onclick="productsModule.editProduct('${p.id}')" style="padding: 6px 10px;">Edit</button>
            <button class="btn btn-outline small" onclick="productsModule.deleteProduct('${p.id}')" style="padding: 6px 10px;">Delete</button>
          </div>
        </div>
      `;
    }).join('');
  },

  openProductModal(id = null) {
    this.currentProductId = id;
    this.createProductModal();
    const product = id ? query("SELECT * FROM products WHERE id = ?", [id])[0] : null;
    document.getElementById('productModalId').value = id || '';
    document.getElementById('productName').value = product?.name || '';
    document.getElementById('productCategory').value = product?.category || 'Cakes';
    document.getElementById('productPrice').value = product?.price_php || '';
    document.getElementById('productSKU').value = product?.sku || '';
    document.getElementById('productActive').checked = product?.active !== 0;
    document.getElementById('productPhotoPreview').innerHTML = product?.image_base64
      ? `<img src="${product.image_base64}" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-md);">`
      : '<div class="photo-placeholder">No photo</div>';
    document.getElementById('productModalTitle').textContent = id ? 'Edit Product' : 'Add Product';
    const modal = document.getElementById('productModal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'false');
      modal.style.display = 'flex';
    }
  },

  createProductModal() {
    modal.id = 'productModal';
    modal.className = 'modal backdrop';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal-overlay" onclick="productsModule.closeProductModal()"></div>
      <div class="modal-box" style="max-width: 560px;" onclick="event.stopPropagation();">
        <div class="modal-header">
          <h3 id="productModalTitle">Add Product</h3>
          <button class="btn-close" onclick="productsModule.closeProductModal()">&times;</button>
        </div>
        <div class="modal-content-area">
          <form id="productForm" onsubmit="productsModule.saveProduct(event)">
            <input type="hidden" id="productModalId">
            <div class="form-group">
              <label>Product Name</label>
              <input type="text" id="productName" required placeholder="e.g. Chocolate Cake">
            </div>
            <div class="form-group">
              <label>Category</label>
              <select id="productCategory">
                <option>Cakes</option><option>Cupcakes</option><option>Breads</option>
                <option>Cookies</option><option>Pastries</option>
              </select>
            </div>
            <div class="form-group">
              <label>Price (₱)</label>
              <input type="number" id="productPrice" step="0.01" min="0" required placeholder="0.00">
            </div>
            <div class="form-group">
              <label>SKU / Code</label>
              <input type="text" id="productSKU" placeholder="e.g. CHOC-001">
            </div>
            <div class="form-group" style="display: flex; align-items: center; gap: 12px;">
              <input type="checkbox" id="productActive" checked>
              <label style="margin: 0; cursor: pointer;">Active</label>
            </div>
            <div class="form-group" style="margin-top: 16px;">
              <label>Product Photo</label>
              <div style="display: flex; gap: 12px; align-items: center;">
                <div class="photo-upload" onclick="productsModule.selectPhoto()">
                  <input type="file" id="productPhotoInput" accept="image/*" hidden onchange="productsModule.handlePhotoSelect(event)">
                  <div id="productPhotoPreview">No photo</div>
                </div>
                <button type="button" class="btn btn-outline small" onclick="productsModule.cropPhoto()">Crop/Zoom</button>
              </div>
            </div>
            <div class="form-actions">
              <button type="button" class="btn btn-outline" onclick="productsModule.closeProductModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Product</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
    }
  },

  selectPhoto() {
    document.getElementById('productPhotoInput').click();
  },

  handlePhotoSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = document.getElementById('productPhotoPreview');
      preview.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-md);">`;
      this.cropImageData = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  cropPhoto() {
    if (!this.cropImageData) {
      document.getElementById('productPhotoInput').click();
      return;
    }
    const img = document.getElementById('crop-image');
    img.src = this.cropImageData;
    const modal = document.getElementById('crop-modal');
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
  },

  applyCrop() {
    const canvas = document.createElement('canvas');
    const img = document.getElementById('crop-image');
    const zoom = parseFloat(document.getElementById('crop-zoom').value) || 1;
    const viewport = document.querySelector('.crop-viewport');
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    canvas.width = vw;
    canvas.height = vh;
    const ctx = canvas.getContext('2d');
    const iw = img.naturalWidth * zoom;
    const ih = img.naturalHeight * zoom;
    const ix = (vw - iw) / 2;
    const iy = (vh - ih) / 2;
    ctx.drawImage(img, ix, iy, iw, ih);
    const cropped = canvas.toDataURL('image/jpeg', 0.85);
    this.cropImageData = cropped;
    const preview = document.getElementById('productPhotoPreview');
    preview.innerHTML = `<img src="${cropped}" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-md);">`;
    const modal = document.getElementById('crop-modal');
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';
  },

  async saveProduct(event) {
    event.preventDefault();
    const id = document.getElementById('productModalId').value || generateId();
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value) || 0;
    const sku = document.getElementById('productSKU').value.trim();
    const active = document.getElementById('productActive').checked ? 1 : 0;
    const image = this.cropImageData || '';
    if (!name) { alert('Product name is required'); return; }
    const existing = query("SELECT id FROM products WHERE id = ?", [id]);
    if (existing.length) {
      run("UPDATE products SET name=?, category=?, price_php=?, sku=?, active=?, image_base64=? WHERE id=?",
        [name, category, price, sku, active, image, id]);
    } else {
      run("INSERT INTO products(id, name, category, price_php, image_base64, sku, active) VALUES (?,?,?,?,?,?,?)",
        [id, name, category, price, image, sku, active]);
    }
    this.closeProductModal();
    this.cropImageData = null;
    this.render();
  },

  editProduct(id) { this.openProductModal(id); },

  async deleteProduct(id) {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    run("DELETE FROM products WHERE id = ?", [id]);
    this.render();
  },

  // Version management
  openVersionModal(id = null, productId = null) {
    this.currentVersionId = id;
    if (productId) this.currentProductId = productId;
    const version = id ? query("SELECT * FROM product_versions WHERE id = ?", [id])[0] : null;
    this.createVersionModal();
    document.getElementById('versionModalId').value = id || '';
    document.getElementById('versionProductId').value = this.currentProductId || '';
    document.getElementById('versionName').value = version?.name || '';
    document.getElementById('versionPrice').value = version?.price_php || '';
    document.getElementById('versionActive').checked = version?.active !== 0;
    document.getElementById('versionModalTitle').textContent = id ? 'Edit Version' : 'Add Version';
    const modal = document.getElementById('versionModal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'false');
      modal.style.display = 'flex';
    }
  },

  closeVersionModal() {
    const modal = document.getElementById('versionModal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
    }
  },

  createVersionModal() {
    const existing = document.getElementById('versionModal');
    if (existing) existing.remove();
    const modal = document.createElement('div');
    modal.id = 'versionModal';
    modal.className = 'modal backdrop';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal-overlay" onclick="productsModule.closeVersionModal()"></div>
      <div class="modal-box" style="max-width: 520px;" onclick="event.stopPropagation();">
        <div class="modal-header">
          <h3 id="versionModalTitle">Add Version</h3>
          <button class="btn-close" onclick="productsModule.closeVersionModal()">&times;</button>
        </div>
        <div class="modal-content-area">
          <form id="versionForm" onsubmit="productsModule.saveVersion(event)">
            <input type="hidden" id="versionModalId">
            <input type="hidden" id="versionProductId">
            <div class="form-group">
              <label>Version Name (e.g. 8-inch, 10-inch, 6 pcs)</label>
              <input type="text" id="versionName" required placeholder="e.g. 8-inch">
            </div>
            <div class="form-group">
              <label>Price (₱)</label>
              <input type="number" id="versionPrice" step="0.01" min="0" required placeholder="0.00">
            </div>
            <div class="form-group" style="display: flex; align-items: center; gap: 12px;">
              <input type="checkbox" id="versionActive" checked>
              <label style="margin: 0; cursor: pointer;">Active</label>
            </div>
            <div class="form-actions">
              <button type="button" class="btn btn-outline" onclick="productsModule.closeVersionModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Version</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  async saveVersion(event) {
    event.preventDefault();
    const id = document.getElementById('versionModalId').value || generateId();
    const productId = document.getElementById('versionProductId').value;
    const name = document.getElementById('versionName').value.trim();
    const price = parseFloat(document.getElementById('versionPrice').value) || 0;
    const active = document.getElementById('versionActive').checked ? 1 : 0;
    if (!productId) { alert('Product not found'); return; }
    if (!name) { alert('Version name is required'); return; }
    const existing = query("SELECT id FROM product_versions WHERE id = ?", [id]);
    if (existing.length) {
      run("UPDATE product_versions SET name=?, price_php=?, active=? WHERE id=?",
        [name, price, active, id]);
    } else {
      run("INSERT INTO product_versions(id, product_id, name, price_php, active) VALUES (?,?,?,?,?)",
        [id, productId, name, price, active]);
    }
    this.closeVersionModal();
    this.render();
  },

  editVersion(id) { this.openVersionModal(id); },

  async deleteVersion(id) {
    if (!confirm('Delete this version? This cannot be undone.')) return;
    run("DELETE FROM product_versions WHERE id = ?", [id]);
    this.render();
  }
};

window.registerModule('products', productsModule);