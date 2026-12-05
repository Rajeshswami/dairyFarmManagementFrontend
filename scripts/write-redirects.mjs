import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');

const origin = (
  process.env.API_ORIGIN ||
  process.env.FLY_API_ORIGIN ||
  process.env.RENDER_API_ORIGIN ||
  ''
).replace(/\/$/, '');

mkdirSync(publicDir, { recursive: true });

const lines = [];

if (origin) {
  // Force proxy ahead of the SPA fallback.
  lines.push(`/api/*  ${origin}/api/:splat  200!`);
  console.log(`Netlify API proxy → ${origin}/api/:splat`);
} else {
  console.warn(
    'API_ORIGIN / FLY_API_ORIGIN / RENDER_API_ORIGIN is not set. /api will NOT reach Nest and login will break.',
  );
}

lines.push('/*    /index.html   200');

writeFileSync(join(publicDir, '_redirects'), `${lines.join('\n')}\n`);
console.log('Wrote public/_redirects');
