function validateDateRange(input = {}) {
  const startDate = input.startDate === undefined ? '' : input.startDate;
  const endDate = input.endDate === undefined ? '' : input.endDate;

  if (startDate && !/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
    throw new Error('Start date must be in YYYY-MM-DD format.');
  }
  if (endDate && !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    throw new Error('End date must be in YYYY-MM-DD format.');
  }
  if (startDate && endDate && startDate > endDate) {
    throw new Error('Start date cannot be after end date.');
  }

  return { startDate, endDate };
}

function createReportsService(database, { ingredients, products, recipes, costing, orders, expenses, inventory }) {
  return {
    overview(input = {}) {
      const { startDate, endDate } = validateDateRange(input);

      const orderFilters = { status: 'all', sortBy: 'orderDate', sortDirection: 'desc' };
      if (startDate) orderFilters.startDate = startDate;
      if (endDate) orderFilters.endDate = endDate;

      const orderSummary = orders.summary();
      const orderDashboard = orders.dashboard();
      const expenseSummary = expenses.summary();
      const inventorySummary = inventory.summary();

      const totalRevenueCents = orderDashboard.totalRevenueCents || 0;
      const totalExpenseCents = expenseSummary.totalAmountCents || 0;
      const netProfitCents = totalRevenueCents - totalExpenseCents;

      const paidOrders = orderDashboard.paidOrderCount || 0;
      const unpaidOrders = orderDashboard.unpaidOrderCount || 0;
      const totalOrders = paidOrders + unpaidOrders;

      return {
        period: { startDate, endDate },
        totals: {
          totalOrders,
          paidOrders,
          unpaidOrders,
          totalRevenueCents,
          totalExpenseCents,
          netProfitCents
        },
        orders: {
          byPaymentStatus: orderDashboard.byPaymentStatus || [],
          byFulfillmentStatus: orderDashboard.byFulfillmentStatus || [],
          upcomingFulfillment: orderDashboard.upcomingFulfillment || []
        },
        expenses: {
          totalExpenseCount: expenseSummary.totalExpenseCount || 0,
          totalAmountCents: expenseSummary.totalAmountCents || 0,
          byCategory: expenseSummary.byCategory || [],
          recent: expenseSummary.recent || []
        },
        inventory: {
          totalTransactions: inventorySummary.totalTransactions || 0,
          totalStockInMicros: inventorySummary.totalStockInMicros || 0,
          totalStockOutMicros: inventorySummary.totalStockOutMicros || 0,
          lowStockCount: inventorySummary.lowStockCount || 0
        }
      };
    },

    salesReport(input = {}) {
      const { startDate, endDate } = validateDateRange(input);
      const filters = { status: 'all', sortBy: 'orderDate', sortDirection: 'desc' };
      if (startDate) filters.startDate = startDate;
      if (endDate) filters.endDate = endDate;

      const ordersList = orders.list(filters);
      const dashboard = orders.dashboard();

      const dailySales = {};
      for (const order of ordersList) {
        const date = order.orderDate;
        if (!dailySales[date]) {
          dailySales[date] = { orderCount: 0, revenueCents: 0 };
        }
        dailySales[date].orderCount += 1;
        dailySales[date].revenueCents += order.total_cents || 0;
      }

      return {
        period: { startDate, endDate },
        summary: {
          totalOrders: ordersList.length,
          totalRevenueCents: dashboard.totalRevenueCents || 0,
          paidOrderCount: dashboard.paidOrderCount || 0,
          unpaidOrderCount: dashboard.unpaidOrderCount || 0
        },
        dailySales: Object.entries(dailySales)
          .map(([date, data]) => ({ date, ...data }))
          .sort((a, b) => a.date.localeCompare(b.date))
      };
    },

    expenseReport(input = {}) {
      const { startDate, endDate } = validateDateRange(input);
      const filters = { status: 'all', sortBy: 'expenseDate', sortDirection: 'desc' };
      if (startDate) filters.startDate = startDate;
      if (endDate) filters.endDate = endDate;

      const expensesList = expenses.list(filters);
      const summary = expenses.summary();

      const monthlyExpenses = {};
      for (const expense of expensesList) {
        const month = expense.expenseDate.substring(0, 7);
        if (!monthlyExpenses[month]) {
          monthlyExpenses[month] = { expenseCount: 0, amountCents: 0 };
        }
        monthlyExpenses[month].expenseCount += 1;
        monthlyExpenses[month].amountCents += expense.amountCents || 0;
      }

      return {
        period: { startDate, endDate },
        summary: {
          totalExpenseCount: summary.totalExpenseCount || 0,
          totalAmountCents: summary.totalAmountCents || 0
        },
        byCategory: summary.byCategory || [],
        monthlyExpenses: Object.entries(monthlyExpenses)
          .map(([month, data]) => ({ month, ...data }))
          .sort((a, b) => a.month.localeCompare(b.month)),
        recent: summary.recent || []
      };
    },

    inventoryReport(input = {}) {
      const stockLevels = inventory.stockLevels();
      const recentTransactions = inventory.recentTransactions(50);

      const lowStock = stockLevels.filter(
        (item) => item.current_stock_micros <= 0
      );

      return {
        stockLevels,
        lowStock,
        lowStockCount: lowStock.length,
        recentTransactions
      };
    },

    profitabilityReport(input = {}) {
      const { startDate, endDate } = validateDateRange(input);

      const orderFilters = { status: 'all', sortBy: 'orderDate', sortDirection: 'desc' };
      if (startDate) orderFilters.startDate = startDate;
      if (endDate) orderFilters.endDate = endDate;

      const orderDashboard = orders.dashboard();
      const expenseSummary = expenses.summary();

      const totalRevenueCents = orderDashboard.totalRevenueCents || 0;
      const totalExpenseCents = expenseSummary.totalAmountCents || 0;
      const netProfitCents = totalRevenueCents - totalExpenseCents;
      const profitMargin = totalRevenueCents > 0
        ? Math.round((netProfitCents / totalRevenueCents) * 10000) / 100
        : 0;

      return {
        period: { startDate, endDate },
        totalRevenueCents,
        totalExpenseCents,
        netProfitCents,
        profitMargin,
        paidOrderCount: orderDashboard.paidOrderCount || 0,
        totalExpenseCount: expenseSummary.totalExpenseCount || 0
      };
    }
  };
}

module.exports = { createReportsService, validateDateRange };