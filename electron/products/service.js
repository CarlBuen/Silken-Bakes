const { createProductRepository } = require('./repository');
const {
  validateArchiveStatus,
  validateCategoryInput,
  validateId,
  validateListFilters,
  validateProductInput,
  validateVersionInput
} = require('./validation');

function validateOptionalId(input, fieldName) {
  return input === undefined || input === null
    ? null
    : validateId(input, fieldName);
}

function createProductService(database) {
  const repository = createProductRepository(database);

  function requireProduct(id) {
    const product = repository.getById(id);
    if (!product) {
      throw new Error('Product was not found.');
    }
    return product;
  }

  function requireVersion(productId, versionId) {
    const version = repository.getVersion(productId, versionId);
    if (!version) {
      throw new Error('Product version was not found.');
    }
    return version;
  }

  return {
    list(filters) {
      return repository.list(validateListFilters(filters));
    },

    summary() {
      return repository.summary();
    },

    categories() {
      return repository.categories();
    },

    listCategories() {
      return repository.listCategories();
    },

    saveCategory(input) {
      const category = validateCategoryInput(input);
      const id = validateOptionalId(input.id, 'Product category identifier');
      return repository.transaction(() => {
        if (id !== null && !repository.getCategoryById(id)) {
          throw new Error('Product category was not found.');
        }
        if (repository.findCategoryName(category.name, id) !== null) {
          throw new Error('A product category with this name already exists.');
        }
        let categoryId = id;
        if (categoryId === null) {
          categoryId = repository.insertCategory(category);
        } else {
          repository.updateCategory(categoryId, category);
        }
        return repository.getCategoryById(categoryId);
      });
    },

    setCategoryArchived(id, archived) {
      const categoryId = validateId(id, 'Product category identifier');
      const nextArchived = validateArchiveStatus(archived);
      return repository.transaction(() => {
        if (!repository.getCategoryById(categoryId)) {
          throw new Error('Product category was not found.');
        }
        repository.setCategoryArchived(categoryId, nextArchived);
        return repository.getCategoryById(categoryId);
      });
    },

    details(id) {
      const productId = validateId(id, 'Product identifier');
      const product = repository.details(productId);
      if (!product) {
        throw new Error('Product was not found.');
      }
      return product;
    },

    image(id) {
      const productId = validateId(id, 'Product identifier');
      requireProduct(productId);
      const image = repository.image(productId);
      return image ? `data:${image.mimeType};base64,${image.data.toString('base64')}` : null;
    },

    save(input) {
      const product = validateProductInput(input);
      const id = validateOptionalId(input.id, 'Product identifier');

      return repository.transaction(() => {
        const existing = id === null ? null : requireProduct(id);
        if (repository.findActiveProductName(product.name, id) !== null) {
          throw new Error('An active product with this name already exists.');
        }

        const categoryId = existing &&
          existing.category.toLowerCase() === product.category.toLowerCase()
          ? existing.categoryId
          : repository.getOrCreateCategory(product.category);
        let productId = id;
        if (productId === null) {
          productId = repository.insertProduct(product, categoryId);
        } else {
          repository.updateProduct(productId, product, categoryId);
        }
        return repository.details(productId);
      });
    },

    setArchived(id, archived) {
      const productId = validateId(id, 'Product identifier');
      const nextArchived = validateArchiveStatus(archived);

      return repository.transaction(() => {
        const product = requireProduct(productId);
        if (!nextArchived && repository.findActiveProductName(product.name, productId) !== null) {
          throw new Error('Another active product already uses this name.');
        }
        repository.setArchived(productId, nextArchived);
        return repository.details(productId);
      });
    },

    saveVersion(productId, input) {
      const parentId = validateId(productId, 'Product identifier');
      const version = validateVersionInput(input);
      const versionId = validateOptionalId(input.id, 'Product version identifier');

      return repository.transaction(() => {
        requireProduct(parentId);
        if (versionId !== null) {
          requireVersion(parentId, versionId);
        }
        if (repository.findActiveVersionName(parentId, version.name, versionId) !== null) {
          throw new Error('An active version with this name already exists for the product.');
        }

        let savedId = versionId;
        if (savedId === null) {
          savedId = repository.insertVersion(parentId, version);
        } else {
          repository.updateVersion(parentId, savedId, version);
        }
        return repository.getVersion(parentId, savedId);
      });
    },

    duplicateVersion(productId, versionId, newName) {
      const parentId = validateId(productId, 'Product identifier');
      const sourceId = validateId(versionId, 'Product version identifier');
      const versionName = typeof newName === 'string' ? newName.trim() : '';
      const version = validateVersionInput({ name: versionName });

      return repository.transaction(() => {
        requireProduct(parentId);
        const source = requireVersion(parentId, sourceId);
        if (repository.findActiveVersionName(parentId, version.name) !== null) {
          throw new Error('An active version with this name already exists for the product.');
        }

        return repository.getVersion(
          parentId,
          repository.insertVersion(parentId, {
            ...version,
            sizeDescription: source.sizeDescription,
            diameter: source.diameter,
            servings: source.servings,
            packagingDescription: source.packagingDescription,
            notes: source.notes
          })
        );
      });
    },

    setVersionArchived(productId, versionId, archived) {
      const parentId = validateId(productId, 'Product identifier');
      const id = validateId(versionId, 'Product version identifier');
      const nextArchived = validateArchiveStatus(archived);

      return repository.transaction(() => {
        requireProduct(parentId);
        const version = requireVersion(parentId, id);
        if (!nextArchived && repository.findActiveVersionName(parentId, version.name, id) !== null) {
          throw new Error('Another active version already uses this name for the product.');
        }
        repository.setVersionArchived(parentId, id, nextArchived);
        return repository.getVersion(parentId, id);
      });
    }
  };
}

module.exports = { createProductService };
