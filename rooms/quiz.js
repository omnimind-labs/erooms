/* eRooms quiz: puts a professor's own questions into a room.
   Every room has four puzzle spots (order, pairs, dose, select) and one thing to find (mc).
   Without a set of questions, a room plays its built-in sample. With one, the questions are shared
   out over the four spots: a question goes to the spot drawn for its type when that spot is free,
   and the rest are lined up where there is most room. The spot gives its code number after its
   last question. A type that a spot has no drawing for is shown on a plain card (panel below).

   The set arrives as JSON in window.name (the app opens the room in a frame with that name),
   or as window.eroomsConfig set by the page:
     { erooms: 1, title, story, course, mins, extra, hints, tries, explain: 'each' | 'end', accent,
       questions: [{ id, type, prompt, items: [{ a, b, ok, why }], expl, hint, chart }],
       patient: { name } | null, start: '' | 'room' | 'q:<id>', preview: true | false }

   WHY AN ANSWER IS WRONG. Each answer can carry a "why". A student who picks a wrong answer reads the
   reason for that one. For a dose, items[0] is the right number and the rest are common wrong numbers.

   A PATIENT CASE. With "patient" set, the questions are the steps of one story and are asked in that
   order, whichever spot the student opens next. Each step can add a "chart" entry (first line: the
   heading), and the chart is shown above the question. Every spot still ends by giving its number.

   A room calls these around each answer, and adds quiz.extra(p) to its feedback box:
     quiz.before(S, type, answer)   just before the answer is checked
     quiz.after(S, type, result)    as soon as the result is back. result.why ({ item id: reason }) wins over the
                                    key, so a server can send only the reasons for what the student picked

   THE REAL APP MUST KEEP THE ANSWERS ON THE SERVER. Here they travel with the questions, because
   there is no server yet. See checkAnswer() in each room. */
