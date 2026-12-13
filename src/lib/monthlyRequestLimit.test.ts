import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { hasMonthlyRequestAllowance, isMonthlyLimitedRequest, monthlyRequestBounds } from './monthlyRequestLimit';

test('allows the first and second combined requests but blocks a third', () => {
  assert.equal(hasMonthlyRequestAllowance(0), true);
  assert.equal(hasMonthlyRequestAllowance(1), true);
  assert.equal(hasMonthlyRequestAllowance(2), false);
  assert.equal(hasMonthlyRequestAllowance(3), false);
});

test('Delay and Early Leave share the limit; other request types do not', () => {
  assert.equal(isMonthlyLimitedRequest('delay'), true);
  assert.equal(isMonthlyLimitedRequest('early_leave'), true);
  assert.equal(isMonthlyLimitedRequest('vacation'), false);
  assert.equal(isMonthlyLimitedRequest('sick_leave'), false);
});

test('uses the requested calendar month, including its first and last day', () => {
  assert.deepEqual(monthlyRequestBounds('2026-11-01'), { start: '2026-11-01', end: '2026-12-01' });
  assert.deepEqual(monthlyRequestBounds('2026-11-30'), { start: '2026-11-01', end: '2026-12-01' });
  assert.deepEqual(monthlyRequestBounds('2026-12-31'), { start: '2026-12-01', end: '2027-01-01' });
});