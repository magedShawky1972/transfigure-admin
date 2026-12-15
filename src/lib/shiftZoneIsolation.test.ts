import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { resolveShiftZone } from './shiftZoneIsolation';

test('Koon Support remains Support without changing the shared zone', async () => {
  const support = { id: 'support', zone_name: 'Night', type: 'support' };
  const unexpected = async () => { throw new Error('No write or lookup expected'); };
  assert.equal(await resolveShiftZone(support, 'support', unexpected, unexpected), 'support');
  assert.equal(support.type, 'support');
});
test('changing a Sales shift creates a separate zone and leaves Koon Support unchanged', async () => {
  const support = { id: 'support', zone_name: 'Night', type: 'support' };
  const writes: string[] = [];
  assert.equal(await resolveShiftZone(support, 'sales', async () => undefined, async (name, type) => {
    writes.push(name);
    assert.equal(type, 'sales');
    return { id: 'sales', zone_name: name, type };
  }), 'sales');
  assert.deepEqual(writes, ['Night (Sales)']);
  assert.equal(support.type, 'support');
});
test('reuses the separate Sales zone without writing, and switches back without nested names', async () => {
  const unexpected = async () => { throw new Error('No write expected'); };
  assert.equal(await resolveShiftZone({ id: 'support', zone_name: 'Night', type: 'support' }, 'sales', async name => {
    assert.equal(name, 'Night (Sales)');
    return { id: 'sales', zone_name: name, type: 'sales' };
  }, unexpected), 'sales');
  assert.equal(await resolveShiftZone({ id: 'sales', zone_name: 'Night (Sales)', type: 'sales' }, 'support', async name => {
    assert.equal(name, 'Night (Support)');
    return { id: 'support', zone_name: name, type: 'support' };
  }, unexpected), 'support');
});
test('refuses a conflicting zone instead of altering its other shifts', async () => {
  await assert.rejects(resolveShiftZone({ id: 'support', zone_name: 'Night', type: 'support' }, 'sales',
    async () => ({ id: 'other', zone_name: 'Night (Sales)', type: 'support' }),
    async () => { throw new Error('No write expected'); }), /different type/);
});