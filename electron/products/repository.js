const productSelect = `
  SELECT
    p.id,
    p.name,
    p.category_id AS categoryId,
    c.name AS category,
    p.description,
    p.notes,
    CASE WHEN p.image_data IS NULL THEN 0 ELSE 1 END AS hasImage,
    CASE p.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    p.created_at AS createdAt,
    p.updated_at AS updatedAt
  FROM products p
  JOIN product_categories c ON c.id = p.category_id
`;

const versionSelect = `
  SELECT
    id,
    product_id AS productId,
    name,
    size_description AS sizeDescription,
    diameter,
    servings,
    packaging_description AS packagingDescription,
    notes,
    CASE archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    created_at AS createdAt,
    updated_at AS updatedAt
  FROM product_versions
`;

const sortExpressions = Object.freeze({
  name: 'p.name COLLATE NOCASE',
  category: 'c.name COLLATE NOCASE',
  versionCount: 'versionCount',
  createdAt: 'p.created_at',
  updatedAt: 'p.updated_at',
  status: 'p.archived'
});

function escapeLike(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

function createProductRepository(database) {
  function getById(id) {
    const row = database.prepare(`${productSelect} WHERE p.id = ?`).get(id);
    return row ? { ...row } : null;
  }

  function getVersion(productId, versionId) {
    const row = database.prepare(`${versionSelect} WHERE product_id = ? AND id = ?`)
      .get(productId, versionId);
    return row ? { ...row } : null;
  }

  return {
    transaction(callback) {
      database.exec('BEGIN IMMEDIATE');
      try {
        const result = callback();
        database.exec('COMMIT');
        return result;
      } catch (error) {
        database.exec('ROLLBACK');
        throw error;
      }
    },

    getById,

    findActiveProductName(name, excludedId = null) {
      const row = excludedId === null
        ? database.prepare(`
          SELECT id FROM products
          WHERE name = ? COLLATE NOCASE AND archived = 0
        `).get(name)
        : database.prepare(`
          SELECT id FROM products
          WHERE name = ? COLLATE NOCASE AND archived = 0 AND id != ?
        `).get(name, excludedId);
      return row ? row.id : null;
    },

    getOrCreateCategory(name) {
      database.prepare(`
        INSERT INTO product_categories (name, updated_at) VALUES (?, datetime('now'))
        ON CONFLICT(name) DO NOTHING
      `).run(name);
      const category = database.prepare(`
        SELECT id, archived FROM product_categories WHERE name = ? COLLATE NOCASE
      `).get(name);
      if (!category || category.archived) {
        throw new Error('This category is archived. Restore it before assigning it to a product.');
      }
      return category.id;
    },

    getCategoryById(id) {
      const row = database.prepare(`
        SELECT id, name, description, archived,
               created_at AS createdAt, updated_at AS updatedAt
        FROM product_categories
        WHERE id = ?
      `).get(id);
      return row ? { ...row, status: row.archived ? 'archived' : 'active' } : null;
    },

    findCategoryName(name, excludedId = null) {
      const row = excludedId === null
        ? database.prepare(`
          SELECT id FROM product_categories WHERE name = ? COLLATE NOCASE
        `).get(name)
        : database.prepare(`
          SELECT id FROM product_categories
          WHERE name = ? COLLATE NOCASE AND id != ?
        `).get(name, excludedId);
      return row ? row.id : null;
    },

    insertCategory(category) {
      const result = database.prepare(`
        INSERT INTO product_categories (name, description, updated_at)
        VALUES (?, ?, datetime('now'))
      `).run(category.name, category.description);
      return Number(result.lastInsertRowid);
    },

    updateCategory(id, category) {
      database.prepare(`
        UPDATE product_categories
        SET name = ?, description = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(category.name, category.description, id);
    },

    setCategoryArchived(id, archived) {
      database.prepare(`
        UPDATE product_categories
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
    },

    insertProduct(product, categoryId) {
      const result = database.prepare(`
        INSERT INTO products (
          name, category_id, description, notes, image_data, image_mime_type
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        product.name,
        categoryId,
        product.description,
        product.notes,
        product.image ? product.image.data : null,
        product.image ? product.image.mimeType : null
      );
      return Number(result.lastInsertRowid);
    },

    updateProduct(id, product, categoryId) {
      if (product.image) {
        database.prepare(`
          UPDATE products
          SET name = ?, category_id = ?, description = ?, notes = ?,
              image_data = ?, image_mime_type = ?, updated_at = datetime('now')
          WHERE id = ?
        `).run(
          product.name,
          categoryId,
          product.description,
          product.notes,
          product.image.data,
          product.image.mimeType,
          id
        );
      } else if (product.removeImage) {
        database.prepare(`
          UPDATE products
          SET name = ?, category_id = ?, description = ?, notes = ?,
              image_data = NULL, image_mime_type = NULL, updated_at = datetime('now')
          WHERE id = ?
        `).run(product.name, categoryId, product.description, product.notes, id);
      } else {
        database.prepare(`
          UPDATE products
          SET name = ?, category_id = ?, description = ?, notes = ?, updated_at = datetime('now')
          WHERE id = ?
        `).run(product.name, categoryId, product.description, product.notes, id);
      }
    },

    list(filters) {
      const conditions = [];
      const parameters = [];

      if (filters.status !== 'all') {
        conditions.push('p.archived = ?');
        parameters.push(filters.status === 'archived' ? 1 : 0);
      }
      if (filters.category) {
        conditions.push('c.name = ? COLLATE NOCASE');
        parameters.push(filters.category);
      }
      if (filters.search) {
        const search = `%${escapeLike(filters.search)}%`;
        conditions.push(`(
          p.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          c.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          p.description LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
        parameters.push(search, search, search);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const sortExpression = sortExpressions[filters.sortBy];
      const direction = filters.sortDirection.toUpperCase();
      const rows = database.prepare(`
        SELECT
          p.id,
          p.name,
          c.name AS category,
          CASE p.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
          p.created_at AS createdAt,
          p.updated_at AS updatedAt,
          CASE WHEN p.image_data IS NULL THEN 0 ELSE 1 END AS hasImage,
          COUNT(v.id) AS versionCount
        FROM products p
        JOIN product_categories c ON c.id = p.category_id
        LEFT JOIN product_versions v ON v.product_id = p.id
        ${whereClause}
        GROUP BY p.id
        ORDER BY ${sortExpression} ${direction}, p.id ASC
      `).all(...parameters);
      return rows.map((row) => ({ ...row }));
    },

    summary() {
      const row = database.prepare(`
        SELECT
          COALESCE(SUM(CASE WHEN archived = 0 THEN 1 ELSE 0 END), 0) AS activeCount,
          COALESCE(SUM(CASE WHEN archived = 1 THEN 1 ELSE 0 END), 0) AS archivedCount
        FROM products
      `).get();
      return {
        activeCount: row.activeCount,
        archivedCount: row.archivedCount,
        versionCount: database.prepare('SELECT COUNT(*) AS count FROM product_versions').get().count,
        categoryCount: database.prepare('SELECT COUNT(*) AS count FROM product_categories').get().count
      };
    },

    categories() {
      return database.prepare(`
        SELECT name FROM product_categories
        ORDER BY archived ASC, name COLLATE NOCASE
      `).all().map((row) => row.name);
    },

    listCategories() {
      return database.prepare(`
        SELECT
          c.id,
          c.name,
          c.description,
          CASE c.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
          c.created_at AS createdAt,
          c.updated_at AS updatedAt,
          COUNT(p.id) AS productCount
        FROM product_categories c
        LEFT JOIN products p ON p.category_id = c.id
        GROUP BY c.id
        ORDER BY c.archived ASC, c.name COLLATE NOCASE ASC
      `).all().map((row) => ({ ...row }));
    },

    details(id) {
      const product = getById(id);
      if (!product) {
        return null;
      }
      const versions = database.prepare(`
        ${versionSelect}
        WHERE product_id = ?
        ORDER BY archived ASC, name COLLATE NOCASE ASC, id ASC
      `).all(id).map((row) => ({ ...row }));
      return { ...product, versions };
    },

    image(id) {
      const row = database.prepare(`
        SELECT image_data AS data, image_mime_type AS mimeType
        FROM products
        WHERE id = ?
      `).get(id);
      return row && row.data
        ? { data: Buffer.from(row.data), mimeType: row.mimeType }
        : null;
    },

    setArchived(id, archived) {
      database.prepare(`
        UPDATE products
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
    },

    findActiveVersionName(productId, name, excludedId = null) {
      const row = excludedId === null
        ? database.prepare(`
          SELECT id FROM product_versions
          WHERE product_id = ? AND name = ? COLLATE NOCASE AND archived = 0
        `).get(productId, name)
        : database.prepare(`
          SELECT id FROM product_versions
          WHERE product_id = ? AND name = ? COLLATE NOCASE
            AND archived = 0 AND id != ?
        `).get(productId, name, excludedId);
      return row ? row.id : null;
    },

    getVersion,

    insertVersion(productId, version) {
      const result = database.prepare(`
        INSERT INTO product_versions (
          product_id, name, size_description, diameter, servings,
          packaging_description, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        productId,
        version.name,
        version.sizeDescription,
        version.diameter,
        version.servings,
        version.packagingDescription,
        version.notes
      );
      return Number(result.lastInsertRowid);
    },

    updateVersion(productId, id, version) {
      database.prepare(`
        UPDATE product_versions
        SET name = ?, size_description = ?, diameter = ?, servings = ?,
            packaging_description = ?, notes = ?, updated_at = datetime('now')
        WHERE product_id = ? AND id = ?
      `).run(
        version.name,
        version.sizeDescription,
        version.diameter,
        version.servings,
        version.packagingDescription,
        version.notes,
        productId,
        id
      );
    },

    setVersionArchived(productId, id, archived) {
      database.prepare(`
        UPDATE product_versions
        SET archived = ?, updated_at = datetime('now')
        WHERE product_id = ? AND id = ?
      `).run(archived ? 1 : 0, productId, id);
    }
  };
}

module.exports = { createProductRepository };
const { Buffer } = require('buffer');

