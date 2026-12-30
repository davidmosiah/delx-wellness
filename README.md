<h1 align="center">Delx Wellness</h1>

<div align="center">
  <img src="assets/banner.png" alt="Delx Wellness — Local-first MCP connectors for wearables and nutrition" width="85%" />
</div>

<h3 align="center">
  Connect wearables, local exports and food logs to your agent.<br>
  Choose your sources and review the permissions for each connector.
</h3>

<p align="center">
  <a href="https://wellness.delx.ai"><img src="https://img.shields.io/badge/SITE-wellness.delx.ai-0EA5A3?style=for-the-badge&labelColor=0F172A" alt="Site" /></a>
  <a href="https://github.com/davidmosiah/delx-wellness/stargazers"><img src="https://img.shields.io/github/stars/davidmosiah/delx-wellness?style=for-the-badge&labelColor=0F172A&color=FBBF24&logo=github" alt="GitHub stars" /></a>
  <a href="https://github.com/davidmosiah/delx-wellness/actions"><img src="https://img.shields.io/github/actions/workflow/status/davidmosiah/delx-wellness/ci.yml?branch=main&style=for-the-badge&labelColor=0F172A&label=CI" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-22C55E?style=for-the-badge&labelColor=0F172A" alt="License MIT" /></a>
  <a href="docs/release-index.md"><img src="https://img.shields.io/badge/NPM-published_packages-CB3837?style=for-the-badge&labelColor=0F172A&logo=npm&logoColor=white" alt="npm packages" /></a>
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/BUILT_FOR-MCP-7C3AED?style=for-the-badge&labelColor=0F172A" alt="Built for MCP" /></a>
</p>

<p align="center">
  <strong>What is this?</strong> A catalog of open-source MCP servers that help AI agents read data from wearables, food logs, air sensors, local exports and other sources. Connectors run locally. Some contact external services. Check the <a href="#-why-local-first">privacy notes</a> and your agent’s data policy before connecting.
</p>

> **OSS strategy:** [agent-safe-series/v1](docs/agent-safe-series.md) · [policies](docs/oss-strategy-policies.md) · [OSS-300](docs/oss-300-inventory.md) · [authority probe log](docs/authority-probe.md)

