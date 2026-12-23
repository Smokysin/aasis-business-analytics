import test from 'node:test'
import assert from 'node:assert/strict'
import { currency, monthlyData, number, percent, totals, transactions } from '../src/data.js'

test('totals calculate revenue, expenses, profit and margin', () => {
  const result = totals([
    { revenue: 1000, expenses: 400, orders: 10, customers: 4 },
    { revenue: 2000, expenses: 1100, orders: 20, customers: 7 },
  ])
  assert.deepEqual(result, {
    revenue: 3000, expenses: 1500, orders: 30, customers: 11,
    profit: 1500, margin: 50,
  })
})

test('empty and zero-revenue periods have a defined margin', () => {
  assert.deepEqual(totals([]), {
    revenue: 0, expenses: 0, orders: 0, customers: 0, profit: 0, margin: 0,
  })
  const result = totals([{ revenue: 0, expenses: 50, orders: 0, customers: 0 }])
  assert.equal(result.profit, -50)
  assert.equal(result.margin, 0)
})

test('the latest three months match the published demo totals', () => {
  const result = totals(monthlyData.slice(-3))
  assert.equal(result.revenue, 60200)
  assert.equal(result.expenses, 31100)
  assert.equal(result.profit, 29100)
  assert.equal(result.orders, 766)
  assert.equal(result.customers, 509)
  assert.equal(result.margin, 29100 / 60200 * 100)
})

test('the reporting records are chronological and have unique months', () => {
  const keys = monthlyData.map((row) => row.key)
  assert.equal(keys.length, 24)
  assert.equal(new Set(keys).size, keys.length)
  assert.deepEqual(keys, [...keys].sort())
  assert.equal(keys[0], '2025-01')
  assert.equal(keys.at(-1), '2026-12')
})

test('transaction identifiers are unique', () => {
  assert.equal(new Set(transactions.map((row) => row.id)).size, transactions.length)
})

test('reporting values use UK formatting', () => {
  assert.equal(currency(1250), '£1,250')
  assert.equal(number(2265), '2,265')
  assert.equal(percent(48.34), '48.3%')
})

