import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// Import as ESM without changing the Worker's package/module configuration.
const source = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
const { default: worker } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);

test('unauthenticated requests never touch the cache or paid upstream', async () => {
  const env = { DEVICE_TOKEN: 'test-device-token', CACHE: { get() { throw new Error('must not read'); } } };
  for (const request of [
    new Request('https://example.test/'),
    new Request('https://example.test/?token=test-device-token'),
    new Request('https://example.test/', { headers: { Authorization: 'Bearer wrong' } }),
  ]) {
    assert.equal((await worker.fetch(request, env)).status, 401);
  }
  assert.equal((await worker.fetch(new Request('https://example.test/'), {})).status, 401);
});

test('the firmware Bearer header still works', async () => {
  const env = {
    DEVICE_TOKEN: 'test-device-token',
    CACHE: { get: async () => ({ air: { aqi: 10 }, weather: null }) },
  };
  const response = await worker.fetch(new Request('https://example.test/', {
    headers: { Authorization: 'Bearer test-device-token' },
  }), env);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).aqi, 10);
});