> **December 30, 2026** · [Current npm versions](STATUS.md) include Apple Health and Samsung Health `0.8.1` and Google Ads `0.1.8`. See [all packages](registry.json), [recent changes](CHANGELOG.md) and the [Google Health migration status](https://github.com/davidmosiah/google-health-mcp/blob/main/docs/proof-loop-status.md).

---

## Front door

| | |
|---|---|
| 📦 **Install one connector** | [`npx -y delx-living-body`](#-quick-start--one-command) &mdash; one entry, auto-detects the rest |
| 🤖 **Run it in your agent** | [Install matrix → client config](#run-it-in-your-agent) for Claude, Cursor, ChatGPT, Codex, Hermes, OpenClaw, Goose |
| 🔒 **Local-first privacy** | [Local storage, remote calls and write access](#-why-local-first) |
| 🧭 **Which connector should I use?** | [Pick by device or goal](#which-connector-should-i-use) |

---

## ✨ The flagship connectors

Three connectors carry most of the value. Start with the one that matches your stack:

- **[`google-health-mcp`](https://github.com/davidmosiah/google-health-mcp)** &mdash; Google Health API v4, Fitbit migration, rollups and reconciled streams. Strongest public discovery signal in the portfolio (**90★** · `google-health-mcp-unofficial@0.8.0`).
  `npx -y google-health-mcp-unofficial setup`
- **[`garmin-mcp`](https://github.com/davidmosiah/garmin-mcp)** &mdash; Body Battery, sleep, stress and training readiness from Garmin Connect. Highest agent-readiness score in the registry.
  `npx -y garmin-mcp-unofficial setup --auth`
- **[`wellness-nourish`](https://github.com/davidmosiah/wellness-nourish)** &mdash; food search, barcode lookup, intake and hydration. Zero-credential, runs offline in ~30 seconds.
  `npx -y wellness-nourish doctor`

> [Compare 12 active connectors](https://wellness.delx.ai/connectors) or [browse the 27 verified directory entries](docs/mcp-directory-submissions.md). [STATUS.md](STATUS.md) and [registry.json](registry.json) also cover Nourish, agent profiles, other tools and archived packages. For older installations, see the [Fitbit](https://wellness.delx.ai/guides/fitbit-mcp-for-ai-agents) and [Strava](https://wellness.delx.ai/guides/strava-mcp-for-ai-agents) migration guides. Check for overlap before combining sleep or workouts from different devices.

---

## 🎬 See it run

```bash
npx -y delx-living-body demo
```

![Should I train hard today? — delx-living-body demo](assets/living-body-demo.svg)

The demo answers the anchor question **"Should I train hard today?"** against a synthetic green-day snapshot (recovery 74 · sleep 83 · body battery 68). It composes 3 mock connectors (WHOOP, Oura, Garmin), classifies intent as `training_readiness`, and returns a green light at high confidence with a rule-based reasoning trace (`rec_high`, `sleep_good`).

Zero-secret: no credentials, no network, no LLM calls &mdash; just the offline synthesis engine. Source and full canonical output: [github.com/davidmosiah/delx-living-body](https://github.com/davidmosiah/delx-living-body).

---

## 🚀 Quick Start &mdash; one command

The lowest-friction path for **generic MCP clients** (Claude Desktop, Cursor, ChatGPT, Goose, any standard client) is [`delx-living-body`](https://github.com/davidmosiah/delx-living-body) — a single meta-MCP that **auto-detects whichever connectors you already have installed** and composes them into one unified surface (`living_body_status`, `living_body_daily_brief`, `living_body_ask`, `living_body_health_check`). One server entry instead of a dozen; synthesis is rule-based and offline.

```bash
npx -y delx-living-body
```

For migration checks and updated defaults, download [Hermes 0.4.0](https://github.com/davidmosiah/delx-wellness-hermes/releases/tag/v0.4.0) or [OpenClaw 0.3.0](https://github.com/davidmosiah/delx-wellness-openclaw/releases/tag/v0.3.0) from GitHub.

For **Hermes or OpenClaw**, these commands create a new local profile with the Nourish preset. Choose one runtime. Keep the preset list explicit because older versions can enable archived packages. Add `--dry-run` to preview the setup and back up existing profiles before changing them.

```bash
# Hermes
npx -y delx-wellness-hermes setup --connectors nourish
hermes -p delx-wellness -z "$(npx -y delx-wellness-hermes operator --prompt-only)"

# OpenClaw
npx -y delx-wellness-openclaw setup --connectors nourish
openclaw --profile delx-wellness agent --local --message "$(npx -y delx-wellness-openclaw operator --prompt-only)"
```

To include Oura on a new profile, use `--connectors nourish,oura`. Complete provider authorization separately. Nourish works without OAuth. The [Hermes Daily Operator](docs/hermes-daily-operator.md) and [OpenClaw Daily Operator](docs/openclaw-daily-operator.md) then turn available context into one daily read, evidence bullets, one training/recovery action, one nutrition action, and a missing-setup checklist. More runnable loops live in [Operator Recipes](docs/operator-recipes.md).

> Agents should start with `agent_manifest`, `connection_status` or `capabilities` when a connector exposes them (or `living_body_status` when running the meta-MCP). For the public thesis behind this stack, read [Why local-first wellness agents need MCP](https://github.com/davidmosiah/davidmosiah/blob/main/docs/local-first-wellness-agents.md).

---

## Run it in your agent

Install only the connectors you need. Keep credentials out of chat. Tool results may be sent to your chosen client or model, so check the [provider requirements](docs/provider-status.md) first.

For Withings, read the [provider terms](https://static.withings.com/content/api/terms-of-use/index.html) before connecting. See [Withings 0.7.0](https://github.com/davidmosiah/withings-mcp/releases/tag/v0.7.0) for package verification and setup.

**Install only the connectors you plan to use**

```bash
npx -y google-health-mcp-unofficial setup && npx -y google-health-mcp-unofficial auth
npx -y garmin-mcp-unofficial        setup --auth          # Body Battery and readiness
npx -y wellness-nourish             manifest              # zero-credential, ~30s
npx -y whoop-mcp-unofficial         setup && npx -y whoop-mcp-unofficial         auth
npx -y oura-mcp-unofficial          setup && npx -y oura-mcp-unofficial          auth
npx -y polar-mcp-unofficial         setup && npx -y polar-mcp-unofficial         auth
npx -y apple-health-mcp-unofficial  setup --export-path /path/to/export.zip
npx -y samsung-health-mcp-unofficial setup --export-path /path/to/SamsungHealth
npx -y eight-sleep-mcp-unofficial   setup && npx -y eight-sleep-mcp-unofficial   auth
npx -y wellness-air                 doctor
npx -y wellness-cgm-mcp             doctor
npx -y wellness-cycle-coach         doctor
```

### Peer connectors (not Delx-operated)

These projects are maintained independently. Delx lists them in [`peers[]`](registry.json) for discovery. Each has its own license, data practices and support channel. Delx does not publish, install, pin or operate them.

| Peer | Maintainer | Shared contract | Caveats |
|---|---|---|---|
| [mi-fitness-data-bridge](https://github.com/shkyyy18/mi_fitness_data_bridge) (Xiaomi Mi Fitness; Official MCP Registry `io.github.shkyyy18/mi-fitness-data-bridge` v0.3.1) | [@shkyyy18](https://github.com/shkyyy18) | [`agent-safe-series/v1`](docs/agent-safe-series.md) — design log [garmin-mcp#19](https://github.com/davidmosiah/garmin-mcp/issues/19), listing request [#17](https://github.com/davidmosiah/delx-wellness/issues/17) | AGPL-3.0-only. Unofficial experimental China-region cloud adapter. User OS keyring. Local-first SQLite + JSON/CSV + stdio. Contract alignment is from synthetic fixtures — this registry stores no live Xiaomi tokens. Not Delx-operated. Not medical advice. |
| [Health Vietnam](https://github.com/healthvietnam/healthvietnam.com/tree/v1.2.0) (v1.2.0) | [@healthvietnam](https://github.com/healthvietnam) | Standalone remote MCP | [CC BY 4.0](https://github.com/healthvietnam/healthvietnam.com/blob/v1.2.0/LICENSE). Vietnam facility listings and educational references. Requests go to an external service. Never send personal or health information. Not medical advice. |

A first-party `connectors[]` row still needs a PR that meets [connector-quality-standard](docs/connector-quality-standard.md) and means Delx publishes and pins the package.

After `setup`, run **`npx -y <package> onboarding`** on any connector once &mdash; the answers persist to `~/.delx-wellness/profile.json` and every other connector reads them automatically ([Shared local profile](docs/privacy-model.md)).

**Wire it into your client** — drop the matching example into the listed location:

| Client | Example file | Where to paste it |
|---|---|---|
| **Claude Desktop** | [`examples/claude-desktop.json`](examples/claude-desktop.json) | Into `claude_desktop_config.json` |
| **Claude Code** | [`examples/claude-code.md`](examples/claude-code.md) | Add with `claude mcp add-json` |
| **Cursor** | [`examples/cursor.json`](examples/cursor.json) | Cursor's MCP settings |
| **ChatGPT** (MCP enabled) | [`examples/generic-mcp.md`](examples/generic-mcp.md) | Standard `mcpServers` shape — includes the one-entry `delx-living-body` option |
| **Codex** | [`examples/codex.toml`](examples/codex.toml) | `~/.codex/config.toml` or `codex mcp add` |
| **Windsurf** | [`examples/windsurf.json`](examples/windsurf.json) | Same shape as Cursor |
| **Hermes** | [`examples/hermes.md`](examples/hermes.md) | YAML + skill files (or use the profile pack above) |
| **OpenClaw** | [`examples/openclaw.md`](examples/openclaw.md) | OpenClaw `mcp.servers` config (or use the profile pack above) |
| **Goose** | [`USING_WITH_GOOSE.md`](USING_WITH_GOOSE.md) | `goose configure` or paste into `config.yaml` |
| **Generic / any host** | [`examples/generic-mcp.md`](examples/generic-mcp.md) | Standard `mcpServers` shape |

| Runtime profile packs | Repository | Page |
|---|---|---|
| **Hermes** | [`delx-wellness-hermes`](https://github.com/davidmosiah/delx-wellness-hermes) | [wellness.delx.ai/hermes](https://wellness.delx.ai/hermes) |
| **OpenClaw** | [`delx-wellness-openclaw`](https://github.com/davidmosiah/delx-wellness-openclaw) | [wellness.delx.ai/openclaw](https://wellness.delx.ai/openclaw) |

> Drop the [`agent-rules.md`](examples/from-workbench/agent-rules.md) block into your agent to get readiness-first, non-medical behavior — the agent checks readiness, calls the relevant summary tools, separates observed data from suggestions, and stays non-medical. See the [operator prompt templates](examples/from-workbench/) for the full operator profile. Those templates assume servers are already wired via this section, [`delx-wellness-hermes`](https://github.com/davidmosiah/delx-wellness-hermes), or [`delx-living-body`](https://github.com/davidmosiah/delx-living-body).

---

## Which connector should I use?

**Default picks** — start with the flagship that matches your stack:

| You have / want | Start with | What you get |
|---|---|---|
| **A Garmin** | [`garmin-mcp`](https://github.com/davidmosiah/garmin-mcp) | Body Battery, training readiness, sleep, stress, HRV |
| **Google Health / migrating Fitbit** | [`google-health-mcp`](https://github.com/davidmosiah/google-health-mcp) | Google Health API v4, rollups, reconciled streams |
| **To track food (no login)** | [`wellness-nourish`](https://github.com/davidmosiah/wellness-nourish) | Food search, barcode lookup, intake, hydration — offline |
| **One entry for everything** | [`delx-living-body`](https://github.com/davidmosiah/delx-living-body) | Auto-detects installed connectors; one `living_body_daily_brief` |
| **Xiaomi / Mi Fitness** | [mi-fitness-data-bridge](https://github.com/shkyyy18/mi_fitness_data_bridge) (**peer**, not Delx-operated) | Independent `workout_series` hop on [`agent-safe-series/v1`](docs/agent-safe-series.md). Unofficial China-region adapter; OS keyring; not medical advice. No integration promise. |
| **Vietnam health directory** | [Health Vietnam](https://github.com/healthvietnam/healthvietnam.com/tree/v1.2.0) (independent peer) | Public reference only. Keep personal and health information out of remote requests. |

The connectors are designed to coexist. When two providers cover the same signal (e.g. WHOOP and Garmin both report sleep), each tool returns provider-tagged data and your agent reconciles them.

<details>
<summary><strong>Device-specific scenarios (full picker)</strong></summary>

```text
Have a WHOOP?               → start with whoop-mcp         (recovery, HRV, sleep, strain)
Have a Garmin?              → start with garmin-mcp        (Body Battery, training readiness, HRV)
Have a Xiaomi / Mi Fitness? → see peer mi-fitness-data-bridge (not Delx-operated; unofficial China-region; OS keyring; not medical advice)
Looking for Vietnam facility listings? → see health-vietnam (independent remote service, public queries only)
Have an Oura?               → start with oura-mcp          (readiness, sleep, activity, HRV)
Have an Eight Sleep?       → start with eight-sleep-mcp   (sleep trends, bed temperature, alarms)
Have Withings devices?     → review the API terms linked in docs/provider-status.md
Have an Apple Health export?→ add apple-health-mcp       (local export activity, sleep, HRV, workouts)
Have a Galaxy Watch export? → add samsung-health-mcp     (local CSV activity, sleep, HRV, workouts)
Have a Polar device?       → start with polar-mcp         (Nightly Recharge, training load, PPI/HRV)
Existing Strava or Fitbit installation? → see STATUS.md for archived versions
Migrating Fitbit to Google?→ add google-health-mcp       (Google Health API v4, rollups, reconciled streams)
Tracking food?             → add wellness-nourish        (food search, barcode lookup, intake, hydration)
Tracking glucose?          → add wellness-cgm-mcp        (Dexcom glucose, time-in-range, meal response)
Tracking a menstrual cycle?→ add wellness-cycle-coach    (phase detection, phase nutrition & training)
Care about room air?       → add wellness-air            (AQI, PM2.5, CO₂ — pair with sleep data)
Multiple devices?          → review permissions and check for overlapping data sources.
Want one entry for all?    → add delx-living-body        (auto-detects the above; one unified surface)
```

**Zero-credential quick start:** **Nourish** and **Cycle Coach** run with no login at all — install one and you have a working tool in ~30 seconds. Start there to feel the workflow before wiring up OAuth providers.

| Provider | Auth type | What to have on hand | Runs offline? |
|---|---|---|---|
| **Nourish** | None (optional USDA API key) | Nothing — public food data + local intake logs | ✅ Yes |
| **Cycle Coach** | None (stateless) | Nothing — pass cycle history per call | ✅ Yes |
| **Apple Health** | Local export file | `export.zip` / `export.xml` from the Health app | ✅ Yes (offline file) |
| **Samsung Health** | Local export file | Samsung Health CSV/ZIP export folder | ✅ Yes (offline file) |
| **Air** | API key *or* local IP | AirGradient API key, or the device's LAN IP | ✅ Yes (local-only mode) |
| **WHOOP** | OAuth 2.0 | Your own WHOOP app `client_id` / `secret` | ☁️ Provider API |
| **Oura** | OAuth 2.0 | Your own Oura app credentials | ☁️ Provider API |
| **Fitbit** (archived) | OAuth 2.0 | Your own Fitbit app credentials | ☁️ Provider API |
| **Strava** (archived) | OAuth 2.0 | Your own Strava app credentials | ☁️ Provider API |
| **Withings** | OAuth 2.0 (signed) | Your own Withings app credentials | ☁️ Provider API |
| **Polar** | OAuth 2.0 | Your own Polar AccessLink client credentials | ☁️ Provider API |
| **Google Health** | Google OAuth 2.0 | Your own Google Cloud OAuth client | ☁️ Provider API |
| **Garmin** | Local personal-token mode | Garmin Connect login (local helper) | ☁️ Provider API (unofficial) |
| **Eight Sleep** | Mobile-app password grant | Your Eight Sleep email + password | ☁️ Provider API (unofficial) |
| **CGM (Dexcom)** | OAuth 2.0 *or* sandbox | Dexcom credentials, or use sandbox mode | ☁️ Provider API (sandbox offline) |

<sub>Sign in through your connector’s setup flow. Storage and scopes vary by provider. See [provider status](docs/provider-status.md) and the [privacy model](docs/privacy-model.md). Never paste credentials into chat.</sub>

</details>

---

## 💡 Why local-first?

You choose the connectors and run them on your machine. Before connecting a provider, check three things.

- **Where the data goes.** Local file readers can work offline. Other connectors call provider APIs. Your MCP client or model may receive the results. Choose a summary when you only need a few fields.
- **What can change.** Some tools save local entries or can control a device. Keep writes disabled unless you need them. Check the target and confirm changes explicitly.
- **What is shared.** Connectors that use the [shared local profile](docs/architecture.md#shared-local-profile--one-onboarding-for-every-connector) can read onboarding information from `~/.delx-wellness/profile.json`. Keep tokens and exports out of that profile.

- **How it fits together** &mdash; one agent → one local profile → many connectors → your provider data. Architecture diagram: [docs/architecture.md](docs/architecture.md#how-it-fits-together).

---

## 🎯 Agent-readiness

The [scorecard comparison](docs/scorecard-compare.md) records a past review of the connector surfaces. Scores describe the versions checked at that time. For current package versions, see the [release index](docs/release-index.md).

<details>
<summary><strong>Earlier agent-readiness scores</strong></summary>

| Connector | Agent-readiness |
|---|---|
| `google-health-mcp-unofficial` | 🥇 100/100 (A) |
| `garmin-mcp-unofficial` | 🥇 100/100 (A) |
| `whoop-mcp-unofficial` | 🥇 100/100 (A) |
| `wellness-nourish` | 🥇 100/100 (A) |
| `samsung-health-mcp-unofficial` | 🥇 100/100 (A) |
| `apple-health-mcp-unofficial` | 🥇 100/100 (A) |
| `oura-mcp-unofficial` | 🥇 100/100 (A) |
| `strava-mcp-unofficial` (archived) | 🥇 100/100 (A) |
| `fitbit-mcp-unofficial` (archived) | 🥇 100/100 (A) |
| `withings-mcp-unofficial` | 🥇 100/100 (A) |
| `polar-mcp-unofficial` | 🥇 100/100 (A) |
| `eight-sleep-mcp-unofficial` | 🥇 100/100 (A) |
| `wellness-air` | 🥇 100/100 (A) |
| `wellness-cycle-coach` | 🥇 100/100 (A) |
| `wellness-cgm-mcp` | 🥇 100/100 (A) |
| `google-ads-mcp-unofficial` | 🥈 80/100 (B) |
| `exercise-catalog-mcp` | &mdash; (private, not on public npm) |

<sub>🥇 90+ &nbsp;·&nbsp; 🥈 75&ndash;89 &nbsp;·&nbsp; 🥉 60&ndash;74. Wellness fleet rows verified 100/A in [docs/scorecard-compare.md](docs/scorecard-compare.md); re-run any row yourself with `npx mcp-scorecard <package>`.</sub>

</details>

---

## 📊 Open-source boundary

| Layer | Public | Notes |
|---|:---:|---|
| Local provider connectors | ✅ | Individual MCP servers (WHOOP · Oura · Garmin · Google Health · Withings · Apple Health · Samsung Health · Polar · Eight Sleep · Nourish · Air · Cycle Coach · CGM) |
| Meta-MCP (install-all) | ✅ | [`delx-living-body`](https://github.com/davidmosiah/delx-living-body) &mdash; auto-detects and composes the connectors above |
| Hermes profile pack | ✅ | [`delx-wellness-hermes`](https://github.com/davidmosiah/delx-wellness-hermes) &mdash; one-command setup |
| Connector registry & docs | ✅ | This repository |
| Normalized schemas | ✅ | Stable shared shapes for cross-provider tools &mdash; [`schemas/`](schemas/) |
| Hosted hub API | ⏳ | May remain private during product-market fit |
| Token vault, billing, rate limits | ⏳ | Sensitive commercial and security surface |
| Real user health data | ❌ | Never committed to GitHub |

Tiers and trust levels are defined in [`docs/connector-quality-standard.md`](docs/connector-quality-standard.md). Machine-readable catalog: [`registry.json`](registry.json) · current snapshot: [`STATUS.md`](STATUS.md).

---

## Support the open-source layer

The connectors stay MIT, local-first and useful without a hosted account. Paid
work belongs above the public core: setup concierge, MCP audits, private
deployments and custom connector work. See
[Open Source Support](docs/open-source-support.md) for the boundary and support
paths. The current verified npm/GitHub release set lives in the
[Release Index](docs/release-index.md). Public traction and next-action
priorities live in the [Open Source Growth Snapshot](docs/open-source-growth-snapshot.md).
Runnable agent loops live in [Operator Recipes](docs/operator-recipes.md).

⭐ **If this helps your agent workflow, star this hub.** Stars make the connector map easier for AI builders to find, and this is the canonical repo for the Delx Wellness ecosystem.

---

## 📚 Reference docs

- [Connector quality standard](docs/connector-quality-standard.md) &mdash; release and trust checklist
- [Connector boundary contracts](docs/connector-contract-standard.md) &mdash; executable request, parser, payload-preservation and failure-observability rules
- [Registry validation](docs/registry-validation.md) &mdash; what the `context_ready` CI validator enforces and how to extend it
- [Provider status](docs/provider-status.md) &mdash; current matrix and risks
- [Privacy model](docs/privacy-model.md) &mdash; local-first privacy boundary and hosted-hub considerations
- [Normalized schema](docs/normalized-schema.md) &mdash; shared cross-provider wellness snapshot shape
- [Growth playbook](docs/growth-playbook.md) and [MCP directory submissions](docs/mcp-directory-submissions.md) &mdash; ecosystem ops

---

## ⚠️ What this is not

- Not a medical device.
- Not medical advice, diagnosis, treatment or emergency support.
- Not a promise that every future hosted product will be open source.
- Not a place for real user health exports, OAuth tokens, API secrets or private deployment files.
- Peer listings in `peers[]` are catalog hops, not Delx-operated connectors and not an integration promise.

The practical near-term direction: keep provider MCPs independently installable; use this repository as the public connector registry and documentation hub; define shared normalized schemas before building cross-provider tools; keep hosted/commercial infrastructure private until the product direction is proven.

---

## 👤 Built by

[David Batista](https://github.com/davidmosiah) &mdash; founder of [Delx](https://delx.ai), building protocol layers for autonomous AI agents.

Follow on X: [@delx369](https://x.com/delx369) · Site: [wellness.delx.ai](https://wellness.delx.ai)

## 📧 Contact & Support

- 📨 **support@delx.ai** — general questions, integration help, partnerships
- 🐛 **Bug reports / feature requests** — [GitHub Issues](https://github.com/davidmosiah/delx-wellness/issues)
- 🐦 **Updates** — [@delx369](https://x.com/delx369) on X
- 🌐 **Site** — [wellness.delx.ai](https://wellness.delx.ai)

## 📜 License

MIT &mdash; see [LICENSE](LICENSE). Community: [Code of Conduct](CODE_OF_CONDUCT.md).

<sub>Delx Wellness is an unofficial, open-source project. WHOOP, Oura, Garmin, Strava, Fitbit, Google Health, Withings, Apple Health, Samsung Health, Polar and Eight Sleep are trademarks of their respective owners. None of the connectors in this registry are affiliated with, endorsed by, or supported by those companies.</sub>

**agent-safe-series/v1:** [docs/agent-safe-series.md](docs/agent-safe-series.md) · [proof hub](docs/proof/README.md) · [OSS policies](docs/oss-strategy-policies.md)

