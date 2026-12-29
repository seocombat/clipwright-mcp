# Installing the Clipwright MCP server

1. The user needs a Clipwright API key (`cw_...`). They issue it themselves at
   https://app.clipwright.io/api-keys after signing up at
   https://clipwright.io/?ref=github.
   Ask the user for the key; never invent one.
2. Node.js 20 or newer must be on the PATH (`node --version`).
3. Add the server to the MCP settings file (for Cline, `cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "clipwright": {
      "command": "npx",
      "args": ["-y", "-p", "@clipwright/mcp-server", "clipwright-mcp"],
      "env": {
        "CLIPWRIGHT_API_KEY": "cw_..."
      }
    }
  }
}
```

4. Check the install by calling `get_account`: it is free and returns the balance.

Rendering spends credits; an account opened by signing up starts with 500 free
credits, no card needed. That covers one short phone-style ad of up to 12 seconds,
one faceless video or one presenter video. You also get 10 free trend searches a month.
Before `generate_image`, `generate_video` or `make_faceless`, call `quote_image`,
`quote_video` or `quote_faceless` and show the user the price. An ad or a UGC video
is a phone clip by default: read `get_ad_guide` first. Use `make_ugc`, one presenter
talking to camera throughout, only when the user asked for it. `CLIPWRIGHT_CLIENT_ID` is optional; set it only where the
home directory is shared, cloned or read-only (containers, CI).
