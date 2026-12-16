import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { describeUserCreationSource } from './userCreationLog';
import { clientIpFromHeaders } from '../../supabase/functions/_shared/user-creation-log';

const headers = (h: Record<string, string>) => (name: string) => h[name] ?? null;

test('only direct API creations are flagged as outside the app', () => {
  assert.equal(describeUserCreationSource('app').outsideApp, false);
  assert.equal(describeUserCreationSource('guest_invite').outsideApp, false);
  assert.equal(describeUserCreationSource('legacy').outsideApp, false);
  assert.equal(describeUserCreationSource('api').outsideApp, true);
});

test('an unknown source is treated as outside the app', () => {
  assert.equal(describeUserCreationSource(null).outsideApp, true);
});

test("the log keeps the caller's own IP, not a proxy in the chain", () => {
  assert.equal(clientIpFromHeaders(headers({ 'x-forwarded-for': '41.33.10.7, 10.0.0.1' })), '41.33.10.7');
  assert.equal(clientIpFromHeaders(headers({ 'cf-connecting-ip': '41.33.10.8' })), '41.33.10.8');
  assert.equal(clientIpFromHeaders(headers({})), null);
});
