(() => {
  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function money(cents) {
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

  function scaled(value, places = 6) {
    return (value / (10 ** places)).toFixed(places).replace(/\.?0+$/, '');
  }

  function percentFromBps(value) {
    return value === null || value === undefined ? '' : (value / 100).toFixed(2);
  }

  function percentToBpsText(value) {
    return value === null || value === undefined ? '' : (value / 100).toFixed(2);
  }

  function unitCost(value, unit) {
    const scaledValue = BigInt(value);
    const whole = scaledValue / 10_000n;
    const fraction = (scaledValue % 10_000n).toString().padStart(4, '0');
    const formattedWhole = new Intl.NumberFormat('en-PH', {
      maximumFractionDigits: 0
    }).format(whole);
    return `₱${formattedWhole}.${fraction} / ${unit}`;
  }

  function statusLabel(status) {
    return {
      costed: 'Costed',
      needs_review: 'Needs review',
      needs_attention: 'Needs attention',
      not_costed: 'Not costed',
      current: 'Current snapshot',
      historical: 'Historical snapshot'
    }[status] || status;
  }

  function mount(container) {
    const workspace = node('section', 'costing-workspace');
    container.replaceChildren(workspace);
    workspace.innerHTML = `
      <section class="page-heading costing-heading">
        <div>
          <p class="eyebrow">RECIPE COSTING</p>
          <h1>Costing</h1>
          <p class="page-description">Calculate recipe costs and ingredient needs using saved recipes and current ingredient prices.</p>
        </div>
      </section>
      <p class="costing-message" role="alert" data-simple-message hidden></p>
      <p class="costing-saved-message" role="status" data-simple-saved hidden></p>
      <section class="costing-form-panel costing-simple-panel" aria-labelledby="standard-costing-title">
        <div class="costing-section-heading">
          <div><p class="eyebrow">STANDARD RECIPE COSTING</p><h2 id="standard-costing-title">Cost per batch and piece</h2>
            <p>Select a saved recipe to calculate ingredient cost from the latest ingredient prices.</p>
          </div>
        </div>
        <div class="costing-context-grid">
          <label class="form-field"><span>Product <b>Required</b></span><select data-simple-product required></select></label>
          <label class="form-field"><span>Variant or size <em>Optional</em></span><select data-simple-version></select></label>
          <label class="form-field"><span>Recipe <b>Required</b></span><select data-simple-recipe required></select></label>
        </div>
        <p class="costing-inline-message" role="status" data-simple-warning hidden></p>
        <div class="costing-table-scroll costing-simple-breakdown" data-simple-breakdown hidden>
          <table class="costing-breakdown-table">
            <thead><tr><th>Ingredient</th><th>Recipe quantity</th><th>Cost per base unit</th><th>Ingredient cost</th></tr></thead>
            <tbody data-simple-ingredients></tbody>
          </table>
        </div>
        <div class="costing-pricing-grid costing-simple-pricing">
          <label class="form-field"><span>Markup (%)</span>
            <input type="number" min="0" max="10000" step="0.01" placeholder="Enter markup" data-simple-markup />
          </label>
          <label class="form-field"><span>Selling price per piece (PHP)</span>
            <input type="number" min="0" step="0.01" placeholder="Uses suggested price" data-simple-selling-price />
          </label>
          <div class="costing-simple-price-actions">
            <span>Leave selling price unchanged to use the suggestion.</span>
            <button class="table-action" type="button" data-simple-use-suggested disabled>Use suggested price</button>
          </div>
        </div>
        <div class="costing-summary costing-simple-summary" aria-live="polite" data-simple-summary></div>
        <div class="costing-action-row">
          <button class="button button-primary" type="button" data-simple-save disabled>Save costing and selling price</button>
        </div>
      </section>
      <section class="costing-form-panel costing-requirements-panel" aria-labelledby="requirements-title">
        <div class="costing-section-heading">
          <div><p class="eyebrow">INGREDIENT REQUIREMENTS CALCULATOR</p><h2 id="requirements-title">Plan recipe quantities for orders</h2>
            <p>Enter the order count and servings per order to scale the saved recipe.</p>
          </div>
        </div>
        <div class="costing-context-grid">
          <label class="form-field"><span>Product <b>Required</b></span><select data-requirements-product required></select></label>
          <label class="form-field"><span>Variant or size <em>Optional</em></span><select data-requirements-version></select></label>
          <label class="form-field"><span>Recipe <b>Required</b></span><select data-requirements-recipe required></select></label>
        </div>
        <div class="costing-requirements-inputs">
          <label class="form-field"><span>Number of orders</span><input type="number" min="0" step="1" value="0" data-requirements-orders /></label>
          <label class="form-field"><span>Pieces or servings per order</span><input type="number" min="0" step="1" value="0" data-requirements-pieces /></label>
        </div>
        <p class="costing-inline-message" role="status" data-requirements-message hidden></p>
        <div class="costing-summary costing-requirements-summary" aria-live="polite" data-requirements-summary></div>
        <div class="costing-table-scroll costing-simple-breakdown" data-requirements-breakdown hidden>
          <table class="costing-breakdown-table">
            <thead><tr><th>Ingredient</th><th>Recipe quantity</th><th>Exact required quantity</th><th>For full batches</th></tr></thead>
            <tbody data-requirements-ingredients></tbody>
          </table>
        </div>
      </section>
      <details class="costing-history-tools">
        <summary>Saved costing history and advanced tools</summary>
        <div class="costing-history-tools-content">
      <section class="page-heading costing-heading">
        <div>
          <p class="eyebrow">HISTORICAL COSTING</p>
          <h2>Saved cost snapshots</h2>
          <p class="page-description">Existing cost history and advanced pricing options are retained here.</p>
        </div>
        <div class="costing-heading-actions">
          <button class="button button-secondary" type="button" data-costing-categories>Manage cost categories</button>
          <button class="button button-primary" type="button" data-costing-add>New costing</button>
        </div>
      </section>
      <p class="costing-message" role="alert" hidden></p>
      <section class="costing-summary" aria-label="Costing summary" data-costing-summary></section>
      <section class="costing-catalog-panel" data-costing-catalog-panel>
        <div class="costing-toolbar">
          <label class="search-control">
            <svg class="icon" aria-hidden="true"><use href="#icon-search"></use></svg>
            <span class="visually-hidden">Search costing records</span>
            <input type="search" data-costing-search placeholder="Search products, versions, or recipes" />
          </label>
          <label class="filter-control"><span>Status</span>
            <select data-costing-status>
              <option value="all">All statuses</option>
              <option value="not_costed">Not costed</option>
              <option value="costed">Costed</option>
              <option value="needs_review">Needs review</option>
              <option value="needs_attention">Needs attention</option>
            </select>
          </label>
        </div>
        <div class="costing-list" data-costing-list></div>
        <p class="costing-empty" data-costing-empty hidden>No products match these filters.</p>
      </section>
      <section class="costing-editor" data-costing-editor hidden></section>
        </div>
      </details>
      <dialog class="product-dialog costing-category-dialog" data-costing-category-dialog>
        <form data-costing-category-form>
          <div class="dialog-heading">
            <div><p class="eyebrow">COST CATEGORIES</p><h2>Manage cost categories</h2></div>
            <button class="icon-button" type="button" data-costing-category-close aria-label="Close dialog">×</button>
          </div>
          <p class="costing-category-help">Categories organize additional costs. Archived categories remain attached to saved costing history.</p>
          <div class="costing-category-create">
            <label class="form-field"><span>Category name <b>Required</b></span>
              <input name="name" maxlength="80" required autocomplete="off" />
            </label>
            <button class="button button-primary" type="submit">Add category</button>
          </div>
          <p class="form-error" data-category-error role="alert" hidden></p>
          <div class="costing-category-list" data-costing-category-list></div>
        </form>
      </dialog>
      <dialog class="product-dialog costing-history-dialog" data-costing-history-dialog>
        <div class="dialog-heading">
          <div><p class="eyebrow">COST HISTORY</p><h2>Saved costing snapshots</h2></div>
          <button class="icon-button" type="button" data-costing-history-close aria-label="Close dialog">×</button>
        </div>
        <div class="costing-history-list" data-costing-history-list></div>
      </dialog>
    `;

    const message = workspace.querySelector('.costing-message');
    const summary = workspace.querySelector('[data-costing-summary]');
    const catalogPanel = workspace.querySelector('[data-costing-catalog-panel]');
    const list = workspace.querySelector('[data-costing-list]');
    const empty = workspace.querySelector('[data-costing-empty]');
    const search = workspace.querySelector('[data-costing-search]');
    const statusFilter = workspace.querySelector('[data-costing-status]');
    const editor = workspace.querySelector('[data-costing-editor]');
    const categoryDialog = workspace.querySelector('[data-costing-category-dialog]');
    const categoryForm = workspace.querySelector('[data-costing-category-form]');
    const categoryList = workspace.querySelector('[data-costing-category-list]');
    const categoryError = workspace.querySelector('[data-category-error]');
    const historyDialog = workspace.querySelector('[data-costing-history-dialog]');
    const historyList = workspace.querySelector('[data-costing-history-list]');
    const simpleMessage = workspace.querySelector('[data-simple-message]');
    const simpleSavedMessage = workspace.querySelector('[data-simple-saved]');
    const simpleProduct = workspace.querySelector('[data-simple-product]');
    const simpleVersion = workspace.querySelector('[data-simple-version]');
    const simpleRecipe = workspace.querySelector('[data-simple-recipe]');
    const simpleMarkup = workspace.querySelector('[data-simple-markup]');
    const simpleSellingPrice = workspace.querySelector('[data-simple-selling-price]');
    const simpleUseSuggested = workspace.querySelector('[data-simple-use-suggested]');
    const simpleWarning = workspace.querySelector('[data-simple-warning]');
    const simpleSummary = workspace.querySelector('[data-simple-summary]');
    const simpleBreakdown = workspace.querySelector('[data-simple-breakdown]');
    const simpleIngredients = workspace.querySelector('[data-simple-ingredients]');
    const simpleSave = workspace.querySelector('[data-simple-save]');
    const requirementsProduct = workspace.querySelector('[data-requirements-product]');
    const requirementsVersion = workspace.querySelector('[data-requirements-version]');
    const requirementsRecipe = workspace.querySelector('[data-requirements-recipe]');
    const requirementsOrders = workspace.querySelector('[data-requirements-orders]');
    const requirementsPieces = workspace.querySelector('[data-requirements-pieces]');
    const requirementsMessage = workspace.querySelector('[data-requirements-message]');
    const requirementsSummary = workspace.querySelector('[data-requirements-summary]');
    const requirementsBreakdown = workspace.querySelector('[data-requirements-breakdown]');
    const requirementsIngredients = workspace.querySelector('[data-requirements-ingredients]');
    let catalog = [];
    let rows = [];
    let categories = [];
    let searchTimer = null;
    let context = null;
    let simplePreviewSequence = 0;
    let requirementsSequence = 0;
    let manualPriceOverride = false;
    let latestSimplePreview = null;

    function showMessage(text) {
      message.textContent = text;
      message.hidden = !text;
    }

    function showCategoryError(text) {
      categoryError.textContent = text;
      categoryError.hidden = !text;
    }

    function statusTag(status) {
      return node('span', `costing-status costing-status-${status}`, statusLabel(status));
    }

    function renderSummary(data) {
      const items = [
        ['Products', data.productCount],
        ['Products with current costing', data.costedProductCount],
        ['Products needing costing', data.notCostedProductCount],
        ['Products needing review', data.needsReviewProductCount],
        ['Products with incomplete inputs', data.needsAttentionProductCount]
      ];
      summary.replaceChildren(...items.map(([label, value]) => {
        const card = node('article', 'costing-summary-card');
        card.append(node('span', '', label), node('strong', '', String(value)));
        return card;
      }));
    }

    function renderCatalog() {
      const query = search.value.trim().toLocaleLowerCase();
      const selectedStatus = statusFilter.value;
      const visibleRows = rows.filter((row) => {
        const searchable = `${row.productName} ${row.variantName || ''} ${row.recipeName || ''}`
          .toLocaleLowerCase();
        return (!query || searchable.includes(query)) &&
          (selectedStatus === 'all' || row.status === selectedStatus);
      });
      list.replaceChildren();
      empty.hidden = visibleRows.length > 0;
      for (const row of visibleRows) {
        const card = node('article', 'costing-row');
        const copy = node('div', 'costing-row-copy');
        const titleLine = node('div', 'costing-row-title');
        titleLine.append(node('h2', '', row.productName));
        if (row.variantName) {
          titleLine.append(node('span', 'costing-version-tag', row.variantName));
        }
        titleLine.append(statusTag(row.status));
        copy.append(titleLine);
        copy.append(node('p', 'costing-row-recipe', row.recipeName || 'No active recipe assigned'));
        if (row.reason) {
          copy.append(node('p', 'costing-row-warning', row.reason));
        }
        const summaryLine = node('p', 'costing-row-values');
        if (row.latestCosting) {
          summaryLine.textContent =
            `Batch cost ${money(row.latestCosting.totalProductionCostCents)} · ` +
            `Cost per unit ${money(row.latestCosting.costPerUnitCents)} · ` +
            `Selling price ${money(row.latestCosting.sellingPriceCents)}`;
        } else {
          summaryLine.textContent = row.reason
            ? 'Cost and price summaries are unavailable until the inputs are fixed.'
            : 'A recipe and costing snapshot are needed.';
        }
        copy.append(summaryLine);

        const actions = node('div', 'costing-row-actions');
        const open = node('button', 'button button-secondary', row.latestCosting ? 'Review costing' : 'Set up costing');
        open.type = 'button';
        open.addEventListener('click', () => openEditor(row));
        actions.append(open);
        if (row.recipeId !== null) {
          const history = node('button', 'table-action', 'History');
          history.type = 'button';
          history.addEventListener('click', () => openHistory(row));
          actions.append(history);
        }
        card.append(copy, actions);
        list.append(card);
      }
    }

    async function refreshCatalog() {
      const data = await window.businessManager.getCostingOverview();
      rows = data.rows;
      renderSummary(data);
      renderCatalog();
    }

    function optionsForContext() {
      return catalog;
    }

    function activeRecipes(productId, variantId) {
      const product = optionsForContext().find((item) => item.id === Number(productId));
      if (!product) {
        return [];
      }
      return product.recipes.filter((recipe) =>
        recipe.variantId === null || recipe.variantId === (variantId ? Number(variantId) : null)
      );
    }

    function fillProductOptions(select, selectedId) {
      select.replaceChildren(
        new Option('Select product', ''),
        ...catalog.map((product) => new Option(product.name, String(product.id)))
      );
      select.value = selectedId ? String(selectedId) : '';
    }

    function fillVersionOptions(select, productId, selectedId) {
      const product = catalog.find((item) => item.id === Number(productId));
      const versions = product ? product.versions : [];
      select.replaceChildren(
        new Option('No specific version', ''),
        ...versions.map((version) => new Option(version.name, String(version.id)))
      );
      select.disabled = !product;
      select.value = selectedId ? String(selectedId) : '';
    }

    function fillRecipeOptions(select, productId, variantId, selectedId) {
      const product = catalog.find((item) => item.id === Number(productId));
      const recipes = activeRecipes(productId, variantId);
      select.replaceChildren(
        new Option('Select a recipe', ''),
        ...recipes.map((recipe) => {
          const label = recipe.variantId === null
            ? `${recipe.name} · Whole product`
            : `${recipe.name} · ${variantId ? 'Selected version' : 'Version-specific'}`;
          return new Option(label, String(recipe.id));
        })
      );
      select.disabled = !product;
      select.value = selectedId ? String(selectedId) : '';
    }

    function currentSimpleContext() {
      return {
        productId: Number(simpleProduct.value) || null,
        variantId: Number(simpleVersion.value) || null,
        recipeId: Number(simpleRecipe.value) || null
      };
    }

    function currentRequirementsContext() {
      return {
        productId: Number(requirementsProduct.value) || null,
        variantId: Number(requirementsVersion.value) || null,
        recipeId: Number(requirementsRecipe.value) || null
      };
    }

    function simplePreviewInput(context, method) {
      const pricing = method === 'manual'
        ? {
            method: 'manual',
            manualPrice: simpleSellingPrice.value.trim(),
            roundingMethod: 'none'
          }
        : {
            method: 'markup',
            markup: simpleMarkup.value.trim() || '0',
            roundingMethod: 'none'
          };
      return { ...context, additionalCosts: [], pricing };
    }

    function showSimpleMessage(text) {
      simpleMessage.textContent = text;
      simpleMessage.hidden = !text;
    }

    function renderSimpleSummary(data, selectedPricing, hasMarkup, hasManualPrice, missingPrice) {
      const unavailable = missingPrice
        ? 'Price needed'
        : '—';
      const suggestion = hasMarkup && !missingPrice
        ? money(data.pricing.sellingPriceCents)
        : unavailable;
      const selectedPrice = missingPrice
        ? 'Price needed'
        : hasManualPrice
        ? money(selectedPricing.sellingPriceCents)
        : suggestion;
      const canShowProfit = !missingPrice && (hasMarkup || hasManualPrice);
      const profit = canShowProfit
        ? money(selectedPricing.profitPerUnitCents)
        : unavailable;
      const batchRevenue = canShowProfit
        ? money(selectedPricing.batchRevenueCents)
        : unavailable;
      const batchProfit = canShowProfit
        ? money(selectedPricing.profitPerBatchCents)
        : unavailable;
      const items = [
        ['Total ingredient cost per batch', missingPrice ? 'Incomplete' : money(data.totalIngredientCostCents)],
        ['Recipe yield', `${data.yieldQuantity} ${data.yieldUnit}`],
        ['Cost per piece or serving', missingPrice ? 'Incomplete' : money(data.costPerUnitCents)],
        ['Markup', hasMarkup ? `${Number(simpleMarkup.value).toFixed(2)}%` : 'Not entered'],
        ['Suggested selling price', suggestion],
        ['Selling price per piece', selectedPrice],
        ['Profit per piece', profit],
        ['Selling amount per batch', batchRevenue],
        ['Potential profit per batch', batchProfit]
      ];
      simpleSummary.replaceChildren(...items.map(([label, value]) => {
        const card = node('article', 'costing-summary-card');
        card.append(node('span', '', label), node('strong', '', value));
        return card;
      }));
    }

    function renderSimpleBreakdown(data, selectedPricing, hasMarkup, hasManualPrice) {
      const missingPriceLines = data.ingredients.filter((line) => line.purchasePriceCents === 0);
      simpleIngredients.replaceChildren();
      for (const ingredient of data.ingredients) {
        const row = document.createElement('tr');
        const unpriced = ingredient.purchasePriceCents === 0;
        row.append(
          node('td', 'costing-ingredient-name', ingredient.ingredientName),
          node('td', '', `${scaled(ingredient.quantityMicros)} ${ingredient.unit}`),
          node('td', '', unpriced ? 'No price entered' : unitCost(ingredient.unitCostScaled, ingredient.baseUnit)),
          node('td', '', unpriced ? 'Not priced' : money(ingredient.lineCostCents))
        );
        simpleIngredients.append(row);
      }

      simpleBreakdown.hidden = data.ingredients.length === 0;
      simpleWarning.replaceChildren();
      if (missingPriceLines.length > 0) {
        simpleWarning.textContent =
          `No usable purchase price is entered for ${missingPriceLines.map((item) => item.ingredientName).join(', ')}. ` +
          'Update the price in Ingredients before relying on recipe totals.';
        simpleWarning.hidden = false;
      } else {
        const warnings = (data.warnings || []).filter(
          (warning) => !warning.includes('has a zero purchase price')
        );
        simpleWarning.textContent = warnings.join(' ');
        simpleWarning.hidden = warnings.length === 0;
      }

      renderSimpleSummary(
        data,
        selectedPricing,
        hasMarkup,
        hasManualPrice,
        missingPriceLines.length > 0
      );
      simpleSave.disabled =
        missingPriceLines.length > 0 || (!hasMarkup && !hasManualPrice);
      simpleUseSuggested.disabled =
        missingPriceLines.length > 0 || !hasMarkup || !hasManualPrice;
    }

    async function recalculateSimpleCosting() {
      const sequence = ++simplePreviewSequence;
      latestSimplePreview = null;
      simpleSave.disabled = true;
      simpleUseSuggested.disabled = true;
      simpleWarning.replaceChildren();
      simpleWarning.hidden = true;
      simpleSavedMessage.hidden = true;
      showSimpleMessage('');
      const context = currentSimpleContext();
      if (!context.productId || !context.recipeId) {
        simpleBreakdown.hidden = true;
        simpleSummary.replaceChildren();
        simpleSave.disabled = true;
        simpleUseSuggested.disabled = true;
        latestSimplePreview = null;
        return;
      }

      try {
        const hasMarkup = simpleMarkup.value.trim() !== '';
        const suggested = await window.businessManager.previewCosting(
          simplePreviewInput(context, 'markup')
        );
        if (sequence !== simplePreviewSequence) {
          return;
        }

        const missingPrice = suggested.ingredients.some((line) => line.purchasePriceCents === 0);
        const hasManualPrice = manualPriceOverride && simpleSellingPrice.value.trim() !== '';
        if (!manualPriceOverride) {
          simpleSellingPrice.value = hasMarkup && !missingPrice
            ? (suggested.pricing.sellingPriceCents / 100).toFixed(2)
            : '';
        }

        let selected = suggested;
        if (hasManualPrice && !missingPrice) {
          selected = await window.businessManager.previewCosting(
            simplePreviewInput(context, 'manual')
          );
          if (sequence !== simplePreviewSequence) {
            return;
          }
        }

        latestSimplePreview = { context, suggested, selected };
        renderSimpleBreakdown(suggested, selected.pricing, hasMarkup, hasManualPrice);
      } catch (error) {
        if (sequence !== simplePreviewSequence) {
          return;
        }
        simpleBreakdown.hidden = true;
        simpleSummary.replaceChildren();
        simpleSave.disabled = true;
        simpleUseSuggested.disabled = true;
        showSimpleMessage(error.message || 'Unable to calculate this recipe.');
      }
    }

    async function saveSimpleCosting() {
      if (!latestSimplePreview || simpleSave.disabled) {
        return;
      }
      showSimpleMessage('');
      try {
        const input = simplePreviewInput(
          latestSimplePreview.context,
          manualPriceOverride ? 'manual' : 'markup'
        );
        const saved = await window.businessManager.saveCosting(input);
        await refreshCatalog();
        await recalculateSimpleCosting();
        simpleSave.disabled = true;
        simpleSavedMessage.textContent =
          `Costing and selling price saved on ${saved.createdAt}. Historical snapshots were retained.`;
        simpleSavedMessage.hidden = false;
      } catch (error) {
        showSimpleMessage(error.message || 'Unable to save this costing snapshot.');
      }
    }

    function renderRequirements(result) {
      const summaryItems = [
        ['Total orders', result.orderCount],
        ['Pieces per order', result.piecesPerOrder],
        ['Total pieces required', result.totalPieces],
        ['Recipe yield', `${result.recipeYield} ${result.yieldUnit}`],
        ['Batches required', result.requiredBatches],
        ['Full batches to prepare', result.wholeBatches]
      ];
      requirementsSummary.replaceChildren(...summaryItems.map(([label, value]) => {
        const card = node('article', 'costing-summary-card');
        card.append(node('span', '', label), node('strong', '', String(value)));
        return card;
      }));

      requirementsIngredients.replaceChildren();
      for (const ingredient of result.ingredients) {
        const row = document.createElement('tr');
        row.append(
          node('td', 'costing-ingredient-name', ingredient.ingredientName),
          node('td', '', `${scaled(ingredient.recipeQuantityMicros)} ${ingredient.unit}`),
          node('td', '', `${scaled(ingredient.requiredQuantityMicros)} ${ingredient.unit}`),
          node('td', '', `${scaled(ingredient.wholeBatchQuantityMicros)} ${ingredient.unit}`)
        );
        requirementsIngredients.append(row);
      }
      requirementsBreakdown.hidden = result.ingredients.length === 0;
      requirementsMessage.textContent =
        `Quantities are scaled to the exact order demand. If you prepare only full batches, use the last column for ${result.wholeBatches} batch(es).`;
      requirementsMessage.hidden = false;
    }

    async function recalculateRequirements() {
      const sequence = ++requirementsSequence;
      requirementsMessage.hidden = true;
      const context = currentRequirementsContext();
      if (!context.productId || !context.recipeId) {
        requirementsSummary.replaceChildren();
        requirementsBreakdown.hidden = true;
        return;
      }

      try {
        const result = await window.businessManager.calculateIngredientRequirements({
          ...context,
          orderCount: Number(requirementsOrders.value),
          piecesPerOrder: Number(requirementsPieces.value)
        });
        if (sequence === requirementsSequence) {
          renderRequirements(result);
        }
      } catch (error) {
        if (sequence !== requirementsSequence) {
          return;
        }
        requirementsSummary.replaceChildren();
        requirementsBreakdown.hidden = true;
        requirementsMessage.textContent =
          error.message || 'Unable to calculate the required ingredient quantities.';
        requirementsMessage.hidden = false;
      }
    }

    function resetManualPriceOverride() {
      manualPriceOverride = false;
      if (latestSimplePreview) {
        simpleSellingPrice.value = simpleMarkup.value.trim()
          ? (latestSimplePreview.suggested.pricing.sellingPriceCents / 100).toFixed(2)
          : '';
      }
      recalculateSimpleCosting();
    }

    function initializeCalculatorSelectors(productSelect, versionSelect, recipeSelect, onChange) {
      fillProductOptions(productSelect, '');
      fillVersionOptions(versionSelect, '', '');
      fillRecipeOptions(recipeSelect, '', '', '');
      productSelect.addEventListener('change', () => {
        fillVersionOptions(versionSelect, productSelect.value, '');
        fillRecipeOptions(recipeSelect, productSelect.value, '', '');
        onChange();
      });
      versionSelect.addEventListener('change', () => {
        fillRecipeOptions(recipeSelect, productSelect.value, versionSelect.value, '');
        onChange();
      });
      recipeSelect.addEventListener('change', onChange);
    }

    function currentAdditionalCosts() {
      return [...editor.querySelectorAll('[data-cost-row]')].map((row) => {
        const method = row.querySelector('[data-cost-method]').value;
        const value = row.querySelector('[data-cost-value]').value;
        const shared = {
          categoryId: Number(row.querySelector('[data-cost-category]').value),
          name: row.querySelector('[data-cost-name]').value,
          applicationMethod: method,
          notes: row.querySelector('[data-cost-notes]').value
        };
        if (method === 'percentage') {
          return {
            ...shared,
            percentage: value,
            percentageBasis: row.querySelector('[data-cost-basis]').value
          };
        }
        return { ...shared, amount: value };
      });
    }

    function addCostRow(initial = {}) {
      const row = node('div', 'costing-cost-row');
      row.dataset.costRow = 'true';
      const category = document.createElement('select');
      category.dataset.costCategory = 'true';
      category.setAttribute('aria-label', 'Cost category');
      category.append(new Option('Select category', ''));
      for (const item of categories) {
        const label = item.status === 'archived' ? `${item.name} (archived)` : item.name;
        category.append(new Option(label, String(item.id)));
      }
      category.value = initial.categoryId ? String(initial.categoryId) : '';

      const name = document.createElement('input');
      name.type = 'text';
      name.maxLength = 120;
      name.placeholder = 'Cost name';
      name.value = initial.name || '';
      name.dataset.costName = 'true';
      name.setAttribute('aria-label', 'Additional cost name');

      const method = document.createElement('select');
      method.dataset.costMethod = 'true';
      method.setAttribute('aria-label', 'Cost application method');
      [
        ['batch_fixed', 'Fixed per batch'],
        ['per_unit', 'Per finished unit'],
        ['percentage', 'Percentage']
      ].forEach(([value, label]) => method.append(new Option(label, value)));
      method.value = initial.applicationMethod || 'batch_fixed';

      const amountLabel = node('label', 'costing-cost-amount');
      amountLabel.append(node('span', '', method.value === 'percentage' ? 'Rate (%)' : 'Amount (PHP)'));
      const amount = document.createElement('input');
      amount.type = 'number';
      amount.min = '0';
      amount.step = '0.01';
      amount.required = true;
      amount.value = initial.applicationMethod === 'percentage'
        ? percentFromBps(initial.percentageBps)
        : initial.amountCents === null || initial.amountCents === undefined
          ? ''
          : (initial.amountCents / 100).toFixed(2);
      amount.dataset.costValue = 'true';
      amount.setAttribute('aria-label', 'Amount or percentage');
      amountLabel.append(amount);

      const basis = document.createElement('select');
      basis.dataset.costBasis = 'true';
      basis.setAttribute('aria-label', 'Percentage cost basis');
      basis.append(
        new Option('Ingredients subtotal', 'ingredients'),
        new Option('Base production cost', 'base_production')
      );
      basis.value = initial.percentageBasis || 'base_production';
      basis.disabled = method.value !== 'percentage';

      const notes = document.createElement('input');
      notes.type = 'text';
      notes.maxLength = 500;
      notes.placeholder = 'Optional note';
      notes.value = initial.notes || '';
      notes.dataset.costNotes = 'true';
      notes.setAttribute('aria-label', 'Additional cost note');

      const remove = node('button', 'table-action', 'Remove');
      remove.type = 'button';
      remove.addEventListener('click', () => {
        row.remove();
        invalidatePreview();
      });

      method.addEventListener('change', () => {
        const percentage = method.value === 'percentage';
        amountLabel.querySelector('span').textContent = percentage ? 'Rate (%)' : 'Amount (PHP)';
        amount.value = '';
        basis.disabled = !percentage;
        amount.step = percentage ? '0.01' : '0.01';
      });
      row.append(category, name, method, amountLabel, basis, notes, remove);
      editor.querySelector('[data-cost-rows]').append(row);
      invalidatePreview();
    }

    function renderEditorShell() {
      editor.replaceChildren();
      editor.innerHTML = `
        <div class="costing-editor-heading">
          <div>
            <p class="eyebrow">COSTING WORKSHEET</p>
            <h2 data-costing-editor-title>New costing</h2>
            <p class="costing-editor-description">Preview changes before saving a permanent cost and price snapshot.</p>
          </div>
          <div class="costing-heading-actions">
            <button class="button button-secondary" type="button" data-costing-history>View history</button>
            <button class="button button-secondary" type="button" data-costing-back>Back to catalog</button>
          </div>
        </div>
        <p class="costing-inline-message" role="status" data-costing-inline-message hidden></p>
        <section class="costing-form-panel">
          <div class="costing-context-grid">
            <label class="form-field"><span>Product <b>Required</b></span><select data-costing-product required></select></label>
            <label class="form-field"><span>Version <em>Optional</em></span><select data-costing-version></select></label>
            <label class="form-field"><span>Recipe <b>Required</b></span><select data-costing-recipe required></select></label>
          </div>
        </section>
        <section class="costing-form-panel">
          <div class="costing-section-heading"><div><h3>Additional production costs</h3><p>Enter each cost once. Percentage bases exclude percentage costs to prevent circular calculations.</p></div>
            <button class="button button-secondary" type="button" data-costing-add-cost>Add cost</button>
          </div>
          <div class="costing-cost-head" aria-hidden="true"><span>Category</span><span>Name</span><span>Method</span><span>Amount / rate</span><span>Percentage basis</span><span>Note</span><span></span></div>
          <div class="costing-cost-rows" data-cost-rows></div>
          <p class="costing-cost-empty" data-cost-empty>No additional costs added.</p>
        </section>
        <section class="costing-form-panel">
          <div class="costing-section-heading"><div><h3>Selling price</h3><p>Choose a pricing method; the displayed selling price is only saved when you save this costing.</p></div></div>
          <div class="costing-pricing-grid">
            <label class="form-field"><span>Pricing method</span><select data-pricing-method>
              <option value="target_margin">Target profit margin</option>
              <option value="markup">Markup</option>
              <option value="manual">Manual price</option>
            </select></label>
            <label class="form-field" data-pricing-percentage-field><span data-pricing-percentage-label>Target margin (%)</span>
              <input type="number" min="0" max="99.99" step="0.01" value="35.00" data-pricing-percentage />
            </label>
            <label class="form-field" data-manual-price-field hidden><span>Manual selling price (PHP)</span>
              <input type="number" min="0" step="0.01" data-manual-price />
            </label>
            <label class="form-field"><span>Price rounding</span><select data-price-rounding>
              <option value="none">No additional rounding</option>
              <option value="nearest_1">Nearest ₱1</option>
              <option value="nearest_5">Nearest ₱5</option>
              <option value="nearest_10">Nearest ₱10</option>
              <option value="up_5">Round up to ₱5</option>
              <option value="up_10">Round up to ₱10</option>
            </select></label>
          </div>
        </section>
        <div class="costing-action-row">
          <button class="button button-secondary" type="button" data-costing-recalculate>Recalculate</button>
          <button class="button button-primary" type="button" data-costing-save disabled>Save costing snapshot</button>
        </div>
        <section class="costing-result" data-costing-result hidden aria-live="polite"></section>
      `;
      editor.querySelector('[data-costing-back]').addEventListener('click', closeEditor);
      editor.querySelector('[data-costing-history]').addEventListener('click', () => openHistory(context));
      editor.querySelector('[data-costing-add-cost]').addEventListener('click', () => addCostRow());
      editor.querySelector('[data-costing-recalculate]').addEventListener('click', recalculate);
      editor.querySelector('[data-costing-save]').addEventListener('click', saveSnapshot);
      editor.querySelector('[data-pricing-method]').addEventListener('change', updatePricingFields);
      editor.querySelector('[data-costing-product]').addEventListener('change', () => {
        const productId = Number(editor.querySelector('[data-costing-product]').value) || null;
        fillVersionOptions(editor.querySelector('[data-costing-version]'), productId, '');
        fillRecipeOptions(editor.querySelector('[data-costing-recipe]'), productId, '', '');
        context = { productId, variantId: null, recipeId: null };
        loadSavedConfiguration();
      });
      editor.querySelector('[data-costing-version]').addEventListener('change', () => {
        const variantValue = editor.querySelector('[data-costing-version]').value;
        const variantId = variantValue ? Number(variantValue) : null;
        fillRecipeOptions(
          editor.querySelector('[data-costing-recipe]'),
          editor.querySelector('[data-costing-product]').value,
          variantValue,
          ''
        );
        context = {
          productId: Number(editor.querySelector('[data-costing-product]').value) || null,
          variantId,
          recipeId: null
        };
        loadSavedConfiguration();
      });
      editor.querySelector('[data-costing-recipe]').addEventListener('change', () => {
        const recipeValue = editor.querySelector('[data-costing-recipe]').value;
        context = {
          productId: Number(editor.querySelector('[data-costing-product]').value) || null,
          variantId: Number(editor.querySelector('[data-costing-version]').value) || null,
          recipeId: recipeValue ? Number(recipeValue) : null
        };
        loadSavedConfiguration();
      });
      editor.addEventListener('input', invalidatePreview);
      editor.addEventListener('change', invalidatePreview);
    }

    function invalidatePreview(event) {
      if (event && event.target && event.target.closest('button')) {
        return;
      }
      const save = editor.querySelector('[data-costing-save]');
      if (save) {
        save.disabled = true;
      }
    }

    function updatePricingFields() {
      const method = editor.querySelector('[data-pricing-method]').value;
      const percentageField = editor.querySelector('[data-pricing-percentage-field]');
      const manualField = editor.querySelector('[data-manual-price-field]');
      const roundingField = editor.querySelector('[data-price-rounding]').closest('.form-field');
      percentageField.hidden = method === 'manual';
      manualField.hidden = method !== 'manual';
      editor.querySelector('[data-pricing-percentage]').required = method !== 'manual';
      editor.querySelector('[data-manual-price]').required = method === 'manual';
      roundingField.hidden = method === 'manual';
      editor.querySelector('[data-pricing-percentage-label]').textContent =
        method === 'markup' ? 'Markup (%)' : 'Target margin (%)';
      editor.querySelector('[data-pricing-percentage]').max =
        method === 'markup' ? '10000' : '99.99';
    }

    function setEditorSelection(row) {
      const productSelect = editor.querySelector('[data-costing-product]');
      const versionSelect = editor.querySelector('[data-costing-version]');
      const recipeSelect = editor.querySelector('[data-costing-recipe]');
      fillProductOptions(productSelect, row.productId);
      fillVersionOptions(versionSelect, row.productId, row.variantId);
      fillRecipeOptions(recipeSelect, row.productId, row.variantId, row.recipeId);
      context = {
        productId: Number(row.productId),
        variantId: row.variantId ? Number(row.variantId) : null,
        recipeId: row.recipeId ? Number(row.recipeId) : null
      };
      editor.querySelector('[data-costing-editor-title]').textContent =
        `${row.productName}${row.variantName ? ` · ${row.variantName}` : ''}`;
    }

    async function loadSavedConfiguration() {
      const costRows = editor.querySelector('[data-cost-rows]');
      costRows.replaceChildren();
      const result = editor.querySelector('[data-costing-result]');
      result.hidden = true;
      editor.querySelector('[data-costing-save]').disabled = true;
      const inline = editor.querySelector('[data-costing-inline-message]');
      inline.hidden = true;
      const inputContext = {
        productId: context.productId,
        variantId: context.variantId,
        recipeId: context.recipeId
      };
      if (!context.recipeId) {
        editor.querySelector('[data-cost-empty]').hidden = false;
        return;
      }
      let history;
      try {
        history = await window.businessManager.getCostingHistory(inputContext);
      } catch (error) {
        showMessage(error.message || 'Unable to load the previous costing configuration.');
        return;
      }
      const latest = history[0];
      if (latest) {
        for (const cost of latest.additionalCosts) {
          addCostRow(cost);
        }
        editor.querySelector('[data-pricing-method]').value = latest.pricing.method;
        editor.querySelector('[data-pricing-percentage]').value =
          percentToBpsText(latest.pricing.inputPercentageBps);
        editor.querySelector('[data-manual-price]').value =
          latest.pricing.manualPriceCents === null ? '' : (latest.pricing.manualPriceCents / 100).toFixed(2);
        editor.querySelector('[data-price-rounding]').value = latest.pricing.roundingMethod;
        inline.textContent = latest.status === 'historical'
          ? 'Source recipe or ingredient prices changed since this saved snapshot. Recalculate and review it before saving a new snapshot.'
          : 'Loaded the latest saved additional costs and pricing settings for this product and version.';
        inline.hidden = false;
      } else {
        editor.querySelector('[data-pricing-method]').value = 'target_margin';
        editor.querySelector('[data-pricing-percentage]').value = '35.00';
        editor.querySelector('[data-manual-price]').value = '';
        editor.querySelector('[data-price-rounding]').value = 'none';
      }
      updatePricingFields();
      editor.querySelector('[data-cost-empty]').hidden = costRows.children.length > 0;
    }

    async function openEditor(row) {
      showMessage('');
      renderEditorShell();
      editor.hidden = false;
      catalogPanel.hidden = true;
      setEditorSelection(row);
      await loadSavedConfiguration();
      editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function closeEditor() {
      editor.hidden = true;
      catalogPanel.hidden = false;
      context = null;
      renderCatalog();
    }

    function buildInput() {
      const productId = Number(editor.querySelector('[data-costing-product]').value);
      const variantValue = editor.querySelector('[data-costing-version]').value;
      const recipeValue = editor.querySelector('[data-costing-recipe]').value;
      const method = editor.querySelector('[data-pricing-method]').value;
      const percentage = editor.querySelector('[data-pricing-percentage]').value;
      return {
        productId,
        variantId: variantValue ? Number(variantValue) : null,
        recipeId: recipeValue ? Number(recipeValue) : null,
        additionalCosts: currentAdditionalCosts(),
        pricing: {
          method,
          targetMargin: method === 'target_margin' ? percentage : undefined,
          markup: method === 'markup' ? percentage : undefined,
          manualPrice: editor.querySelector('[data-manual-price]').value,
          roundingMethod: editor.querySelector('[data-price-rounding]').value
        }
      };
    }

    function renderResult(data, isSaved = false) {
      const result = editor.querySelector('[data-costing-result]');
      result.replaceChildren();
      result.hidden = false;
      const warnings = data.warnings || [];
      if (warnings.length) {
        const warning = node('div', 'costing-warning');
        warning.append(node('strong', '', 'Review required'));
        const list = node('ul');
        warnings.forEach((text) => list.append(node('li', '', text)));
        warning.append(list);
        result.append(warning);
      }

      const title = node('div', 'costing-result-heading');
      title.append(
        node('div', '', ''),
        node('span', 'costing-snapshot-badge', isSaved ? 'Saved snapshot' : 'Preview only')
      );
      title.firstChild.append(
        node('h3', '', 'Cost breakdown'),
        node('p', '', `${data.recipeName} · Yield ${scaled(data.yieldQuantityMicros)} ${data.yieldUnit}`)
      );
      result.append(title);

      const tableWrap = node('div', 'costing-table-scroll');
      const table = node('table', 'costing-breakdown-table');
      table.innerHTML = '<thead><tr><th>Ingredient</th><th>Recipe quantity</th><th>Unit cost</th><th>Line cost</th></tr></thead>';
      const body = document.createElement('tbody');
      for (const line of data.ingredients) {
        const row = document.createElement('tr');
        const amount = node('td', '', `${scaled(line.quantityMicros)} ${line.unit}`);
        const unitCostCell = node('td', '', unitCost(line.unitCostScaled, line.baseUnit));
        row.append(
          node('td', 'costing-ingredient-name', line.ingredientName),
          amount,
          unitCostCell,
          node('td', '', money(line.lineCostCents))
        );
        body.append(row);
      }
      table.append(body);
      tableWrap.append(table);
      result.append(tableWrap);

      if (data.additionalCosts && data.additionalCosts.length) {
        const costWrap = node('div', 'costing-table-scroll costing-additional-breakdown');
        const costTable = node('table', 'costing-breakdown-table');
        costTable.innerHTML = '<thead><tr><th>Additional cost</th><th>Category</th><th>Application</th><th>Batch amount</th></tr></thead>';
        const costBody = document.createElement('tbody');
        for (const cost of data.additionalCosts) {
          const row = document.createElement('tr');
          const application = cost.applicationMethod === 'batch_fixed'
            ? 'Fixed per batch'
            : cost.applicationMethod === 'per_unit'
              ? `Per unit · ${money(cost.amountCents)}`
              : `${percentFromBps(cost.percentageBps)}% of ${cost.percentageBasis === 'ingredients' ? 'ingredients' : 'base production'}`;
          row.append(
            node('td', 'costing-ingredient-name', cost.name),
            node('td', '', cost.categoryName),
            node('td', '', application),
            node('td', '', money(cost.calculatedAmountCents))
          );
          costBody.append(row);
        }
        costTable.append(costBody);
        costWrap.append(costTable);
        result.append(costWrap);
      }

      const totals = node('div', 'costing-total-grid');
      [
        ['Ingredients', data.totalIngredientCostCents],
        ['Additional costs', data.totalAdditionalCostCents],
        ['Batch production cost', data.totalProductionCostCents],
        ['Cost per finished unit', data.costPerUnitCents],
        ['Suggested / selected price', data.pricing.sellingPriceCents],
        ['Profit per unit', data.pricing.profitPerUnitCents],
        ['Profit per batch', data.pricing.profitPerBatchCents]
      ].forEach(([label, cents]) => {
        const item = node('div', 'costing-total-item');
        item.append(node('span', '', label), node('strong', '', money(cents)));
        totals.append(item);
      });
      result.append(totals);

      if (data.categoryTotals && data.categoryTotals.length) {
        const categoryBreakdown = node('div', 'costing-category-breakdown');
        categoryBreakdown.append(node('h4', '', 'Additional cost by category'));
        const categoryList = node('ul');
        data.categoryTotals.forEach((item) => {
          const entry = node('li');
          entry.append(node('span', '', item.categoryName), node('strong', '', money(item.amountCents)));
          categoryList.append(entry);
        });
        categoryBreakdown.append(categoryList);
        result.append(categoryBreakdown);
      }

      const profitability = node('p', 'costing-profitability');
      profitability.textContent =
        `Profit margin: ${data.pricing.marginBps === null ? '—' : `${percentFromBps(data.pricing.marginBps)}%`} · ` +
        `Markup: ${data.pricing.markupBps === null ? '—' : `${percentFromBps(data.pricing.markupBps)}%`}`;
      result.append(profitability);

      if (data.marginComparisons && data.marginComparisons.length) {
        const compare = node('div', 'costing-margin-comparisons');
        compare.append(node('h4', '', 'Target margin comparison'));
        const grid = node('div', 'costing-comparison-grid');
        for (const item of data.marginComparisons) {
          const card = node('div', 'costing-comparison-item');
          card.append(
            node('span', '', `${percentFromBps(item.marginBps)}% margin`),
            node('strong', '', money(item.priceCents))
          );
          grid.append(card);
        }
        compare.append(grid);
        result.append(compare);
      }

      if (isSaved) {
        result.prepend(node('p', 'costing-saved-message', `Snapshot saved on ${data.createdAt}.`));
      }
    }

    async function recalculate() {
      showMessage('');
      try {
        const input = buildInput();
        if (!input.recipeId) {
          throw new Error('Choose a recipe before calculating its cost.');
        }
        const result = await window.businessManager.previewCosting(input);
        renderResult(result);
        editor.querySelector('[data-costing-save]').disabled = false;
        editor.querySelector('[data-cost-empty]').hidden =
          editor.querySelector('[data-cost-rows]').children.length > 0;
      } catch (error) {
        editor.querySelector('[data-costing-result]').hidden = true;
        editor.querySelector('[data-costing-save]').disabled = true;
        showMessage(error.message || 'Unable to calculate this costing.');
      }
    }

    async function saveSnapshot() {
      showMessage('');
      try {
        const saved = await window.businessManager.saveCosting(buildInput());
        renderResult(saved, true);
        editor.querySelector('[data-costing-save]').disabled = true;
        await refreshCatalog();
      } catch (error) {
        showMessage(error.message || 'Unable to save this costing snapshot.');
      }
    }

    async function openHistory(row) {
      if (!row.recipeId) {
        showMessage('Add a recipe before viewing costing history.');
        return;
      }
      try {
        const records = await window.businessManager.getCostingHistory({
          productId: row.productId,
          variantId: row.variantId,
          recipeId: row.recipeId
        });
        historyList.replaceChildren();
        if (!records.length) {
          historyList.append(node('p', 'costing-history-empty', 'No saved costing snapshots yet.'));
        }
        for (const snapshot of records) {
          const details = document.createElement('details');
          details.className = 'costing-history-item';
          const summary = document.createElement('summary');
          summary.append(
            node('strong', '', snapshot.createdAt),
            statusTag(snapshot.status === 'current' ? 'costed' : 'needs_review'),
            node('span', '', `Batch ${money(snapshot.totalProductionCostCents)} · Unit ${money(snapshot.costPerUnitCents)} · Price ${money(snapshot.pricing.sellingPriceCents)}`)
          );
          details.append(summary);
          const body = node('div', 'costing-history-details');
          body.append(node('p', '', `Saved names: ${snapshot.productName}${snapshot.variantName ? ` · ${snapshot.variantName}` : ''} · ${snapshot.recipeName}`));
          body.append(node('p', '', `Ingredients: ${money(snapshot.totalIngredientCostCents)} · Additional costs: ${money(snapshot.totalAdditionalCostCents)}`));
          if (snapshot.sourceWarning) {
            body.append(node('p', 'costing-row-warning', `Current source could not be compared: ${snapshot.sourceWarning}`));
          }
          const ingredientList = node('ul');
          for (const ingredient of snapshot.ingredients) {
            ingredientList.append(node(
              'li',
              '',
              `${ingredient.ingredientName}: ${scaled(ingredient.quantityMicros)} ${ingredient.unit} · ` +
                `package ${scaled(ingredient.purchaseQuantityMicros)} ${ingredient.purchaseUnit} at ${money(ingredient.purchasePriceCents)} · ` +
                `line cost ${money(ingredient.lineCostCents)}`
            ));
          }
          body.append(ingredientList);
          if (snapshot.additionalCosts.length) {
            const costs = node('ul');
            snapshot.additionalCosts.forEach((cost) => costs.append(
              node('li', '', `${cost.categoryName} · ${cost.name}: ${money(cost.calculatedAmountCents)}`)
            ));
            body.append(costs);
          }
          details.append(body);
          historyList.append(details);
        }
        historyDialog.showModal();
      } catch (error) {
        showMessage(error.message || 'Unable to load costing history.');
      }
    }

    async function renderCategories() {
      categories = await window.businessManager.listCostingCategories(true);
      editor.querySelectorAll('[data-cost-category]').forEach((select) => {
        const selected = select.value;
        select.replaceChildren(new Option('Select category', ''));
        categories.forEach((item) => {
          select.append(new Option(
            item.status === 'archived' ? `${item.name} (archived)` : item.name,
            String(item.id)
          ));
        });
        select.value = selected;
      });
      categoryList.replaceChildren();
      if (!categories.length) {
        categoryList.append(node('p', 'costing-category-empty', 'No cost categories yet.'));
      }
      for (const category of categories) {
        const row = node('div', 'costing-category-row');
        const name = document.createElement('input');
        name.value = category.name;
        name.maxLength = 80;
        name.setAttribute('aria-label', `Category name: ${category.name}`);
        const status = node(
          'span',
          `costing-status costing-category-status-${category.status}`,
          category.status === 'active' ? 'Active' : 'Archived'
        );
        const save = node('button', 'table-action', 'Rename');
        save.type = 'button';
        save.addEventListener('click', async () => {
          try {
            await window.businessManager.saveCostingCategory({ id: category.id, name: name.value });
            await renderCategories();
          } catch (error) {
            showCategoryError(error.message || 'Unable to rename this category.');
          }
        });
        const archive = node('button', 'table-action', category.status === 'active' ? 'Archive' : 'Restore');
        archive.type = 'button';
        archive.addEventListener('click', async () => {
          try {
            await window.businessManager.setCostingCategoryArchived(
              category.id,
              category.status === 'active'
            );
            await renderCategories();
          } catch (error) {
            showCategoryError(error.message || 'Unable to change category status.');
          }
        });
        row.append(name, status, save, archive);
        categoryList.append(row);
      }
    }

    workspace.querySelector('[data-costing-categories]').addEventListener('click', async () => {
      showCategoryError('');
      try {
        await renderCategories();
        categoryDialog.showModal();
      } catch (error) {
        showMessage(error.message || 'Unable to load cost categories.');
      }
    });
    workspace.querySelector('[data-costing-category-close]').addEventListener('click', () => categoryDialog.close());
    categoryForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      showCategoryError('');
      try {
        await window.businessManager.saveCostingCategory({ name: categoryForm.elements.name.value });
        categoryForm.reset();
        await renderCategories();
      } catch (error) {
        showCategoryError(error.message || 'Unable to add this category.');
      }
    });
    workspace.querySelector('[data-costing-history-close]').addEventListener('click', () => historyDialog.close());
    initializeCalculatorSelectors(
      simpleProduct,
      simpleVersion,
      simpleRecipe,
      () => {
        manualPriceOverride = false;
        simpleSellingPrice.value = '';
        latestSimplePreview = null;
        recalculateSimpleCosting();
      }
    );
    initializeCalculatorSelectors(
      requirementsProduct,
      requirementsVersion,
      requirementsRecipe,
      recalculateRequirements
    );
    simpleMarkup.addEventListener('input', recalculateSimpleCosting);
    simpleSellingPrice.addEventListener('input', () => {
      manualPriceOverride = simpleSellingPrice.value.trim() !== '';
      recalculateSimpleCosting();
    });
    simpleUseSuggested.addEventListener('click', resetManualPriceOverride);
    simpleSave.addEventListener('click', saveSimpleCosting);
    requirementsOrders.addEventListener('input', recalculateRequirements);
    requirementsPieces.addEventListener('input', recalculateRequirements);
    workspace.querySelector('[data-costing-add]').addEventListener('click', async () => {
      const firstProduct = catalog[0];
      if (!firstProduct) {
        showMessage('Create a product and recipe before starting a costing.');
        return;
      }
      const version = firstProduct.versions[0] || null;
      const recipe = firstProduct.recipes.find((item) =>
        item.variantId === null || item.variantId === (version ? version.id : null)
      ) || null;
      await openEditor({
        productId: firstProduct.id,
        productName: firstProduct.name,
        variantId: version ? version.id : null,
        variantName: version ? version.name : null,
        recipeId: recipe ? recipe.id : null,
        recipeName: recipe ? recipe.name : null
      });
    });
    search.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(renderCatalog, 120);
    });
    statusFilter.addEventListener('change', renderCatalog);

    async function initialize() {
      try {
        catalog = await window.businessManager.getCostingCatalog();
        [
          [simpleProduct, simpleVersion, simpleRecipe],
          [requirementsProduct, requirementsVersion, requirementsRecipe]
        ].forEach(([productSelect, versionSelect, recipeSelect]) => {
          fillProductOptions(productSelect, '');
          fillVersionOptions(versionSelect, '', '');
          fillRecipeOptions(recipeSelect, '', '', '');
        });
        categories = await window.businessManager.listCostingCategories(true);
        await refreshCatalog();
      } catch (error) {
        showMessage(error.message || 'Unable to load costing data.');
      }
    }

    initialize();
  }

  window.costingPage = Object.freeze({ mount });
})();
