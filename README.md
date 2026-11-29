# alareimi.com

Source for [alareimi.com](https://alareimi.com): the portfolio of Mohammed Alareimi, security engineer (SIEM & SOC engineering).

## Stack

- **[Astro](https://astro.build)**: static HTML from Markdown, with typed content collections (`src/content.config.ts`)
- **Cloudflare Workers static assets**: hosting (`wrangler.jsonc`), with security headers in `public/_headers`
- **GitHub Actions**: type-check → build → content-safety gate → deploy on `main` (`.github/workflows/ci.yml`)

## Guardrails

`scripts/verify-dist.mjs` runs on every build and fails it if the output contains:

- deny-listed content (public patterns in the script, plus private terms from the `DENYLIST_PRIVATE` CI secret)
- broken internal links
- pages without a title, a meta description, exactly one `<h1>` or a `lang` attribute
- a missing CV PDF

Other measures: a strict CSP with no inline scripts or styles, HSTS, `security.txt` (RFC 9116), no cookies or analytics, Actions pinned to commit SHAs, and Dependabot for npm and Actions.

## Local development

```sh
npm ci
npm run dev                 # http://localhost:4321
ALLOW_TODO=1 npm test       # full check while placeholders remain
```

## Adding a project

Create `src/content/projects/<slug>.md`. The schema enforces the front-matter. The body follows: **Problem → What I built → How it works → Results → What I'd do next**.

## Licence

Code is MIT-licensed. Written content © Mohammed Alareimi, all rights reserved.
