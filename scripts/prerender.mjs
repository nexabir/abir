// Prerenders the public pages into dist/ so search engines receive real HTML.
// Runs after `vite build`. Uses the Chrome or Microsoft Edge install on this machine in
// headless mode to render each route after its data has loaded.
//
//   node scripts/prerender.mjs
//
// Routes: /, one page per project (/project/<id>), /privacy, /terms and one page per blog post
// (post list read from Supabase with the public anon key in .env).

import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, rmSync, openSync, closeSync, renameSync, cpSync } from 'node:fs';
import { join, extname, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { projectDetails } from '../src/data/projectDetails.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
// Rendered pages are written here and committed, so the host's build can copy them in
// without needing a browser. Regenerate after blog posts or home content change.
const OUT = join(ROOT, 'prerendered');
const PORT = 4179;
// Chrome first: on some machines headless Edge exits without writing the page.
const BROWSER_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
];

// The browser can hold files open for a moment after it exits. A failed cleanup is not fatal.
const safeRm = (target) => {
  try { rmSync(target, { recursive: true, force: true }); } catch { /* leave it for the OS temp cleanup */ }
};

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain',
  '.xml': 'application/xml',
};

const findBrowser = () => {
  const found = BROWSER_CANDIDATES.find((p) => existsSync(p));
  if (!found) throw new Error('No Edge or Chrome found for prerendering.');
  return found;
};

const readEnv = () => {
  const env = {};
  for (const line of readFileSync(join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^(VITE_[A-Z_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].trim().replace(/^"|"$/g, '');
  }
  return env;
};

const fetchBlogIds = async () => {
  const env = readEnv();
  const res = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/blogs?select=id`, {
    headers: { apikey: env.VITE_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}` },
  });
  if (!res.ok) throw new Error(`Could not read blog list: HTTP ${res.status}`);
  return (await res.json()).map((r) => String(r.id));
};

// Static server for dist/ with the same fallback as _redirects.
const serve = () => new Promise((ok) => {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = join(DIST, path);
    if (!existsSync(file) || statSync(file).isDirectory()) {
      file = existsSync(join(file, 'index.html')) ? join(file, 'index.html') : join(DIST, 'index.html');
    }
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  server.listen(PORT, '127.0.0.1', () => ok(server));
});

// A separate profile stops headless Edge from handing off to the user's open browser, which hangs.
const PROFILE = join(tmpdir(), `nexabir-prerender-${process.pid}`);
mkdirSync(PROFILE, { recursive: true });

// Output goes to a file, not a pipe: Edge's child processes keep a pipe open and the call never returns.
// Async on purpose: the local server must keep answering while Edge loads the page.
const renderRoute = async (browser, route) => {
  const url = `http://127.0.0.1:${PORT}${route}`;
  const outFile = join(PROFILE, 'dump.html');
  const fd = openSync(outFile, 'w');
  try {
    await new Promise((done) => {
      // spawn, not execFile: execFile ignores stdio and would capture the output itself.
      const child = spawn(browser, [
        '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
        `--user-data-dir=${PROFILE}`, '--window-size=1280,900',
        '--virtual-time-budget=8000', '--dump-dom', url,
      ], { stdio: ['ignore', fd, 'ignore'] });
      const timer = setTimeout(() => child.kill(), 60000);
      child.on('close', () => { clearTimeout(timer); done(); });
      child.on('error', () => { clearTimeout(timer); done(); });
    });
  } finally {
    closeSync(fd);
  }
  return readFileSync(outFile, 'utf8');
};

const main = async () => {
  if (!existsSync(join(DIST, 'index.html'))) throw new Error('dist/ not found. Run vite build first.');
  const browser = findBrowser();
  const ids = await fetchBlogIds();
  const projectRoutes = projectDetails.map((p) => `/project/${p.id}`);
  const routes = ['/', ...projectRoutes, '/privacy', '/terms', ...ids.map((id) => `/blog/${id}`)];
  const server = await serve();

  // Render into a new folder first. prerendered/ keeps its old pages if this run fails.
  const NEXT = join(ROOT, 'prerendered-next');
  rmSync(NEXT, { recursive: true, force: true });
  let ok = 0;
  const failed = [];
  try {
    for (const route of routes) {
      try {
        const html = await renderRoute(browser, route);
        // Only keep real pages: the SPA shell has an empty root.
        if (!/<div id="root">\s*<\/div>|<div id="root"><\/div>/.test(html) && html.includes('id="root"')) {
          const outDir = route === '/' ? NEXT : join(NEXT, route);
          mkdirSync(outDir, { recursive: true });
          writeFileSync(join(outDir, 'index.html'), '<!DOCTYPE html>' + html.replace(/^<!DOCTYPE html>/i, ''), 'utf8');
          ok++;
          console.log(`prerendered ${route}`);
        } else {
          failed.push(route);
          console.warn(`empty render for ${route}`);
        }
      } catch (err) {
        failed.push(route);
        console.warn(`failed ${route}: ${err.message}`);
      }
    }
  } finally {
    server.close();
    safeRm(PROFILE);
  }
  if (ok > 0) {
    rmSync(OUT, { recursive: true, force: true });
    try {
      renameSync(NEXT, OUT);
    } catch {
      // Windows can refuse a folder rename for a moment. Copy the files instead.
      cpSync(NEXT, OUT, { recursive: true });
      rmSync(NEXT, { recursive: true, force: true });
    }
  } else {
    rmSync(NEXT, { recursive: true, force: true });
  }
  console.log(`prerendered ${ok} of ${routes.length} routes`);
  if (ok === 0) throw new Error('No pages were rendered. prerendered/ was not changed.');
  if (failed.length) {
    console.warn(`not rendered: ${failed.join(', ')}. The site will still serve these with the app shell.`);
  }
};

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
