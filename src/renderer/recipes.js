(() => {
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function quantityFromMicros(value) {
    return (value / 1_000_000).toFixed(6).replace(/\.?0+$/, '');
  }

  function formatDate(value) {
    if (!value) {
      return '—';
    }
    const date = new Date(`${value.replace(' ', 'T')}Z`);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium' }).format(date);
  }

  function mount(container, onBack) {
    const workspace = document.createElement('section');
    workspace.className = 'recipe-workspace';
    container.replaceChildren(workspace);
    workspace.innerHTML = `
      <section class="page-heading recipe-heading">
        <div>
          <p class="eyebrow">PRODUCT & RECIPE MANAGEMENT</p>
          <h1>Recipes</h1>
          <p class="page-description">Define ingredient quantities and batch yields for your products.</p>
        </div>
        <div class="recipe-heading-actions">
          <button class="button button-secondary" type="button" data-recipes-ingredients>Manage ingredients</button>
          <button class="button button-secondary" type="button" data-recipes-back>Products</button>
          <button class="button button-primary" type="button" data-recipe-add>Add recipe</button>
        </div>
      </section>
      <p class="recipe-message" role="alert" hidden></p>
      <section class="recipe-panel" aria-label="Recipe catalog">
        <div class="recipe-toolbar">
          <label class="search-control">
            <svg class="icon" aria-hidden="true"><use href="#icon-search"></use></svg>
            <span class="visually-hidden">Search recipes</span>
            <input type="search" data-recipe-search placeholder="Search recipes or products" />
          </label>
          <label class="filter-control"><span>Product</span><select data-recipe-product-filter></select></label>
          <label class="filter-control"><span>Version</span><select data-recipe-version-filter disabled></select></label>
          <label class="filter-control">
            <span>Status</span>
            <select data-recipe-status>
              <option value="active">Active</option>
              <option value="archived">Archived</option>
              <option value="all">All statuses</option>
            </select>
          </label>
        </div>
        <div class="recipe-list" data-recipe-list></div>
        <p class="recipe-empty" data-recipe-empty hidden>No recipes match these filters.</p>
      </section>
      <dialog class="product-dialog recipe-dialog" aria-labelledby="recipe-form-title">
        <form data-recipe-form>
          <div class="dialog-heading">
            <div><p class="eyebrow">RECIPE DETAILS</p><h2 id="recipe-form-title">Add recipe</h2></div>
            <button class="icon-button" type="button" data-recipe-close aria-label="Close dialog">×</button>
          </div>
          <input name="id" type="hidden" />
          <div class="recipe-form-grid">
            <label class="form-field"><span>Product <b>Required</b></span>
              <select name="productId" required></select>
            </label>
            <label class="form-field"><span>Product version <em>Optional</em></span>
              <select name="variantId"><option value="">Applies to the whole product</option></select>
            </label>
            <label class="form-field recipe-form-wide"><span>Recipe name <b>Required</b></span>
              <input name="name" type="text" maxlength="120" required autocomplete="off" />
            </label>
            <label class="form-field recipe-form-wide"><span>Description <em>Optional</em></span>
              <textarea name="description" rows="2" maxlength="2000"></textarea>
            </label>
            <label class="form-field"><span>Expected batch yield <b>Required</b></span>
              <input name="yieldQuantity" type="number" min="0.000001" step="0.000001" required />
            </label>
            <label class="form-field"><span>Yield unit <b>Required</b></span>
              <input name="yieldUnit" type="text" maxlength="80" placeholder="For example, whole cheesecake" required />
            </label>
            <label class="form-field recipe-form-wide"><span>Preparation instructions <em>Optional</em></span>
              <textarea name="preparationNotes" rows="3" maxlength="5000"></textarea>
            </label>
          </div>
          <section class="recipe-ingredient-picker" aria-label="Add a recipe ingredient">
            <h3>Ingredients</h3>
            <p class="recipe-picker-help">Choose existing active ingredients. Units are limited to the ingredient's measurement group.</p>
            <div class="recipe-picker-grid">
              <label class="form-field recipe-picker-search"><span>Find ingredient</span>
                <input type="search" data-ingredient-search placeholder="Search ingredients" autocomplete="off" />
              </label>
              <label class="form-field"><span>Ingredient</span>
                <select data-ingredient-select></select>
              </label>
              <label class="form-field"><span>Quantity</span>
                <input type="number" data-ingredient-quantity min="0.000001" step="0.000001" value="1" />
              </label>
              <label class="form-field"><span>Unit</span>
                <select data-ingredient-unit></select>
              </label>
              <button class="button button-secondary recipe-add-line" type="button" data-ingredient-add>Add ingredient</button>
            </div>
          </section>
          <div class="recipe-lines-scroll">
            <table class="recipe-lines-table">
              <thead><tr><th>Ingredient</th><th>Quantity</th><th>Unit</th><th>Action</th></tr></thead>
              <tbody data-recipe-lines></tbody>
            </table>
            <p class="recipe-lines-empty" data-lines-empty>No ingredients added yet.</p>
          </div>
          <p class="recipe-line-count" data-recipe-line-count>0 ingredients</p>
          <p class="form-error" data-recipe-error role="alert" hidden></p>
          <div class="dialog-actions">
            <button class="button button-secondary" type="button" data-recipe-close>Cancel</button>
            <button class="button button-primary" type="submit">Save recipe</button>
          </div>
        </form>
      </dialog>
    `;

    const message = container.querySelector('.recipe-message');
    const list = container.querySelector('[data-recipe-list]');
    const empty = container.querySelector('[data-recipe-empty]');
    const search = container.querySelector('[data-recipe-search]');
    const productFilter = container.querySelector('[data-recipe-product-filter]');
    const versionFilter = container.querySelector('[data-recipe-version-filter]');
    const statusFilter = container.querySelector('[data-recipe-status]');
    const dialog = container.querySelector('.recipe-dialog');
    const form = container.querySelector('[data-recipe-form]');
    const error = container.querySelector('[data-recipe-error]');
    const ingredientSearch = container.querySelector('[data-ingredient-search]');
    const ingredientSelect = container.querySelector('[data-ingredient-select]');
    const ingredientQuantity = container.querySelector('[data-ingredient-quantity]');
    const ingredientUnit = container.querySelector('[data-ingredient-unit]');
    const lineBody = container.querySelector('[data-recipe-lines]');
    let products = [];
    let ingredients = [];
    let lines = [];
    let searchTimer = null;
    let ingredientSearchTimer = null;
    let recipeRequest = 0;
    let ingredientRequest = 0;
    let versionRequest = 0;

    function showMessage(text) {
      message.textContent = text;
      message.hidden = !text;
    }

    function showError(text) {
      error.textContent = text;
      error.hidden = !text;
    }

    function fillProductSelect(select, selectedValue = '', emptyLabel = 'Select a product') {
      select.replaceChildren(
        new Option(emptyLabel, ''),
        ...products.map((product) => new Option(product.name, String(product.id)))
      );
      select.value = String(selectedValue || '');
    }

    async function fillVersionSelect(select, productId, selectedValue = '', includeArchived = false) {
      const request = ++versionRequest;
      select.replaceChildren(new Option('Applies to the whole product', ''));
      select.disabled = !productId;
      if (!productId) {
        return;
      }
      const versions = await window.businessManager.getRecipeProductVersions(
        Number(productId),
        includeArchived
      );
      if (request !== versionRequest || !workspace.isConnected) {
        return;
      }
      for (const version of versions) {
        const label = version.status === 'archived' ? `${version.name} (archived)` : version.name;
        select.append(new Option(label, String(version.id)));
      }
      select.value = selectedValue ? String(selectedValue) : '';
    }

    function renderIngredients() {
      lineBody.replaceChildren();
      container.querySelector('[data-lines-empty]').hidden = lines.length > 0;
      container.querySelector('[data-recipe-line-count]').textContent =
        `${lines.length} ${lines.length === 1 ? 'ingredient' : 'ingredients'}`;

      for (const line of lines) {
        const row = document.createElement('tr');
        const name = element('td', 'recipe-line-name');
        name.append(element('strong', '', line.ingredientName));
        if (line.ingredientStatus === 'archived') {
          name.append(element('span', 'recipe-archived-note', 'Archived ingredient'));
        }
        name.append(element('small', '', `${line.ingredientCategory} · ${line.measurementGroup}`));

        const quantityCell = document.createElement('td');
        const quantity = element('input', 'recipe-line-quantity');
        quantity.type = 'number';
        quantity.min = '0.000001';
        quantity.step = '0.000001';
        quantity.value = line.quantity;
        quantity.dataset.lineQuantity = String(line.ingredientId);
        quantity.setAttribute('aria-label', `${line.ingredientName} quantity`);
        quantityCell.append(quantity);

        const unitCell = document.createElement('td');
        const unit = document.createElement('select');
        unit.dataset.lineUnit = String(line.ingredientId);
        unit.setAttribute('aria-label', `${line.ingredientName} unit`);
        line.availableUnits.forEach((value) => unit.append(new Option(value, value)));
        unit.value = line.unit;
        unitCell.append(unit);

        const actionCell = document.createElement('td');
        const remove = element('button', 'table-action recipe-remove-line', 'Remove');
        remove.type = 'button';
        remove.dataset.lineRemove = String(line.ingredientId);
        remove.setAttribute('aria-label', `Remove ${line.ingredientName}`);
        actionCell.append(remove);
        row.append(name, quantityCell, unitCell, actionCell);
        lineBody.append(row);
      }
    }

    function renderRecipes(recipes) {
      list.replaceChildren();
      empty.hidden = recipes.length > 0;
      empty.textContent = search.value || productFilter.value || versionFilter.value ||
        statusFilter.value !== 'active'
        ? 'No recipes match these filters.'
        : 'No recipes yet. Add a recipe to define its ingredients and yield.';

      for (const recipe of recipes) {
        const card = element('article', `recipe-card${recipe.status === 'archived' ? ' is-archived' : ''}`);
        const copy = element('div', 'recipe-card-copy');
        const titleLine = element('div', 'recipe-card-title-line');
        titleLine.append(
          element('h2', '', recipe.name),
          element(
            'span',
            `status-pill ${recipe.status === 'active' ? 'status-pill-active' : 'status-pill-archived'}`,
            recipe.status === 'active' ? 'Active' : 'Archived'
          )
        );
        copy.append(titleLine);
        copy.append(element(
          'p',
          'recipe-card-product',
          `${recipe.productName}${recipe.variantName ? ` · ${recipe.variantName}` : ' · Whole product'}`
        ));
        copy.append(element(
          'p',
          'recipe-card-meta',
          `${recipe.ingredientCount} ${recipe.ingredientCount === 1 ? 'ingredient' : 'ingredients'} · Yield ${quantityFromMicros(recipe.yieldQuantityMicros)} ${recipe.yieldUnit} · Updated ${formatDate(recipe.updatedAt)}`
        ));
        if (recipe.description) {
          copy.append(element('p', 'recipe-card-description', recipe.description));
        }

        const actions = element('div', 'recipe-card-actions');
        const edit = element('button', 'button button-secondary', 'View / edit');
        edit.type = 'button';
        edit.dataset.recipeEdit = String(recipe.id);
        const archive = element(
          'button',
          recipe.status === 'active' ? 'button button-danger' : 'button button-secondary',
          recipe.status === 'active' ? 'Archive' : 'Restore'
        );
        archive.type = 'button';
        archive.dataset.recipeArchive = String(recipe.id);
        archive.dataset.archived = String(recipe.status === 'active');
        actions.append(edit, archive);
        card.append(copy, actions);
        list.append(card);
      }
    }

    async function loadRecipes() {
      const request = ++recipeRequest;
      showMessage('');
      try {
        const recipes = await window.businessManager.listRecipes({
          search: search.value,
          productId: productFilter.value ? Number(productFilter.value) : null,
          variantId: versionFilter.value ? Number(versionFilter.value) : null,
          status: statusFilter.value
        });
        if (request !== recipeRequest || !workspace.isConnected) {
          return;
        }
        renderRecipes(recipes);
      } catch (loadError) {
        if (request === recipeRequest && workspace.isConnected) {
          showMessage(`Unable to load recipes: ${loadError.message}`);
        }
      }
    }

    async function loadIngredientOptions(value = '') {
      const request = ++ingredientRequest;
      try {
        ingredients = await window.businessManager.searchRecipeIngredients(value);
        if (request !== ingredientRequest || !dialog.open || !workspace.isConnected) {
          return;
        }
        ingredientSelect.replaceChildren(
          new Option('Select an ingredient', ''),
          ...(ingredients.length
            ? ingredients.map((item) => new Option(
              `${item.name} · ${item.category} · ${item.baseUnit}`,
              String(item.id)
            ))
            : [new Option('No active ingredients found', '')])
        );
        updatePickerUnits();
      } catch (loadError) {
        showError(`Unable to search ingredients: ${loadError.message}`);
      }
    }

    function updatePickerUnits() {
      const item = ingredients.find((candidate) => candidate.id === Number(ingredientSelect.value));
      ingredientUnit.replaceChildren();
      if (!item) {
        ingredientUnit.append(new Option('Choose ingredient first', ''));
        ingredientUnit.disabled = true;
        return;
      }
      item.availableUnits.forEach((unit) => ingredientUnit.append(new Option(unit, unit)));
      ingredientUnit.value = item.baseUnit;
      ingredientUnit.disabled = false;
    }

    async function openForm(recipe = null) {
      form.reset();
      lines = [];
      showError('');
      form.elements.id.value = recipe ? String(recipe.id) : '';
      form.elements.name.value = recipe ? recipe.name : '';
      form.elements.description.value = recipe ? recipe.description : '';
      form.elements.yieldQuantity.value = recipe ? quantityFromMicros(recipe.yieldQuantityMicros) : '';
      form.elements.yieldUnit.value = recipe ? recipe.yieldUnit : '';
      form.elements.preparationNotes.value = recipe ? recipe.preparationNotes : '';
      fillProductSelect(form.elements.productId, recipe ? recipe.productId : productFilter.value);
      await fillVersionSelect(
        form.elements.variantId,
        form.elements.productId.value,
        recipe ? recipe.variantId : '',
        Boolean(recipe)
      );
      if (!workspace.isConnected) {
        return;
      }
      if (recipe) {
        lines = recipe.ingredients.map((item) => ({
          ingredientId: item.ingredientId,
          ingredientName: item.ingredientName,
          ingredientCategory: item.ingredientCategory,
          ingredientStatus: item.ingredientStatus,
          measurementGroup: item.measurementGroup,
          baseUnit: item.baseUnit,
          availableUnits: item.availableUnits,
          quantity: quantityFromMicros(item.quantityMicros),
          unit: item.unit
        }));
      }
      renderIngredients();
      ingredientSearch.value = '';
      container.querySelector('#recipe-form-title').textContent = recipe ? 'Edit recipe' : 'Add recipe';
      dialog.showModal();
      form.elements.name.focus();
      await loadIngredientOptions('');
    }

    async function archiveRecipe(id, archived) {
      try {
        const recipe = await window.businessManager.getRecipe(id);
        if (archived && !window.confirm(`Archive recipe "${recipe.name}"? It can be restored later.`)) {
          return;
        }
        await window.businessManager.setRecipeArchived(id, archived);
        await loadRecipes();
      } catch (archiveError) {
        showMessage(`Unable to ${archived ? 'archive' : 'restore'} recipe: ${archiveError.message}`);
      }
    }

    workspace.addEventListener('click', async (event) => {
      if (event.target.closest('[data-recipes-back]')) {
        onBack();
        return;
      }
      if (event.target.closest('[data-recipes-ingredients]')) {
        document.querySelector('.navigation-link[data-page="Ingredients"]')?.click();
        return;
      }
      if (event.target.closest('[data-recipe-add]')) {
        try {
          await openForm();
        } catch (openError) {
          showMessage(`Unable to open recipe form: ${openError.message}`);
        }
        return;
      }
      if (event.target.closest('[data-recipe-close]')) {
        dialog.close();
        return;
      }
      if (event.target.closest('[data-ingredient-add]')) {
        const ingredient = ingredients.find((item) => item.id === Number(ingredientSelect.value));
        if (!ingredient) {
          showError('Select an ingredient before adding it.');
          return;
        }
        if (lines.some((line) => line.ingredientId === ingredient.id)) {
          showError('This ingredient is already in the recipe.');
          return;
        }
        if (!ingredientQuantity.reportValidity()) {
          return;
        }
        lines.push({
          ingredientId: ingredient.id,
          ingredientName: ingredient.name,
          ingredientCategory: ingredient.category,
          ingredientStatus: 'active',
          measurementGroup: ingredient.measurementGroup,
          baseUnit: ingredient.baseUnit,
          availableUnits: ingredient.availableUnits,
          quantity: ingredientQuantity.value,
          unit: ingredientUnit.value
        });
        showError('');
        renderIngredients();
        ingredientSelect.value = '';
        ingredientQuantity.value = '1';
        updatePickerUnits();
        return;
      }
      const remove = event.target.closest('[data-line-remove]');
      if (remove) {
        lines = lines.filter((line) => line.ingredientId !== Number(remove.dataset.lineRemove));
        renderIngredients();
        return;
      }
      const edit = event.target.closest('[data-recipe-edit]');
      if (edit) {
        try {
          await openForm(await window.businessManager.getRecipe(Number(edit.dataset.recipeEdit)));
        } catch (openError) {
          showMessage(`Unable to open recipe: ${openError.message}`);
        }
        return;
      }
      const archive = event.target.closest('[data-recipe-archive]');
      if (archive) {
        await archiveRecipe(
          Number(archive.dataset.recipeArchive),
          archive.dataset.archived === 'true'
        );
      }
    });

    workspace.addEventListener('input', (event) => {
      if (event.target === search) {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(loadRecipes, 180);
      } else if (event.target === ingredientSearch) {
        clearTimeout(ingredientSearchTimer);
        ingredientSearchTimer = setTimeout(
          () => loadIngredientOptions(ingredientSearch.value),
          160
        );
      } else if (event.target.matches('[data-line-quantity]')) {
        const line = lines.find((item) => item.ingredientId === Number(event.target.dataset.lineQuantity));
        if (line) {
          line.quantity = event.target.value;
        }
      }
    });

    workspace.addEventListener('change', async (event) => {
      if (event.target === productFilter) {
        versionFilter.replaceChildren(new Option('All versions', ''));
        versionFilter.disabled = !productFilter.value;
        if (productFilter.value) {
          try {
            const versions = await window.businessManager.getRecipeProductVersions(Number(productFilter.value));
            versions.forEach((version) => versionFilter.append(new Option(version.name, String(version.id))));
          } catch (versionError) {
            showMessage(`Unable to load product versions: ${versionError.message}`);
          }
        }
        await loadRecipes();
      } else if (event.target === versionFilter || event.target === statusFilter) {
        await loadRecipes();
      } else if (event.target === ingredientSelect) {
        updatePickerUnits();
      } else if (event.target.matches('[data-line-unit]')) {
        const line = lines.find((item) => item.ingredientId === Number(event.target.dataset.lineUnit));
        if (line) {
          line.unit = event.target.value;
        }
      } else if (event.target === form.elements.productId) {
        try {
          await fillVersionSelect(form.elements.variantId, form.elements.productId.value);
        } catch (versionError) {
          showError(`Unable to load product versions: ${versionError.message}`);
        }
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      showError('');
      if (lines.length === 0) {
        showError('Add at least one ingredient to the recipe.');
        return;
      }
      for (const line of lines) {
        const qty = String(line.quantity || '').trim();
        if (!/^\d+(\.\d{1,6})?$/.test(qty) || Number(qty) <= 0) {
          showError(`Invalid quantity for ${line.ingredientName}. Use a positive number.`);
          return;
        }
      }
      const productId = Number(form.elements.productId.value);
      if (!productId || productId <= 0) {
        showError('Please select a product.');
        return;
      }
      const name = String(form.elements.name.value || '').trim();
      if (!name) {
        showError('Recipe name is required.');
        return;
      }
      const yieldQty = String(form.elements.yieldQuantity.value || '').trim();
      if (!/^\\d+(\\.\\d{1,6})?$/.test(yieldQty) || Number(yieldQty) <= 0) {
        showError('Expected batch yield must be a positive number.');
        return;
      }
      const yieldUnit = String(form.elements.yieldUnit.value || '').trim();
      if (!yieldUnit) {
        showError('Yield unit is required.');
        return;
      }
      const payload = {
        id: form.elements.id.value ? Number(form.elements.id.value) : undefined,
        productId: productId,
        variantId: form.elements.variantId.value ? Number(form.elements.variantId.value) : null,
        name: name,
        description: form.elements.description.value,
        yieldQuantity: yieldQty,
        yieldUnit: yieldUnit,
        preparationNotes: form.elements.preparationNotes.value,
        ingredients: lines.map((line) => ({
          ingredientId: line.ingredientId,
          quantity: line.quantity,
          unit: line.unit
        }))
      };
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        await window.businessManager.saveRecipe(payload);
        dialog.close();
        await loadRecipes();
      } catch (saveError) {
        showError(saveError.message);
      } finally {
        submit.disabled = false;
      }
    });

    async function initialize() {
      try {
        products = await window.businessManager.getRecipeProducts();
        fillProductSelect(productFilter);
        productFilter.options[0].textContent = 'All products';
        fillProductSelect(form.elements.productId);
        versionFilter.append(new Option('All versions', ''));
        await loadRecipes();
      } catch (initializeError) {
        showMessage(`Unable to initialize recipe management: ${initializeError.message}`);
      }
    }

    initialize();
  }

  window.recipePage = Object.freeze({ mount });
})();
