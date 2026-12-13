import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { shiftRangeDates, missingShiftDates, matchesShiftPosition } from './shiftRangeGeneration';

test('generates every selected day including weekends and both endpoints', () => {
  assert.deepEqual(shiftRangeDates('2026-12-11', '2026-12-14'), ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14']);
});
test('generates one assignment for a one-day range', () => {
  assert.deepEqual(shiftRangeDates('2026-12-13', '2026-12-13'), ['2026-12-13']);
});
test('handles month/year boundaries and leap days', () => {
  assert.deepEqual(shiftRangeDates('2026-12-31', '2027-01-01'), ['2026-12-31', '2027-01-01']);
  assert.deepEqual(shiftRangeDates('2028-02-28', '2028-03-01'), ['2028-02-28', '2028-02-29', '2028-03-01']);
});
test('rejects reversed or missing dates', () => {
  assert.throws(() => shiftRangeDates('2026-12-14', '2026-12-13'), /To date/);
  assert.throws(() => shiftRangeDates('', '2026-12-13'), /valid/);
});
test('keeps existing assignments unchanged and skips their dates', () => {
  const existing = ['2026-12-12'];
  assert.deepEqual(missingShiftDates(shiftRangeDates('2026-12-11', '2026-12-13'), existing), ['2026-12-11', '2026-12-13']);
  assert.deepEqual(existing, ['2026-12-12']);
  assert.deepEqual(missingShiftDates(existing, existing), []);
});
test('uses the same user-position eligibility as Shift Calendar', () => {
  assert.equal(matchesShiftPosition('support', ['support']), true);
  assert.equal(matchesShiftPosition('developer', ['support']), false);
  assert.equal(matchesShiftPosition(null, ['support']), false);
  assert.equal(matchesShiftPosition(null, []), true);
});
