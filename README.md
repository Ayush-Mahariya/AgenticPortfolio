# AgenticPortfolio

My personal site, **[ayush-mahariya.in](https://ayush-mahariya.in)**: a portfolio you explore like a terminal, with a
live AI agent that answers questions about my work.

## What it does

- **Terminal UI:** type `help`, `about`, `experience`, `projects`, `skills`, `education`, `resume`, `contact` and a
  few shell classics (`ls`, `pwd`, `whoami`, `clear`, `sudo`). Quick-command chips are there for anyone who'd rather
  click.
- **`ask "…"`:** sends a question to a small AI backend that answers **only from my profile**, so it can't be
  steered into making things up about me.

## Architecture

```
Browser (ayush-mahariya.in)  ──POST /ask──►  Cloudflare Worker  ──►  OpenAI (gpt-4o-mini)
   static index.html, no keys                 API key as a secret
```

- **Frontend:** a single static `index.html` (no framework, no build step), served by GitHub Pages on a custom domain.
- **Backend:** a Cloudflare Worker in [`backend/`](./backend). Security is handled at the edge:
  - The OpenAI key is a Worker secret and never reaches the browser.
  - CORS is locked to the site's origin.
  - A built-in per-IP rate limit allows 10 requests a minute.
  - Questions go through moderation before they reach the model.
  - The prompt is grounded in [`backend/profile.js`](./backend/profile.js).

Deploy steps for the Worker are in [`backend/README.md`](./backend/README.md).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

The `ask` command needs the Worker deployed and its URL set in the `AGENT` block of `index.html`.
