import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync(new URL("../docs/" + file, import.meta.url), "utf8");
const tracker = read("mcp-directory-submissions.md");
const entries = tracker.split("\n").filter((line) => line.startsWith("| ["));
const originalPr = /\[(Open|Merged|Closed unmerged) #(\d+)\]\(https:\/\/github\.com\/punkpeye\/awesome-mcp-servers\/pull\/(\d+)\)/;
const unique = (items) => assert.equal(new Set(items).size, items.length, "Duplicate directory record");

test("directory rows link each active project to two directory pages and a published package", () => {
  assert.ok(entries.length > 0);
  const projects = [];
  const listings = [];
  for (const line of entries) {
    const cells = line.split("|").map((cell) => cell.trim());
    assert.equal(cells.length, 6);
    const [, project, install, directories] = cells;
    const slug = project.match(/^\[([a-z0-9-]+)\]/)?.[1];
    assert.ok(slug && !["strava-mcp", "fitbit-mcp"].includes(slug));
    assert.equal(project, "[" + slug + "](https://github.com/davidmosiah/" + slug + ")");
    const glama = "[Glama](https://glama.ai/mcp/servers/davidmosiah/" + slug + ")";
    const [first, second, ...other] = directories.split(" · ");
    assert.equal(first, glama);
    assert.match(second, /^\[PulseMCP\]\(https:\/\/www\.pulsemcp\.com\/servers\/[a-z0-9-]+\)$/);
    assert.deepEqual(other, []);
    assert.match(install, /^\[npm (\d+\.\d+\.\d+)\]\(https:\/\/www\.npmjs\.com\/package\/[a-z0-9-]+\/v\/\1\)$|^\[PyPI (\d+\.\d+\.\d+)\]\(https:\/\/pypi\.org\/project\/[a-z0-9-]+\/\2\/\)$/);
    projects.push(slug);
    listings.push(second);
  }
  unique(projects);
  unique(listings);
});

test("the original submissions are counted once, including the two withdrawals", () => {
  const summary = [];
  const states = [];
  for (const line of entries) {
    const match = line.split("|").at(-2).trim().match(originalPr);
    assert.ok(match, line);
    const [, state, label, number] = match;
    assert.equal(label, number);
    summary.push(Number(number));
    states.push(state);
  }
  for (const [name, number] of [["Fitbit", 9231], ["Strava", 9237]]) {
    assert.ok(tracker.includes("[" + name + " #" + number + "](https://github.com/punkpeye/awesome-mcp-servers/pull/" + number + ")"));
    summary.push(number);
  }
  unique(summary);
  assert.deepEqual(summary.sort((a, b) => a - b), Array.from({ length: 29 }, (_, i) => 9228 + i));
  const count = (value) => states.filter((state) => state === value).length;
  assert.ok(tracker.includes(count("Merged") + " merged, " + count("Open") + " remain open"));
  assert.ok(tracker.includes(count("Closed unmerged") + " closed without a merge and 2 were withdrawn"));
  assert.ok(read("where-delx-is-listed.md").includes("](mcp-directory-submissions.md)"));
  assert.ok(read("release-index.md").includes("](mcp-directory-submissions.md)"));
});

test("profile setup examples select active presets explicitly", () => {
  for (const file of ["README.md", "llms.txt", "docs/hermes-daily-operator.md", "docs/openclaw-daily-operator.md",
    "examples/hermes.md", "examples/openclaw.md", "examples/from-workbench/README.md", "docs/launch-assets.md"]) {
    const doc = readFileSync(new URL("../" + file, import.meta.url), "utf8");
    const commands = [...doc.matchAll(/npx -y delx-wellness-(?:hermes|openclaw)(?:@[0-9.]+)? setup[^\n]*/g)];
    assert.ok(commands.length, file);
    for (const [command] of commands) {
      assert.match(command, / --connectors nourish(?:,[a-z_]+)*/);
      assert.doesNotMatch(command, /strava|fitbit/);
    }
  }
});

test("client examples omit archived packages and keep Withings setup separate", () => {
  for (const name of ["claude-desktop.json", "windsurf.json", "cursor.json", "codex.toml",
    "generic-mcp.md", "claude-code.md", "hermes.md", "openclaw.md"]) {
    const example = readFileSync(new URL("../examples/" + name, import.meta.url), "utf8");
    assert.doesNotMatch(example, /(?:strava|fitbit|withings)-mcp-unofficial/i, name);
    if (name.endsWith(".json")) assert.ok(JSON.parse(example).mcpServers.nourish, name);
    for (const [, block] of example.matchAll(/```json\n([\s\S]*?)\n```/g)) {
      assert.doesNotThrow(() => JSON.parse(block), name);
    }
  }
  assert.ok(read("provider-status.md").includes("https://static.withings.com/content/api/terms-of-use/index.html"));
});
