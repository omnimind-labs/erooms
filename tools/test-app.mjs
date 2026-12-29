/* Uses the professor's pages the way a professor would: write questions, start rooms, play the result.
   Build first, then: npm run test:app */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const PORT = 4188, BASE = `http://localhost:${PORT}/`, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort', '--bypass-lock'], { stdio: 'ignore' });
let bad = 0, good = 0;
const check = (ok, what) => { if (ok) good++; else { bad++; console.log('  FAIL ' + what); } };
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
try {
  for (let i = 0; i < 40; i++) { try { await fetch(BASE); break; } catch (e) { await wait(250); } }
  const page = await browser.newPage(), asked = []; let accept = false;
  await page.setViewport({ width: 1366, height: 768 });
  page.on('pageerror', (e) => check(false, 'page error: ' + e.message));
  page.on('dialog', (d) => { asked.push(d.type()); return accept || d.type() === 'beforeunload' ? d.accept() : d.dismiss(); });
  const press = async (t, nth = 0) => { const ok = await page.evaluate((t, nth) => { const b = [...document.querySelectorAll('button,a,[role=button]')].filter((x) => x.offsetParent && x.innerText.trim().replace(/\s+/g, ' ').startsWith(t))[nth]; if (b) b.click(); return !!b; }, t, nth); if (!ok) check(false, 'no button called ' + t); await wait(150); };
  const body = () => page.evaluate(() => document.body.innerText);
  const fill = async (sel, v) => { await page.$eval(sel, (e, v) => { const p = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement : e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event(e.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); }, v); await wait(60); };
  const sent = async () => JSON.parse(await page.$eval('iframe', (f) => f.name));
  await page.goto(BASE + '#/professor'); await wait(500); await press('Sign in');
  const before = await body();

  /* A room about a patient */
  await press('Start a patient case'); let t = await body();
  check(/This room is a patient case/.test(t), 'the case room opens'); check(/Quiet Patient/.test(t), 'the case has its title');
  await press('Edit question'); check(await page.$('#ed-c'), 'the chart can be edited');
  await fill('#ed-c', '11:00 p.m. My check\nHeart rate: 99'); await press('Save'); check(/11:00 p.m. My check/.test(await body()), 'the chart edit is kept');

  /* Leaving a question that is not saved */
  await press('Edit question'); await fill('#ed-c', 'Lost?'); asked.length = 0; await press('Game rules'); check(asked.includes('confirm') && (await page.$('#ed-c')), 'asks before an unsaved edit is lost');
  accept = true; await press('Game rules'); check(!(await page.$('#ed-c')), 'leaves when told to'); accept = false; await press('Questions');

  /* Doses */
  await press('Write your own question'); await fill(await page.$$eval('select', (s) => '#' + s.find((e) => [...e.options].some((o) => o.value === 'dose')).id), 'dose'); const ids = await page.$$eval('textarea', (x) => x.map((e) => e.id)); await fill('#' + ids[0], 'How many mL do you give?');
  const answers = () => page.$$eval('.ans-row', (rows) => rows.map((r) => [...r.querySelectorAll('input:not([type=checkbox]):not([type=radio])')].map((e, i) => { e.dataset.t = rows.indexOf(r) + '-' + i; return e.getAttribute('aria-label') || e.placeholder; })));
  await answers(); await fill('[data-t="0-1"]', 'mL').catch(() => check(false, 'a dose has a unit box'));
  const expl = await page.$$eval('textarea', (x) => x.map((e) => e.id)); for (const id of expl.slice(1)) await fill('#' + id, 'Because of the maths.');
  for (const v of ['1/2', '1,000', '-2', 'two', '0.12345678', '']) { await fill('[data-t="0-0"]', v); await press('Save'); check(await page.$('.ans-row'), `a dose of "${v}" is refused`); }
  await fill('[data-t="0-0"]', '0.5'); await press('Save'); t = await body(); check(!(await page.$('.ans-row')), 'a dose of 0.5 is saved: ' + (t.match(/(Write|Add|Each|Say)[^\n]*\./) || [''])[0]); check(/Your question is in the room/.test(t), 'the new question is in the room');

  /* The new question is really sent to the room */
  await press('Puzzle'); await wait(1200); const f = await page.$('iframe'); if (f) { const s = await sent(); check(s.questions.some((q) => q.items[0].a === '0.5'), 'the new question is sent to the room'); check(s.questions.length === 8 && s.patient, 'the case is sent with it'); check(!JSON.stringify(s).includes('[Placeholder'), 'no placeholder is sent'); } else check(false, 'the Look tab shows the room');

  /* A second new room starts clean, and the first one is kept */
  accept = true; await press('eRooms'); t = await body(); check(/Quiet Patient/.test(t), 'the case is still in My rooms'); check(t.length > before.length, 'the list grew');
  await press('Start a patient case'); check(!(await body()).includes('How many mL do you give?'), 'a new room does not bring back the old questions');

  /* The sample questions of a room that was made from files */
  await press('eRooms'); await press('Create a new room'); await wait(200); t = await body(); check(!/How many mL do you give\?/.test(t), 'the new room page is empty');

  /* Approve a room, then open it as a student would */
  await press('eRooms'); await press('Start a patient case'); await press('Preview the room'); await press('Approve 7 questions'); await page.evaluate(() => { const d = document.querySelector('[role=dialog]') || document; const c = d.querySelector('input[type=checkbox]'); if (c && !c.checked) c.click(); }); await wait(100);
  await press('Approve and get the link'); check(/Real links are not working yet/.test(await body()), 'the share page says the link is a sample');
  await press('Open it as a student'); await wait(600);
  const mine = await browser.newPage(); mine.on('pageerror', (e) => check(false, 'student page error: ' + e.message)); await mine.goto(BASE + '#/play/mine'); await wait(800);
  check(/Quiet Patient/.test(await mine.evaluate(() => document.body.innerText)), 'the approved room opens for a student');
  await mine.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.innerText.trim() === 'Join this room').click()); await wait(400);
  for (let i = 0; i < 6 && !(await mine.$('iframe')); i++) {   // email and ID, then the made-up code, then the way in
    await mine.evaluate(() => {
      for (const e of document.querySelectorAll('input')) { if (e.type === 'checkbox') { if (!e.checked) e.click(); continue; } Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, e.type === 'email' || /mail/i.test(e.id) ? 'student@example.edu' : e.maxLength === 1 ? '1' : '123456'); e.dispatchEvent(new Event('input', { bubbles: true })); }
    }); await wait(100);
    await mine.evaluate(() => { const b = [...document.querySelectorAll('button.btn')].filter((x) => x.offsetParent && !x.disabled && !/^(back|continue with google)/i.test(x.innerText.trim())); (b.find((x) => /primary|lamp/.test(x.className)) || b[0])?.click(); }); await wait(900);
  }
  const room = await mine.$eval('iframe', (f) => JSON.parse(f.name)).catch(() => null); check(room && room.questions.length === 7 && room.patient && !room.preview, 'signing up leads into the case: ' + (await mine.evaluate(() => document.body.innerText.slice(0, 200))));

  /* The sample case */
  const old = await browser.newPage(); old.on('pageerror', (e) => check(false, 'student page error: ' + e.message)); await old.goto(BASE + '#/play/case/haunted'); await wait(700);
  check(/Quiet Patient/.test(await old.evaluate(() => document.body.innerText)), 'the sample case opens at its own address');
} catch (e) { check(false, 'stopped: ' + e.message.split('\n')[0]); } finally { await browser.close(); server.kill(); }
console.log(`${good} checks passed, ${bad} failed`); process.exit(bad ? 1 : 0);
