/* Plays every room in a real browser and checks that it can be finished.
   Build first, then: npm test. Needs Chrome (set CHROME_PATH if it is somewhere unusual). */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { CASE, CASE_QS } from '../src/cases.js';
import { roomSet } from '../src/rooms.js';

const PORT = 4187, BASE = `http://localhost:${PORT}/`;
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort', '--bypass-lock'], { stdio: ['ignore', 'ignore', 'inherit'] });
let bad = 0, good = 0;
const check = (ok, what) => { if (ok) good++; else { bad++; console.log('  FAIL ' + what); } };

const Q = {
  mc: (i) => ({ id: 'm' + i, type: 'mc', prompt: 'Pick the right one ' + i, items: [{ a: 'Right', ok: true }, { a: 'Wrong A', why: 'Reason A' }, { a: 'Wrong B', why: 'Reason B' }], expl: 'E' + i, hint: 'H' }),
  select: (i) => ({ id: 's' + i, type: 'select', prompt: 'Pick all ' + i, items: [{ a: 'One', ok: true }, { a: 'Two', ok: true }, { a: 'Three', why: 'Not three' }], expl: 'E' + i, hint: '' }),
  dose: (i) => ({ id: 'd' + i, type: 'dose', prompt: 'How many mL? ' + i, items: [{ a: '0.5', b: 'mL' }, { a: '2', why: 'Upside down' }], expl: 'E' + i, hint: 'H' }),
  order: (i) => ({ id: 'o' + i, type: 'order', prompt: 'Order ' + i, items: ['First', 'Second', 'Third'].map((a) => ({ a, why: a + ' because' })), expl: 'E' + i, hint: 'H' }),
  pairs: (i) => ({ id: 'p' + i, type: 'pairs', prompt: 'Match ' + i, items: ['x', 'y', 'z'].map((a) => ({ a, b: a + a, why: a + ' because' })), expl: 'E' + i, hint: 'H' }),
};
const TYPES = Object.keys(Q);
const some = (n, from = 0) => Array.from({ length: n }, (_, i) => Q[TYPES[(i + from) % 5]](i));
const rules = { title: 'Test', story: 'Story', mins: 20, extra: true, hints: 3, tries: 3, explain: 'each', accent: 'coral' };
const WRONG = `(q, k) => q.type === 'mc' ? q.items.find((x) => x[0] !== k)[0] : q.type === 'select' ? q.items.map((x) => x[0]) : q.type === 'dose' ? '2' : q.type === 'order' ? [...k].reverse() : (() => { const v = Object.values(k), o = {}; Object.keys(k).forEach((x, i) => { o[x] = v[(i + 1) % v.length]; }); return o; })()`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
/* The room as a student gets it, with a few of its own functions made reachable. */
async function open(room, set) {
  const own = await browser.createBrowserContext(), page = await own.newPage(); page.problems = []; page.done = () => own.close();
  await page.setViewport({ width: 390, height: 780, hasTouch: true, isMobile: true });
  page.on('pageerror', (e) => page.problems.push(e.message));
  await page.setRequestInterception(true);
  page.on('request', async (r) => {
    if (r.url().includes('fonts.g')) return r.abort();
    if (!r.url().endsWith(`/${room}/room.js`)) return r.continue();
    const code = await (await fetch(r.url())).text();
    return r.respond({ contentType: 'text/javascript', body: code.replace('window.eroomsRoom = {', 'window.eroomsRoom = { openCu, closeCu, finish, tryExit, QUESTIONS, ORDER, quiz, keys: mockServer.keys, el,') });
  });
  await page.evaluateOnNewDocument((name) => { if (name) window.name = name; }, set || '');
  await page.goto(BASE + `rooms/${room}/index.html`); await page.click('#start'); await wait(100);
  return page;
}
const SPOT = { simlab: { order: 'ppe', pairs: 'monitor', dose: 'cart', select: 'cabinet' }, pharmacy: { order: 'conveyor', pairs: 'printer', dose: 'cylinder', select: 'rack' }, haunted: { order: 'board', pairs: 'bedboard', dose: 'trolley', select: 'files' } };
const FLAGS = { simlab: ['power', 'drawer', 'bottle', 'unlocked'], pharmacy: ['lid', 'unjam', 'stock', 'coldopen'], haunted: ['open-station', 'open-ward', 'open-records', 'uncovered', 'wiped', 'fileopen'] };
const EXIT = { simlab: 'door', pharmacy: 'gate', haunted: 'lift' };

