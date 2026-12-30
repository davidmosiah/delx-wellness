#!/usr/bin/env node
/**
 * Check known public URLs without submitting any listings.
 */
const urls = [
  "https://github.com/davidmosiah/delx-wellness",
  "https://github.com/davidmosiah/google-health-mcp",
  "https://registry.npmjs.org/google-health-mcp-unofficial/latest",
  "https://registry.npmjs.org/delx-living-body/latest",
  "https://registry.npmjs.org/wellness-nourish/latest",
  "https://registry.npmjs.org/delx-memory/latest",
  "https://registry.npmjs.org/mcp-scorecard/latest",
  "https://wellness.delx.ai"
];

const rows = [];
for (const url of urls) {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "user-agent": "delx-listed-check/1.0" },
      signal: AbortSignal.timeout(15_000)
    });
    const isPackage = new URL(url).hostname === "registry.npmjs.org";
    const row = { url, status: res.status, ok: res.ok };
    if (isPackage && res.ok) {
      const info = await res.json();
      row.ok = info.name === new URL(url).pathname.split("/")[1] && Boolean(info.version);
      if (row.ok) row.version = info.version;
    } else {
      await res.body?.cancel();
    }
    rows.push(row);
  } catch (error) {
    rows.push({ url, status: null, ok: false, error: String(error).slice(0, 200) });
  }
}

const out = {
  generated_at: new Date().toISOString(),
  note: "Reachability and published npm versions only. A denied request remains unverified.",
  rows
};
process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
const failed = rows.filter((r) => !r.ok);
process.exit(failed.length ? 1 : 0);
