# Claude Code Example

Choose only the connectors you need. See [provider requirements](../docs/provider-status.md) for archived packages and the [Withings API terms](https://static.withings.com/content/api/terms-of-use/index.html).

Claude Code can add MCP servers from JSON with `claude mcp add-json`.

```bash
claude mcp add-json whoop '{"command":"npx","args":["-y","whoop-mcp-unofficial"]}'
claude mcp add-json garmin '{"command":"npx","args":["-y","garmin-mcp-unofficial"]}'
claude mcp add-json oura '{"command":"npx","args":["-y","oura-mcp-unofficial"]}'
claude mcp add-json google_health '{"command":"npx","args":["-y","google-health-mcp-unofficial"]}'
claude mcp add-json apple_health '{"command":"npx","args":["-y","apple-health-mcp-unofficial"]}'
claude mcp add-json samsung_health '{"command":"npx","args":["-y","samsung-health-mcp-unofficial"]}'
claude mcp add-json polar '{"command":"npx","args":["-y","polar-mcp-unofficial"]}'
claude mcp add-json nourish '{"command":"npx","args":["-y","wellness-nourish"]}'
```

Verify:

```bash
claude mcp list
```

Keep provider credentials in each connector's local setup flow. Do not paste OAuth tokens, API keys, cookies or raw health exports into chat.
