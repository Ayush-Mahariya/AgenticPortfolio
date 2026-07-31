# Portfolio AI Agent — Backend (Cloudflare Worker)

A tiny, secure backend that lets the terminal portfolio's `ask "..."` command
return real AI answers **grounded only in Ayush's profile**, using OpenAI
`gpt-4o-mini`. Your OpenAI API key lives here as a secret — never in the browser.

```
Browser (ayush-mahariya.in)  ──POST /ask──►  this Worker  ──►  OpenAI (gpt-4o-mini)
        (no API key)                          🔑 key here
```

## Files
- `worker.js` — the API (`/ask` endpoint, CORS lock, rate limit, moderation, grounded prompt).
- `profile.js` — the agent's knowledge. **Edit this to change what the AI can say.**
- `wrangler.toml` — Worker config + rate-limiting binding.

## One-time deploy

You need a **free Cloudflare account** and Node installed (you have Node 22).

```bash
cd backend

# 1. Install the Cloudflare CLI (or use `npx wrangler` for every command)
npm install -g wrangler

# 2. Log in (opens a browser)
wrangler login

# 3. Store your OpenAI key as an encrypted secret (paste it when prompted)
wrangler secret put OPENAI_API_KEY

# 4. Deploy
wrangler deploy
```

`wrangler deploy` prints your API URL, e.g.:

```
https://ayush-portfolio-agent.<your-subdomain>.workers.dev
```

## Connect the frontend

Open `../index.html`, find the `AGENT` config block near the top of the `<script>`:

```js
const AGENT = {
  apiUrl: '',      // ← paste your Worker URL here
  enabled: false,  // ← set to true
};
```

Set:
```js
const AGENT = {
  apiUrl: 'https://ayush-portfolio-agent.<your-subdomain>.workers.dev',
  enabled: true,
};
```

Commit + push. Now `ask "what does Ayush do at EmulateAI?"` returns a live AI answer.
If the backend is ever unreachable, the terminal automatically falls back to the
built-in scripted answers — the site never breaks.

## Protect your bill (do this once)

1. OpenAI dashboard → **Settings → Limits** → set a **monthly budget cap** (e.g. $5) and an alert.
2. The Worker already enforces: 10 req/min per IP, 500-char input cap, 250-token output cap,
   CORS locked to your domain, and OpenAI moderation on input.

At portfolio traffic this costs roughly **$0.0004 per question** — effectively free.

## Update the AI's knowledge later
Edit `profile.js`, then `wrangler deploy`. That's it.

## Local test (optional)
```bash
wrangler dev        # runs the Worker locally
```
Test with curl (note: browser CORS only allows your real domains):
```bash
curl -X POST http://localhost:8787 \
  -H 'Content-Type: application/json' \
  -H 'Origin: https://ayush-mahariya.in' \
  -d '{"question":"What did Ayush build at EmulateAI?"}'
```
