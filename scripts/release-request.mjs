import { setTimeout as sleep } from 'node:timers/promises';

// GitHub may share an unauthenticated API quota across hosted runners. Honor
// both limits when present. Never turn a permission error into a retry.
function githubDelay(response, now) {
  const { status, headers } = response;
  if (status !== 403 && status !== 429) return null;
  const retryAfter = headers.get('retry-after');
  const exhausted = headers.get('x-ratelimit-remaining') === '0';
  if (!exhausted && retryAfter === null) return status === 429 ? 60_000 : null;

  let wait = 0;
  if (retryAfter !== null) {
    if (!/^\d+$/.test(retryAfter)) return null;
    wait = Number(retryAfter) * 1000;
  }
  if (exhausted) {
    const reset = headers.get('x-ratelimit-reset');
    if (!reset || !/^\d+$/.test(reset)) return null;
    const serverTime = Date.parse(headers.get('date') ?? '');
    const base = Number.isFinite(serverTime) ? serverTime : now();
    wait = Math.max(wait, Number(reset) * 1000 - base);
  }
  // Allow for second precision. Fail closed on implausible headers instead
  // of letting an overflowing timer send an immediate request.
  return wait <= 3_600_000 ? wait + 1_000 : null;
}

export async function fetchJson(url, headers = {}, {
  request = fetch, wait = sleep, now = Date.now, warn = console.warn,
} = {}) {
  const isGithub = new URL(url).origin === 'https://api.github.com';
  for (let attempt = 0; ; attempt++) {
    const response = await request(url, {
      headers: { 'user-agent': 'delx-release-index-validator/1.0', ...headers },
      signal: AbortSignal.timeout(15_000),
    });
    if (response.ok) return response.json();
    const delay = isGithub && attempt === 0 ? githubDelay(response, now) : null;
    await response.body?.cancel();
    if (delay === null) {
      throw new Error(`${url} returned ${response.status} ${response.statusText}`);
    }
    warn(`GitHub API rate limit (HTTP ${response.status}). Retrying once in ${delay / 1000}s.`);
    await wait(delay);
  }
}
