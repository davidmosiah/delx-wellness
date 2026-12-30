# OpenClaw Daily Operator

Use the OpenClaw profile pack to run a daily check with the sources you choose. See [Operator Recipes](operator-recipes.md) for more workflows.

## Install

Start a new profile with just Nourish. Preview the configuration with `--dry-run`. To include a wearable, pass its preset ID explicitly, for example `--connectors nourish,oura`. Back up existing settings before changing them.

```bash
npx -y delx-wellness-openclaw setup --connectors nourish
openclaw --profile delx-wellness models
```

`setup` creates a dedicated `delx-wellness` OpenClaw profile, writes the local
MCP connector presets, installs wellness skills, creates onboarding files, and
checks the Nourish preset. Nourish works without OAuth, so the operator can
produce value before any wearable is connected.

## Run The Operator

```bash
openclaw --profile delx-wellness agent --local --message "$(npx -y delx-wellness-openclaw operator --prompt-only)"
```

The operator asks OpenClaw to:

1. Check setup and data availability.
2. Prefer `delx-living-body` when available because it composes multiple
   connectors.
3. Fall back to direct provider tools and Nourish when the unified layer is not
   available.
4. Return one daily read, evidence bullets, one training or recovery action,
   one nutrition or hydration action, and a missing-setup checklist.

## Preview Or Reinstall The Prompt

```bash
npx -y delx-wellness-openclaw operator
npx -y delx-wellness-openclaw operator --prompt-only
npx -y delx-wellness-openclaw operator --write
```

`--write` copies `DAILY_OPERATOR.md` into the active OpenClaw workspace without
running the full setup again.

## No-OAuth First Run

You can try this prompt with Nourish before connecting a wearable.

```text
Run the Delx Wellness Daily Operator loop, but use Nourish first. Estimate a
practical breakfast idea for today and do not log anything unless I explicitly
confirm.
```

This keeps the first experience useful while still respecting local-first
credentials and explicit user intent for writes.

## Security Rules

- Do not paste OAuth tokens, refresh tokens, cookies, passwords, API keys, or
  raw secret files into chat.
- Configure credentials through each connector's local setup command.
- Do not log food, water, goals, or saved meals unless you explicitly ask the
  agent to save.
- Treat health, nutrition, sleep, and training data as sensitive.
- The operator gives wellness guidance, not medical diagnosis or treatment.

## Troubleshooting

Check the profile:

```bash
npx -y delx-wellness-openclaw doctor --profile delx-wellness --run-openclaw
openclaw --profile delx-wellness mcp list
```

Check a no-OAuth connector:

```bash
openclaw --profile delx-wellness mcp show nourish --json
```

If the agent cannot answer with provider data, ask:

```text
Use delx-wellness-setup. Check the Delx Wellness OpenClaw profile, list
available MCP servers, and give me the smallest next setup command. Do not ask
me to paste secrets into chat.
```
