# Generic MCP Client

Choose only the connectors you need. See [provider requirements](../docs/provider-status.md) for archived packages and the [Withings API terms](https://static.withings.com/content/api/terms-of-use/index.html).

Most MCP clients (ChatGPT Desktop with MCP enabled, OpenClaw, custom MCP hosts, etc.) accept the standard `mcpServers` shape.

## Fastest path — one MCP that pulls in all the others

If you want a single entry instead of wiring up a dozen servers, use [`delx-living-body`](https://github.com/davidmosiah/delx-living-body). It auto-detects whichever Delx Wellness connectors you already have installed locally and composes them into one unified surface (`living_body_status`, `living_body_daily_brief`, `living_body_ask`, `living_body_health_check`). The synthesis runs locally. Individual connectors may call provider APIs and your agent can send results to a model.

```json
{
  "mcpServers": {
    "living_body": {
      "command": "npx",
      "args": ["-y", "delx-living-body"]
    }
  }
}
```

You still install and authenticate the individual connectors below (each handles its own credentials); `delx-living-body` just discovers them and gives the agent one place to ask "how am I doing today?".

## Or wire each connector individually

Use the standard `mcpServers` shape — the same JSON that works for Claude Desktop and Cursor:

```json
{
  "mcpServers": {
    "whoop": {
      "command": "npx",
      "args": ["-y", "whoop-mcp-unofficial"]
    },
    "google_health": {
      "command": "npx",
      "args": ["-y", "google-health-mcp-unofficial"]
    },
    "garmin": {
      "command": "npx",
      "args": ["-y", "garmin-mcp-unofficial"]
    },
    "oura": {
      "command": "npx",
      "args": ["-y", "oura-mcp-unofficial"]
    },
    "apple_health": {
      "command": "npx",
      "args": ["-y", "apple-health-mcp-unofficial"]
    },
    "samsung_health": {
      "command": "npx",
      "args": ["-y", "samsung-health-mcp-unofficial"]
    },
    "polar": {
      "command": "npx",
      "args": ["-y", "polar-mcp-unofficial"]
    }
  }
}
```

## OAuth setup runs locally first

Run only the setup command for your chosen connector. Credentials and storage differ by provider.

```bash
npx -y whoop-mcp-unofficial   setup && npx -y whoop-mcp-unofficial   auth
npx -y google-health-mcp-unofficial setup && npx -y google-health-mcp-unofficial auth
npx -y garmin-mcp-unofficial  setup && npx -y garmin-mcp-unofficial  auth --install-helper
npx -y oura-mcp-unofficial    setup && npx -y oura-mcp-unofficial    auth
npx -y apple-health-mcp-unofficial setup --export-path /path/to/export.zip
npx -y samsung-health-mcp-unofficial setup --export-path /path/to/SamsungHealth
npx -y polar-mcp-unofficial setup && npx -y polar-mcp-unofficial auth
```

Keep credentials out of the client configuration and chat history.

## Recommended first calls

If you installed `delx-living-body`, start there — one call tells you which connectors it found and whether they're healthy:

```text
living_body_status
living_body_health_check
living_body_daily_brief
```

Otherwise, ask your agent to verify each connector:

```text
whoop_connection_status
google_health_connection_status
garmin_connection_status
oura_connection_status
apple_health_connection_status
samsung_health_connection_status
polar_connection_status
```

Then use the workflow tools:

```text
whoop_daily_summary, google_health_daily_summary, garmin_daily_summary, oura_daily_summary, apple_health_daily_summary, samsung_health_daily_summary, polar_daily_summary
```

## Safety reminders

- Don't paste OAuth tokens, refresh tokens, Garmin passwords or raw health exports into chat.
- Review the output format and permissions for each connector before sharing results.
- This is **not medical advice**. Use connectors for personal AI workflows, not diagnosis or treatment.
