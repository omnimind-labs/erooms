/* eRooms quiz: puts a professor's own questions into a room.
   Every room has four puzzle spots (order, pairs, dose, select) and one thing to find (mc).
   Without a set of questions, a room plays its built-in sample. With one, the questions are shared
   out over the four spots: a question goes to the spot drawn for its type when that spot is free,
   and the rest are lined up where there is most room. The spot gives its code number after its
   last question. A type that a spot has no drawing for is shown on a plain card (panel below).

   The set arrives as JSON in window.name (the app opens the room in a frame with that name),
   or as window.eroomsConfig set by the page:
     { erooms: 1, title, story, course, mins, extra, hints, tries, explain: 'each' | 'end', accent,
       questions: [{ id, type, prompt, items: [{ a, b, ok }], expl, hint }],
       start: '' | 'room' | 'q:<id>', preview: true | false }

   THE REAL APP MUST KEEP THE ANSWERS ON THE SERVER. Here they travel with the questions, because
   there is no server yet. See checkAnswer() in each room. */
window.eroomsQuiz = function (room) {
  'use strict';
  const { QUESTIONS, ORDER, keys } = room;
  const SPOTS = ORDER.filter((t) => !QUESTIONS[t].find);
  const KIND = { dose: 'Dose lock', order: 'Put it in order', pairs: 'Match the pairs', select: 'Select all that apply', mc: 'Multiple choice', free: 'Look closer' };
  const ACCENT = { marigold: '#FFC94D', mint: '#8CF0C4', coral: '#FFA68A', sky: '#A5D8FF' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (v, lo, hi, or) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : or; };

  let cfg = null;
  try { cfg = window.eroomsConfig || JSON.parse(window.name); } catch (e) { /* no set: play the sample */ }
  if (!cfg || cfg.erooms !== 1 || !Array.isArray(cfg.questions)) cfg = null;

  SPOTS.forEach((t) => { QUESTIONS[t].type = t; });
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
    const out = { id, from: q.id, type: q.type, prompt: String(q.prompt || ''), hint: String(q.hint || '') }, key = { type: q.type, explanation: String(q.expl || '') };
    const named = items.map((x, i) => ['i' + i, String(x.a)]);
    if (q.type === 'dose') { out.unit = String(items[0]?.b || '').replace(/[<>"&]/g, ''); key.answer = parseFloat(items[0]?.a); key.unit = out.unit; if (!Number.isFinite(key.answer)) return null; }
    else if (q.type === 'pairs') { if (items.length < 2) return null; out.left = named; out.right = shuffle(items.map((x, i) => ['r' + i, String(x.b ?? '')]), id); key.answer = Object.fromEntries(items.map((x, i) => ['i' + i, 'r' + i])); }
    else if (q.type === 'order') { if (items.length < 2) return null; out.items = shuffle(named, id); key.answer = named.map((x) => x[0]); }
    else if (q.type === 'select' || q.type === 'mc') {
      const right = named.filter((x, i) => items[i].ok).map((x) => x[0]); if (!right.length || items.length < 2) return null;
      out.items = q.type === 'select' ? shuffle(named, id) : named; key.answer = q.type === 'mc' ? right[0] : right;
    } else return null;
    return [out, key];
  }
  if (cfg) {
    const set = cfg.questions.map(convert).filter(Boolean), put = Object.fromEntries(SPOTS.map((t) => [t, []])), rest = [];
    set.forEach((x) => { const t = x[0].type; if (put[t] && !put[t].length) put[t].push(x); else rest.push(x); });
    rest.forEach((x) => { put[SPOTS.reduce((best, t) => (put[t].length < put[best].length ? t : best))].push(x); });
    SPOTS.forEach((t) => {
      const digit = keys[QUESTIONS[t].id].digit;
      if (!put[t].length) put[t].push([{ id: 'free-' + t, type: 'free', free: true, prompt: 'Nothing to answer here tonight.', hint: '' }, { type: 'free', answer: 'free', explanation: 'This one was already open.' }]);
      queue[t] = put[t].map(([q, k], i, all) => {
        const last = i === all.length - 1;
        keys[q.id] = { ...k, digit: last ? digit : null, more: !last };
        return { ...q, kind: KIND[q.type] + (all.length > 1 ? ` \u00B7 ${i + 1} of ${all.length}` : '') };
      });
      QUESTIONS[t] = queue[t][0];
    });
  }

  const at = {}; let log = [], CU = null, H = null, WHERE = null;
  const blank = (type) => ({ wrong: 0, done: false, more: false, out: false, hint: false, digit: null, fb: null, busy: false, sel: null, ans: { order: [], select: [], pairs: {}, dose: '', mc: '' }[type] ?? null });
  const nativeTo = (t) => { const q = QUESTIONS[t]; return q.type === t && (!cfg || !WHERE[t].fits || WHERE[t].fits(q)); };
  const text = (list, id) => (list.find((x) => x[0] === id) || ['', ''])[1];
  function answerOf(q, key) {
    if (q.type === 'dose') return `${key} ${q.unit}`.trim();
    if (q.type === 'pairs') return q.left.map(([id, n]) => `${n}: ${text(q.right, key[id])}`).join('. ');
    return [].concat(key).map((id) => text(q.items, id)).join(', ');
  }

  const quiz = {
    cfg, custom: !!cfg,
    tries: cfg ? num(cfg.tries, 1, 9, 3) : 3,
    hints: cfg ? num(cfg.hints, 0, 20, 3) : 3,
    atEnd: !!cfg && cfg.explain === 'end',
    /* A clean set of puzzles, with every spot back at its first question. */
    fresh() { log = []; ORDER.forEach((t) => { at[t] = 0; QUESTIONS[t] = queue[t][0]; }); return Object.fromEntries(ORDER.map((t) => [t, blank(QUESTIONS[t].type)])); },
    next(S, t) { log.push({ q: QUESTIONS[t], p: S.P[t] }); at[t]++; QUESTIONS[t] = queue[t][at[t]]; S.P[t] = blank(QUESTIONS[t].type); },
    explain(ok, words) { if (!quiz.atEnd && words) return words; return ok ? (quiz.atEnd ? 'You can read why at the end.' : 'Well done.') : ''; },
    /* Prototype menu: answer everything that is still open. */
    solveAll(S, server) {
      ORDER.forEach((t) => { for (;;) {
        const p = S.P[t], k = keys[QUESTIONS[t].id];
        if (!p.done) { const r = server.check(QUESTIONS[t].id, k.answer); Object.assign(p, { done: true, more: !!r.more, digit: k.digit, key: k.answer, expl: k.explanation, fb: { kind: 'ok', text: k.explanation } }); }
        if (!p.more) break; quiz.next(S, t);
      } S.flags.add(t); });
    },
    results(S) {
      const all = [...log, ...SPOTS.map((t) => ({ q: QUESTIONS[t], p: S.P[t] }))].filter((x) => !x.q.free);
      const total = SPOTS.reduce((n, t) => n + queue[t].filter((q) => !q.free).length, 0), done = all.filter((x) => x.p.done);
      const show = quiz.atEnd ? done : done.filter((x) => x.p.wrong > 0);
      return { asked: total, first: done.filter((x) => !x.p.wrong).length, missed: show.map(({ q, p }) => ({ prompt: q.prompt, answer: answerOf(q, p.key), expl: p.expl || '' })) };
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
      if (ACCENT[cfg.accent]) document.documentElement.style.setProperty('--lamp', ACCENT[cfg.accent]);
      return title;
    },
    /* where: { order: { cu, ready(), flags, fits(q), inline } , ... }: each spot's close-up, when its question
       shows, the flags that get it there, what its drawing can hold, and whether it places the card itself. */
    adopt(closeups, where, helpers) {
      CU = closeups; H = helpers; WHERE = where;
      SPOTS.forEach((t) => {
        const w = where[t], def = CU[w.cu], old = { ...def }, ready = () => !w.ready || w.ready();
        const plain = () => ready() && !nativeTo(t);
        def.body = function (just) { return plain() && !w.inline ? `<div class="cu-body q"><h3 class="cu-q">${esc(QUESTIONS[t].prompt)}</h3><div class="gq-box">${card(t)}</div><div class="cu-side">${tip(t)}${H.foot(t)}</div></div>` : old.body.call(this, just); };
        def.act = function (a, arg, pointer) { if (plain() && (a === 'check' || a.startsWith('g-'))) return act(t, a, arg); return old.act.call(this, a, arg, pointer); };
        def.input = function (n) { if (plain()) { if (n.id === 'g-in') { S(t).ans = n.value = clean(n.value); } return; } if (old.input) old.input.call(this, n); };
        def.submit = function () { if (plain()) return act(t, 'check'); if (old.submit) old.submit.call(this); };
        def.keydown = function (e) { if (plain()) return; if (old.keydown) old.keydown.call(this, e); };
      });
    },
    plain: (t) => !nativeTo(t),
    side: (t) => `<div class="gq-box">${card(t)}</div>${tip(t)}${H.foot(t)}`,
    /* Open where the professor's preview asks to. */
    boot(begin, state, open) {
      if (!cfg || !cfg.start) return;
      begin();
      const id = cfg.start.startsWith('q:') ? cfg.start.slice(2) : ''; if (!id) return;
      const t = SPOTS.find((s) => queue[s].some((q) => String(q.from) === id)); if (!t) return;
      while (String(QUESTIONS[t].from) !== id) quiz.next(state(), t);
      log = []; open(t, WHERE[t]);
    },
  };

  /* --- The plain card, for a question that the spot has no drawing for --- */
  const S = (t) => H.state().P[t];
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
