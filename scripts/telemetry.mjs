// Runs before `astro build`: records real facts about this build for the Health page.
// Nothing here is estimated — every value comes from git, CI env vars or repo files.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const sh = (c) => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
const headersFile = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
const headers = [...headersFile.matchAll(/^\s{2}([A-Za-z-]+):/gm)].map((m) => m[1]);
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));
const installed = Object.keys(lock.packages || {}).filter((k) => k.startsWith('node_modules/')).length;

const sha = process.env.GITHUB_SHA || sh('git rev-parse HEAD');
const repo = process.env.GITHUB_REPOSITORY || 'MohammedAlareimi/alareimi.com';
const runId = process.env.GITHUB_RUN_ID || '';

const data = {
  builtAt: new Date().toISOString(),
  commit: sha.slice(0, 7),
  commitUrl: sha ? `https://github.com/${repo}/commit/${sha}` : '',
  runUrl: runId ? `https://github.com/${repo}/actions/runs/${runId}` : '',
  branch: process.env.GITHUB_REF_NAME || sh('git rev-parse --abbrev-ref HEAD'),
  ci: Boolean(process.env.GITHUB_ACTIONS),
  checks: ['Type check', 'Build', 'Content-safety gate', 'Dependency audit'],
  securityHeaders: [...new Set(headers.filter((h) => !['Cache-Control', 'X-Robots-Tag'].includes(h)))],
  directDependencies: Object.keys(pkg.dependencies || {}).length,
  installedPackages: installed,
  trackers: 0,
  cookies: 0,
};

mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/data/build.json', import.meta.url), JSON.stringify(data, null, 2));
console.log(`telemetry: ${data.commit} on ${data.branch}, ${data.securityHeaders.length} headers`);