window.eroomsQuiz = function (room) {
  'use strict';
  const { QUESTIONS, ORDER, keys } = room;
  const SPOTS = ORDER.filter((t) => !QUESTIONS[t].find);
  const KIND = { dose: 'Dose lock', order: 'Put it in order', pairs: 'Match the pairs', select: 'Select all that apply', mc: 'Multiple choice', free: 'Look closer' };
  const ACCENT = { marigold: '#FFC94D', mint: '#8CF0C4', coral: '#FFA68A', sky: '#A5D8FF' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* A plain number that fits the keypad: no fractions, commas, minus signs or words. */
  const strict = (v) => { const t = String(v ?? '').trim(); return t.length <= 7 && /^(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : NaN; };
  const num = (v, lo, hi, or) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : or; };

  let cfg = null;
  try { cfg = window.eroomsConfig || JSON.parse(window.name); } catch (e) { /* no set: play the sample */ }
  if (!cfg || cfg.erooms !== 1 || !Array.isArray(cfg.questions)) cfg = null;

  SPOTS.forEach((t) => { QUESTIONS[t].type = t; });
  /* The reasons for the built-in sample questions, which every room shares. */
  const SAMPLE_WHY = {
    q1: { 2: '2 is how many times 250 mg goes into 500 mg. Each of those is 5 mL, so multiply by 5.', 5: '5 mL holds 250 mg, which is only half of the order.', 2.5: '2.5 mL holds 125 mg. Divide 500 by 250, not 250 by 500.' },
    q2: { gown: 'The gown goes on first, so the gloves can go over its cuffs later.', mask: 'The mask goes on after the gown and before the eye protection, which sits over it.', goggles: 'Eye protection goes on over the mask, while your hands are still free to adjust it.', gloves: 'Gloves go on last, so they cover the cuffs of the gown.' },
    q3: { na: 'Most of the body\u2019s sodium is outside the cells, so its blood level is the high one.', k: 'Most potassium stays inside the cells, so its blood level is a small number.', glu: 'Glucose is measured by weight, in mg/dL. The other two are electrolytes, in mEq/L.' },
    q4: { tb: 'Tuberculosis spreads in tiny particles that stay in the air. It calls for airborne precautions.', flu: 'Influenza spreads in droplets from coughs and sneezes. It calls for droplet precautions.' },
  };
  Object.keys(SAMPLE_WHY).forEach((id) => { if (keys[id] && !keys[id].why) keys[id].why = SAMPLE_WHY[id]; });
  const queue = Object.fromEntries(ORDER.map((t) => [t, [QUESTIONS[t]]]));

  /* The same shuffle every time for the same question, and never the right order by accident. */
  function shuffle(list, seed) {
    let s = 7; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) % 2147483647;
    const a = [...list]; for (let i = a.length - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.length > 1 && a.every((v, i) => v === list[i])) a.push(a.shift());
    return a;
  }
  function convert(q) {
    const items = (q.items || []).filter((x) => String(x.a ?? '').trim()), id = 'p-' + q.id;
    const out = { id, from: q.id, type: q.type, prompt: String(q.prompt || ''), hint: String(q.hint || '') }, key = { type: q.type, explanation: String(q.expl || ''), why: {} };
    out.chart = String(q.chart || '').trim();
    items.forEach((x, i) => { const w = String(x.why || '').trim(); if (w) key.why[q.type === 'dose' ? strict(x.a) : 'i' + i] = w; });
    const named = items.map((x, i) => ['i' + i, String(x.a)]);
    if (q.type === 'dose') { out.unit = String(items[0]?.b || '').replace(/[<>"&]/g, ''); key.answer = strict(items[0]?.a); key.unit = out.unit; if (!Number.isFinite(key.answer)) return null; }
    else if (q.type === 'pairs') { if (items.length < 2) return null; out.left = named; out.right = shuffle(items.map((x, i) => ['r' + i, String(x.b ?? '')]), id); key.answer = Object.fromEntries(items.map((x, i) => ['i' + i, 'r' + i])); }
    else if (q.type === 'order') { if (items.length < 2) return null; out.items = shuffle(named, id); key.answer = named.map((x) => x[0]); }
    else if (q.type === 'select' || q.type === 'mc') {
      const right = named.filter((x, i) => items[i].ok).map((x) => x[0]); if (!right.length || items.length < 2) return null;
      const fixed = q.type === 'mc' && items.some((x) => /\b(above|below|both|neither|none of|all of)\b/i.test(x.a));   // these only make sense in the order written
      out.items = fixed ? named : shuffle(named, id); key.answer = q.type === 'mc' ? right[0] : right;
    } else return null;
    return [out, key];
  }
  const free = (t) => ({ id: 'free-' + t, type: 'free', free: true, kind: KIND.free, prompt: 'Nothing to answer here tonight.', hint: '' });
  const FREE_KEY = { type: 'free', answer: 'free', explanation: 'This one was already open.' };
  /* The steps of a patient case, in story order. Spots draw from this list as they are opened. */
  const steps = cfg && cfg.patient ? cfg.questions.map(convert).filter(Boolean) : null, DIGIT = {};
  if (steps) {
    SPOTS.forEach((t) => { DIGIT[t] = keys[QUESTIONS[t].id].digit; keys['free-' + t] = { ...FREE_KEY, digit: DIGIT[t], more: false }; });
    steps.forEach(([q, k], i) => { keys[q.id] = { ...k, digit: null, more: true }; q.step = i; q.kind = `Step ${i + 1} of ${steps.length} \u00B7 ${KIND[q.type]}`; });
  } else if (cfg) {
    const set = cfg.questions.map(convert).filter(Boolean), put = Object.fromEntries(SPOTS.map((t) => [t, []])), rest = [];
    set.forEach((x) => { const t = x[0].type; if (put[t] && !put[t].length) put[t].push(x); else rest.push(x); });
    rest.forEach((x) => { put[SPOTS.reduce((best, t) => (put[t].length < put[best].length ? t : best))].push(x); });
    SPOTS.forEach((t) => {
      const digit = keys[QUESTIONS[t].id].digit;
      if (!put[t].length) put[t].push([free(t), FREE_KEY]);
      queue[t] = put[t].map(([q, k], i, all) => {
        const last = i === all.length - 1;
        keys[q.id] = { ...k, digit: last ? digit : null, more: !last };
        return { ...q, kind: KIND[q.type] + (all.length > 1 ? ` \u00B7 ${i + 1} of ${all.length}` : '') };
      });
      QUESTIONS[t] = queue[t][0];
    });
  }

  const at = {}; let log = [], openEntry = null, CU = null, H = null, WHERE = null;
  const blank = (type) => ({ wrong: 0, done: false, more: false, out: false, hint: false, digit: null, fb: null, busy: false, sel: null, ans: { order: [], select: [], pairs: {}, dose: '', mc: '' }[type] ?? null });
  const nativeTo = (t) => { const q = QUESTIONS[t]; return !steps && q.type === t && (!cfg || !WHERE[t].fits || WHERE[t].fits(q)); };
  const text = (list, id) => (list.find((x) => x[0] === id) || ['', ''])[1];
  function answerOf(q, key) {
    if (key == null) return '';
    if (q.type === 'dose') return `${key} ${q.unit}`.trim();
    if (q.type === 'pairs') return q.left.map(([id, n]) => `${n}: ${text(q.right, key[id])}`).join('. ');
    return [].concat(key).map((id) => text(q.items, id)).join(', ');
  }

  /* --- A patient case: one story, asked in order across whichever spots are opened --- */
  let story = null;   // { at, p, given, over }: the step everyone waits on, its state, and what each spot has had
  const setStep = (S, t) => { const q = steps[story.at]; QUESTIONS[t] = q ? q[0] : free(t); S.P[t] = q ? story.p : blank('free'); };
  /* Does this spot give its number after this step? Every other spot must still get one, if there are enough. */
  function lastFor(t) {
    const left = steps.length - story.at - 1, others = SPOTS.filter((o) => o !== t && !story.over.has(o)).length;
    return left <= others || (others > 0 && story.given[t] + 1 >= Math.ceil(steps.length / SPOTS.length));
  }
  /* --- Why an answer is wrong: [name, reason] for each answer that has one. THE REAL APP DOES THIS ON THE SERVER. --- */
  function reasons(q, a, over, r) {
    const own = keys[q.id] || {}, w = r.why || own.why || {}, k = { answer: r.answer ?? own.answer }, out = [], add = (id, name) => { if (w[id]) out.push([name, w[id]]); };
    if (k.answer == null) { [].concat(q.type === 'dose' ? parseFloat(a) : a).forEach((id) => add(id, q.items ? text(q.items, id) : `${id} ${q.unit}`)); return out; }   // the server sends reasons for the wrong ones only
    if (q.type === 'dose') { const v = parseFloat(a); if (Math.abs(v - k.answer) > 1e-9) add(v, `${v} ${q.unit}`.trim()); }
    if (q.type === 'mc' && a !== k.answer) add(a, text(q.items, a));
    if (q.type === 'select') {
      const extra = a.filter((id) => !k.answer.includes(id)), short = k.answer.filter((id) => !a.includes(id));
      extra.forEach((id) => add(id, text(q.items, id)));
      if (over) short.forEach((id) => add(id, text(q.items, id)));
      else if (!extra.length && short.length) out.push(['', 'Everything you picked fits, but something is still missing.']);
    }
    if (over && q.type === 'pairs') q.left.forEach(([id, n]) => { if (a[id] !== k.answer[id]) add(id, n); });
    if (over && q.type === 'order') k.answer.forEach((id, i) => { if (a[i] !== id) add(id, text(q.items, id)); });
    return out;
  }
  const whyList = (list) => (list && list.length ? `<ul class="gq-why">${list.map(([n, w]) => `<li>${n ? `<b>${esc(n)}.</b> ` : ''}${esc(w)}</li>`).join('')}</ul>` : '');

  const quiz = {
    cfg, custom: !!cfg,
    tries: cfg ? num(cfg.tries, 1, 9, 3) : 3,
    hints: cfg ? num(cfg.hints, 0, 20, 3) : 3,
    atEnd: !!cfg && cfg.explain === 'end',
    /* A clean set of puzzles, with every spot back at its first question. */
    fresh() {
      log = []; openEntry = null;
      if (steps) {
        story = { at: 0, p: steps[0] ? blank(steps[0][0].type) : null, given: Object.fromEntries(SPOTS.map((t) => [t, 0])), over: new Set() };
        const S = { P: Object.fromEntries(ORDER.map((t) => [t, blank(null)])) }; SPOTS.forEach((t) => setStep(S, t)); return S.P;
      }
      ORDER.forEach((t) => { at[t] = 0; QUESTIONS[t] = queue[t][0]; }); return Object.fromEntries(ORDER.map((t) => [t, blank(QUESTIONS[t].type)]));
    },
    next(S, t) {
      openEntry = null; if (steps) return setStep(S, t);
      log.push({ q: QUESTIONS[t], p: S.P[t] }); at[t]++; QUESTIONS[t] = queue[t][at[t]]; S.P[t] = blank(QUESTIONS[t].type);
    },
    before(S, t, answer) {
      const p = S.P[t], q = QUESTIONS[t]; p.given = answer;
      if (steps && q.step != null) { const last = lastFor(t); Object.assign(keys[q.id], { digit: last ? DIGIT[t] : null, more: !last }); }
    },
    after(S, t, r) {
      const p = S.P[t], q = QUESTIONS[t], over = r.result !== 'no'; p.why = [];
      if (q.find || q.free) return;
      if (r.result !== 'ok') { p.last = p.given; p.lastWhy = reasons(q, p.given, true, r); if (!quiz.atEnd) p.why = reasons(q, p.given, over, r); }
      if (!steps || !over) return;
      log.push({ q, p }); story.given[t]++; if (!r.more) story.over.add(t);
      story.at++; const now = steps[story.at]; story.p = now ? blank(now[0].type) : null;
      SPOTS.forEach((o) => { if (o !== t && S.P[o] === p) setStep(S, o); });
      p.note = !now ? '' : now[0].chart ? (r.more ? 'The patient\u2019s chart has a new entry.' : 'The patient\u2019s chart has a new entry. Open the next puzzle to read it.') : '';
    },
    /* What a room adds under its feedback: the reasons, and news about the patient. */
    extra: (p) => (p.fb && (p.fb.kind === 'no' || p.fb.kind === 'out') ? whyList(p.why) : '') + (p.done && p.note ? `<p class="gq-note">${esc(p.note)}</p>` : ''),
    spoken: (p) => [...(p.why || []).map(([n, w]) => (n ? n + '. ' : '') + w), p.done && p.note ? p.note : ''].filter(Boolean).join(' '),
    /* One question in the review at the end. */
    review: (m) => `<strong>${esc(m.prompt)}</strong>${m.yours ? `<p><b>Your answer: </b>${esc(m.yours)}</p>` : ''}${whyList(m.whys)}${m.answer ? `<p><b class="ans">${m.yours ? 'Right answer' : 'Answer'}: </b>${esc(m.answer)}</p>` : ''}${m.expl ? `<p>${esc(m.expl)}</p>` : ''}`,
    explain(ok, words) { if (!quiz.atEnd && words) return words; return ok ? (quiz.atEnd ? 'You can read why at the end.' : 'Well done.') : ''; },
    /* Prototype menu: answer everything that is still open. */
    solveAll(S, server) {
      ORDER.forEach((t) => { for (;;) {
        const p = S.P[t], q = QUESTIONS[t], k = keys[q.id];
        if (!p.done) { quiz.before(S, t, k.answer); const r = server.check(q.id, k.answer); quiz.after(S, t, r); Object.assign(p, { done: true, more: !!r.more, digit: k.digit, key: k.answer, expl: k.explanation, fb: { kind: 'ok', text: k.explanation } }); }
        if (!p.more) break; quiz.next(S, t);
      } S.flags.add(t); });
    },
    results(S) {
      const open = SPOTS.map((t) => ({ q: QUESTIONS[t], p: S.P[t] })), seen = new Set();
      const all = [...log, ...open].filter((x) => !x.q.free && !seen.has(x.p) && seen.add(x.p));   // the spots of a case share one state
      const total = steps ? steps.length : SPOTS.reduce((n, t) => n + queue[t].filter((q) => !q.free).length, 0), done = all.filter((x) => x.p.done);
      const show = all.filter((x) => x.p.wrong > 0 || (quiz.atEnd && x.p.done));
      return { asked: total, answered: done.length, first: done.filter((x) => !x.p.wrong).length, missed: show.map(({ q, p }) => ({ prompt: q.prompt, answer: answerOf(q, p.key ?? (keys[q.id] || {}).answer), expl: p.expl || (keys[q.id] || {}).explanation || '', yours: p.last == null ? '' : answerOf(q, p.last), whys: p.lastWhy || [] })) };
    },
    /* The title, story, clock and color of the set, written into the page. */
    dress(name) {
      if (!cfg) return name;
      const set = (sel, v) => { const n = document.querySelector(sel); if (n && v) n.textContent = v; };
      const title = String(cfg.title || name);
      set('#intro h1', title); set('#intro .lead', cfg.story); set('#intro .tape', cfg.course); set('#room-h', title); document.title = title;
      const mins = num(cfg.mins, 1, 180, 20), opts = [...document.querySelectorAll('#intro input[name=time]')];
      [mins, Math.round(mins * 1.5)].forEach((m, i) => { if (!opts[i]) return; opts[i].value = m; opts[i].nextSibling.textContent = m + ' minutes'; });
      if (cfg.extra === false && opts[1]) { opts[1].closest('.opt').remove(); }
      if (ACCENT[cfg.accent]) document.body.style.setProperty('--lamp', ACCENT[cfg.accent]);
      return title;
    },
    /* where: { order: { cu, ready(), flags, fits(q), inline } , ... }: each spot's close-up, when its question
       shows, the flags that get it there, what its drawing can hold, and whether it places the card itself. */
    adopt(closeups, where, helpers) {
      CU = closeups; H = helpers; WHERE = where;
      SPOTS.forEach((t) => {
        const w = where[t], def = CU[w.cu], old = { ...def }, ready = () => !w.ready || w.ready();
        const plain = () => ready() && !nativeTo(t);
        def.body = function (just) { return plain() && !w.inline ? `<div class="cu-body q"><h3 class="cu-q">${esc(QUESTIONS[t].prompt)}</h3><div class="gq-box">${chart(t)}${card(t)}</div><div class="cu-side">${tip(t)}${H.foot(t)}</div></div>` : old.body.call(this, just); };
        def.act = function (a, arg, pointer) { if (a === 'g-chart') { openEntry = openEntry === +arg ? -1 : +arg; H.play('tap'); return H.draw(); } if (plain() && (a === 'check' || a.startsWith('g-'))) return act(t, a, arg); return old.act.call(this, a, arg, pointer); };
        def.input = function (n) { if (plain()) { if (n.id === 'g-in') { S(t).ans = n.value = clean(n.value); } return; } if (old.input) old.input.call(this, n); };
        def.submit = function () { if (plain()) return act(t, 'check'); if (old.submit) old.submit.call(this); };
        def.keydown = function (e) { if (plain()) return; if (old.keydown) old.keydown.call(this, e); };
      });
    },
    plain: (t) => !nativeTo(t),
    side: (t) => `<div class="gq-box">${chart(t)}${card(t)}</div>${tip(t)}${H.foot(t)}`,
    /* Open where the professor's preview asks to. */
    boot(begin, state, open) {
      if (!cfg || !cfg.start) return;
      begin();
      const id = cfg.start.startsWith('q:') ? cfg.start.slice(2) : ''; if (!id) return;
      if (steps) {
        const i = steps.findIndex(([q]) => String(q.from) === id); if (i < 0) return;
        story.at = i; story.p = blank(steps[i][0].type); SPOTS.forEach((s) => setStep(state(), s)); return open(SPOTS[0], WHERE[SPOTS[0]]);
      }
      const t = SPOTS.find((s) => queue[s].some((q) => String(q.from) === id)); if (!t) return;
      while (String(QUESTIONS[t].from) !== id) quiz.next(state(), t);
      log = []; open(t, WHERE[t]);
    },
  };

  /* --- The plain card, for a question that the spot has no drawing for --- */
  const S = (t) => H.state().P[t];
  /* The patient's chart, up to this step. The newest entry is open, and the student can open the older ones. */
  function chart(t) {
    if (!steps || QUESTIONS[t].step == null) return '';
    const list = steps.slice(0, QUESTIONS[t].step + 1).map(([q]) => q.chart).filter(Boolean); if (!list.length) return '';
    const open = openEntry == null ? list.length - 1 : openEntry;
    const line = (l) => { const m = l.match(/^([^:]{1,28}):\s+(.+)$/); return m ? `<div${m[2].length > 34 ? ' class="long"' : ''}><dt>${esc(m[1])}</dt><dd>${esc(m[2])}</dd></div>` : `<div class="wide"><dd>${esc(l)}</dd></div>`; };
    return `<section class="gq-chart" aria-label="Patient chart"><h4>Patient chart${cfg.patient.name ? ': ' + esc(cfg.patient.name) : ''}</h4>${list.map((c, i) => {
      const [head, ...rest] = c.split(/\r?\n/).map((l) => l.trim()).filter(Boolean), on = i === open;
      return `<button type="button" data-act="g-chart" data-arg="${i}" data-k="gc-${i}" aria-expanded="${on}"><span>${esc(head)}</span>${i === list.length - 1 && list.length > 1 ? '<em>New</em>' : ''}</button>${on && rest.length ? `<dl>${rest.map(line).join('')}</dl>` : ''}`;
    }).join('')}</section>`;
  }
  const clean = (v) => { v = v.replace(/[^0-9.]/g, '').slice(0, 8); const d = v.indexOf('.'); return d < 0 ? v : v.slice(0, d + 1) + v.slice(d + 1).replace(/\./g, ''); };
  const tip = (t) => { const p = S(t), q = QUESTIONS[t]; const w = p.done ? '' : { mc: 'Pick one answer.', select: 'Pick every answer that fits.', order: 'Tap each one in turn. Tap it again to take it out.', pairs: p.sel ? `Now tap the match for ${text(q.left, p.sel)}.` : 'Tap an item, then tap its match.', dose: 'Type the number.', free: 'The number is yours. Take it.' }[q.type]; return w ? `<p class="tip">${esc(w)}</p>` : ''; };
  function card(t) {
    const p = S(t), q = QUESTIONS[t], off = p.done ? ' disabled' : '', cur = p.done ? p.key : p.ans;
    if (q.type === 'free') return '';
    if (q.type === 'dose') return `<form class="gq-num" novalidate><input id="g-in" data-k="g-in" inputmode="decimal" autocomplete="off" aria-label="Your answer${q.unit ? ' in ' + q.unit : ''}" value="${esc(cur ?? '')}"${off}><span>${q.unit}</span></form>`;
    if (q.type === 'pairs') {
      const used = Object.values(cur);
      return `<div class="gq gq-pairs">${q.left.map(([id, n]) => `<button type="button" class="gq-row" data-act="g-left" data-arg="${id}" data-k="gl-${id}" aria-pressed="${p.sel === id}"${off}><span>${esc(n)}</span><span>${cur[id] ? esc(text(q.right, cur[id])) : 'No match yet'}</span></button>`).join('')}</div>${p.done ? '' : `<div class="gq-chips" role="group" aria-label="Matches">${q.right.map(([id, n]) => `<button type="button" class="gq-chip" data-act="g-right" data-arg="${id}" data-k="gr-${id}" data-used="${used.includes(id)}" aria-label="${esc(n)}${used.includes(id) ? ', already used' : ''}">${esc(n)}</button>`).join('')}</div>`}`;
    }
    return `<div class="gq"${q.type === 'mc' ? ' role="radiogroup" aria-label="Answers"' : ' role="group" aria-label="Answers"'}>${q.items.map(([id, n], i) => {
      const k = q.type === 'order' ? cur.indexOf(id) + 1 : 0, on = q.type === 'mc' ? cur === id : q.type === 'order' ? k > 0 : cur.includes(id);
      const role = q.type === 'mc' ? `role="radio" aria-checked="${on}"` : q.type === 'select' ? `role="checkbox" aria-checked="${on}"` : `aria-pressed="${on}" aria-label="${esc(n)}${k ? `, number ${k}` : ', not placed yet'}"`;
      return `<button type="button" class="gq-opt" ${role} data-on="${on}" data-type="${q.type}" data-act="g-pick" data-arg="${id}" data-k="g-${id}"${off}><i aria-hidden="true">${q.type === 'order' ? k || '' : on ? '<svg viewBox="0 0 12 12"><path d="M2 6.5l2.6 2.7L10 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : q.type === 'mc' ? 'ABCDEFGHIJKL'[i] || '' : ''}</i><span>${esc(n)}</span></button>`;
    }).join('')}</div>`;
  }
  function act(t, a, arg) {
    const p = S(t), q = QUESTIONS[t]; if (p.done || p.busy) return;
    if (a === 'check') {
      if (q.type === 'free') return H.submit(t, 'free');
      if (q.type === 'mc' && !p.ans) return H.notReady(t, 'Pick an answer first.');
      if (q.type === 'select' && !p.ans.length) return H.notReady(t, 'Pick at least one answer first.');
      if (q.type === 'order' && p.ans.length < q.items.length) return H.notReady(t, 'Put every item in your order first.');
      if (q.type === 'pairs' && Object.keys(p.ans).length < q.left.length) return H.notReady(t, 'Give every item a match first.');
      if (q.type === 'dose' && !Number.isFinite(parseFloat(p.ans))) return H.notReady(t, 'Type a number first.');
      p.sel = null; return H.submit(t, Array.isArray(p.ans) ? [...p.ans] : typeof p.ans === 'object' ? { ...p.ans } : p.ans);
    }
    if (a === 'g-pick') {
      if (q.type === 'mc') p.ans = arg;
      else { const i = p.ans.indexOf(arg); if (i >= 0) p.ans.splice(i, 1); else p.ans.push(arg); if (q.type === 'order') H.say(i >= 0 ? `${text(q.items, arg)} taken out.` : `${text(q.items, arg)} is number ${p.ans.length}.`); }
      H.play('tap');
    }
    if (a === 'g-left') { p.sel = p.sel === arg ? null : arg; H.play('tap'); }
    if (a === 'g-right') {
      const l = p.sel || (q.left.find(([id]) => !p.ans[id]) || [])[0]; if (!l) return;
      Object.keys(p.ans).forEach((k) => { if (p.ans[k] === arg) delete p.ans[k]; });
      p.ans[l] = arg; H.play('match'); H.say(`${text(q.left, l)} matched with ${text(q.right, arg)}.`);
      p.sel = (q.left.find(([id]) => !p.ans[id]) || [null])[0];
    }
    if (p.fb && p.fb.kind !== 'ok') p.fb = null;
    H.draw();
  }

  /* In the professor's preview the room must not pull the typing cursor out of the form beside it. */
  if (cfg && cfg.preview) { const focus = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function (o) { if (document.hasFocus()) focus.call(this, o); }; }
  return quiz;
};
