import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchJson } from './release-request.mjs';

const release = 'https://api.github.com/repos/owner/project/releases/tags/v1.0.0';
const clock = Date.UTC(2026, 11, 30, 12, 0, 0);
const limit = {
  'x-ratelimit-remaining': '0',
  'x-ratelimit-reset': String(clock / 1000 + 40),
};

function scenario(...responses) {
  const calls = [], waits = [], warnings = [];
  const run = (url = release) => fetchJson(url, { accept: 'application/json' }, {
    request: async (target, options) => {
      calls.push({ target, ...options });
      const [status, headers] = responses.shift();
      return new Response(JSON.stringify({ tag_name: 'v1.0.0' }), { status, headers });
    },
    now: () => clock,
    wait: async ms => { waits.push(ms); },
    warn: message => warnings.push(message),
  });
  return { calls, waits, warnings, run };
}

test('waits past the primary quota reset and verifies the same resource', async () => {
  const s = scenario([403, limit], [200]);
  assert.deepEqual(await s.run(), { tag_name: 'v1.0.0' });
  assert.deepEqual(s.waits, [41_000]);
  assert.equal(s.warnings.length, 1);
  assert.deepEqual(s.calls.map(c => c.target), [release, release]);
  assert.deepEqual(s.calls[0].headers, s.calls[1].headers);
  assert.notEqual(s.calls[0].signal, s.calls[1].signal);
});

test('respects server clock skew and the longer of both limits', async () => {
  for (const [retry, expected] of [['5', 51_000], ['90', 91_000]]) {
    const s = scenario([429, { ...limit, date: new Date(clock - 10_000).toUTCString(),
      'retry-after': retry }], [200]);
    await s.run();
    assert.deepEqual(s.waits, [expected]);
  }
});

test('handles secondary throttles and stops after one retry', async () => {
  for (const [status, headers, expected] of [[403, { 'retry-after': '12' }, 13_000], [429, {}, 60_000]]) {
    const s = scenario([status, headers], [status, headers]);
    await assert.rejects(s.run(), new RegExp('returned ' + status));
    assert.deepEqual(s.waits, [expected]);
    assert.equal(s.calls.length, 2);
  }
});

test('refuses non-quota errors, invalid timers and other registries', async () => {
  for (const [status, headers, url] of [
    [403, {}], [403, { 'x-ratelimit-remaining': '0' }],
    [403, { ...limit, 'x-ratelimit-reset': 'bad' }],
    [403, { 'retry-after': '9007199254740991' }], [403, { 'retry-after': '-2' }],
    [404, limit], [500, limit], [403, limit, 'https://registry.npmjs.org/example'],
    [429, limit, 'https://api.github.com.example.org/'],
  ]) {
    const s = scenario([status, headers]);
    await assert.rejects(s.run(url), new RegExp('returned ' + status));
    assert.equal(s.calls.length, 1);
    assert.deepEqual(s.waits, []);
  }
});