/* Answers one question on the open close-up. how: 'right' | 'wrong' */
async function answer(page, t, how) {
  await page.evaluate((t, how, wrong) => {
    const R = window.eroomsRoom, q = R.QUESTIONS[t], k = R.keys[q.id].answer, p = R.state().P[t];
    if (q.type !== 'free') p.ans = how === 'right' ? (q.type === 'dose' ? String(k) : structuredClone(k)) : (0, eval)(wrong)(q, k);
    document.querySelector('#cu-wrap [data-act=check]').click();
  }, t, how, WRONG);
  await page.waitForFunction((t) => { const p = window.eroomsRoom.state().P[t]; return !p.busy && (p.done || p.fb); }, { timeout: 5000 }, t).catch(() => {});
}
const text = (page, sel) => page.evaluate((s) => (document.querySelector(s) || { innerText: '' }).innerText, sel);

async function play(room, set, { order = ['order', 'pairs', 'dose', 'select'], miss = false, name }) {
  const page = await open(room, set), say = (s) => `${room}, ${name}: ${s}`, prompts = [];
  await page.evaluate(() => document.getElementById('app').dataset.motion = 'off');
  /* Every spot has to open while it is still locked, too. */
  for (const t of order) { await page.evaluate((id) => { window.eroomsRoom.openCu(id); window.eroomsRoom.closeCu(true); }, SPOT[room][t]); }
  await page.evaluate((f) => f.forEach((x) => window.eroomsRoom.state().flags.add(x)), FLAGS[room]);
  for (const t of order) {
    await page.evaluate((id) => window.eroomsRoom.openCu(id), SPOT[room][t]);
    for (let i = 0; i < 14; i++) {
      const q = await page.evaluate((t) => ({ prompt: window.eroomsRoom.QUESTIONS[t].prompt, type: window.eroomsRoom.QUESTIONS[t].type }), t); if (q.type !== 'free') prompts.push(q.prompt);
      if (miss && q.type !== 'free') {
        await answer(page, t, 'wrong'); const fb = await text(page, '#fb');
        check(/Not yet/.test(fb), say('a wrong answer says so: ' + fb));
        if (['mc', 'select', 'dose'].includes(q.type) && miss !== 'end') check(await page.$('#fb .gq-why'), say(`a wrong ${q.type} says why`));
        if (miss === 'end') check(!(await page.$('#fb .gq-why')), say('reasons wait for the end'));
      }
      await answer(page, t, 'right');
      const p = await page.evaluate((t) => { const { done, more, digit } = window.eroomsRoom.state().P[t]; return { done, more, digit }; }, t);
      check(p.done, say(`${t} question ${i + 1} is accepted`)); if (!p.done) break;
      if (!p.more) { check(p.digit != null, say(t + ' gives its number')); break; }
      await page.click('#cu-wrap [data-act=nextq]');
    }
    await page.evaluate(() => window.eroomsRoom.closeCu(true));
  }
  await page.evaluate((id) => window.eroomsRoom.openCu(id), { simlab: 'bed', pharmacy: 'bags', haunted: 'catbed' }[room]);
  await page.evaluate(() => { const R = window.eroomsRoom, S = R.state(); ['chart', 'bag5'].forEach((f) => S.flags.add(f)); S.bedView = S.catView = 'chart'; R.closeCu(true); });
  await page.evaluate((id) => window.eroomsRoom.openCu(id), { simlab: 'bed', pharmacy: 'bags', haunted: 'catbed' }[room]);
  if (await page.$('#cu-wrap [data-act=check]')) { await page.click('#cu-wrap [data-act=check]'); }
  else { const v = await page.$('#cu-wrap [data-act=view],#cu-wrap [data-act=read]'); if (v) { await v.click(); await wait(100); const c = await page.$('#cu-wrap [data-act=check]'); if (c) await c.click(); } }
  await wait(350); await page.evaluate(() => window.eroomsRoom.closeCu(true));
  /* The right code with one second left has to get the student out. */
  const code = await page.evaluate(() => window.eroomsRoom.ORDER.map((t) => window.eroomsRoom.state().P[t].digit ?? '?').join(''));
  check(/^\d{5}$/.test(code), say('all five numbers found: ' + code));
  await page.evaluate((id) => window.eroomsRoom.openCu(id), EXIT[room]);
  await page.evaluate(() => { window.eroomsRoom.state().endsAt = Date.now() + 1500; });
  await page.keyboard.type(code); await page.keyboard.press('Enter'); await wait(900);
  check(await page.$eval('.vk-back', (b) => b.disabled).catch(() => false), say('Back is off while the door opens'));
  await wait(3300); const end = await text(page, '#end h1'); check(/out/i.test(end) && !/ran out/i.test(end), say('the right code wins in the last second: ' + end));
  if (miss) check(await page.$('#end .review .gq-why'), say('the review explains'));
  check(!page.problems.length, say('no errors: ' + page.problems.join(' | ')));
  await page.done(); return prompts;
}

