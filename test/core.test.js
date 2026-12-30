import test from 'node:test';
import assert from 'node:assert/strict';
import { daysUntil, statusFor, validateItem, selectItems, localDate } from '../src/core.js';

const today = '2026-12-30';
const item = (name, expiry, category = 'Produce') => ({ name, expiry, category, quantity: 1 });

test('calendar differences cross years and leap days', () => {
  assert.equal(daysUntil('2027-01-01', today), 2);
  assert.equal(daysUntil('2028-03-01', '2028-02-28'), 2);
  assert.equal(localDate(new Date(2026, 11, 30, 12)), today);
});

test('status boundaries include today and three days as use soon', () => {
  assert.equal(statusFor('2026-12-29', today), 'expired');
  assert.equal(statusFor(today, today), 'soon');
  assert.equal(statusFor('2027-01-02', today), 'soon');
  assert.equal(statusFor('2027-01-03', today), 'fresh');
  assert.equal(statusFor('2026-02-30', today), 'invalid');
});

test('validation rejects invalid dates, categories and quantities', () => {
  const valid = item('Spinach', today);
  assert.equal(validateItem(valid), '');
  for (const changes of [{ name: '  ' }, { category: 'Unknown' }, { quantity: 0 },
    { quantity: 1.5 }, { quantity: 1000 }, { expiry: '2026-02-30' }]) {
    assert.notEqual(validateItem({ ...valid, ...changes }), '');
  }
});

test('search and status filters sort by expiry without mutating inventory', () => {
  const items = [item('Rice', '2027-02-01', 'Pantry'), item('Spinach', today), item('Apple', '2026-12-29')];
  assert.deepEqual(selectItems(items, { today }).map(x => x.name), ['Apple', 'Spinach', 'Rice']);
  assert.deepEqual(selectItems(items, { query: 'produce', filter: 'soon', today }).map(x => x.name), ['Spinach']);
  assert.equal(items[0].name, 'Rice');
});
