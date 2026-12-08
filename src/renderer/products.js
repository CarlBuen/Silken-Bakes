(() => {
  const imageTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);
  const maxProductImageBytes = 2 * 1024 * 1024;
  const cropWidth = 900;
  const cropHeight = 600;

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

  function createIcon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    svg.classList.add('icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', `#icon-${name}`);
    svg.append(use);
    return svg;
  }

  function formatDate(value) {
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

  function formatMoney(cents) {
    if (cents === null || cents === undefined) {
      return '—';
    }
    const value = BigInt(cents);
    const absolute = value < 0n ? -value : value;
    const whole = absolute / 100n;
    const fraction = (absolute % 100n).toString().padStart(2, '0');
    const formattedWhole = new Intl.NumberFormat('en-PH', {
      maximumFractionDigits: 0
    }).format(whole);
    return `${value < 0n ? '−' : ''}₱${formattedWhole}.${fraction}`;
  }

  function createStatus(status) {
    return createElement(
      'span',
      `status-pill ${status === 'active' ? 'status-pill-active' : 'status-pill-archived'}`,
      status === 'active' ? 'Active' : 'Archived'
    );
  }

  function createImagePlaceholder() {
    const placeholder = createElement('div', 'product-image-placeholder');
    placeholder.append(createIcon('cake'));
    return placeholder;
  }

  function createProductImage(product, className) {
    const frame = createElement('div', `product-image-frame ${className || ''}`.trim());
    if (product.hasImage) {
      const image = createElement('img', 'product-image');
      image.alt = `${product.name} product image`;
      image.dataset.productImageId = String(product.id);
      frame.append(image);
    } else {
      frame.append(createImagePlaceholder());
    }
    return frame;
  }

  function createActionButton(action, label, icon, id) {
    const button = createElement('button', 'table-action');
    button.type = 'button';
    button.dataset.action = action;
    button.dataset.id = String(id);
    button.title = label;
    button.setAttribute('aria-label', label);
    button.append(createIcon(icon));
    return button;
  }

  function mount(container) {
    container.innerHTML = `
      <div class="product-module">
        <p id="product-message" class="product-message" role="alert" hidden></p>
        <div id="product-content"></div>
      </div>

      <dialog id="product-form-dialog" class="product-dialog" aria-labelledby="product-form-title">
        <form id="product-form">
          <div class="dialog-heading">
            <div>
              <p class="eyebrow">PRODUCT DETAILS</p>
              <h2 id="product-form-title">Add product</h2>
            </div>
            <button class="icon-button" type="button" data-close-product-form aria-label="Close dialog">
              <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
            </button>
          </div>
          <input name="id" type="hidden" />
          <div class="product-form-grid">
            <label class="form-field">
              <span>Product name <b>Required</b></span>
              <input name="name" type="text" maxlength="120" autocomplete="off" required />
            </label>
            <label class="form-field">
              <span>Category <b>Required</b></span>
              <input name="category" type="text" maxlength="60" list="product-categories-list" autocomplete="off" required />
              <datalist id="product-categories-list"></datalist>
            </label>
            <label class="form-field product-form-wide">
              <span>Description <em>Optional</em></span>
              <textarea name="description" rows="3" maxlength="2000"></textarea>
            </label>
            <div class="product-image-field product-form-wide">
              <span class="product-field-label">Product image <em>Optional · drag and zoom after selecting · PNG, JPEG, or WebP, up to 2 MB</em></span>
              <div id="product-image-editor" class="product-image-editor" hidden>
                <div class="product-image-crop-frame">
                  <canvas
                    id="product-image-crop-canvas"
                    width="900"
                    height="600"
                    tabindex="0"
                    role="img"
                    aria-label="Product image crop preview. Drag to reposition or use arrow keys."
                  ></canvas>
                  <span class="product-image-crop-hint">Drag the image to reposition it</span>
                </div>
                <div class="product-image-crop-controls">
                  <label class="product-image-zoom-control">
                    <span>Zoom <output id="product-image-zoom-value">100%</output></span>
                    <input name="imageZoom" type="range" min="1" max="3" step="0.05" value="1" />
                  </label>
                  <button class="button button-secondary" type="button" data-center-product-image>
                    Center image
                  </button>
                </div>
              </div>
              <label class="button button-secondary product-image-picker">
                Choose image
                <input name="imageFile" type="file" accept="image/png,image/jpeg,image/webp" />
              </label>
              <label id="remove-product-image-label" class="product-remove-image" hidden>
                <input name="removeImage" type="checkbox" />
                Remove current image
              </label>
            </div>
            <label class="form-field product-form-wide">
              <span>Internal notes <em>Optional</em></span>
              <textarea name="notes" rows="3" maxlength="2000"></textarea>
            </label>
          </div>
          <p id="product-form-error" class="form-error" role="alert" hidden></p>
          <div class="dialog-actions">
            <button class="button button-secondary" type="button" data-close-product-form>Cancel</button>
            <button class="button button-primary" type="submit">Save product</button>
          </div>
        </form>
      </dialog>

      <dialog id="product-version-dialog" class="product-dialog" aria-labelledby="product-version-title">
        <form id="product-version-form">
          <div class="dialog-heading">
            <div>
              <p id="product-version-eyebrow" class="eyebrow">PRODUCT VERSION</p>
              <h2 id="product-version-title">Add version</h2>
            </div>
            <button class="icon-button" type="button" data-close-version-form aria-label="Close dialog">
              <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
            </button>
          </div>
          <input name="id" type="hidden" />
          <div class="product-form-grid">
            <label class="form-field">
              <span>Version name <b>Required</b></span>
              <input name="name" type="text" maxlength="120" autocomplete="off" required />
            </label>
            <label class="form-field">
              <span>Size or variation description <em>Optional</em></span>
              <input name="sizeDescription" type="text" maxlength="160" />
            </label>
            <label class="form-field">
              <span>Diameter or physical size <em>Optional</em></span>
              <input name="diameter" type="text" maxlength="80" placeholder="For example, 8 inches" />
            </label>
            <label class="form-field">
              <span>Servings <em>Optional</em></span>
              <input name="servings" type="number" min="1" step="1" inputmode="numeric" />
            </label>
            <label class="form-field product-form-wide">
              <span>Packaging description <em>Optional</em></span>
              <input name="packagingDescription" type="text" maxlength="500" />
            </label>
            <label class="form-field product-form-wide">
              <span>Version notes <em>Optional</em></span>
              <textarea name="notes" rows="3" maxlength="2000"></textarea>
            </label>
          </div>
          <p id="product-version-copy-note" class="product-version-copy-note" hidden>
            Descriptive details are copied from the original version. Choose a new name for this independent version.
          </p>
          <p id="product-version-error" class="form-error" role="alert" hidden></p>
          <div class="dialog-actions">
            <button class="button button-secondary" type="button" data-close-version-form>Cancel</button>
            <button class="button button-primary" type="submit">Save version</button>
          </div>
        </form>
      </dialog>
    `;

    const workspace = container.querySelector('.product-module');
    const content = container.querySelector('#product-content');
    const message = container.querySelector('#product-message');
    const productDialog = container.querySelector('#product-form-dialog');
    const productForm = container.querySelector('#product-form');
    const productFormError = container.querySelector('#product-form-error');
    const imageEditor = productForm.querySelector('#product-image-editor');
    const imageCanvas = productForm.querySelector('#product-image-crop-canvas');
    const imageContext = imageCanvas.getContext('2d');
    const imageZoomInput = productForm.elements.imageZoom;
    const imageZoomValue = productForm.querySelector('#product-image-zoom-value');
    const versionDialog = container.querySelector('#product-version-dialog');
    const versionForm = container.querySelector('#product-version-form');
    const versionFormError = container.querySelector('#product-version-error');
    const filters = {
      search: '',
      category: '',
      status: 'active',
      sortBy: 'name',
      sortDirection: 'asc'
    };
    let viewMode = 'grid';
    let products = [];
    let categories = [];
    let currentProduct = null;
    let searchTimer = null;
    let pendingImageDataUrl = null;
    let currentProductImageDataUrl = null;
    let imageReadPending = false;
    let cropImage = null;
    let cropMimeType = 'image/png';
    let cropZoom = 1;
    let cropOffsetX = 0;
    let cropOffsetY = 0;
    let cropDirty = false;
    let cropLoadRequest = 0;
    let imageSelectionRequest = 0;
    let cropPointer = null;
    let catalogRequest = 0;
    let detailsRequest = 0;

    function showMessage(text) {
      message.textContent = text;
      message.hidden = !text;
    }

    function showProductFormError(text) {
      productFormError.textContent = text;
      productFormError.hidden = !text;
    }

    function showVersionFormError(text) {
      versionFormError.textContent = text;
      versionFormError.hidden = !text;
    }

    function createSummaryCard(label, value, caption) {
      const card = createElement('article', 'summary-card product-summary-card');
      const summaryValue = createElement('strong', 'summary-value', String(value));
      card.append(
        createElement('span', 'summary-label', label),
        summaryValue,
        createElement('span', 'summary-caption', caption)
      );
      summaryValue.dataset.productSummaryValue = label;
      return card;
    }

    function updateCategoryOptions() {
      const categoryFilter = content.querySelector('#product-category-filter');
      if (categoryFilter) {
        const selected = filters.category;
        categoryFilter.replaceChildren(
          new Option('All categories', ''),
          ...categories.map((category) => new Option(category, category))
        );
        categoryFilter.value = selected;
      }

      const datalist = productForm.querySelector('#product-categories-list');
      datalist.replaceChildren(...categories.map((category) => new Option(category, category)));
    }

    function renderCatalogItems() {
      const grid = content.querySelector('#product-grid');
      const tableBody = content.querySelector('#product-table-body');
      const tableScroll = content.querySelector('#product-table-scroll');
      const emptyState = content.querySelector('#product-empty-state');
      if (!grid || !tableBody || !tableScroll || !emptyState) {
        return;
      }

      grid.hidden = viewMode !== 'grid';
      tableScroll.hidden = viewMode !== 'list';
      grid.replaceChildren();
      tableBody.replaceChildren();
      emptyState.hidden = products.length > 0;
      emptyState.textContent = filters.search || filters.category || filters.status !== 'active'
        ? 'No products match these filters.'
        : 'No products yet. Add a product to begin your catalog.';

      products.forEach((product) => {
        grid.append(createProductCard(product));
        tableBody.append(createProductRow(product));
      });

      content.querySelectorAll('[data-sort-heading]').forEach((heading) => {
        const isCurrent = heading.dataset.sortHeading === filters.sortBy;
        heading.setAttribute(
          'aria-sort',
          isCurrent ? (filters.sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'
        );
      });

      content.querySelectorAll('button[data-sort]').forEach((button) => {
        const isCurrent = button.dataset.sort === filters.sortBy;
        button.textContent = `${button.textContent.replace(/[↑↓]$/, '').trim()}${isCurrent
          ? (filters.sortDirection === 'asc' ? ' ↑' : ' ↓')
          : ''}`;
      });

      loadProductImages();
    }

    function createProductCard(product) {
      const card = createElement('article', 'product-card');
      card.append(createProductImage(product));

      const body = createElement('div', 'product-card-body');
      const topLine = createElement('div', 'product-card-topline');
      topLine.append(
        createElement('span', 'product-category-label', product.category),
        createStatus(product.status)
      );
      const title = createElement('h2', 'product-card-title');
      const titleButton = createElement('button', 'product-title-button', product.name);
      titleButton.type = 'button';
      titleButton.dataset.action = 'details';
      titleButton.dataset.id = String(product.id);
      title.append(titleButton);

      const footer = createElement('div', 'product-card-footer');
      const versionLabel = createElement(
        'span',
        'product-version-count',
        `${product.versionCount} ${product.versionCount === 1 ? 'version' : 'versions'}`
      );
      const actions = createElement('div', 'product-card-actions');
      actions.append(
        createActionButton('edit-product', 'Edit product', 'edit', product.id),
        createActionButton(
          product.status === 'active' ? 'archive-product' : 'restore-product',
          product.status === 'active' ? 'Archive product' : 'Restore product',
          product.status === 'active' ? 'archive' : 'restore',
          product.id
        )
      );
      footer.append(versionLabel, actions);
      body.append(topLine, title, footer);
      card.append(body);
      return card;
    }

    function createProductRow(product) {
      const row = document.createElement('tr');
      const nameCell = createElement('td', 'product-name-cell');
      const nameButton = createElement('button', 'product-title-button', product.name);
      nameButton.type = 'button';
      nameButton.dataset.action = 'details';
      nameButton.dataset.id = String(product.id);
      nameCell.append(nameButton);

      const category = createElement('td', '', product.category);
      const versionCount = createElement('td', 'numeric-cell', String(product.versionCount));
      const created = createElement('td', '', formatDate(product.createdAt));
      const updated = createElement('td', '', formatDate(product.updatedAt));
      const status = document.createElement('td');
      status.append(createStatus(product.status));
      const actions = createElement('td', 'product-table-actions');
      actions.append(
        createActionButton('details', 'View product details', 'chevron', product.id),
        createActionButton('edit-product', 'Edit product', 'edit', product.id),
        createActionButton(
          product.status === 'active' ? 'archive-product' : 'restore-product',
          product.status === 'active' ? 'Archive product' : 'Restore product',
          product.status === 'active' ? 'archive' : 'restore',
          product.id
        )
      );
      row.append(nameCell, category, versionCount, created, updated, status, actions);
      return row;
    }

    async function loadProductImages() {
      const images = [...content.querySelectorAll('img[data-product-image-id]')];
      await Promise.all(images.map(async (image) => {
        try {
          const imageDataUrl = await window.businessManager.getProductImage(
            Number(image.dataset.productImageId)
          );
          if (!image.isConnected || !content.isConnected) {
            return;
          }
          if (!imageDataUrl) {
            throw new Error('The saved product image is unavailable.');
          }
          image.src = imageDataUrl;
        } catch (error) {
          console.error('Unable to load a product image:', error);
          if (image.isConnected) {
            image.replaceWith(createImagePlaceholder());
          }
        }
      }));
    }

    async function loadCatalog() {
      const requestNumber = ++catalogRequest;
      detailsRequest += 1;
      showMessage('');
      try {
        const [items, summary, categoryList] = await Promise.all([
          window.businessManager.listProducts({ ...filters }),
          window.businessManager.getProductSummary(),
          window.businessManager.getProductCategories()
        ]);
        if (!workspace.isConnected || requestNumber !== catalogRequest) {
          return;
        }

        products = items;
        categories = categoryList;
        renderCatalog(summary);
      } catch (error) {
        if (workspace.isConnected && requestNumber === catalogRequest) {
          showMessage(`Unable to load products: ${error.message}`);
        }
      }
    }

    function renderCatalog(summary) {
      if (!content.querySelector('.product-list-panel')) {
        content.innerHTML = `
        <section class="page-heading products-heading">
          <div>
            <p class="eyebrow">PRODUCT CATALOG</p>
            <h1>Products</h1>
            <p class="page-description">Manage your product lines, sizes, and variations.</p>
          </div>
          <div class="products-heading-actions">
            <button class="button button-secondary" type="button" data-action="open-recipes">Recipes</button>
            <button class="button button-secondary" type="button" data-action="manage-categories">Manage categories</button>
            <button class="button button-primary" type="button" data-action="add-product">
              <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
              <span>Add product</span>
            </button>
          </div>
        </section>
        <section class="product-summary" aria-label="Product summary"></section>
        <section class="product-list-panel" aria-label="Product catalog">
          <div class="product-list-toolbar">
            <label class="search-control">
              <svg class="icon" aria-hidden="true"><use href="#icon-search"></use></svg>
              <span class="visually-hidden">Search products</span>
              <input id="product-search" type="search" placeholder="Search products or descriptions" />
            </label>
            <label class="filter-control">
              <span>Category</span>
              <select id="product-category-filter"><option value="">All categories</option></select>
            </label>
            <label class="filter-control">
              <span>Status</span>
              <select id="product-status-filter">
                <option value="active">Active</option>
                <option value="archived">Archived</option>
                <option value="all">All statuses</option>
              </select>
            </label>
            <div class="product-view-toggle" role="group" aria-label="Product display">
              <button type="button" data-view="grid" aria-pressed="${viewMode === 'grid'}" aria-label="Grid view">
                <svg class="icon" aria-hidden="true"><use href="#icon-grid"></use></svg>
              </button>
              <button type="button" data-view="list" aria-pressed="${viewMode === 'list'}" aria-label="List view">
                <svg class="icon" aria-hidden="true"><use href="#icon-clipboard"></use></svg>
              </button>
            </div>
          </div>
          <div id="product-grid" class="product-grid"></div>
          <div id="product-table-scroll" class="product-table-scroll" hidden>
            <table id="product-table" class="product-table">
              <thead>
                <tr>
                  <th scope="col" data-sort-heading="name"><button type="button" data-sort="name">Product</button></th>
                  <th scope="col" data-sort-heading="category"><button type="button" data-sort="category">Category</button></th>
                  <th scope="col" data-sort-heading="versionCount"><button type="button" data-sort="versionCount">Versions</button></th>
                  <th scope="col" data-sort-heading="createdAt"><button type="button" data-sort="createdAt">Date created</button></th>
                  <th scope="col" data-sort-heading="updatedAt"><button type="button" data-sort="updatedAt">Last updated</button></th>
                  <th scope="col" data-sort-heading="status"><button type="button" data-sort="status">Status</button></th>
                  <th scope="col" class="product-actions-heading">Actions</th>
                </tr>
              </thead>
              <tbody id="product-table-body"></tbody>
            </table>
          </div>
          <div id="product-empty-state" class="product-empty-state" hidden></div>
        </section>
      `;

        const summaryCards = content.querySelector('.product-summary');
        summaryCards.append(
          createSummaryCard('ACTIVE PRODUCTS', summary.activeCount, 'Available in your catalog'),
          createSummaryCard('PRODUCT VERSIONS', summary.versionCount, 'Sizes and variations across products'),
          createSummaryCard('ARCHIVED PRODUCTS', summary.archivedCount, 'Retained for future reference'),
          createSummaryCard('CATEGORIES', summary.categoryCount, 'Categories in your product catalog')
        );
      } else {
        const values = {
          'ACTIVE PRODUCTS': summary.activeCount,
          'PRODUCT VERSIONS': summary.versionCount,
          'ARCHIVED PRODUCTS': summary.archivedCount,
          CATEGORIES: summary.categoryCount
        };
        Object.entries(values).forEach(([label, value]) => {
          const element = content.querySelector(`[data-product-summary-value="${label}"]`);
          element.textContent = String(value);
        });
      }

      const search = content.querySelector('#product-search');
      if (search.value !== filters.search) {
        search.value = filters.search;
      }
      content.querySelector('#product-status-filter').value = filters.status;
      updateCategoryOptions();
      renderCatalogItems();
    }

    async function loadDetails(id) {
      const requestNumber = ++detailsRequest;
      catalogRequest += 1;
      showMessage('');
      try {
        const [product, costingData] = await Promise.all([
          window.businessManager.getProductDetails(id),
          window.businessManager.getCostingOverview()
        ]);
        if (!workspace.isConnected || requestNumber !== detailsRequest) {
          return null;
        }
        currentProduct = product;
        renderDetails(product, costingData.rows);
        return product;
      } catch (error) {
        if (workspace.isConnected && requestNumber === detailsRequest) {
          showMessage(`Unable to load product details: ${error.message}`);
        }
        return null;
      }
    }

    function renderDetails(product, pricingRows = []) {
      content.innerHTML = '';
      const heading = createElement('section', 'product-detail-heading');
      const back = createElement('button', 'button button-secondary product-back-button', 'Back to products');
      back.type = 'button';
      back.dataset.action = 'back-to-products';
      const headingCopy = createElement('div', 'product-detail-heading-copy');
      headingCopy.append(
        createElement('p', 'eyebrow', 'PRODUCT DETAILS'),
        createElement('h1', '', product.name),
        createElement('p', 'page-description', product.category)
      );
      const headingActions = createElement('div', 'product-detail-actions');
      headingActions.append(
        createElement('button', 'button button-secondary', 'Edit product'),
        createElement(
          'button',
          'button button-primary',
          product.status === 'active' ? 'Archive product' : 'Restore product'
        )
      );
      const [editButton, archiveButton] = headingActions.querySelectorAll('button');
      editButton.dataset.action = 'edit-current-product';
      archiveButton.dataset.action = product.status === 'active' ? 'archive-current-product' : 'restore-current-product';
      heading.append(back, headingCopy, createStatus(product.status), headingActions);
      content.append(heading);

      const information = createElement('section', 'product-information-panel');
      information.append(createProductImage(product, 'product-detail-image'));
      const copy = createElement('div', 'product-information-copy');
      copy.append(createElement('h2', '', 'About this product'));
      copy.append(createElement(
        'p',
        'product-description',
        product.description || 'No description has been added.'
      ));
      if (product.notes) {
        const notes = createElement('div', 'product-internal-notes');
        notes.append(createElement('span', 'summary-label', 'INTERNAL NOTES'));
        notes.append(createElement('p', '', product.notes));
        copy.append(notes);
      }
      copy.append(createElement(
        'p',
        'product-date-meta',
        `Created ${formatDate(product.createdAt)} · Last updated ${formatDate(product.updatedAt)}`
      ));
      information.append(copy);
      content.append(information);
      loadProductImages();

      // Pricing section: show cost/selling price per version and whole product
      const productPricing = pricingRows.filter((row) => row.productId === product.id);
      const wholeProductPricing = productPricing.filter((row) => row.variantId === null);
      const versionPricing = productPricing.filter((row) => row.variantId !== null);

      const pricingSection = createElement('section', 'product-pricing-section');
      const pricingHeading = createElement('div', 'product-pricing-heading');
      pricingHeading.append(
        createElement('p', 'eyebrow', 'PRICING & COST'),
        createElement('h2', '', 'Saved costing prices')
      );
      pricingSection.append(pricingHeading);

      const pricingList = createElement('div', 'product-pricing-list');

      function createPricingCard(label, costing, isVersion = false) {
        const card = createElement('article', 'product-pricing-card');
        const labelEl = createElement('span', 'product-pricing-label', label);
        const values = createElement('div', 'product-pricing-values');
        if (costing) {
          values.append(
            createElement('span', 'product-pricing-cost', `Cost per unit: ${formatMoney(costing.costPerUnitCents)}`),
            createElement('span', 'product-pricing-selling', `Selling price: ${formatMoney(costing.sellingPriceCents)}`)
          );
        } else {
          values.append(createElement('span', 'product-pricing-none', 'No costing saved yet'));
        }
        card.append(labelEl, values);
        return card;
      }

      if (wholeProductPricing.length > 0) {
        wholeProductPricing.forEach((row) => {
          pricingList.append(createPricingCard('Whole product · ' + (row.recipeName || 'Recipe'), row.latestCosting));
        });
      } else {
        pricingList.append(createPricingCard('Whole product', null));
      }

      if (versionPricing.length > 0) {
        versionPricing.forEach((row) => {
          pricingList.append(createPricingCard(row.variantName || 'Version', row.latestCosting, true));
        });
      }

      pricingSection.append(pricingList);
      content.append(pricingSection);

      const versionSection = createElement('section', 'product-versions-section');
      const versionHeading = createElement('div', 'product-versions-heading');
      const versionCopy = createElement('div');
      versionCopy.append(
        createElement('p', 'eyebrow', 'SIZES & VARIATIONS'),
        createElement('h2', '', 'Product versions')
      );
      const addVersion = createElement('button', 'button button-primary', 'Add version');
      addVersion.type = 'button';
      addVersion.dataset.action = 'add-version';
      versionHeading.append(versionCopy, addVersion);
      versionSection.append(versionHeading);

      if (product.versions.length === 0) {
        versionSection.append(createElement(
          'div',
          'product-version-empty',
          'No versions yet. Add a size or variation to complete this product.'
        ));
      } else {
        const versionList = createElement('div', 'product-version-list');
        product.versions.forEach((version) => versionList.append(createVersionCard(product.id, version)));
        versionSection.append(versionList);
      }
      content.append(versionSection);
    }

    function createVersionCard(productId, version) {
      const card = createElement(
        'article',
        `product-version-card${version.status === 'archived' ? ' is-archived' : ''}`
      );
      const main = createElement('div', 'product-version-main');
      const titleLine = createElement('div', 'product-version-title-line');
      titleLine.append(
        createElement('h3', '', version.name),
        createStatus(version.status)
      );
      main.append(titleLine);

      const details = [
        version.sizeDescription,
        version.diameter,
        version.servings ? `${version.servings} servings` : '',
        version.packagingDescription
      ].filter(Boolean);
      if (details.length) {
        main.append(createElement('p', 'product-version-description', details.join(' · ')));
      }
      if (version.notes) {
        main.append(createElement('p', 'product-version-notes', version.notes));
      }
      main.append(createElement(
        'p',
        'product-version-date',
        `Created ${formatDate(version.createdAt)} · Updated ${formatDate(version.updatedAt)}`
      ));

      const actions = createElement('div', 'product-version-actions');
      const edit = createActionButton('edit-version', 'Edit version', 'edit', version.id);
      edit.dataset.productId = String(productId);
      const duplicate = createActionButton('duplicate-version', 'Duplicate version', 'plus', version.id);
      duplicate.dataset.productId = String(productId);
      const archive = createActionButton(
        version.status === 'active' ? 'archive-version' : 'restore-version',
        version.status === 'active' ? 'Archive version' : 'Restore version',
        version.status === 'active' ? 'archive' : 'restore',
        version.id
      );
      archive.dataset.productId = String(productId);
      actions.append(edit, duplicate, archive);
      card.append(main, actions);
      return card;
    }

    function imageMimeType(imageDataUrl) {
      return /^data:(image\/(?:png|jpeg|webp));base64,/.exec(imageDataUrl)?.[1] || 'image/png';
    }

    function currentImageScale() {
      return Math.max(
        cropWidth / cropImage.naturalWidth,
        cropHeight / cropImage.naturalHeight
      ) * cropZoom;
    }

    function clampImageOffset() {
      if (!cropImage) {
        return;
      }

      const scale = currentImageScale();
      const maxOffsetX = Math.max(0, (cropImage.naturalWidth * scale - cropWidth) / 2);
      const maxOffsetY = Math.max(0, (cropImage.naturalHeight * scale - cropHeight) / 2);
      cropOffsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, cropOffsetX));
      cropOffsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, cropOffsetY));
    }

    function renderImageCrop() {
      imageContext.clearRect(0, 0, cropWidth, cropHeight);
      imageZoomValue.textContent = `${Math.round(cropZoom * 100)}%`;
      if (!cropImage) {
        return;
      }

      clampImageOffset();
      const scale = currentImageScale();
      const renderedWidth = cropImage.naturalWidth * scale;
      const renderedHeight = cropImage.naturalHeight * scale;
      imageContext.drawImage(
        cropImage,
        cropWidth / 2 + cropOffsetX - renderedWidth / 2,
        cropHeight / 2 + cropOffsetY - renderedHeight / 2,
        renderedWidth,
        renderedHeight
      );
    }

    function getImageCropSource() {
      const scale = currentImageScale();
      const sourceWidth = cropWidth / scale;
      const sourceHeight = cropHeight / scale;
      return {
        x: (cropImage.naturalWidth - sourceWidth) / 2 - cropOffsetX / scale,
        y: (cropImage.naturalHeight - sourceHeight) / 2 - cropOffsetY / scale,
        width: sourceWidth,
        height: sourceHeight
      };
    }

    function drawImageCrop(targetCanvas, source) {
      const context = targetCanvas.getContext('2d');
      if (!context) {
        throw new Error('Unable to prepare the cropped product image.');
      }
      if (cropMimeType === 'image/jpeg') {
        context.fillStyle = '#FFFFEF';
        context.fillRect(0, 0, targetCanvas.width, targetCanvas.height);
      } else {
        context.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
      }
      context.drawImage(
        cropImage,
        source.x,
        source.y,
        source.width,
        source.height,
        0,
        0,
        targetCanvas.width,
        targetCanvas.height
      );
    }

    function blobAsDataUrl(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener('load', () => {
          if (typeof reader.result === 'string') {
            resolve(reader.result);
          } else {
            reject(new Error('Unable to prepare the cropped product image.'));
          }
        });
        reader.addEventListener('error', () => {
          reject(new Error('Unable to prepare the cropped product image.'));
        });
        reader.readAsDataURL(blob);
      });
    }

    async function createCroppedImageDataUrl() {
      if (!cropImage) {
        throw new Error('Choose an image and wait for its preview before saving.');
      }

      const source = getImageCropSource();
      for (const width of [cropWidth, 720, 576, 460, 360]) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.round(width * cropHeight / cropWidth);
        drawImageCrop(canvas, source);
        const blob = await new Promise((resolve) => {
          canvas.toBlob(
            resolve,
            cropMimeType,
            cropMimeType === 'image/png' ? undefined : 0.92
          );
        });
        if (!blob) {
          throw new Error('Unable to prepare the cropped product image.');
        }
        if (blob.size <= maxProductImageBytes) {
          return blobAsDataUrl(blob);
        }
      }

      throw new Error('The adjusted image is still larger than 2 MB. Choose a smaller image.');
    }

    function updateProductImagePreview(imageDataUrl) {
      const request = ++cropLoadRequest;
      cropImage = null;
      cropPointer = null;
      cropZoom = 1;
      cropOffsetX = 0;
      cropOffsetY = 0;
      imageZoomInput.value = '1';
      imageZoomValue.textContent = '100%';
      imageContext.clearRect(0, 0, cropWidth, cropHeight);

      if (!imageDataUrl) {
        imageEditor.hidden = true;
        return Promise.resolve();
      }

      imageEditor.hidden = false;
      const image = new Image();
      return new Promise((resolve, reject) => {
        image.addEventListener('load', () => {
          if (request !== cropLoadRequest) {
            resolve();
            return;
          }
          cropImage = image;
          renderImageCrop();
          resolve();
        }, { once: true });
        image.addEventListener('error', () => {
          if (request !== cropLoadRequest) {
            resolve();
            return;
          }
          imageEditor.hidden = true;
          reject(new Error('Unable to open the selected image for adjustment.'));
        }, { once: true });
        image.src = imageDataUrl;
      });
    }

    async function openProductForm(product = null) {
      productForm.reset();
      showProductFormError('');
      pendingImageDataUrl = null;
      currentProductImageDataUrl = null;
      imageReadPending = false;
      cropDirty = false;
      imageSelectionRequest += 1;
      productForm.elements.id.value = product ? String(product.id) : '';
      productForm.querySelector('#product-form-title').textContent = product
        ? 'Edit product'
        : 'Add product';
      productForm.querySelector('#remove-product-image-label').hidden = !product?.hasImage;
      updateProductImagePreview('');
      updateCategoryOptions();

      productDialog.showModal();
      productForm.elements.name.focus();

      if (product) {
        productForm.elements.name.value = product.name;
        productForm.elements.category.value = product.category;
        productForm.elements.description.value = product.description;
        productForm.elements.notes.value = product.notes;
        if (product.hasImage) {
          try {
            const imageDataUrl = await window.businessManager.getProductImage(product.id);
            if (productDialog.open && imageDataUrl) {
              currentProductImageDataUrl = imageDataUrl;
              cropMimeType = imageMimeType(imageDataUrl);
              await updateProductImagePreview(imageDataUrl);
            }
          } catch (error) {
            showProductFormError(`Unable to load the current product image: ${error.message}`);
          }
        }
      }
    }

    function setVersionDuplicateMode(isDuplicate) {
      for (const field of versionForm.querySelectorAll('[name="sizeDescription"], [name="diameter"], [name="servings"], [name="packagingDescription"], [name="notes"]')) {
        field.readOnly = isDuplicate;
      }
      versionForm.querySelector('#product-version-copy-note').hidden = !isDuplicate;
    }

    function openVersionForm(version = null, duplicate = false) {
      if (!currentProduct) {
        showMessage('Open a product before managing its versions.');
        return;
      }

      versionForm.reset();
      showVersionFormError('');
      versionForm.dataset.duplicateSource = duplicate && version ? String(version.id) : '';
      versionForm.querySelector('#product-version-title').textContent = duplicate
        ? 'Duplicate version'
        : (version ? 'Edit version' : 'Add version');
      versionForm.querySelector('#product-version-eyebrow').textContent = duplicate
        ? 'COPY VERSION DETAILS'
        : 'PRODUCT VERSION';
      versionForm.querySelector('button[type="submit"]').textContent = duplicate
        ? 'Create duplicate'
        : 'Save version';
      versionForm.elements.id.value = version && !duplicate ? String(version.id) : '';
      versionForm.elements.name.value = version
        ? (duplicate ? `${version.name} copy`.slice(0, 120) : version.name)
        : '';
      versionForm.elements.sizeDescription.value = version ? version.sizeDescription : '';
      versionForm.elements.diameter.value = version ? version.diameter : '';
      versionForm.elements.servings.value = version && version.servings ? String(version.servings) : '';
      versionForm.elements.packagingDescription.value = version ? version.packagingDescription : '';
      versionForm.elements.notes.value = version ? version.notes : '';
      setVersionDuplicateMode(duplicate);
      versionDialog.showModal();
      versionForm.elements.name.focus();
      versionForm.elements.name.select();
    }

    async function refreshCurrentProduct() {
      if (currentProduct) {
        await loadDetails(currentProduct.id);
      }
    }

    async function handleWorkspaceClick(event) {
      const viewButton = event.target.closest('button[data-view]');
      if (viewButton) {
        viewMode = viewButton.dataset.view;
        content.querySelectorAll('button[data-view]').forEach((button) => {
          button.setAttribute('aria-pressed', String(button === viewButton));
        });
        renderCatalogItems();
        return;
      }

      const sortButton = event.target.closest('button[data-sort]');
      if (sortButton) {
        filters.sortDirection = filters.sortBy === sortButton.dataset.sort && filters.sortDirection === 'asc'
          ? 'desc'
          : 'asc';
        filters.sortBy = sortButton.dataset.sort;
        await loadCatalog();
        return;
      }

      const button = event.target.closest('button[data-action]');
      if (!button) {
        return;
      }

      const action = button.dataset.action;
      const id = Number(button.dataset.id);
      const product = products.find((item) => item.id === id);

      if (action === 'add-product') {
        await openProductForm();
      } else if (action === 'open-recipes') {
        window.recipePage.mount(container, () => window.productPage.mount(container));
      } else if (action === 'manage-categories') {
        window.productCategoryPage.mount(container, () => window.productPage.mount(container));
      } else if (action === 'details' && Number.isSafeInteger(id)) {
        await loadDetails(id);
      } else if (action === 'back-to-products') {
        currentProduct = null;
        await loadCatalog();
      } else if (action === 'edit-product' && Number.isSafeInteger(id)) {
        const details = currentProduct?.id === id
          ? currentProduct
          : await window.businessManager.getProductDetails(id);
        await openProductForm(details);
      } else if (action === 'edit-current-product' && currentProduct) {
        await openProductForm(currentProduct);
      } else if (action === 'archive-product' && product) {
        await archiveProduct(product.id, true);
      } else if (action === 'restore-product' && product) {
        await archiveProduct(product.id, false);
      } else if (action === 'archive-current-product' && currentProduct) {
        await archiveProduct(currentProduct.id, true);
      } else if (action === 'restore-current-product' && currentProduct) {
        await archiveProduct(currentProduct.id, false);
      } else if (action === 'add-version') {
        openVersionForm();
      } else if (action === 'edit-version' && currentProduct) {
        const version = currentProduct.versions.find((item) => item.id === id);
        if (version) {
          openVersionForm(version);
        }
      } else if (action === 'duplicate-version' && currentProduct) {
        const version = currentProduct.versions.find((item) => item.id === id);
        if (version) {
          openVersionForm(version, true);
        }
      } else if (action === 'archive-version' && currentProduct) {
        await archiveVersion(currentProduct.id, id, true);
      } else if (action === 'restore-version' && currentProduct) {
        await archiveVersion(currentProduct.id, id, false);
      }
    }

    async function archiveProduct(id, archived) {
      const product = products.find((item) => item.id === id) || currentProduct;
      if (archived && !window.confirm(`Archive "${product.name}"? It can be restored later.`)) {
        return;
      }
      showMessage('');
      try {
        await window.businessManager.setProductArchived(id, archived);
        if (currentProduct?.id === id) {
          await refreshCurrentProduct();
        } else {
          await loadCatalog();
        }
      } catch (error) {
        showMessage(`Unable to ${archived ? 'archive' : 'restore'} product: ${error.message}`);
      }
    }

    async function archiveVersion(productId, versionId, archived) {
      const version = currentProduct?.versions.find((item) => item.id === versionId);
      if (archived && !window.confirm(`Archive version "${version?.name || ''}"? It can be restored later.`)) {
        return;
      }
      showMessage('');
      try {
        await window.businessManager.setProductVersionArchived(productId, versionId, archived);
        await refreshCurrentProduct();
      } catch (error) {
        showMessage(`Unable to ${archived ? 'archive' : 'restore'} version: ${error.message}`);
      }
    }

    async function handleProductSubmit(event) {
      event.preventDefault();
      showProductFormError('');
      if (imageReadPending || !productForm.reportValidity()) {
        if (imageReadPending) {
          showProductFormError('Wait for the selected image to finish loading before saving.');
        }
        return;
      }

      const payload = {
        name: productForm.elements.name.value,
        category: productForm.elements.category.value,
        description: productForm.elements.description.value,
        notes: productForm.elements.notes.value,
        removeImage: productForm.elements.removeImage.checked
      };
      if (pendingImageDataUrl) {
        payload.imageDataUrl = pendingImageDataUrl;
      }
      if (productForm.elements.id.value) {
        payload.id = Number(productForm.elements.id.value);
      }

      const submit = productForm.querySelector('button[type="submit"]');
      submit.disabled = true;
      submit.textContent = 'Saving…';
      try {
        if (cropDirty) {
          payload.imageDataUrl = await createCroppedImageDataUrl();
        }
        const saved = await window.businessManager.saveProduct(payload);
        productDialog.close();
        if (currentProduct) {
          await loadDetails(saved.id);
        } else {
          await loadCatalog();
        }
      } catch (error) {
        showProductFormError(error.message);
      } finally {
        submit.disabled = false;
        submit.textContent = 'Save product';
      }
    }

    async function handleVersionSubmit(event) {
      event.preventDefault();
      showVersionFormError('');
      if (!versionForm.reportValidity() || !currentProduct) {
        return;
      }

      const name = versionForm.elements.name.value;
      const duplicateSource = Number(versionForm.dataset.duplicateSource);
      const payload = {
        name,
        sizeDescription: versionForm.elements.sizeDescription.value,
        diameter: versionForm.elements.diameter.value,
        servings: versionForm.elements.servings.value,
        packagingDescription: versionForm.elements.packagingDescription.value,
        notes: versionForm.elements.notes.value
      };
      const id = versionForm.elements.id.value;
      if (id) {
        payload.id = Number(id);
      }

      const submit = versionForm.querySelector('button[type="submit"]');
      submit.disabled = true;
      submit.textContent = 'Saving…';
      try {
        if (duplicateSource) {
          await window.businessManager.duplicateProductVersion(
            currentProduct.id,
            duplicateSource,
            name
          );
        } else {
          await window.businessManager.saveProductVersion(currentProduct.id, payload);
        }
        versionDialog.close();
        await refreshCurrentProduct();
      } catch (error) {
        showVersionFormError(error.message);
      } finally {
        submit.disabled = false;
        submit.textContent = duplicateSource ? 'Create duplicate' : 'Save version';
      }
    }

    function handleImageSelection(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) {
        return;
      }
      showProductFormError('');
      if (!imageTypes.has(file.type)) {
        event.target.value = '';
        showProductFormError('Choose a PNG, JPEG, or WebP product image.');
        return;
      }
      if (file.size > maxProductImageBytes) {
        event.target.value = '';
        showProductFormError('Product image must be 2 MB or smaller.');
        return;
      }

      const request = ++imageSelectionRequest;
      pendingImageDataUrl = null;
      cropDirty = false;
      imageReadPending = true;
      cropMimeType = file.type;
      productForm.elements.removeImage.checked = false;
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        if (request !== imageSelectionRequest) {
          return;
        }
        if (typeof reader.result !== 'string') {
          imageReadPending = false;
          showProductFormError('Unable to read the selected product image.');
          return;
        }

        pendingImageDataUrl = reader.result;
        cropDirty = true;
        updateProductImagePreview(reader.result).then(() => {
          if (request === imageSelectionRequest) {
            imageReadPending = false;
          }
        }).catch((error) => {
          if (request !== imageSelectionRequest) {
            return;
          }
          pendingImageDataUrl = null;
          cropDirty = false;
          imageReadPending = false;
          showProductFormError(error.message);
          updateProductImagePreview(currentProductImageDataUrl || '');
        });
      });
      reader.addEventListener('error', () => {
        if (request !== imageSelectionRequest) {
          return;
        }
        imageReadPending = false;
        showProductFormError('Unable to read the selected product image.');
      });
      reader.readAsDataURL(file);
    }

    workspace.addEventListener('click', (event) => {
      handleWorkspaceClick(event).catch((error) => {
        console.error('Unable to complete the product action:', error);
        showMessage(`Unable to complete the product action: ${error.message}`);
      });
    });
    workspace.addEventListener('input', (event) => {
      if (event.target.id !== 'product-search') {
        return;
      }
      filters.search = event.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        loadCatalog();
      }, 180);
    });
    workspace.addEventListener('change', (event) => {
      if (event.target.id === 'product-category-filter') {
        filters.category = event.target.value;
        loadCatalog();
      } else if (event.target.id === 'product-status-filter') {
        filters.status = event.target.value;
        loadCatalog();
      }
    });
    productForm.addEventListener('submit', (event) => {
      handleProductSubmit(event).catch((error) => {
        console.error('Unable to save product:', error);
        showProductFormError(`Unable to save product: ${error.message}`);
      });
    });
    versionForm.addEventListener('submit', (event) => {
      handleVersionSubmit(event).catch((error) => {
        console.error('Unable to save product version:', error);
        showVersionFormError(`Unable to save product version: ${error.message}`);
      });
    });
    productForm.elements.imageFile.addEventListener('change', handleImageSelection);
    productForm.elements.removeImage.addEventListener('change', (event) => {
      if (event.target.checked) {
        imageSelectionRequest += 1;
        imageReadPending = false;
        pendingImageDataUrl = null;
        cropDirty = false;
        productForm.elements.imageFile.value = '';
        updateProductImagePreview('');
      } else {
        const imageDataUrl = pendingImageDataUrl || currentProductImageDataUrl;
        if (imageDataUrl) {
          cropMimeType = imageMimeType(imageDataUrl);
        }
        updateProductImagePreview(imageDataUrl || '').catch((error) => {
          showProductFormError(error.message);
        });
      }
    });
    imageZoomInput.addEventListener('input', () => {
      if (!cropImage) {
        return;
      }
      cropZoom = Number(imageZoomInput.value);
      cropDirty = true;
      renderImageCrop();
    });
    productForm.querySelector('[data-center-product-image]').addEventListener('click', () => {
      if (!cropImage) {
        return;
      }
      cropZoom = 1;
      cropOffsetX = 0;
      cropOffsetY = 0;
      cropDirty = true;
      imageZoomInput.value = '1';
      renderImageCrop();
    });
    imageCanvas.addEventListener('pointerdown', (event) => {
      if (!cropImage) {
        return;
      }
      cropPointer = { x: event.clientX, y: event.clientY };
      imageCanvas.setPointerCapture(event.pointerId);
      imageCanvas.classList.add('is-dragging');
      event.preventDefault();
    });
    imageCanvas.addEventListener('pointermove', (event) => {
      if (!cropPointer || !cropImage) {
        return;
      }
      const bounds = imageCanvas.getBoundingClientRect();
      cropOffsetX += (event.clientX - cropPointer.x) * cropWidth / bounds.width;
      cropOffsetY += (event.clientY - cropPointer.y) * cropHeight / bounds.height;
      cropPointer = { x: event.clientX, y: event.clientY };
      cropDirty = true;
      renderImageCrop();
    });
    const finishImageDrag = (event) => {
      cropPointer = null;
      imageCanvas.classList.remove('is-dragging');
      if (imageCanvas.hasPointerCapture(event.pointerId)) {
        imageCanvas.releasePointerCapture(event.pointerId);
      }
    };
    imageCanvas.addEventListener('pointerup', finishImageDrag);
    imageCanvas.addEventListener('pointercancel', finishImageDrag);
    imageCanvas.addEventListener('keydown', (event) => {
      if (!cropImage) {
        return;
      }
      const step = event.shiftKey ? 40 : 12;
      const offsets = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step]
      };
      const offset = offsets[event.key];
      if (!offset) {
        return;
      }
      event.preventDefault();
      cropOffsetX += offset[0];
      cropOffsetY += offset[1];
      cropDirty = true;
      renderImageCrop();
    });
    container.querySelectorAll('[data-close-product-form]').forEach((button) => {
      button.addEventListener('click', () => productDialog.close());
    });
    container.querySelectorAll('[data-close-version-form]').forEach((button) => {
      button.addEventListener('click', () => versionDialog.close());
    });

    loadCatalog();
  }

  window.productPage = Object.freeze({ mount });
})();
