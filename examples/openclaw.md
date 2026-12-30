# OpenClaw Example

## Start a new profile

These commands create a profile with Nourish. Preview the setup with `--dry-run`. For an existing profile, back it up and review the [migration checks](https://github.com/davidmosiah/delx-wellness-openclaw/releases/tag/v0.3.0) before making changes.

If you want the full wellness agent experience in OpenClaw, use the Delx Wellness OpenClaw profile pack. It creates a dedicated `delx-wellness` profile with onboarding, SOUL.md, AGENTS.md, wellness skills, MCP presets and setup checks.

```bash
npx -y delx-wellness-openclaw setup --connectors nourish
openclaw --profile delx-wellness agent --local --message "Open Delx Wellness onboarding"
```

If the profile does not have a model/provider yet:

```bash
openclaw --profile delx-wellness models
npx -y delx-wellness-openclaw doctor --profile delx-wellness --run-openclaw --test-chat
```

## Manual connector config

OpenClaw stores MCP servers under `mcp.servers` in `~/.openclaw-<profile>/openclaw.json`. The profile pack writes this for you, but the shape is:

```json
{
  "mcp": {
    "servers": {
      "nourish": {
        "command": "npx",
        "args": ["-y", "wellness-nourish"]
      },
      "whoop": {
        "command": "npx",
        "args": ["-y", "whoop-mcp-unofficial"]
      }
    }
  }
}
```

For a new profile with both presets shown above, preview the selection first. Complete WHOOP authorization separately.

```bash
npx -y delx-wellness-openclaw setup --connectors nourish,whoop --dry-run
npx -y delx-wellness-openclaw setup --connectors nourish,whoop
```

## Verify before using

```bash
npx -y delx-wellness-openclaw doctor --profile delx-wellness --run-openclaw
openclaw --profile delx-wellness mcp list
openclaw --profile delx-wellness mcp show nourish --json
```

Use `--test-chat` only after a model/provider is configured:

```bash
npx -y delx-wellness-openclaw doctor --profile delx-wellness --run-openclaw --test-chat
```

## Safety reminders

- Do not paste passwords, OAuth tokens, refresh tokens or raw health exports into chat.
- Each connector stores its own tokens locally with restrictive file permissions.
- Apple Health and Samsung Health use local export paths, not OAuth.
- This is not medical advice.
