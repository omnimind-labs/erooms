/* The exit door: the found code written out, pin boxes, and a keypad.
   Works with the on-screen keys, a mouse, or the number keys then Enter.

   mountVault(element, {
     digits:   ['4','1','7','2','9'],       found numbers in order; null for one not found yet
     onSubmit: async (code) => true|false,  ask the SERVER. The browser never decides.
     onOpen:   () => {},                    the door has finished opening
     onBack:   () => {},                    optional "Back to the room" button
     sound:    (name) => {},                optional: 'key' | 'del' | 'no' | 'unlock' | 'open'
     motion:   true,                        the student's room animation switch
     thing:    'gate',                      optional: what the exit is called in this room; 'door' if left out
   }) -> { destroy } */
window.mountVault = function (root, o) {
  const n = o.digits.length, found = o.digits.filter((d) => d != null).length, ready = found === n;
  const thing = o.thing || 'door';
  const still = o.motion === false || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const say = (s) => o.sound && o.sound(s), id = 'vk' + Math.random().toString(36).slice(2, 7);
  const range = [...Array(n).keys()], ang = (i) => (i/n*360 - 90)*Math.PI/180;
  const del = '<svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><path d="M9 2h18v18H9L2 11z M14 7l8 8M22 7l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const key = (k, face, label) => `<button type="button" class="vk-key" data-k="${k}"${label ? ` aria-label="${label}"` : ''}>${face}</button>`;
  const box = document.createElement('section');
  box.className = 'vk'; box.dataset.ready = ready; box.dataset.motion = still ? 'off' : 'on'; box.style.setProperty('--n', n); box.setAttribute('aria-labelledby', id + 'h');
  box.innerHTML = `
    <div class="vk-top"><h2 id="${id}h" tabindex="-1">${ready ? 'You have every number' : `The ${thing} is locked`}</h2>${o.onBack ? '<button type="button" class="vk-back" aria-label="Back to the room">Back</button>' : ''}</div>
    <p id="${id}n">${ready ? 'Punch in the code from left to right, then press Enter.' : `You have ${found} of ${n} numbers. Solve the other puzzles to fill in the rest.`}</p>
    <div class="vk-code"><strong>Exit code</strong><div class="vk-tiles" role="img" aria-label="Exit code: ${o.digits.map((d) => d ?? 'not found yet').join(', ')}">${o.digits.map((d) => `<span class="vk-tile" data-on="${d != null}">${d ?? '?'}</span>`).join('')}</div></div>
    <div class="vk-frame"><div class="vk-beyond" aria-hidden="true"><b>You’re out!</b></div>
      <form class="vk-door" novalidate>
        ${['left:7px;top:7px', 'right:7px;top:7px', 'left:7px;bottom:7px', 'right:7px;bottom:7px'].map((s) => `<i class="vk-rivet" style="${s}"></i>`).join('')}
        <div class="vk-bolts" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<i style="--i:${i}"></i>`).join('')}</div>
        <div class="vk-screen">${range.map((i) => `<span class="vk-pin" aria-hidden="true" style="--i:${i}"></span>`).join('')}<input aria-label="Exit code, ${n} numbers" aria-describedby="${id}n ${id}m" inputmode="none" autocomplete="off"${ready ? '' : ' disabled'}></div>
        <div class="vk-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => key(k, k)).join('')}${key('Clear', '<span style="font:650 16px/1 var(--font-body)">Clear</span>')}${key(0, 0)}${key('Backspace', del, 'Delete last number')}</div>
        <div class="vk-side" aria-hidden="true"><svg class="vk-wheel" viewBox="0 0 128 128"><circle cx="64" cy="64" r="60" fill="var(--metal-d)" stroke="var(--metal-b)" stroke-width="3"/>${range.map((i) => `<circle class="lamp" cx="${(64 + 50*Math.cos(ang(i))).toFixed(1)}" cy="${(64 + 50*Math.sin(ang(i))).toFixed(1)}" r="5.5"/>`).join('')}<g class="spin" stroke-linecap="round"><g stroke="var(--metal-a)" stroke-width="8">${[0, 120, 240].map((a) => `<path d="M64 64V28" transform="rotate(${a} 64 64)"/>`).join('')}</g><circle cx="64" cy="64" r="31" fill="none" stroke="var(--metal-a)" stroke-width="7"/>${[0, 120, 240].map((a) => `<circle cx="64" cy="27" r="7" fill="var(--prop-a)" transform="rotate(${a} 64 64)"/>`).join('')}<circle cx="64" cy="64" r="11" fill="var(--metal-b)" stroke="var(--metal-a)" stroke-width="4"/></g></svg></div>
        <button type="submit" class="vk-go">Enter</button>
      </form></div>
    <p class="vk-msg" id="${id}m" role="status"></p><p class="vk-sr" aria-live="polite"></p><div class="vk-sky" aria-hidden="true"></div>`;
  root.replaceChildren(box);
  const $ = (s) => box.querySelector(s), $$ = (s) => [...box.querySelectorAll(s)];
  const input = $('input'), go = $('.vk-go'), msg = $('.vk-msg'), pins = $$('.vk-pin'), tiles = $$('.vk-tile'), lamps = $$('.lamp'), spin = $('.spin');
  let code = '', busy = false, timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, still ? 0 : ms));
  const paint = () => {
    pins.forEach((p, i) => { const c = code[i] || ''; if (p.textContent !== c) { p.replaceChildren(); if (c) { const b = document.createElement('b'); b.textContent = c; p.append(b); } } p.dataset.now = ready && !busy && i === code.length; });
    tiles.forEach((t, i) => { t.dataset.next = ready && !busy && i === code.length; });
    lamps.forEach((l, i) => { l.dataset.on = i < code.length; });
    spin.style.transform = `rotate(${code.length*(360/n/2)}deg)`;
    go.setAttribute('aria-disabled', !ready || code.length < n); input.value = code;
  };
  const set = (v) => { if (busy || !ready) return; const c = v.replace(/\D/g, '').slice(0, n); if (c === code) { input.value = code; return; } say(c.length > code.length ? 'key' : 'del'); if (navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(8); code = c; $('.vk-sr').textContent = `${c.length} of ${n} entered`; if (box.dataset.state) { delete box.dataset.state; msg.textContent = ''; } paint(); };
  const press = (k) => set(k === 'Backspace' ? code.slice(0, -1) : k === 'Clear' ? '' : code + k);
  const sparks = () => { if (still) return; const f = $('.vk-sky'), z = f.currentCSSZoom || 1, r = $('.vk-frame').getBoundingClientRect(), b = { left: r.left/z, top: r.top/z, width: r.width/z, height: r.height/z }; for (let i = 0; i < 34; i++) { const s = document.createElement('i'); s.className = 'vk-spark'; s.style.left = b.left + b.width/2 + 'px'; s.style.top = b.top + b.height*.44 + 'px'; s.style.background = ['var(--lamp)', 'var(--glow)', 'var(--prop-a)', '#fff'][i % 4]; f.append(s); const a = Math.random()*6.283, d = 130 + Math.random()*190; s.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.8 - 50}px) rotate(${Math.random()*500}deg)`, opacity: 1, offset: .6 }, { transform: `translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d + 60}px) rotate(${Math.random()*800}deg) scale(.4)`, opacity: 0 }], { duration: 1100 + Math.random()*600, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => s.remove(); } };
  const submit = async () => {
    if (busy) return;
    if (!ready || code.length < n) { msg.textContent = ready ? `The code has ${n} numbers. ${n - code.length} to go.` : 'Find every number first.'; return; }
    busy = true; paint(); box.setAttribute('aria-busy', 'true'); go.textContent = 'Checking…'; let ok = false, failed = false;
    try { ok = await o.onSubmit(code); } catch (e) { failed = true; }
    if (!box.isConnected) return; box.removeAttribute('aria-busy'); go.textContent = 'Enter';
    if (ok) {
      box.dataset.state = 'ok'; msg.textContent = `Unlocked. The ${thing} is opening.`; say('unlock'); if (navigator.vibrate) navigator.vibrate([30, 60, 30, 60, 30, 300, 140]); box.querySelectorAll('.vk-key,.vk-go,.vk-back,input').forEach((b) => { b.disabled = true; });
      spin.style.transform = 'rotate(720deg)'; later(() => { say('open'); sparks(); }, 1450); later(() => { $(`#${id}n`).textContent = `The code worked and the ${thing} is open.`; msg.textContent = ''; $('h2').focus(); o.onOpen && o.onOpen(); }, 3100);
    } else {
      busy = false; msg.textContent = failed ? 'We could not check the code. Check your connection and press Enter again.' : `That code did not open the ${thing}. Copy the numbers above from left to right.`;
      if (!failed) { code = ''; say('no'); paint(); delete box.dataset.state; void box.offsetWidth; box.dataset.state = 'no'; } else paint();
      input.focus({ preventScroll: true });
    }
  };
  $$('.vk-key').forEach((b) => { b.disabled = !ready; b.onclick = (e) => { press(b.dataset.k); if (e.detail) input.focus({ preventScroll: true }); }; });
  $('form').onsubmit = (e) => { e.preventDefault(); submit(); };
  input.oninput = () => set(input.value);
  if (o.onBack) $('.vk-back').onclick = o.onBack;
  // Number keys work wherever the focus is, and light up the matching key on the door.
  const flash = (b) => { if (b) { b.classList.add('down'); timers.push(setTimeout(() => b.classList.remove('down'), 110)); } };
  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || busy || (e.repeat && e.key !== 'Backspace')) return;
    const t = e.target, other = t !== input && t.matches && t.matches('input,textarea,select,[contenteditable]'); if (other) return;
    if (/^\d$/.test(e.key) || e.key === 'Backspace') { flash($(`[data-k="${e.key}"]`)); e.preventDefault(); press(e.key); }
    else if (e.key === 'Enter' && !(t.matches && t.matches('button,a'))) { e.preventDefault(); flash(go); submit(); }
    else if (e.key === 'Escape' && o.onBack) o.onBack();
  };
  document.addEventListener('keydown', onKey); paint();
  if (ready && go.getBoundingClientRect().bottom > innerHeight) $('.vk-code').scrollIntoView({ block: 'start' });
  if (ready) input.focus({ preventScroll: true }); else $('h2').focus({ preventScroll: true });
  return { destroy() { document.removeEventListener('keydown', onKey); timers.forEach(clearTimeout); box.remove(); } };
};
