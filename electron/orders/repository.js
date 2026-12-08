function createOrderRepository(database) {
  function details(id) {
    const row = database.prepare(`
      SELECT
        id,
        order_number AS orderNumber,
        customer_name AS customerName,
        contact_number AS contactNumber,
        delivery_address AS deliveryAddress,
        customer_notes AS customerNotes,
        order_date AS orderDate,
        fulfillment_date AS fulfillmentDate,
        fulfillment_method AS fulfillmentMethod,
        fulfillment_status AS fulfillmentStatus,
        payment_status AS paymentStatus,
        payment_method AS paymentMethod,
        payment_method_other AS paymentMethodOther,
        subtotal_cents AS subtotalCents,
        discount_cents AS discountCents,
        delivery_fee_cents AS deliveryFeeCents,
        total_cents AS totalCents,
        order_notes AS orderNotes,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM orders
      WHERE id = ?
    `).get(id);
    if (!row) {
      return null;
    }
    return {
      ...row,
      items: database.prepare(`
        SELECT
          id,
          order_id AS orderId,
          product_id AS productId,
          variant_id AS variantId,
          costing_id AS costingId,
          product_name_snapshot AS productName,
          variant_name_snapshot AS variantName,
          recipe_name_snapshot AS recipeName,
          costing_created_at_snapshot AS costingCreatedAt,
          quantity,
          unit_price_cents AS unitPriceCents,
          line_subtotal_cents AS lineSubtotalCents,
          created_at AS createdAt,
          updated_at AS updatedAt
        FROM order_items
        WHERE order_id = ?
        ORDER BY id
      `).all(id).map((item) => ({ ...item }))
    };
  }

  function transaction(callback) {
    database.exec('BEGIN IMMEDIATE');
    try {
      const result = callback();
      database.exec('COMMIT');
      return result;
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
  }

  return {
    transaction,

    details,

    insert(order, orderNumber) {
      const result = database.prepare(`
        INSERT INTO orders (
          order_number, customer_name, contact_number, delivery_address,
          customer_notes, order_date, fulfillment_date, fulfillment_method,
          fulfillment_status, payment_status, payment_method, payment_method_other,
          subtotal_cents, discount_cents, delivery_fee_cents, total_cents, order_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        orderNumber,
        order.customerName,
        order.contactNumber,
        order.deliveryAddress,
        order.customerNotes,
        order.orderDate,
        order.fulfillmentDate,
        order.fulfillmentMethod,
        order.fulfillmentStatus,
        order.paymentStatus,
        order.paymentMethod,
        order.paymentMethodOther,
        order.subtotalCents,
        order.discountCents,
        order.deliveryFeeCents,
        order.totalCents,
        order.orderNotes
      );
      return Number(result.lastInsertRowid);
    },

    nextOrderNumber(today) {
      const prefix = `SB-${today.replaceAll('-', '')}-`;
      const count = database.prepare(`
        SELECT COUNT(*) AS count
        FROM orders
        WHERE order_number LIKE ?
      `).get(`${prefix}%`).count;
      return `${prefix}${String(count + 1).padStart(4, '0')}`;
    },

    update(id, order) {
      database.prepare(`
        UPDATE orders
        SET
          customer_name = ?,
          contact_number = ?,
          delivery_address = ?,
          customer_notes = ?,
          order_date = ?,
          fulfillment_date = ?,
          fulfillment_method = ?,
          fulfillment_status = ?,
          payment_status = ?,
          payment_method = ?,
          payment_method_other = ?,
          subtotal_cents = ?,
          discount_cents = ?,
          delivery_fee_cents = ?,
          total_cents = ?,
          order_notes = ?,
          updated_at = datetime('now')
        WHERE id = ?
      `).run(
        order.customerName,
        order.contactNumber,
        order.deliveryAddress,
        order.customerNotes,
        order.orderDate,
        order.fulfillmentDate,
        order.fulfillmentMethod,
        order.fulfillmentStatus,
        order.paymentStatus,
        order.paymentMethod,
        order.paymentMethodOther,
        order.subtotalCents,
        order.discountCents,
        order.deliveryFeeCents,
        order.totalCents,
        order.orderNotes,
        id
      );
    },

    insertItem(orderId, item) {
      const result = database.prepare(`
        INSERT INTO order_items (
          order_id, product_id, variant_id, costing_id,
          product_name_snapshot, variant_name_snapshot, recipe_name_snapshot,
          costing_created_at_snapshot, quantity, unit_price_cents, line_subtotal_cents
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        orderId,
        item.productId,
        item.variantId,
        item.costingId,
        item.productName,
        item.variantName,
        item.recipeName,
        item.costingCreatedAt,
        item.quantity,
        item.unitPriceCents,
        item.lineSubtotalCents
      );
      return Number(result.lastInsertRowid);
    },

    updateItem(orderId, item) {
      database.prepare(`
        UPDATE order_items
        SET quantity = ?, line_subtotal_cents = ?, updated_at = datetime('now')
        WHERE id = ? AND order_id = ?
      `).run(item.quantity, item.lineSubtotalCents, item.id, orderId);
    },

    replaceItem(orderId, item) {
      database.prepare(`
        UPDATE order_items
        SET
          product_id = ?,
          variant_id = ?,
          costing_id = ?,
          product_name_snapshot = ?,
          variant_name_snapshot = ?,
          recipe_name_snapshot = ?,
          costing_created_at_snapshot = ?,
          quantity = ?,
          unit_price_cents = ?,
          line_subtotal_cents = ?,
          updated_at = datetime('now')
        WHERE id = ? AND order_id = ?
      `).run(
        item.productId,
        item.variantId,
        item.costingId,
        item.productName,
        item.variantName,
        item.recipeName,
        item.costingCreatedAt,
        item.quantity,
        item.unitPriceCents,
        item.lineSubtotalCents,
        item.id,
        orderId
      );
    },

    removeItemsExcept(orderId, retainedIds) {
      if (retainedIds.length === 0) {
        database.prepare('DELETE FROM order_items WHERE order_id = ?').run(orderId);
        return;
      }
      const placeholders = retainedIds.map(() => '?').join(', ');
      database.prepare(`
        DELETE FROM order_items
        WHERE order_id = ? AND id NOT IN (${placeholders})
      `).run(orderId, ...retainedIds);
    },

    list(filters) {
      const conditions = [];
      const parameters = [];
      if (filters.search) {
        const escaped = filters.search.replace(/[\\%_]/g, '\\$&');
        const pattern = `%${escaped}%`;
        conditions.push(`(
          order_number LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          customer_name LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
        parameters.push(pattern, pattern);
      }
      if (filters.dateFrom) {
        conditions.push('order_date >= ?');
        parameters.push(filters.dateFrom);
      }
      if (filters.dateTo) {
        conditions.push('order_date <= ?');
        parameters.push(filters.dateTo);
      }
      if (filters.paymentStatus !== 'all') {
        conditions.push('payment_status = ?');
        parameters.push(filters.paymentStatus);
      }
      if (filters.fulfillmentStatus !== 'all') {
        conditions.push('fulfillment_status = ?');
        parameters.push(filters.fulfillmentStatus);
      }
      if (filters.fulfillmentMethod !== 'all') {
        conditions.push('fulfillment_method = ?');
        parameters.push(filters.fulfillmentMethod);
      }

      const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      return database.prepare(`
        SELECT
          o.id,
          o.order_number AS orderNumber,
          o.customer_name AS customerName,
          o.order_date AS orderDate,
          o.fulfillment_date AS fulfillmentDate,
          o.fulfillment_method AS fulfillmentMethod,
          o.fulfillment_status AS fulfillmentStatus,
          o.payment_status AS paymentStatus,
          o.payment_method AS paymentMethod,
          o.payment_method_other AS paymentMethodOther,
          o.total_cents AS totalCents,
          COUNT(item.id) AS itemCount
        FROM orders o
        LEFT JOIN order_items item ON item.order_id = o.id
        ${where}
        GROUP BY o.id
        ORDER BY o.order_date ${filters.sortDirection.toUpperCase()}, o.id ${filters.sortDirection.toUpperCase()}
      `).all(...parameters).map((row) => ({ ...row }));
    },

    summary() {
      const row = database.prepare(`
        SELECT
          COUNT(*) AS totalOrders,
          COALESCE(SUM(fulfillment_status = 'pending'), 0) AS pendingOrders,
          COALESCE(SUM(fulfillment_status = 'preparing'), 0) AS preparingOrders,
          COALESCE(SUM(fulfillment_status = 'ready_for_pickup'), 0) AS readyForPickup,
          COALESCE(SUM(fulfillment_status = 'out_for_delivery'), 0) AS outForDelivery,
          COALESCE(SUM(fulfillment_status = 'delivered'), 0) AS deliveredOrders,
          COALESCE(SUM(payment_status = 'paid'), 0) AS paidOrders,
          COALESCE(SUM(payment_status = 'unpaid'), 0) AS unpaidOrders
        FROM orders
      `).get();
      return { ...row };
    },

    upcoming(today, method) {
      return database.prepare(`
        SELECT
          id,
          order_number AS orderNumber,
          customer_name AS customerName,
          fulfillment_date AS fulfillmentDate,
          fulfillment_status AS fulfillmentStatus,
          total_cents AS totalCents
        FROM orders
        WHERE fulfillment_method = ?
          AND fulfillment_date >= ?
          AND fulfillment_status NOT IN ('completed', 'cancelled', 'delivered')
        ORDER BY fulfillment_date, id
        LIMIT 5
      `).all(method, today).map((row) => ({ ...row }));
    },

    updatePayment(id, payment) {
      database.prepare(`
        UPDATE orders
        SET payment_status = ?, payment_method = ?, payment_method_other = ?,
            updated_at = datetime('now')
        WHERE id = ?
      `).run(
        payment.paymentStatus,
        payment.paymentMethod,
        payment.paymentMethodOther,
        id
      );
    },

    updateFulfillment(id, status) {
      database.prepare(`
        UPDATE orders
        SET fulfillment_status = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(status, id);
    }
  };
}

module.exports = { createOrderRepository };
