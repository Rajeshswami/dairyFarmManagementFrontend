import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const origin = (process.env.RENDER_API_ORIGIN || '').replace(/\/$/, '');

mkdirSync(publicDir, { recursive: true });

const lines = [];

if (origin) {
  lines.push(`/api/*  ${origin}/api/:splat  200!`);
  console.log(`Netlify API proxy → ${origin}/api/:splat`);
} else {
  console.warn(
    'RENDER_API_ORIGIN is not set. Skipping /api proxy in _redirects — keep the existing Netlify UI redirect or set this env var before build.',
  );
}

lines.push('/*    /index.html   200');

writeFileSync(join(publicDir, '_redirects'), `${lines.join('\n')}\n`);
console.log('Wrote public/_redirects');
