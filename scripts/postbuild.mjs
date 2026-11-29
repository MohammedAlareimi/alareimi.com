// Preview builds must never be indexed by search engines.
import { appendFileSync } from 'node:fs';
if (process.env.PREVIEW === '1') {
  appendFileSync(new URL('../dist/_headers', import.meta.url), '\n/*\n  X-Robots-Tag: noindex, nofollow\n');
  console.log('postbuild: preview build, added noindex header');
}
