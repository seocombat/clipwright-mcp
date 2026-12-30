# Clipwright™ clients

Open-source clients for [Clipwright](https://clipwright.io/?ref=github): an API that turns a
product into a short ad that looks filmed on a phone, or a script or a short brief
into a faceless video without an on-camera presenter: narration over an opening
animated clip and image scenes, ending with the narration (select 15–90 seconds, or let a script set its length;
it runs 9 seconds or more, usually at most a quarter past the selection and 90; a longer narration runs to its end). Your agent quotes the price for free,
starts the render, and gets a video URL back. Clipwright returns the
file; it does not publish anywhere.

| Package | What it is |
|---|---|
| [`@clipwright/mcp-server`](https://www.npmjs.com/package/@clipwright/mcp-server) | MCP server over stdio for Claude Code, Claude Desktop, Cursor, Cline and any other MCP host |
| [`@clipwright/cli`](https://www.npmjs.com/package/@clipwright/cli) | command-line client (`clipwright`, `clipwright-cli`) |
| [`@clipwright/sdk`](https://www.npmjs.com/package/@clipwright/sdk) | TypeScript client |
| [`@clipwright/core`](https://www.npmjs.com/package/@clipwright/core) | shared request and response schemas (zod) |

## Claude Code plugin

```bash
claude plugin marketplace add seocombat/clipwright-mcp
claude plugin install clipwright@clipwright
```

The plugin connects the hosted server at `https://mcp.clipwright.io/mcp` and
adds a skill that tells the agent to quote before it spends credits. Run `/mcp`
in a session, choose `clipwright` and sign in with your Clipwright account: no
key goes into a config file. Install checked live on 2026-11-24. The same repository is a Cursor plugin
(`.cursor-plugin/plugin.json`, `mcp.json`).

Recipe skills start from what you have:

| Skill | You bring | You get |
|---|---|---|
| `article-to-video` | an article, blog post, newsletter or PDF | a faceless video of it, or a presenter saying it when you ask for one |
| `news-to-video` | a topic, for today's news on it | a faceless video from two or three fresh articles |
| `product-page-to-ad` | a product page or the product's details | an ad that looks filmed on a phone, or a presenter when you ask for one |
| `post-to-video` | a post or thread from X, Threads or LinkedIn | narration over pictures, or a presenter saying the take when you ask for one |
| `topic-to-video` | a topic, an idea or your own script | a faceless story, list, cartoon or explainer, on your own pictures if you have them |
| `reel-remake` | a reel you liked | a new video on its hook and beats, in your own words |
| `content-factory` | a niche | reels that took off in it, then your first video |

Every recipe quotes for free before it spends credits and returns the MP4.

## Other agents

The same repository installs in two more agents. Each connects the hosted
server at `https://mcp.clipwright.io/mcp`.

### Codex plugin

```bash
codex plugin marketplace add seocombat/clipwright-mcp
codex plugin add clipwright@clipwright
```

### Gemini CLI extension

```bash
gemini extensions install https://github.com/seocombat/clipwright-mcp
```

## n8n

n8n's built-in MCP Client node reaches the hosted server with a key; no community
node is needed. [`n8n/clipwright-ugc.json`](n8n/clipwright-ugc.json) is a workflow
to import for a presenter reading your script to camera: it quotes the script, stops if the quote is above `max_credits`, starts
the render and polls `get_run` every 15 seconds until the run ends. Setup:
[`packages/mcp-server/README.md`](packages/mcp-server/README.md#n8n).

[`n8n/clipwright-phone-ad.json`](n8n/clipwright-phone-ad.json) makes a vertical
ad that looks filmed on a phone, from one product photo: it quotes a 12-second
clip, stops if the clip and its edit cost more than `max_credits`, films every
shot and the voice in one clip, adds captions and returns a 720×1280 MP4.

## MCP server in one line

```bash
claude mcp add clipwright -e CLIPWRIGHT_API_KEY=cw_... -- npx -y -p @clipwright/mcp-server clipwright-mcp
```

Put your own key from [app.clipwright.io/api-keys](https://app.clipwright.io/api-keys)
in place of `cw_...`. It needs Node.js 20 or newer. Other hosts, the tool list and
the environment variables: [`packages/mcp-server/README.md`](packages/mcp-server/README.md).

Quotes, voices, actors and the balance are free. Renders spend credits: an
account opened by signing up starts with 500 free credits, no card needed. That
covers one short phone-style ad of up to 12 seconds, one faceless video or one
presenter video. You also get 10 free trend searches a month. Buy more credits at
[clipwright.io/pricing](https://clipwright.io/pricing?ref=github).

## Build from source

```bash
pnpm install
pnpm -r build
```

This repository mirrors the client packages of the Clipwright monorepo; each
release is synced here from there. Documentation: [clipwright.io/docs](https://clipwright.io/docs?ref=github).
Privacy: [clipwright.io/privacy](https://clipwright.io/privacy).

MIT License — see [LICENSE](LICENSE).
