export const currency = (value) => new Intl.NumberFormat('en-GB', {
  style: 'currency', currency: 'GBP', maximumFractionDigits: 0,
}).format(value)
export const number = (value) => new Intl.NumberFormat('en-GB').format(value)
export const percent = (value) => value.toFixed(1) + '%'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const revenue = [8200, 10500, 9400, 12800, 11600, 15400, 14200, 17800, 16100, 19300, 18500, 22400]
const expenses = [5100, 6200, 5800, 7300, 6900, 8100, 7900, 9200, 8500, 10100, 9800, 11200]
const orders = [112, 138, 129, 165, 151, 194, 183, 220, 207, 248, 237, 281]
const customers = [79, 92, 88, 108, 102, 131, 120, 148, 139, 164, 158, 187]

// Monthly reporting records for a fictional business. Customers represent new customers.
export const monthlyData = [2025, 2026].flatMap((year) => months.map((month, index) => {
  const factor = year === 2025 ? 0.79 + (index % 3) * 0.015 : 1
  return {
    key: year + '-' + String(index + 1).padStart(2, '0'),
    label: month + ' ' + String(year).slice(2),
    revenue: Math.round(revenue[index] * factor),
    expenses: Math.round(expenses[index] * (year === 2025 ? 0.86 + (index % 3) * 0.012 : 1)),
    orders: Math.round(orders[index] * (year === 2025 ? 0.83 + (index % 4) * 0.01 : 1)),
    customers: Math.round(customers[index] * (year === 2025 ? 0.88 + (index % 3) * 0.012 : 1)),
  }
}))

export function totals(records) {
  const result = records.reduce((sum, row) => ({
    revenue: sum.revenue + row.revenue,
    expenses: sum.expenses + row.expenses,
    orders: sum.orders + row.orders,
    customers: sum.customers + row.customers,
  }), { revenue: 0, expenses: 0, orders: 0, customers: 0 })
  result.profit = result.revenue - result.expenses
  result.margin = result.revenue ? result.profit / result.revenue * 100 : 0
  return result
}

export const transactions = [
  { id: 'TXN-2048', customer: 'Olivia Thompson', service: 'Consulting', date: '2026-12-22', amount: 1250, status: 'Completed' },
  { id: 'TXN-2047', customer: 'James Wilson', service: 'Software licence', date: '2026-12-21', amount: 890, status: 'Pending' },
  { id: 'TXN-2046', customer: 'Sophia Martin', service: 'Development', date: '2026-12-20', amount: 2400, status: 'Completed' },
  { id: 'TXN-2045', customer: 'Noah Williams', service: 'Support package', date: '2026-12-19', amount: 450, status: 'Cancelled' },
  { id: 'TXN-2044', customer: 'Isabella Brown', service: 'Consulting', date: '2026-12-18', amount: 1750, status: 'Completed' },
  { id: 'TXN-2043', customer: 'Ethan Clarke', service: 'Development', date: '2026-12-14', amount: 1850, status: 'Completed' },
  { id: 'TXN-2042', customer: 'Maya Patel', service: 'Software licence', date: '2026-11-25', amount: 790, status: 'Completed' },
  { id: 'TXN-2041', customer: 'Leo Bennett', service: 'Support package', date: '2026-10-16', amount: 580, status: 'Completed' },
  { id: 'TXN-2040', customer: 'Amelia Foster', service: 'Consulting', date: '2026-07-09', amount: 1100, status: 'Completed' },
  { id: 'TXN-2039', customer: 'Daniel Reed', service: 'Development', date: '2026-03-12', amount: 1650, status: 'Completed' },
]


