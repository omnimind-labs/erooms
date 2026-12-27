/* Records the promo page (#/promo) to public/promo.mp4 and public/promo-poster.jpg.

   Run `npm run promo`. It builds nothing itself: it serves the current `dist/` build, opens
   the promo page in the Chrome installed on this computer, shows one moment at a time, takes a
   picture of each, and has ffmpeg join the pictures into a video. Needs Chrome and ffmpeg. */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';

const FPS = 30;
const SIZE = { width: 1280, height: 720 };
const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const out = join(root, 'public', 'promo.mp4');
const poster = join(root, 'public', 'promo-poster.jpg');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4' };

if (!existsSync(join(dist, 'index.html'))) { console.error('No build found. Run `npm run build` first.'); process.exit(1); }
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
if (!chrome) { console.error('Chrome was not found. Set CHROME_PATH to its location.'); process.exit(1); }

/* A small file server for dist/, on a free local port. */
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = resolve(dist, '.' + (path === '/' ? '/index.html' : path));
  if (!file.startsWith(dist) || !existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const url = 'http://127.0.0.1:' + server.address().port + '/#/promo';

const frames = mkdtempSync(join(tmpdir(), 'erooms-promo-'));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, defaultViewport: { ...SIZE, deviceScaleFactor: 1 } });
let code = 0;
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => window.__promo);
  await page.evaluate(() => document.fonts.ready);
  const total = await page.evaluate(() => window.__promo.total);
  const count = Math.floor((total / 1000) * FPS);
  /* Show a moment, then wait two screen refreshes so it is fully drawn before the picture. */
  const show = (ms) => page.evaluate((at) => new Promise((done) => { window.__promo.seek(at); requestAnimationFrame(() => requestAnimationFrame(done)); }), ms);
  for (let i = 0; i < count; i += 1) {
    await show((i * 1000) / FPS);
    await page.screenshot({ path: join(frames, 'f' + String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 });
    if (i % 150 === 0) console.log('Frame ' + i + ' of ' + count);
  }
  await show(total - 1);
  await page.screenshot({ path: poster, type: 'jpeg', quality: 88 });

  const made = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(frames, 'f%05d.jpg'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: 'inherit' });
  if (made.status !== 0) { console.error('ffmpeg could not make the video.'); code = 1; } else console.log('Saved ' + out + ' (' + count + ' frames, ' + (total / 1000).toFixed(1) + ' seconds).');
} finally {
  await browser.close();
  server.close();
  rmSync(frames, { recursive: true, force: true });
}
process.exit(code);
