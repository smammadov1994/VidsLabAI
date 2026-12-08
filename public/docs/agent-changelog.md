# Changelog

What changed for agents using VidsLab, newest first. The API's own changes are in the docs pages they touch.

## 2026-11-30

- Three more text models on `POST /v1/chat/completions`: `kimi-k3.1-pro-uncensored`, `deepseek-v4.1-flash-uncensored` and `inkling-2-mini-uncensored`, uncensored reasoning models. Text in (and images on the DeepSeek one), text out; tools, streaming and `reasoning_effort` (`none` turns reasoning off). Prices are on `GET /v1/models?kind=text`. See [Text models](https://vidslab.ai/docs/text-models).

## 2026-11-24

- Text models: `claude-opus-5.5`, `claude-fable-5.2` and `gemini-4-neon`, on `POST /v1/chat/completions` in the OpenAI chat shape, with the same key and balance. Streaming, tools, images and JSON. Paid by the token; a call that fails after the model has run is charged for what it used. They are `kind=text` in `GET /v1/models`. See [Text models](https://vidslab.ai/docs/text-models).

## 2026-11-14

- A system run no longer stops to ask for a yes to a price, and its answer names none: it makes what you asked for and bills your balance as it goes (what it cost shows in Credits and your logs). `quote_usd`, `price` and `output.media_cost_usd` stay in the answer for older clients, always empty; `approval` is still accepted and has no effect; `max_price_usd` is an optional limit. A run that runs short of credit waits (`needs_input`, `error.code` `insufficient_credit`): add credit, then approve, and it goes on from where it stopped. "Approve and run all" is `{"run_rest": true}` alone. See [Run a system](https://vidslab.ai/docs/system-runs).

## 2026-11-06

- Systems have no set or "from" price: what a run costs depends on what you ask. The old deprecated system listing no longer returns `price.from_usd`.

## 2026-11-03

- The `vidslab` CLI is on npm: `npx @vidslab/cli models --kind video`, or `npm install -g @vidslab/cli` once. See [CLI](https://vidslab.ai/docs/cli).
- `npx skills add https://vidslab.ai` installs the VidsLab skill for Claude Code, Codex, Cursor and the other agents the open skills tool supports, from this site (`/.well-known/agent-skills/index.json`).
- New AI agents docs: this section, with a page for each agent and a troubleshooting page.
- The skill now gives agents the REST calls step by step (find, read, upload, run, save) with a `curl` example.
- An agent run's spending cap is `max_price_usd`. A model run's cap stays `max_cost_usd`.
- Codex: the skill installs to `~/.agents/skills`, where Codex reads skills.
