// Copies the committed prerendered pages (prerendered/) into dist/ after `vite build`.
// Needs no browser, so it runs on any host. If prerendered/ is missing, the build
// still succeeds and the site falls back to the normal app shell.

import { cpSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'prerendered');
const DEST = join(ROOT, 'dist');

if (!existsSync(SRC)) {
  console.warn('prerendered/ not found: skipping prerendered pages.');
} else {
  cpSync(SRC, DEST, { recursive: true, force: true });
  console.log('copied prerendered pages into dist/');
}
