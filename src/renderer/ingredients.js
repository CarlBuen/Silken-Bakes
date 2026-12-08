(() => {
  const currencyFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const unitCostFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 4,
    maximumFractionDigits: 4
  });
  const quantityFormatter = new Intl.NumberFormat('en-PH', { maximumFractionDigits: 6 });
  const unitLabels = Object.freeze({ g: 'g', kg: 'kg', ml: 'ml', L: 'L', piece: 'piece', dozen: 'dozen' });
  const baseUnitLabels = Object.freeze({
    g: 'g',
    kg: 'g',
    ml: 'ml',
    L: 'ml',
    piece: 'piece',
    dozen: 'piece'
  });

  function formatScaledInteger(value, scale, decimalPlaces) {
    const scaledValue = BigInt(value);
    const divisor = BigInt(scale);
    const whole = scaledValue / divisor;
    const fraction = String(scaledValue % divisor).padStart(decimalPlaces, '0').replace(/0+$/, '');
    return fraction ? `${whole}.${fraction}` : String(whole);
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

  function mount(container) {
    container.innerHTML = `
      <section class="page-heading ingredients-heading">
        <div>
          <p class="eyebrow">INGREDIENT DATABASE</p>
          <h1>Ingredients</h1>
          <p class="page-description">Manage your ingredient records and keep purchase costs up to date.</p>
        </div>
        <button class="button button-primary" type="button" data-action="add">
          <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
          <span>Add ingredient</span>
        </button>
      </section>

      <section class="ingredient-summary" aria-label="Ingredient summary">
        <article class="summary-card">
          <span class="summary-label">ACTIVE INGREDIENTS</span>
          <strong id="active-count" class="summary-value">—</strong>
          <span class="summary-caption">Available in your ingredient list</span>
        </article>
        <article class="summary-card">
          <span class="summary-label">ARCHIVED INGREDIENTS</span>
          <strong id="archived-count" class="summary-value">—</strong>
          <span class="summary-caption">Kept for historical reference</span>
        </article>
        <article class="summary-card">
          <span class="summary-label">CATEGORIES</span>
          <strong id="category-count" class="summary-value">—</strong>
          <span class="summary-caption">Distinct ingredient categories</span>
        </article>
      </section>

      <section class="ingredient-list-panel" aria-label="Ingredient records">
        <div class="ingredient-list-toolbar">
          <label class="search-control">
            <svg class="icon" aria-hidden="true"><use href="#icon-search"></use></svg>
            <span class="visually-hidden">Search ingredients</span>
            <input id="ingredient-search" type="search" placeholder="Search name, category, or supplier" />
          </label>
          <label class="filter-control">
            <span>Category</span>
            <select id="ingredient-category-filter">
              <option value="">All categories</option>
            </select>
          </label>
          <label class="filter-control">
            <span>Status</span>
            <select id="ingredient-status-filter">
              <option value="active">Active</option>
              <option value="archived">Archived</option>
              <option value="all">All statuses</option>
            </select>
          </label>
        </div>
        <p id="ingredient-message" class="ingredient-message" role="alert" hidden></p>
        <div class="ingredient-table-scroll">
          <table class="ingredient-table">
            <thead>
              <tr>
                <th scope="col" data-sort-heading="name"><button type="button" data-sort="name">Ingredient name</button></th>
                <th scope="col" data-sort-heading="category"><button type="button" data-sort="category">Category</button></th>
                <th scope="col" data-sort-heading="purchaseSize"><button type="button" data-sort="purchaseSize">Purchase size</button></th>
                <th scope="col" data-sort-heading="purchasePrice"><button type="button" data-sort="purchasePrice">Purchase price</button></th>
                <th scope="col" data-sort-heading="unitCost"><button type="button" data-sort="unitCost">Unit cost</button></th>
                <th scope="col" data-sort-heading="supplier"><button type="button" data-sort="supplier">Supplier</button></th>
                <th scope="col" data-sort-heading="status"><button type="button" data-sort="status">Status</button></th>
                <th scope="col" class="actions-heading">Actions</th>
              </tr>
            </thead>
            <tbody id="ingredient-table-body"></tbody>
          </table>
        </div>
        <div id="ingredient-empty-state" class="ingredient-empty-state" hidden></div>
      </section>

      <dialog id="ingredient-form-dialog" class="ingredient-dialog" aria-labelledby="ingredient-form-title">
        <form id="ingredient-form" class="ingredient-form">
          <div class="dialog-heading">
            <div>
              <p class="eyebrow">INGREDIENT DETAILS</p>
              <h2 id="ingredient-form-title">Add ingredient</h2>
            </div>
            <button class="icon-button" type="button" data-close-form aria-label="Close dialog">
              <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
            </button>
          </div>
          <input name="id" type="hidden" />
          <div class="form-grid">
            <label class="form-field">
              <span>Ingredient name <b>Required</b></span>
              <input name="name" type="text" maxlength="120" autocomplete="off" required />
            </label>
            <label class="form-field">
              <span>Category <b>Required</b></span>
              <input name="category" type="text" maxlength="60" list="ingredient-categories-list" autocomplete="off" required />
              <datalist id="ingredient-categories-list"></datalist>
            </label>
            <label class="form-field">
              <span>Purchase quantity <b>Required</b></span>
              <input name="purchaseQuantity" type="number" min="0.000001" step="any" inputmode="decimal" required />
            </label>
            <label class="form-field">
              <span>Purchase unit <b>Required</b></span>
              <select name="purchaseUnit" required>
                <option value="">Select a unit</option>
                <optgroup label="Weight">
                  <option value="g">g (grams)</option>
                  <option value="kg">kg (kilograms)</option>
                </optgroup>
                <optgroup label="Volume">
                  <option value="ml">ml (milliliters)</option>
                  <option value="L">L (liters)</option>
                </optgroup>
                <optgroup label="Count">
                  <option value="piece">piece</option>
                  <option value="dozen">dozen</option>
                </optgroup>
              </select>
            </label>
            <label class="form-field">
              <span>Purchase price <b>Required</b></span>
              <div class="currency-input">
                <span aria-hidden="true">₱</span>
                <input name="purchasePrice" type="number" min="0" step="0.01" inputmode="decimal" required />
              </div>
            </label>
            <div class="unit-cost-preview" aria-live="polite">
              <span class="summary-label">CALCULATED COST PER BASE UNIT</span>
              <strong id="ingredient-unit-cost">—</strong>
              <span id="ingredient-unit-cost-unit">Enter purchase details to calculate.</span>
            </div>
            <label class="form-field">
              <span>Supplier <em>Optional</em></span>
              <input name="supplier" type="text" maxlength="120" autocomplete="off" />
            </label>
            <label class="form-field form-field-notes">
              <span>Notes <em>Optional</em></span>
              <textarea name="notes" rows="3" maxlength="2000"></textarea>
            </label>
          </div>
          <p id="ingredient-record-dates" class="form-meta" hidden></p>
          <p id="ingredient-form-error" class="form-error" role="alert" hidden></p>
          <div class="dialog-actions">
            <button class="button button-secondary" type="button" data-close-form>Cancel</button>
            <button class="button button-primary" type="submit">Save ingredient</button>
          </div>
        </form>
      </dialog>

      <dialog id="ingredient-history-dialog" class="ingredient-dialog history-dialog" aria-labelledby="ingredient-history-title">
        <div class="dialog-heading">
          <div>
            <p class="eyebrow">PURCHASE RECORD</p>
            <h2 id="ingredient-history-title">Price history</h2>
          </div>
          <button class="icon-button" type="button" data-close-history aria-label="Close dialog">
            <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
          </button>
        </div>
        <div id="ingredient-history-current"></div>
        <div id="ingredient-history-list"></div>
        <div class="dialog-actions">
          <button class="button button-secondary" type="button" data-close-history>Close</button>
        </div>
      </dialog>
    `;

    const formDialog = container.querySelector('#ingredient-form-dialog');
    const historyDialog = container.querySelector('#ingredient-history-dialog');
    const form = container.querySelector('#ingredient-form');
    const formMeta = container.querySelector('#ingredient-record-dates');
    const formError = container.querySelector('#ingredient-form-error');
    const message = container.querySelector('#ingredient-message');
    const tableBody = container.querySelector('#ingredient-table-body');
    const emptyState = container.querySelector('#ingredient-empty-state');
    const filters = {
      search: '',
      category: '',
      status: 'active',
      sortBy: 'name',
      sortDirection: 'asc'
    };
    let ingredients = [];
    let searchTimer = null;
    let previewRequest = 0;
    let reloadRequest = 0;

    function showMessage(text) {
      message.textContent = text;
      message.hidden = !text;
    }

    function updateSummary(summary) {
      container.querySelector('#active-count').textContent = String(summary.activeCount);
      container.querySelector('#archived-count').textContent = String(summary.archivedCount);
      container.querySelector('#category-count').textContent = String(summary.categoryCount);
    }

    function updateCategories(categories) {
      const filter = container.querySelector('#ingredient-category-filter');
      const currentValue = filters.category;
      filter.replaceChildren(new Option('All categories', ''));
      categories.forEach((category) => filter.add(new Option(category, category)));
      filter.value = currentValue;

      const datalist = container.querySelector('#ingredient-categories-list');
      datalist.replaceChildren(...categories.map((category) => new Option(category, category)));
    }

    function updateSortIndicators() {
      container.querySelectorAll('[data-sort-heading]').forEach((heading) => {
        const isCurrent = heading.dataset.sortHeading === filters.sortBy;
        heading.setAttribute('aria-sort', isCurrent
          ? (filters.sortDirection === 'asc' ? 'ascending' : 'descending')
          : 'none');
      });

      container.querySelectorAll('button[data-sort]').forEach((button) => {
        const isCurrent = button.dataset.sort === filters.sortBy;
        button.textContent = `${button.textContent.replace(/[↑↓]$/, '').trim()}${isCurrent ? (filters.sortDirection === 'asc' ? ' ↑' : ' ↓') : ''}`;
      });
    }

    function createActionButton(action, label, icon, id) {
      const button = createElement('button', 'table-action');
      button.type = 'button';
      button.dataset.action = action;
      button.dataset.id = String(id);
      button.title = label;
      button.setAttribute('aria-label', `${label} ingredient`);
      button.append(createIcon(icon));
      return button;
    }

    function renderIngredients() {
      tableBody.replaceChildren();
      emptyState.hidden = ingredients.length > 0;

      if (ingredients.length === 0) {
        const hasFilter = Boolean(filters.search || filters.category) || filters.status !== 'active';
        emptyState.textContent = hasFilter
          ? 'No ingredients match these filters.'
          : 'No active ingredients yet. Add an ingredient to get started.';
      }

      ingredients.forEach((ingredient) => {
        const row = document.createElement('tr');
        const name = createElement('td', 'ingredient-name-cell', ingredient.name);
        const category = createElement('td', '', ingredient.category);
        const purchaseSize = createElement(
          'td',
          'numeric-cell',
          `${quantityFormatter.format(ingredient.purchaseQuantityMicros / 1_000_000)} ${unitLabels[ingredient.purchaseUnit]}`
        );
        const purchasePrice = createElement(
          'td',
          'numeric-cell',
          currencyFormatter.format(ingredient.purchasePriceCents / 100)
        );
        const unitCost = createElement(
          'td',
          'numeric-cell unit-cost-cell',
          `${unitCostFormatter.format(ingredient.unitCostScaled / 10_000)} / ${baseUnitLabels[ingredient.purchaseUnit]}`
        );
        const supplier = createElement('td', 'supplier-cell', ingredient.supplier || '—');
        const statusCell = createElement('td');
        const status = createElement(
          'span',
          `status-pill ${ingredient.status === 'active' ? 'status-pill-active' : 'status-pill-archived'}`,
          ingredient.status === 'active' ? 'Active' : 'Archived'
        );
        statusCell.append(status);

        const actions = createElement('td', 'table-actions');
        actions.append(
          createActionButton('history', 'View price history', 'history', ingredient.id),
          createActionButton('edit', 'Edit', 'edit', ingredient.id),
          createActionButton(
            ingredient.status === 'active' ? 'archive' : 'restore',
            ingredient.status === 'active' ? 'Archive' : 'Restore',
            ingredient.status === 'active' ? 'archive' : 'restore',
            ingredient.id
          )
        );

        row.append(name, category, purchaseSize, purchasePrice, unitCost, supplier, statusCell, actions);
        tableBody.append(row);
      });
    }

    async function reload() {
      const requestNumber = ++reloadRequest;
      showMessage('');
      tableBody.replaceChildren();
      emptyState.hidden = true;

      try {
        const [items, summary, categories] = await Promise.all([
          window.businessManager.listIngredients(filters),
          window.businessManager.getIngredientSummary(),
          window.businessManager.getIngredientCategories()
        ]);
        if (!container.isConnected || requestNumber !== reloadRequest) {
          return;
        }
        ingredients = items;
        updateSummary(summary);
        updateCategories(categories);
        updateSortIndicators();
        renderIngredients();
      } catch (error) {
        if (container.isConnected && requestNumber === reloadRequest) {
          showMessage(`Unable to load ingredients: ${error.message}`);
        }
      }
    }

    function setFormError(text) {
      formError.textContent = text;
      formError.hidden = !text;
    }

    async function updateCostPreview() {
      const requestNumber = ++previewRequest;
      const quantity = form.elements.purchaseQuantity.value;
      const unit = form.elements.purchaseUnit.value;
      const price = form.elements.purchasePrice.value;
      const value = container.querySelector('#ingredient-unit-cost');
      const unitLabel = container.querySelector('#ingredient-unit-cost-unit');

      if (!quantity || !unit || price === '') {
        value.textContent = '—';
        unitLabel.textContent = 'Enter purchase details to calculate.';
        return;
      }

      try {
        const result = await window.businessManager.calculateIngredientCost({
          purchaseQuantity: quantity,
          purchaseUnit: unit,
          purchasePrice: price
        });
        if (requestNumber !== previewRequest || !container.isConnected) {
          return;
        }
        value.textContent = result
          ? unitCostFormatter.format(result.unitCostScaled / 10_000)
          : '—';
        unitLabel.textContent = result
          ? `per ${result.baseUnit}`
          : 'Enter valid purchase details to calculate.';
      } catch (error) {
        if (requestNumber !== previewRequest) {
          return;
        }
        value.textContent = '—';
        unitLabel.textContent = error.message;
      }
    }

    function openForm(ingredient) {
      form.reset();
      setFormError('');
      container.querySelector('#ingredient-form-title').textContent = ingredient
        ? 'Edit ingredient'
        : 'Add ingredient';
      form.elements.id.value = ingredient ? String(ingredient.id) : '';

      if (ingredient) {
        formMeta.textContent = `Added ${formatDate(ingredient.createdAt)} · Last updated ${formatDate(ingredient.updatedAt)}`;
        formMeta.hidden = false;
        form.elements.name.value = ingredient.name;
        form.elements.category.value = ingredient.category;
        form.elements.purchaseQuantity.value = formatScaledInteger(
          ingredient.purchaseQuantityMicros,
          1_000_000,
          6
        );
        form.elements.purchaseUnit.value = ingredient.purchaseUnit;
        form.elements.purchasePrice.value = formatScaledInteger(
          ingredient.purchasePriceCents,
          100,
          2
        );
        form.elements.supplier.value = ingredient.supplier;
        form.elements.notes.value = ingredient.notes;
      } else {
        formMeta.textContent = '';
        formMeta.hidden = true;
      }

      formDialog.showModal();
      form.elements.name.focus();
      updateCostPreview();
    }

    async function showHistory(id) {
      showMessage('');
      try {
        const result = await window.businessManager.getIngredientPriceHistory(id);
        container.querySelector('#ingredient-history-title').textContent = result.current.name;
        const current = container.querySelector('#ingredient-history-current');
        current.replaceChildren();

        const currentCard = createElement('section', 'history-current-card');
        currentCard.append(
          createElement('span', 'summary-label', 'CURRENT PURCHASE'),
          createElement(
            'strong',
            'history-current-size',
            `${quantityFormatter.format(result.current.purchaseQuantityMicros / 1_000_000)} ${unitLabels[result.current.purchaseUnit]}`
          ),
          createElement(
            'span',
            '',
            `${currencyFormatter.format(result.current.purchasePriceCents / 100)} · ${unitCostFormatter.format(result.current.unitCostScaled / 10_000)} / ${baseUnitLabels[result.current.purchaseUnit]}`
          ),
          createElement('span', 'history-date', `Recorded ${formatDate(result.current.purchaseUpdatedAt)}`)
        );
        current.append(currentCard);

        const historyList = container.querySelector('#ingredient-history-list');
        historyList.replaceChildren();
        if (result.history.length === 0) {
          historyList.append(createElement(
            'p',
            'history-empty-state',
            'No previous purchase changes have been recorded.'
          ));
        } else {
          const title = createElement('h3', 'history-section-title', 'Previous purchase details');
          const table = createElement('table', 'history-table');
          const head = document.createElement('thead');
          const headerRow = document.createElement('tr');
          ['Package size', 'Purchase price', 'Unit cost', 'Replaced on'].forEach((label) => {
            headerRow.append(createElement('th', '', label));
          });
          head.append(headerRow);
          const body = document.createElement('tbody');
          result.history.forEach((record) => {
            const row = document.createElement('tr');
            row.append(
              createElement(
                'td',
                '',
                `${quantityFormatter.format(record.purchaseQuantityMicros / 1_000_000)} ${unitLabels[record.purchaseUnit]}`
              ),
              createElement('td', '', currencyFormatter.format(record.purchasePriceCents / 100)),
              createElement(
                'td',
                '',
                `${unitCostFormatter.format(record.unitCostScaled / 10_000)} / ${baseUnitLabels[record.purchaseUnit]}`
              ),
              createElement('td', '', formatDate(record.changedAt))
            );
            body.append(row);
          });
          table.append(head, body);
          historyList.append(title, table);
        }

        historyDialog.showModal();
      } catch (error) {
        showMessage(`Unable to load purchase history: ${error.message}`);
      }
    }

    async function handleTableAction(event) {
      const button = event.target.closest('button[data-action]');
      if (!button) {
        return;
      }

      const id = Number(button.dataset.id);
      const ingredient = ingredients.find((item) => item.id === id);
      if (!ingredient) {
        showMessage('That ingredient is no longer in the current list. Refresh and try again.');
        return;
      }

      if (button.dataset.action === 'edit') {
        openForm(ingredient);
        return;
      }
      if (button.dataset.action === 'history') {
        await showHistory(id);
        return;
      }

      const shouldArchive = button.dataset.action === 'archive';
      if (shouldArchive && !window.confirm(`Archive "${ingredient.name}"? It can be restored later.`)) {
        return;
      }

      try {
        await window.businessManager.setIngredientArchived(id, shouldArchive);
        await reload();
      } catch (error) {
        showMessage(`Unable to ${shouldArchive ? 'archive' : 'restore'} ingredient: ${error.message}`);
      }
    }

    container.querySelector('[data-action="add"]').addEventListener('click', () => openForm(null));
    container.querySelectorAll('[data-close-form]').forEach((button) => {
      button.addEventListener('click', () => formDialog.close());
    });
    container.querySelectorAll('[data-close-history]').forEach((button) => {
      button.addEventListener('click', () => historyDialog.close());
    });
    container.querySelector('#ingredient-table-body').addEventListener('click', handleTableAction);
    container.querySelector('#ingredient-search').addEventListener('input', (event) => {
      filters.search = event.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(reload, 180);
    });
    container.querySelector('#ingredient-category-filter').addEventListener('change', (event) => {
      filters.category = event.target.value;
      reload();
    });
    container.querySelector('#ingredient-status-filter').addEventListener('change', (event) => {
      filters.status = event.target.value;
      reload();
    });
    container.querySelectorAll('button[data-sort]').forEach((button) => {
      button.addEventListener('click', () => {
        filters.sortDirection = filters.sortBy === button.dataset.sort && filters.sortDirection === 'asc'
          ? 'desc'
          : 'asc';
        filters.sortBy = button.dataset.sort;
        reload();
      });
    });
    form.querySelectorAll('[name="purchaseQuantity"], [name="purchaseUnit"], [name="purchasePrice"]')
      .forEach((input) => input.addEventListener('input', updateCostPreview));

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      setFormError('');
      if (!form.reportValidity()) {
        return;
      }

      const payload = {
        name: form.elements.name.value,
        category: form.elements.category.value,
        purchaseQuantity: form.elements.purchaseQuantity.value,
        purchaseUnit: form.elements.purchaseUnit.value,
        purchasePrice: form.elements.purchasePrice.value,
        supplier: form.elements.supplier.value,
        notes: form.elements.notes.value
      };
      if (form.elements.id.value) {
        payload.id = Number(form.elements.id.value);
      }

      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.textContent = 'Saving…';
      try {
        await window.businessManager.saveIngredient(payload);
        formDialog.close();
        await reload();
      } catch (error) {
        setFormError(error.message);
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Save ingredient';
      }
    });

    reload();
  }

  window.ingredientPage = Object.freeze({ mount });
})();
