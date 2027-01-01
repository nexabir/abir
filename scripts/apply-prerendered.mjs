// Copies the committed prerendered pages (prerendered/) into dist/ after `vite build`.
//
// Each prerendered page names the JS and CSS bundle files from the build it was made with.
// A code change gives the bundle new file names, so before copying, this script points each
// page at the current build's files. If a page can't be matched, it is skipped and the
// site serves the normal app shell for that URL, so nothing breaks.
//
// Needs no browser, so it runs on any host.

import { cpSync, existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] ? resolve(process.argv[2]) : join(ROOT, 'prerendered');
const DEST = process.argv[3] ? resolve(process.argv[3]) : join(ROOT, 'dist');
const ASSET = /\/assets\/[^"'\s>]+\.(?:js|css)/g;

if (!existsSync(SRC)) {
  console.warn('prerendered/ not found: skipping prerendered pages.');
  process.exit(0);
}
if (!existsSync(join(DEST, 'index.html'))) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

// Bundle files of the current build, read from its app shell before anything is copied over it.
const shell = readFileSync(join(DEST, 'index.html'), 'utf8');
const current = (ext) => [...new Set((shell.match(ASSET) || []).filter((a) => extname(a) === ext))];
const currentFiles = { '.js': current('.js'), '.css': current('.css') };

const rewrite = (html) => {
  const refs = { '.js': [], '.css': [] };
  for (const ref of new Set(html.match(ASSET) || [])) {
    const ext = extname(ref);
    if (refs[ext]) refs[ext].push(ref);
  }
  const map = new Map();
  for (const ext of ['.js', '.css']) {
    const fresh = currentFiles[ext];
    const old = refs[ext];
    if (old.length > fresh.length) return null;
    old.forEach((ref, i) => map.set(ref, fresh[i]));
  }
  let out = html;
  for (const [from, to] of map) out = out.split(from).join(to);
  // Every file the page names must exist in the current build.
  for (const ref of out.match(ASSET) || []) {
    if (!existsSync(join(DEST, ref))) return null;
  }
  return out;
};

let copied = 0;
const skipped = [];
for (const rel of readdirSync(SRC, { recursive: true })) {
  if (extname(rel) !== '.html') continue;
  const html = readFileSync(join(SRC, rel), 'utf8');
  const out = rewrite(html);
  if (out === null) {
    skipped.push(rel);
    continue;
  }
  const target = join(DEST, rel);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, out, 'utf8');
  copied++;
}

console.log(`copied ${copied} prerendered page(s) into dist/`);
if (skipped.length) {
  console.warn(`skipped ${skipped.length} page(s) that could not be matched to this build: ${skipped.join(', ')}. The site serves the app shell for them until prerender runs again.`);
}
