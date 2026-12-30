#!/usr/bin/env node
/**
 * sync-registry.mjs — pulls current npm versions for every entry in
 * registry.json and rewrites the file in place. Also regenerates
 * STATUS.md from the canonical registry.json.
 *
 * Run on demand:  node scripts/sync-registry.mjs
 * Or in CI:        node scripts/sync-registry.mjs --check
 *                  (0 = in sync, 1 = known drift, 2 = UNKNOWN/incomplete read)
 * Status only:     node scripts/sync-registry.mjs --status-only
 *                  (rewrites STATUS.md from registry.json; no npm view)
 *
 * Why this exists: previously the registry was hand-maintained — drift
 * between registry.json and the actual npm-live versions happened
 * within hours of any publish. This script reconciles in one shot.
 *
 * Side effects:
 *   - mutates registry.json (rewrites with current npm_version per entry)
 *   - mutates STATUS.md (regenerates from registry.json)
 *   - bumps last_updated timestamp (write mode only — `--check` must not
 *     fail just because the calendar day changed)
 *
 * Also runs a README coverage guard (read-only): every wellness connector,
 * the meta-MCP, and every peer catalog hop in registry.json must be
 * referenced in README.md. The README card grid / decision-tree stay
 * hand-styled, so this reports gaps for a human to fill rather than
 * rewriting that prose. Peers are never npm-viewed.
 *
 * Network: fetches npm registry via `npm view <pkg> version` per
 * package. Reads only — does not publish or auth.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REGISTRY_PATH = path.join(ROOT, 'registry.json');
const STATUS_PATH = path.join(ROOT, 'STATUS.md');
const README_PATH = path.join(ROOT, 'README.md');

const checkOnly = process.argv.includes('--check');
const statusOnly = process.argv.includes('--status-only');
const quiet = process.argv.includes('--quiet');
const log = (...args) => { if (!quiet) console.log(...args); };

function fetchNpmVersion(pkg) {
  try {
    const result = execFileSync('npm', ['view', pkg, 'version'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 10_000,
    });
    const version = result.trim();
    return /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(version) ? version : null;
  } catch {
    return null;
  }
}

function loadRegistry() {
  const raw = fs.readFileSync(REGISTRY_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeJsonAtomically(filePath, data) {
  const tmp = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, filePath);
}

function writeFileAtomically(filePath, content) {
  const tmp = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, content);
  fs.renameSync(tmp, filePath);
}

function buildStatusMarkdown(reg) {
  const lines = [
    '# Delx Wellness — Ecosystem Status',
    '',
    `_Auto-generated from \`registry.json\` on ${reg.last_updated} by \`scripts/sync-registry.mjs\`. Do not hand-edit — re-run the script._`,
    '',
    '## Agent profiles',
    '',
    '| Profile | npm version | Status |',
    '|---|---|---|',
  ];
  for (const prof of reg.agent_profiles ?? []) {
    lines.push(
      `| [${prof.name}](${prof.repository ?? '#'}) | \`${prof.npm_version ?? '—'}\` | ${prof.status ?? '—'} |`,
    );
  }

  lines.push('', '## Meta-connectors', '');
  lines.push('| Meta-connector | Package | npm version | Composes |');
  lines.push('|---|---|---|---|');
  for (const m of reg.meta_connectors ?? []) {
    lines.push(
      `| [${m.name}](${m.repository ?? '#'}) | \`${m.package}\` | \`${m.npm_version ?? '—'}\` | ${(m.tools ?? []).length} tools |`,
    );
  }

  const isPrivatePackage = (c) => String(c.package ?? '').endsWith('-private');

  lines.push('', '## Connectors', '');
  lines.push('| Connector | Package | npm version | Quality | Signals |');
  lines.push('|---|---|---|---|---|');
  for (const c of reg.connectors ?? []) {
    const signalsCount = (c.signals ?? []).length;
    const previewSignals = (c.signals ?? []).slice(0, 4).join(', ');
    const sigs = signalsCount > 4 ? `${previewSignals}…` : previewSignals;
    const source = isPrivatePackage(c) ? c.name : `[${c.name}](${c.repository ?? '#'})`;
    const label = c.status === 'paused' ? `${source} (paused)` : source;
    lines.push(
      `| ${label} | \`${c.package}\` | \`${c.npm_version ?? '—'}\` | ${c.quality?.tier ?? c.quality ?? '—'} | ${sigs} |`,
    );
  }

  const peers = reg.peers ?? [];
  lines.push('', '## Peer catalog hops (not Delx-operated)', '');
  lines.push('Independent projects. Delx does not publish, pin, or support them. Never send personal or health data to remote reference services. Not medical advice.', '');
  if (peers.length === 0) {
    lines.push('_None listed._', '');
  } else {
    lines.push('| Peer | Maintainer | License | Shared contract |');
    lines.push('|---|---|---|---|');
    for (const p of peers) {
      lines.push(
        `| [${p.name}](${p.repository ?? '#'}) | \`${p.maintainer ?? '—'}\` | ${p.license ?? '—'} | ${p.shared_contract ?? '—'} |`,
      );
    }
  }

  const publicCount = (reg.connectors ?? []).filter((c) => !isPrivatePackage(c)).length;
  const privateCount = (reg.connectors ?? []).filter(isPrivatePackage).length;
  const profileCount = (reg.agent_profiles ?? []).length;
  const metaCount = (reg.meta_connectors ?? []).length;
  const peerCount = peers.length;

  lines.push(
    '',
    '## Snapshot',
    '',
    `- **Total public connectors**: ${publicCount}`,
    `- **Private lab connectors**: ${privateCount}`,
    `- **Meta-connectors**: ${metaCount}`,
    `- **Profile packs**: ${profileCount}`,
    `- **Peer catalog hops**: ${peerCount}`,
    `- **Last registry update**: ${reg.last_updated}`,
    '',
    'See [registry.json](registry.json) for the canonical machine-readable manifest.',
    '',
  );

  return lines.join('\n');
}

/**
 * Drift guard for the human-facing README. The README card grid and the
 * "Which connector should I install first?" decision-tree are hand-styled
 * (brand colors, logo flags, repo short-names, tuned copy) so this script
 * does NOT rewrite that prose. But the most common drift is forgetting to
 * surface a brand-new registry entry in the README at all (e.g. Eight Sleep
 * shipped to registry.json long before it had a card). This check catches
 * exactly that: every wellness connector (and the meta-MCP) in registry.json
 * must be mentioned somewhere in README.md by package name or repo slug.
 * Peers are checked by id or GitHub slug only — they have no Delx package.
 *
 * Returns an array of human-readable problem strings (empty = all covered).
 */
