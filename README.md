# alareimi.com

Source for [alareimi.com](https://alareimi.com): the portfolio of Mohammed Alareimi, security engineer (SIEM & SOC engineering).

The site is a small SIEM about me. Experience is a **log** you can query, projects are **analytics rules**, the about page is an **entity page**, contact is **create incident**, and the **health** page is the site monitoring itself, using real data from the pipeline that deployed it.

## Stack

- **[Astro](https://astro.build)** renders static HTML from typed content (`src/content.config.ts`) and plain data files (`src/data/`)
- **Cloudflare Workers static assets** for hosting (`wrangler.jsonc`), with security headers in `public/_headers`
- **GitHub Actions** for CI/CD (`.github/workflows/ci.yml`)
- Self-hosted IBM Plex fonts. No client-side framework, no third-party scripts, no cookies or analytics

## Pipeline

```
push → telemetry → type check → build → content-safety gate → dependency audit
         │
         ├── branch "redesign" → preview.alareimi.com (noindex, for review)
         └── branch "main"     → alareimi.com
```

- `scripts/telemetry.mjs` records real facts about each build (commit, run, checks, headers) for the health page
- `scripts/verify-dist.mjs` fails the build on deny-listed content, broken internal links, or pages missing a title, description, single `<h1>` or `lang`. Public patterns live in the script; sensitive terms come from the `DENYLIST_PRIVATE` secret so the repo never reveals them. On success it writes `health.json`
- `scripts/postbuild.mjs` adds a `noindex` header to preview builds
- Actions are pinned to commit SHAs. Dependabot raises npm and Actions updates as PRs through the same gate

## Local development

```sh
npm ci
npm run dev     # http://localhost:4321
npm test        # full check: telemetry, type check, build, safety gate
```

## Editing content

- **Experience log, highlights, skills:** `src/data/career.ts`
- **Site incidents:** `src/data/incidents.ts` (real ones only)
- **Projects:** `src/content/projects/<slug>.md`. The schema enforces front-matter; the body follows Problem → What I built → How it works → Results → What I'd do next

## Licence

Code is MIT-licensed. Written content and the photo © Mohammed Alareimi, all rights reserved.
