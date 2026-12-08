const { parseFixedDecimal } = require('../ingredients/calculations');

const categorySelect = `
  SELECT
    id,
    name,
    description,
    archived,
    created_at AS createdAt,
    updated_at AS updatedAt
  FROM expense_categories
`;

const expenseSelect = `
  SELECT
    e.id,
    e.category_id AS categoryId,
    c.name AS categoryName,
    e.name,
    e.amount_cents AS amountCents,
    e.expense_date AS expenseDate,
    e.notes,
    e.archived,
    e.created_at AS createdAt,
    e.updated_at AS updatedAt
  FROM expenses e
  JOIN expense_categories c ON c.id = e.category_id
`;

const sortExpressions = Object.freeze({
  name: 'e.name COLLATE NOCASE',
  category: 'c.name COLLATE NOCASE',
  amount: 'e.amount_cents',
  expenseDate: 'e.expense_date',
  createdAt: 'e.created_at'
});

function escapeLike(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

function createExpensesRepository(database) {
  function getCategoryById(id) {
    const row = database.prepare(`${categorySelect} WHERE id = ?`).get(id);
    return row ? { ...row, status: row.archived ? 'archived' : 'active' } : null;
  }

  function getExpenseById(id) {
    const row = database.prepare(`${expenseSelect} WHERE e.id = ?`).get(id);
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

    categories(includeArchived = false) {
      const where = includeArchived ? '' : 'WHERE archived = 0';
      return database.prepare(`
        SELECT
          c.id,
          c.name,
          c.description,
          c.archived,
          c.created_at AS createdAt,
          c.updated_at AS updatedAt,
          COUNT(e.id) AS expenseCount
        FROM expense_categories c
        LEFT JOIN expenses e ON e.category_id = c.id
        ${where}
        GROUP BY c.id
        ORDER BY c.archived ASC, c.name COLLATE NOCASE
      `).all().map((row) => ({ ...row, status: row.archived ? 'archived' : 'active' }));
    },

    getCategoryById,

    saveCategory(input) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new Error('Expense category details are required.');
      }
      const categoryId = input.id === undefined || input.id === null || input.id === ''
        ? null
        : validateExpenseId(input.id, 'Expense category identifier');
      const name = requiredText(input.name, 'Category name', 80);
      const description = optionalText(input.description, 'Description', 500);

      if (categoryId !== null && !getCategoryById(categoryId)) {
        throw new Error('Expense category was not found.');
      }

      const existing = categoryId === null
        ? database.prepare(`SELECT id FROM expense_categories WHERE name = ? COLLATE NOCASE`).get(name)
        : database.prepare(`SELECT id FROM expense_categories WHERE name = ? COLLATE NOCASE AND id != ?`).get(name, categoryId);
      if (existing) {
        throw new Error('An expense category with this name already exists.');
      }

      if (categoryId === null) {
        const result = database.prepare(`
          INSERT INTO expense_categories (name, description)
          VALUES (?, ?)
        `).run(name, description);
        return getCategoryById(Number(result.lastInsertRowid));
      }

      database.prepare(`
        UPDATE expense_categories
        SET name = ?, description = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(name, description, categoryId);
      return getCategoryById(categoryId);
    },

    setCategoryArchived(id, archived) {
      const categoryId = validateExpenseId(id, 'Expense category identifier');
      if (typeof archived !== 'boolean') {
        throw new Error('Expense category status change is invalid.');
      }
      if (!getCategoryById(categoryId)) {
        throw new Error('Expense category was not found.');
      }
      database.prepare(`
        UPDATE expense_categories
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, categoryId);
      return getCategoryById(categoryId);
    },

    list(filters) {
      const validated = validateListFilters(filters);
      const conditions = [];
      const parameters = [];

      if (validated.status !== 'all') {
        conditions.push('e.archived = ?');
        parameters.push(validated.status === 'archived' ? 1 : 0);
      }
      if (validated.category) {
        conditions.push('c.name = ? COLLATE NOCASE');
        parameters.push(validated.category);
      }
      if (validated.search) {
        const search = `%${escapeLike(validated.search)}%`;
        conditions.push(`(
          e.name LIKE ? ESCAPE '\\\\' COLLATE NOCASE OR
          c.name LIKE ? ESCAPE '\\\\' COLLATE NOCASE OR
          e.notes LIKE ? ESCAPE '\\\\' COLLATE NOCASE
        )`);
        parameters.push(search, search, search);
      }
      if (validated.startDate) {
        conditions.push('e.expense_date >= ?');
        parameters.push(validated.startDate);
      }
      if (validated.endDate) {
        conditions.push('e.expense_date <= ?');
        parameters.push(validated.endDate);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const sortExpression = sortExpressions[validated.sortBy];
      const direction = validated.sortDirection.toUpperCase();
      const rows = database.prepare(`
        ${expenseSelect}
        ${whereClause}
        ORDER BY ${sortExpression} ${direction}, e.id ASC
      `).all(...parameters);

      return rows.map((row) => ({ ...row }));
    },

    getExpenseById,

    saveExpense(input) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new Error('Expense details are required.');
      }

      const categoryId = validateExpenseId(input.categoryId, 'Category identifier');
      const name = requiredText(input.name, 'Expense name', 120);
      const amountCents = parseFixedDecimal(input.amount, 2, 'Amount');
      if (amountCents <= 0) {
        throw new Error('Amount must be greater than zero.');
      }
      const expenseDate = requiredText(input.expenseDate, 'Expense date', 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) {
        throw new Error('Expense date must be in YYYY-MM-DD format.');
      }
      const notes = optionalText(input.notes, 'Notes', 2000);

      if (!getCategoryById(categoryId)) {
        throw new Error('Expense category was not found.');
      }

      return database.transaction(() => {
        const expenseId = input.id === undefined || input.id === null || input.id === ''
          ? null
          : validateExpenseId(input.id, 'Expense identifier');

        if (expenseId === null) {
          const result = database.prepare(`
            INSERT INTO expenses (category_id, name, amount_cents, expense_date, notes)
            VALUES (?, ?, ?, ?, ?)
          `).run(categoryId, name, amountCents, expenseDate, notes);
          return getExpenseById(Number(result.lastInsertRowid));
        }

        const existing = getExpenseById(expenseId);
        if (!existing) {
          throw new Error('Expense was not found.');
        }

        database.prepare(`
          UPDATE expenses
          SET category_id = ?, name = ?, amount_cents = ?, expense_date = ?, notes = ?,
              updated_at = datetime('now')
          WHERE id = ?
        `).run(categoryId, name, amountCents, expenseDate, notes, expenseId);
        return getExpenseById(expenseId);
      });
    },

    setExpenseArchived(id, archived) {
      const expenseId = validateExpenseId(id, 'Expense identifier');
      if (typeof archived !== 'boolean') {
        throw new Error('Expense status change is invalid.');
      }
      const existing = getExpenseById(expenseId);
      if (!existing) {
        throw new Error('Expense was not found.');
      }
      database.prepare(`
        UPDATE expenses
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, expenseId);
      return getExpenseById(expenseId);
    },

    summary() {
      const totalExpenses = database.prepare(`
        SELECT COUNT(*) AS count, COALESCE(SUM(amount_cents), 0) AS total
        FROM expenses WHERE archived = 0
      `).get();

      const byCategory = database.prepare(`
        SELECT
          c.name AS categoryName,
          COUNT(e.id) AS expenseCount,
          COALESCE(SUM(e.amount_cents), 0) AS totalCents
        FROM expense_categories c
        LEFT JOIN expenses e ON e.category_id = c.id AND e.archived = 0
        GROUP BY c.id
        ORDER BY totalCents DESC
      `).all().map((row) => ({ ...row }));

      const recent = database.prepare(`
        ${expenseSelect}
        WHERE e.archived = 0
        ORDER BY e.expense_date DESC, e.created_at DESC
        LIMIT 10
      `).all().map((row) => ({ ...row }));

      return {
        totalExpenseCount: totalExpenses.count,
        totalAmountCents: totalExpenses.total,
        byCategory,
        recent
      };
    }
  };
}

module.exports = { createExpensesRepository };

function validateListFilters(filters = {}) {
  if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
    throw new Error('Expense filters are invalid.');
  }

  const search = filters.search === undefined ? '' : filters.search;
  const category = filters.category === undefined ? '' : filters.category;
  const status = filters.status === undefined ? 'all' : filters.status;
  const sortBy = filters.sortBy === undefined ? 'expenseDate' : filters.sortBy;
  const sortDirection = filters.sortDirection === undefined ? 'desc' : filters.sortDirection;
  const startDate = filters.startDate === undefined ? '' : filters.startDate;
  const endDate = filters.endDate === undefined ? '' : filters.endDate;

  if (typeof search !== 'string' || search.length > 100) {
    throw new Error('Search text cannot exceed 100 characters.');
  }
  if (typeof category !== 'string' || category.length > 80) {
    throw new Error('Category filter is invalid.');
  }
  if (!['all', 'archived'].includes(status)) {
    throw new Error('Expense status filter is invalid.');
  }
  if (!['name', 'category', 'amount', 'expenseDate', 'createdAt'].includes(sortBy)) {
    throw new Error('Expense sort field is invalid.');
  }
  if (!['asc', 'desc'].includes(sortDirection)) {
    throw new Error('Expense sort direction is invalid.');
  }

  return {
    search: search.trim(),
    category: category.trim(),
    status,
    sortBy,
    sortDirection,
    startDate,
    endDate
  };
}
function validateExpenseId(id, fieldName) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(`${fieldName} is invalid.`);
  }
  return id;
}

function requiredText(value, fieldName, maxLength) {
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} is required.`);
  }
  const text = value.trim();
  if (!text || text.length > maxLength) {
    throw new Error(`${fieldName} must be between 1 and ${maxLength} characters.`);
  }
  return text;
}

function optionalText(value, fieldName, maxLength) {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} must be text.`);
  }
  const text = value.trim();
  if (text.length > maxLength) {
    throw new Error(`${fieldName} cannot exceed ${maxLength} characters.`);
  }
  return text;
}