function checkReadmeCoverage(reg) {
  let readme;
  try {
    readme = fs.readFileSync(README_PATH, 'utf8');
  } catch {
    return ['README.md not found — skipping coverage check.'];
  }

  const problems = [];
  const isWellness = (c) =>
    !(c.signals ?? []).includes('non_wellness') && !String(c.package ?? '').endsWith('-private');

  const checkEntry = (entry, label) => {
    const pkg = entry.package;
    const slug = entry.repository ? entry.repository.replace(/^https?:\/\/github\.com\//, '') : null;
    const mentioned =
      (pkg && readme.includes(pkg)) || (slug && readme.includes(slug));
    if (!mentioned) {
      problems.push(`${label} "${entry.name}" (${pkg}) is in registry.json but not referenced in README.md`);
    }
  };

  for (const c of reg.connectors ?? []) {
    if (isWellness(c)) checkEntry(c, 'connector');
  }
  for (const m of reg.meta_connectors ?? []) {
    checkEntry(m, 'meta-connector');
  }
  for (const p of reg.peers ?? []) {
    const slug = p.repository ? p.repository.replace(/^https?:\/\/github\.com\//, '') : null;
    const mentioned =
      (p.id && readme.includes(p.id)) || (slug && readme.includes(slug));
    if (!mentioned) {
      problems.push(`peer "${p.name}" (${p.id}) is in registry.json but not referenced in README.md`);
    }
  }

  return problems;
}

function main() {
  const reg = loadRegistry();
  if (statusOnly) {
    const nextStatus = buildStatusMarkdown(reg);
    writeFileAtomically(STATUS_PATH, nextStatus);
    log('Regenerated STATUS.md from registry.json (no npm view, no last_updated bump).');
    return;
  }
  const changes = [];
  const unavailable = [];

  // peers[] are catalog hops — never npm view / pin them.
  for (const list of ['agent_profiles', 'meta_connectors', 'connectors']) {
    for (const entry of reg[list] ?? []) {
      const pkg = entry.package;
      if (!pkg || pkg.endsWith('-private')) continue;
      const fresh = fetchNpmVersion(pkg);
      if (!fresh) {
        unavailable.push(pkg);
        continue;
      }
      const previous = entry.npm_version;
      if (previous !== fresh) {
        changes.push({ pkg, from: previous ?? '—', to: fresh });
        entry.npm_version = fresh;
      }
    }
  }

  // Missing packages, failed commands and empty/invalid replies are not drift
  // evidence. Never persist a partially refreshed catalog or advance its date.
  if (unavailable.length > 0) {
    console.error('Registry npm status is UNKNOWN: incomplete version reads; no catalog files were written.');
    for (const pkg of unavailable) console.error(`  - ${pkg}`);
    process.exit(2);
  }

  const today = new Date().toISOString().slice(0, 10);
  const previousDate = reg.last_updated;
  // Write mode: stamp today when versions moved or the file is a day behind.
  // Check mode: never bump the date. A calendar rollover is not npm drift;
  // `--check` used to regenerate STATUS.md with today's date in memory and
  // fail every morning even when every pin matched the registry.
  if (!checkOnly && (changes.length > 0 || previousDate !== today)) {
    reg.last_updated = today;
  }

  const readmeGaps = checkReadmeCoverage(reg);
  const nextStatus = buildStatusMarkdown(reg);
  const currentStatus = fs.existsSync(STATUS_PATH) ? fs.readFileSync(STATUS_PATH, 'utf8') : null;
  const statusDrift = currentStatus !== nextStatus;

  if (checkOnly) {
    if (readmeGaps.length > 0) {
      console.error('README.md is missing registry entries:');
      for (const g of readmeGaps) console.error(`  - ${g}`);
      console.error('Add a card + decision-tree line in README.md (hand-styled — not auto-generated).');
    }
    if (statusDrift) {
      console.error('STATUS.md is out of date with registry.json.');
      console.error('Run `node scripts/sync-registry.mjs` to regenerate it.');
    }
    if (changes.length > 0) {
      console.error('Registry is out of date with npm:');
      for (const c of changes) {
        console.error(`  ${c.pkg}: ${c.from} → ${c.to}`);
      }
      console.error('\nRun `node scripts/sync-registry.mjs` to update.');
      process.exit(1);
    }
    if (statusDrift) process.exit(1);
    log('Registry is in sync with npm.');
    if (readmeGaps.length === 0) log('README references every registry connector.');
    log('STATUS.md is in sync with registry.json.');
    process.exit(0);
  }

  if (readmeGaps.length > 0) {
    log('! README coverage gaps (add cards/decision-tree lines by hand):');
    for (const g of readmeGaps) log(`    - ${g}`);
  }

  if (changes.length === 0 && previousDate === today && !statusDrift) {
    log('No changes — registry is already in sync.');
    return;
  }

  writeJsonAtomically(REGISTRY_PATH, reg);
  writeFileAtomically(STATUS_PATH, nextStatus);

  if (changes.length === 0 && previousDate !== today) {
    log(`Bumped last_updated to ${today}. No npm-version drift detected.`);
  } else if (changes.length === 0) {
    log('Regenerated STATUS.md. No npm-version drift detected.');
  } else {
    log(`Synced ${changes.length} version change(s):`);
    for (const c of changes) {
      log(`  ${c.pkg}: ${c.from} → ${c.to}`);
    }
  }
  log(`Wrote ${path.relative(ROOT, REGISTRY_PATH)} and ${path.relative(ROOT, STATUS_PATH)}.`);
}

try {
  main();
} catch {
  console.error('Registry status is UNKNOWN: registry input or checker execution failed.');
  process.exitCode = 2;
}
