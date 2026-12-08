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

  function mount(container, onBack) {
    const workspace = document.createElement('section');
    workspace.className = 'category-workspace';
    container.replaceChildren(workspace);
    workspace.innerHTML = `
      <section class="page-heading category-heading">
        <div>
          <p class="eyebrow">PRODUCT ORGANIZATION</p>
          <h1>Product categories</h1>
          <p class="page-description">Create, rename, and archive categories used by your catalog.</p>
        </div>
        <div class="category-heading-actions">
          <button class="button button-secondary" type="button" data-category-back>Back to products</button>
          <button class="button button-primary" type="button" data-category-add>Add category</button>
        </div>
      </section>
      <p class="category-message" role="alert" hidden></p>
      <section class="category-panel" aria-label="Product categories">
        <div class="category-table-scroll">
          <table class="category-table">
            <thead>
              <tr><th>Category</th><th>Description</th><th>Products</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody data-category-rows></tbody>
          </table>
        </div>
        <p class="category-empty" hidden>No categories yet. Add one to organize your products.</p>
      </section>
      <dialog class="product-dialog category-dialog" aria-labelledby="category-form-title">
        <form data-category-form>
          <div class="dialog-heading">
            <div><p class="eyebrow">PRODUCT ORGANIZATION</p><h2 id="category-form-title">Add category</h2></div>
            <button class="icon-button" type="button" data-category-close aria-label="Close dialog">×</button>
          </div>
          <input name="id" type="hidden" />
          <label class="form-field"><span>Category name <b>Required</b></span>
            <input name="name" type="text" maxlength="60" required autocomplete="off" />
          </label>
          <label class="form-field category-description-field"><span>Description <em>Optional</em></span>
            <textarea name="description" rows="3" maxlength="500"></textarea>
          </label>
          <p class="form-error" data-category-error role="alert" hidden></p>
          <div class="dialog-actions">
            <button class="button button-secondary" type="button" data-category-close>Cancel</button>
            <button class="button button-primary" type="submit">Save category</button>
          </div>
        </form>
      </dialog>
    `;

    const tableBody = container.querySelector('[data-category-rows]');
    const dialog = container.querySelector('.category-dialog');
    const form = container.querySelector('[data-category-form]');
    const error = container.querySelector('[data-category-error]');
    const message = container.querySelector('.category-message');

    function showMessage(text) {
      message.textContent = text;
      message.hidden = !text;
    }

    function showFormError(text) {
      error.textContent = text;
      error.hidden = !text;
    }

    function openForm(category = null) {
      form.reset();
      showFormError('');
      form.elements.id.value = category ? String(category.id) : '';
      form.elements.name.value = category ? category.name : '';
      form.elements.description.value = category ? category.description : '';
      container.querySelector('#category-form-title').textContent = category ? 'Edit category' : 'Add category';
      dialog.showModal();
      form.elements.name.focus();
    }

    function render(categories) {
      tableBody.replaceChildren();
      container.querySelector('.category-empty').hidden = categories.length > 0;
      categories.forEach((category) => {
        const row = document.createElement('tr');
        const name = element('td', 'category-name', category.name);
        const description = element('td', '', category.description || '—');
        const productCount = element('td', 'numeric-cell', String(category.productCount));
        const statusCell = document.createElement('td');
        const status = element(
          'span',
          `status-pill ${category.status === 'active' ? 'status-pill-active' : 'status-pill-archived'}`,
          category.status === 'active' ? 'Active' : 'Archived'
        );
        statusCell.append(status);
        const actions = element('td', 'category-actions');
        const edit = element('button', 'table-action', 'Edit');
        edit.type = 'button';
        edit.dataset.categoryEdit = String(category.id);
        edit.setAttribute('aria-label', `Edit ${category.name}`);
        const archive = element(
          'button',
          'table-action',
          category.status === 'active' ? 'Archive' : 'Restore'
        );
        archive.type = 'button';
        archive.dataset.categoryArchive = String(category.id);
        archive.dataset.archived = String(category.status === 'active');
        archive.setAttribute(
          'aria-label',
          `${category.status === 'active' ? 'Archive' : 'Restore'} ${category.name}`
        );
        actions.append(edit, archive);
        row.append(name, description, productCount, statusCell, actions);
        tableBody.append(row);
      });
    }

    async function load() {
      showMessage('');
      try {
        const categories = await window.businessManager.listProductCategories();
        if (workspace.isConnected) {
          render(categories);
        }
      } catch (loadError) {
        if (workspace.isConnected) {
          showMessage(`Unable to load product categories: ${loadError.message}`);
        }
      }
    }

    workspace.addEventListener('click', async (event) => {
      if (event.target.closest('[data-category-back]')) {
        onBack();
        return;
      }
      if (event.target.closest('[data-category-add]')) {
        openForm();
        return;
      }
      if (event.target.closest('[data-category-close]')) {
        dialog.close();
        return;
      }
      const edit = event.target.closest('[data-category-edit]');
      if (edit) {
        try {
          const category = (await window.businessManager.listProductCategories())
            .find((item) => item.id === Number(edit.dataset.categoryEdit));
          if (category) {
            openForm(category);
          }
        } catch (loadError) {
          showMessage(`Unable to open category: ${loadError.message}`);
        }
        return;
      }
      const archive = event.target.closest('[data-category-archive]');
      if (archive) {
        const archived = archive.dataset.archived === 'true';
        if (archived && !window.confirm('Archive this category? Products that already use it will remain unchanged.')) {
          return;
        }
        try {
          await window.businessManager.setProductCategoryArchived(
            Number(archive.dataset.categoryArchive),
            archived
          );
          await load();
        } catch (errorResult) {
          showMessage(`Unable to ${archived ? 'archive' : 'restore'} category: ${errorResult.message}`);
        }
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      showFormError('');
      if (!form.reportValidity()) {
        return;
      }
      const payload = {
        name: form.elements.name.value,
        description: form.elements.description.value
      };
      if (form.elements.id.value) {
        payload.id = Number(form.elements.id.value);
      }
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        await window.businessManager.saveProductCategory(payload);
        dialog.close();
        await load();
      } catch (saveError) {
        showFormError(saveError.message);
      } finally {
        submit.disabled = false;
      }
    });

    load();
  }

  window.productCategoryPage = Object.freeze({ mount });
})();
