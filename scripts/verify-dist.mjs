// Pre-deploy gate: fails the build if the generated site contains anything that must never be published,
// has broken internal links, or is missing basic page metadata.
//
// Public deny-list terms live below. Private terms (e.g. employer-internal names) are NOT committed:
// they come from the DENYLIST_PRIVATE environment variable (a GitHub Actions secret), one term per line
// or comma-separated, so the repo itself never reveals them.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

const PUBLIC_DENY = [
  /\bsecurity clearance\b/i,
  /\bSC[- ]cleared\b/i,
  /\bDV[- ]cleared\b/i,
  /\bopen to work\b/i,
  /\bjob[- ]?hunting\b/i,
  /\bavailable from\b/i,
  /\bhire me\b/i,
  /\bbearer [a-z0-9._-]{20,}/i,
  /\b(?:\+44\s?7\d{3}|07\d{3})\s?\d{3}\s?\d{3}\b/, // UK mobile numbers
  /\bTODO\b/, // unfinished placeholders
];

const PRIVATE_DENY = (process.env.DENYLIST_PRIVATE || '')
  .split(/[\n,]/)
  .map((t) => t.trim())
  .filter(Boolean)
  .map((t) => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'));

const ALLOW_TODO = process.env.ALLOW_TODO === '1'; // local preview before launch details are filled in

async function walk(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if ((await stat(p)).isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const textFiles = files.filter((f) => /\.(html|xml|txt|js|css|json)$/.test(f));
const errors = [];

// 1. Deny-list scan
for (const f of textFiles) {
  const body = await readFile(f, 'utf8');
  const text = f.endsWith('.html') ? body.replace(/<[^>]+>/g, ' ') : body;
  for (const re of [...PUBLIC_DENY, ...PRIVATE_DENY]) {
    if (ALLOW_TODO && re.source === '\\bTODO\\b') continue;
    const m = text.match(re);
    if (m) errors.push(`${relative(DIST, f)}: forbidden content matched ${re} → "${m[0]}"`);
  }
}

// 2. Page metadata + internal links
const exists = (urlPath) => {
  const clean = decodeURI(urlPath.split('#')[0].split('?')[0]);
  const candidates = [join(DIST, clean), join(DIST, clean, 'index.html'), join(DIST, `${clean}.html`)];
  return candidates.some((c) => files.includes(c) || files.includes(c.replace(/\/$/, '')));
};

for (const f of html) {
  const body = await readFile(f, 'utf8');
  const rel = relative(DIST, f);
  if (!/<title>[^<]{5,}<\/title>/.test(body)) errors.push(`${rel}: missing <title>`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(body)) errors.push(`${rel}: missing meta description`);
  const h1s = (body.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) errors.push(`${rel}: expected exactly one <h1>, found ${h1s}`);
  if (!/<html lang="/.test(body)) errors.push(`${rel}: missing lang attribute`);
  for (const [, href] of body.matchAll(/href="(\/[^"]*)"/g)) {
    if (href.startsWith('//')) continue;
    if (href.startsWith('/cv/')) continue; // CV is added separately; checked below
    if (!exists(href)) errors.push(`${rel}: broken internal link ${href}`);
  }
}

// 3. CV present
if (!files.some((f) => f.includes(`${join('cv', '')}`) && f.endsWith('.pdf'))) {
  const msg = 'cv/: no CV PDF found in public/cv/';
  if (ALLOW_TODO) console.warn(`warn: ${msg}`);
  else errors.push(msg);
}

if (errors.length) {
  console.error(`verify-dist: ${errors.length} problem(s)\n` + errors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}
const { writeFile } = await import('node:fs/promises');
await writeFile(join(DIST, 'health.json'), JSON.stringify({
  gate: 'passed', scannedAt: new Date().toISOString(), pages: html.length, files: textFiles.length,
  publicRules: PUBLIC_DENY.length, privateRules: PRIVATE_DENY.length, findings: 0,
}));
console.log(`verify-dist: OK – ${html.length} pages, ${textFiles.length} files scanned, ${PRIVATE_DENY.length} private terms.`);