try {
  for (let i = 0; i < 40; i++) { try { await fetch(BASE); break; } catch (e) { await wait(250); } }
  /* Ten games at a time, each in its own window. "npm test -- simlab" plays one room only. */
  const jobs = [], only = process.argv[2];
  for (const room of Object.keys(SPOT).filter((x) => !only || x === only)) {
    jobs.push(() => play(room, '', { name: 'built-in sample', miss: true }));
    for (let n = 1; n <= 12; n++) jobs.push(async () => { const p = await play(room, roomSet({ ...rules, questions: some(n, n) }), { name: n + ' questions', miss: n % 4 === 0 }); check(p.length === n, `${room}: all ${n} questions asked, got ${p.length}`); });
    jobs.push(() => play(room, roomSet({ ...rules, explain: 'end', questions: some(5) }), { name: 'explanations at the end', miss: 'end' }));
    const qs = CASE_QS(), want = qs.map((q) => q.prompt).join();
    for (const order of [['order', 'pairs', 'dose', 'select'], ['select', 'dose', 'order', 'pairs']]) jobs.push(async () => { const p = await play(room, roomSet({ ...rules, ...CASE, questions: qs }), { name: 'patient case from ' + order[0], order, miss: true }); check(p.join() === want, `${room}: the case is told in order from ${order[0]}`); });
    for (const n of [1, 3, 4, 12]) jobs.push(async () => { const p = await play(room, roomSet({ ...rules, patient: { name: 'P' }, questions: some(n) }), { name: `case with ${n} steps` }); check(p.length === n, `${room}: case with ${n} steps, got ${p.length}`); });
    for (const preview of [false, true]) jobs.push(async () => {
      const page = await open(room, roomSet({ ...rules, questions: some(3) }, '', preview)); await page.evaluate(() => window.eroomsRoom.el.btnMenu.click());
      check(!!(await page.$('[data-do=solve]')) === preview, `${room}: the solve button is ${preview ? 'in the preview' : 'hidden from students'}`);
      if (preview) { await page.click('[data-do=solve]'); await wait(200); check(/^\d{5}$/.test(await page.evaluate(() => window.eroomsRoom.ORDER.map((t) => window.eroomsRoom.state().P[t].digit).join(''))), room + ': the preview can solve everything'); }
      await page.done();
    });
    jobs.push(async () => {
      const late = await open(room, roomSet({ ...rules, questions: some(3) })); await late.evaluate(() => { window.eroomsRoom.state().endsAt = Date.now() + 300; }); await wait(900);
      check(/ran out/i.test(await text(late, '#end h1')), room + ': time runs out'); await late.done();
    });
  }
  /* Every view of a room has to draw at any window size. A layout that never settles would freeze the page here. */
  for (const room of Object.keys(SPOT).filter((x) => !only || x === only)) for (const touch of [true, false]) jobs.push(async () => {
    const page = await open(room, ''), name = `${room}, ${touch ? 'touch' : 'mouse'}`; let size = '', drawn = 0;
    const sizes = []; for (let w = 320; w <= 460; w += 5) sizes.push([w, 560 + (w * 7) % 360]); for (let w = 640; w <= 1600; w += 60) sizes.push([w, 360 + (w * 7) % 500]);
    const sweep = (async () => { for (const [w, h] of sizes) { size = `${w} by ${h}`; await page.setViewport({ width: w, height: h, hasTouch: touch, isMobile: touch }); await wait(40); for (const key of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowLeft']) { await page.keyboard.press(key); await page.evaluate(() => 1); } drawn++; } })().catch(() => {});
    await Promise.race([sweep, wait(45000)]); check(drawn === sizes.length, `${name}: the room stopped drawing at ${size}`); check(!page.problems.length, `${name}: ${page.problems.join(' | ')}`); await page.done();
  });
  let next = 0, over = 0;
  await Promise.all(Array.from({ length: 10 }, async () => { while (next < jobs.length) { const job = jobs[next++]; try { await job(); } catch (e) { check(false, 'a game stopped: ' + e.message.split('\n')[0]); } over++; if (over % 10 === 0) console.log(`${over} of ${jobs.length} games played`); } }));
} finally { await browser.close(); server.kill(); }
console.log(`${good} checks passed, ${bad} failed`); process.exit(bad ? 1 : 0);
