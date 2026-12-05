# A&K Works AI plugins

Use A&K Works tools inside your AI assistant: a free website review, quick website checks, short website-growth playbooks, and the list of A&K Works tools. A&K Works clients who sign in also get their own site-care tools.

This repo holds only install files (manifests and configs). It has no server code and no keys.

| Endpoint | Use it when |
|---|---|
| `https://mcp.akworks.app/mcp` | Most people. Works without signing in (public tools). A&K Works clients can sign in for their own tools. |
| `https://mcp.akworks.app/public/mcp` | You want the public tools only, with no sign-in prompt at all. |

All tools are read-only. Free use has fair daily limits. A free key from [akworks.app/ai-skills](https://akworks.app/ai-skills?utm_source=github&utm_medium=readme&utm_campaign=ai-plugins) raises them.

## Tools

| Tool | What it does |
|---|---|
| `free_site_review` | Rule-based review of any public website: search, sharing, speed and trust basics, with the top fixes. |
| `diagnostic_glance` | One two-minute check on a public website: `scorecard`, `findability`, `doorways` or `platform_rent`. |
| `search_skills` / `get_skill_summary` | Find and read short website-growth playbooks. |
| `list_akworks_tools` | The public A&K Works tools and where to open them. |

## Install

### ChatGPT
Settings → Plugins (or Apps) → **+** → **Add custom MCP server**, then paste `https://mcp.akworks.app/mcp`. Full MCP needs a plan that allows custom MCP servers.
For store review, `chatgpt/` holds `plugin.json` and `mcp.json`. Build the ZIP with `./scripts/build-chatgpt-zip.sh`.

### Claude (web and desktop)
[Add A&K Works as a custom connector](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=A%26K%20Works&connectorUrl=https%3A%2F%2Fmcp.akworks.app%2Fmcp), or go to Settings → Connectors → **Add custom connector** and paste `https://mcp.akworks.app/mcp`.

### Claude Code
```bash
claude mcp add --transport http akworks https://mcp.akworks.app/mcp
```
Or install it as a plugin from this repo's marketplace:
```
/plugin marketplace add vinutha-vedicherla/akworks-ai-plugins
/plugin install akworks@akworks
```

### Cursor
[Add to Cursor](https://cursor.com/install-mcp?name=akworks&config=eyJ1cmwiOiJodHRwczovL21jcC5ha3dvcmtzLmFwcC9tY3AifQ%3D%3D). The app link is `cursor://anysphere.cursor-deeplink/mcp/install?name=akworks&config=eyJ1cmwiOiJodHRwczovL21jcC5ha3dvcmtzLmFwcC9tY3AifQ%3D%3D`.
Or add this to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):
```json
{ "mcpServers": { "akworks": { "url": "https://mcp.akworks.app/mcp" } } }
```
This repo is also a Cursor plugin (`.cursor-plugin/plugin.json` + `mcp.json`).

### Gemini CLI
```bash
gemini extensions install https://github.com/vinutha-vedicherla/akworks-ai-plugins
```
This uses `gemini-extension.json` and `GEMINI.md`.

### VS Code (GitHub Copilot agent mode)
[Install in VS Code](vscode:mcp/install?%7B%22name%22%3A%22akworks%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.akworks.app%2Fmcp%22%7D), or copy `vscode/mcp.json` into `.vscode/mcp.json`:
```json
{ "servers": { "akworks": { "type": "http", "url": "https://mcp.akworks.app/mcp" } } }
```

### Windsurf
Add this to `~/.codeium/windsurf/mcp_config.json` (see `windsurf/mcp_config.json`):
```json
{ "mcpServers": { "akworks": { "serverUrl": "https://mcp.akworks.app/mcp" } } }
```

### Any other MCP client
Use streamable HTTP at `https://mcp.akworks.app/mcp`. For public tools only, use `configs/public-only.mcp.json`. `server.json` is the MCP Registry entry.

## Files

| Path | For |
|---|---|
| `chatgpt/plugin.json`, `chatgpt/mcp.json`, `chatgpt/assets/` | ChatGPT plugin ZIP |
| `.claude-plugin/marketplace.json`, `plugins/akworks/` | Claude Code plugin marketplace |
| `.cursor-plugin/plugin.json`, `mcp.json`, `assets/` | Cursor plugin |
| `gemini-extension.json`, `GEMINI.md` | Gemini CLI extension |
| `vscode/mcp.json`, `windsurf/mcp_config.json` | VS Code and Windsurf |
| `server.json` | MCP Registry |
| `links.json` | One-click install links, all in one place |

Run `node scripts/check.mjs` before a change. It checks that every file parses, that every server URL is an A&K Works endpoint, and that nothing private or priced slipped in.

## Support
[akworks.app/contact](https://akworks.app/contact). Privacy: [akworks.app/privacy](https://akworks.app/privacy).

MIT licensed. © 2026 A & K Works LLC.
