/* eRooms big room: the hospital pharmacy, after hours.
   One plain script, no build step. Sections, in order:
   room art, floor plan, close-up art, questions, answer checking, sound, state, room and camera, HUD, close-ups, basket, list and hint, menu and flow.
   Needs vault.js (the exit keypad) loaded first. */
(() => {
'use strict';
/* ---------------------------------------------------------------------------
   ROOM ART
   Every object is a small SVG sprite drawn in its own coordinates (w x h),
   in the flat style and colour tokens of the eRooms pharmacy theme, lit bright:
   it is 11 p.m., but every light in the pharmacy is on.
   Parts that change with the game carry a class:
     if-<flag>  shown only when the room has that flag     (e.g. if-coldopen)
     un-<flag>  shown only until the room has that flag    (e.g. un-coldopen)
   Flags are set as classes s-<flag> on #game by the game code.
   --------------------------------------------------------------------------- */
const MONO = 'font-family="DM Mono, monospace"';
const tick = (cx, cy, r, cls) => `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--mint)" stroke="#fff" stroke-width="${r * 0.16}"/><path d="M${cx - r * 0.45} ${cy}l${r * 0.35} ${r * 0.4} ${r * 0.6}-${r * 0.75}" fill="none" stroke="#fff" stroke-width="${r * 0.28}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry || Math.max(4, rx * 0.08)}" fill="var(--trim)" opacity=".16"/>`;
const rng = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const TOTE = ['var(--prop-a)', 'var(--prop-c)', 'var(--lamp)', 'var(--wall-a)'];   // the four totes on the belt and on the rack

/* A row of stock standing on a shelf: boxes, bottles and tubs from a fixed seed, so it is the same every visit. */
function stock(x0, x1, base, maxH, seed, cols) {
  const r = rng(seed), C = cols || ['var(--prop-a)', 'var(--prop-c)', 'var(--prop-b)', 'var(--sheet)', 'var(--wall-a)', 'var(--lamp)'];
  let s = '';
  for (let x = x0; x < x1 - 12;) {
    const kind = r(), col = C[Math.floor(r() * C.length)], h = Math.round(maxH * (0.55 + r() * 0.45));
    let w = Math.round(13 + r() * 14); if (x + w > x1) w = x1 - x;
    if (w < 9) break;
    if (kind < 0.42) {          // bottle with a cap and a label
      const cw = Math.round(w * 0.6), ch = Math.min(8, Math.round(h * 0.2));
      s += `<rect x="${x + (w - cw) / 2}" y="${base - h}" width="${cw}" height="${ch + 2}" rx="2" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1"/><rect x="${x}" y="${base - h + ch}" width="${w}" height="${h - ch}" rx="3" fill="${col}"/><rect x="${x}" y="${base - h + ch + (h - ch) * 0.32}" width="${w}" height="${(h - ch) * 0.36}" fill="#fff" opacity=".85"/><rect x="${x + 2}" y="${base - h + ch + 2}" width="2.4" height="${h - ch - 4}" rx="1" fill="#fff" opacity=".3"/>`;
    } else if (kind < 0.86) {   // box with a label
      s += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" rx="1.5" fill="${col}"/><rect x="${x + 3}" y="${base - h + h * 0.22}" width="${w - 6}" height="${Math.max(4, h * 0.2)}" fill="#fff" opacity=".9"/><rect x="${x + 3}" y="${base - h + h * 0.56}" width="${(w - 6) * 0.6}" height="2" fill="var(--trim)" opacity=".35"/>`;
    } else {                    // short tub
      const th = Math.round(h * 0.55);
      s += `<rect x="${x}" y="${base - th}" width="${w + 4}" height="${th}" rx="3" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.2"/><rect x="${x - 1}" y="${base - th - 3}" width="${w + 6}" height="5" rx="2" fill="${col}"/>`;
      w += 4;
    }
    x += w + 2 + Math.round(r() * 3);
  }
  return s;
}

/* The security gate, shut. Beyond the slats is the dark hospital corridor: the only place the night shows.
   The four corridor lights (c1 to c4) go out one by one as the clock runs down. */
function gateArt() {
  let s = `<rect x="110" width="80" height="24" rx="4" fill="var(--lamp)"/><text x="150" y="17.5" ${MONO} font-size="15" text-anchor="middle" fill="var(--lamp-ink)">EXIT</text>`;
  s += '<rect y="30" width="300" height="450" rx="5" fill="var(--trim)"/><rect x="14" y="44" width="272" height="436" fill="var(--night-bg)"/>';
  // the corridor outside
  s += '<rect x="14" y="330" width="272" height="150" fill="#1A0A12"/><path d="M14 330H286" stroke="var(--metal-d)" stroke-width="3"/><rect x="118" y="196" width="64" height="134" fill="var(--night-panel)"/><rect x="128" y="208" width="18" height="34" fill="var(--night-raised)"/><rect x="154" y="208" width="18" height="34" fill="var(--night-raised)"/>';
  [[58, 96], [242, 96], [104, 132], [196, 132]].forEach(([x, y], i) => { s += `<g class="cor c${i + 1}"><ellipse cx="${x}" cy="${y}" rx="${i < 2 ? 26 : 17}" ry="${i < 2 ? 7 : 5}" fill="var(--glow)"/><path d="M${x - (i < 2 ? 26 : 17)} ${y}h${i < 2 ? 52 : 34}l${i < 2 ? 34 : 22} ${i < 2 ? 250 : 200}h${i < 2 ? -120 : -78}z" fill="var(--glow)" opacity=".1"/></g>`; });
  // slats, with a row of little windows at eye height
  for (let y = 48; y < 462; y += 23) {
    const peek = y === 186 || y === 209;
    s += `<rect x="14" y="${y}" width="272" height="${peek ? 5 : 17}" fill="var(--metal-b)"/><rect x="14" y="${y}" width="272" height="3" fill="#fff" opacity=".28"/>`;
    if (peek) { for (let x = 14; x < 286; x += 34) s += `<rect x="${x}" y="${y + 5}" width="12" height="12" fill="var(--metal-b)"/>`; }
    else s += `<rect x="14" y="${y + 13}" width="272" height="4" fill="var(--metal-c)" opacity=".45"/>`;
  }
  s += '<rect x="8" y="38" width="12" height="442" fill="var(--metal-a)"/><rect x="280" y="38" width="12" height="442" fill="var(--metal-a)"/><rect x="8" y="38" width="4" height="442" fill="#fff" opacity=".35"/><rect x="2" y="30" width="296" height="20" rx="4" fill="var(--metal-c)"/><rect x="2" y="30" width="296" height="6" rx="3" fill="#fff" opacity=".2"/>';
  s += '<rect x="14" y="458" width="272" height="22" fill="var(--metal-c)"/><rect x="120" y="464" width="60" height="8" rx="4" fill="var(--metal-a)"/><rect x="14" y="44" width="272" height="436" fill="url(#shR)" opacity=".5"/>';
  // the sign hanging on the gate
  s += `<g class="a-sign"><path d="M150 258L118 290M150 258l32 32" stroke="var(--metal-d)" stroke-width="2" fill="none"/><circle cx="150" cy="257" r="4" fill="var(--metal-a)"/><rect x="92" y="288" width="116" height="52" rx="5" fill="var(--sheet)" stroke="var(--prop-a)" stroke-width="4"/><text x="150" y="313" ${MONO} font-size="17" text-anchor="middle" fill="var(--sheet-ink)">CLOSED</text><text x="150" y="330" ${MONO} font-size="9.5" text-anchor="middle" fill="var(--sheet-ink)">SEE YOU AT 7</text></g>`;
  // the keypad on the wall beside it
  s += `<path d="M330 258v100q0 14-20 14" fill="none" stroke="var(--metal-b)" stroke-width="4"/><rect class="if-ready a-halo" x="312" y="176" width="48" height="84" rx="9" fill="none" stroke="var(--mint)" stroke-width="4"/><rect x="316" y="180" width="40" height="76" rx="6" fill="var(--trim)"/><rect class="un-ready" x="322" y="187" width="28" height="13" rx="2" fill="var(--lamp)"/><rect class="if-ready" x="322" y="187" width="28" height="13" rx="2" fill="var(--mint-l)"/><g fill="var(--metal-a)">${[212, 224, 236].map((y) => [327, 336, 345].map((x) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')).join('')}</g>`;
  return s;
}

/* One tall shelf bay. Letter plaque, colour band, five shelves of stock, and room on the top shelf for one special thing. */
function bayArt(letter, seed, band, top) {
  let s = shadow(105, 496, 108, 7) + '<rect width="210" height="496" rx="5" fill="var(--metal-a)"/><rect x="8" y="42" width="194" height="414" fill="#FBEDE6"/><rect x="8" y="42" width="194" height="414" fill="url(#shD)" opacity=".28"/>';
  s += `<rect x="8" y="8" width="194" height="28" rx="3" fill="${band}"/>`;
  if (letter) s += `<rect x="84" y="4" width="42" height="36" rx="5" fill="var(--sheet)" stroke="var(--trim)" stroke-width="2.5"/><text x="105" y="31" ${MONO} font-size="25" text-anchor="middle" fill="var(--sheet-ink)">${letter}</text>`;
  [118, 202, 286, 370, 456].forEach((y, i) => {
    if (i > 0 || !top) s += stock(14, 198, y, i === 0 ? 60 : 68, seed + i * 7);
    s += `<rect x="6" y="${y}" width="198" height="8" fill="var(--metal-b)"/><rect x="6" y="${y}" width="198" height="3" fill="#fff" opacity=".4"/>`;
    if (i > 0 && i < 4) s += `<rect x="${18 + ((seed + i) % 3) * 50}" y="${y + 1}" width="34" height="6" fill="var(--sheet)"/>`;
  });
  if (top) s += top;
  s += '<rect x="6" y="464" width="198" height="32" rx="2" fill="var(--wall-a)"/><rect x="6" y="486" width="198" height="10" fill="var(--trim)"/><rect x="86" y="472" width="38" height="6" rx="3" fill="var(--metal-a)"/><path d="M8 42h56L24 456H8z" fill="#fff" opacity=".2"/><rect width="210" height="496" rx="5" fill="none" stroke="var(--metal-b)" stroke-width="2.5"/>';
  return s;
}

/* The serving counter. len is how long it is, gap is where the staff flap is lifted: [from, to]. */
function counterArt(len, gap) {
  const front = (x, w) => `<rect x="${x}" y="14" width="${w}" height="156" fill="var(--wall-a)"/><rect x="${x}" y="14" width="${w}" height="156" fill="url(#shD)" opacity=".7"/><rect x="${x}" y="38" width="${w}" height="9" fill="var(--prop-b)"/><rect x="${x}" y="156" width="${w}" height="14" fill="var(--trim)"/>`;
  let s = shadow(len / 2, 172, len / 2, 8) + front(8, gap[0] - 8) + front(gap[1], len - gap[1]);
  for (let x = 70; x < len; x += 118) if (x < gap[0] - 20 || x > gap[1] + 20) s += `<path d="M${x} 52V152" stroke="var(--wall-b)" stroke-width="2.5" opacity=".7"/>`;
  s += `<rect width="${gap[0] + 4}" height="15" rx="4" fill="var(--metal-a)"/><rect x="${gap[1] - 4}" width="${len - gap[1] + 4}" height="15" rx="4" fill="var(--metal-a)"/><rect width="${gap[0] + 4}" height="5" rx="2" fill="#fff" opacity=".55"/><rect x="${gap[1] - 4}" width="${len - gap[1] + 4}" height="5" rx="2" fill="#fff" opacity=".55"/>`;
  // the flap, lifted and leaning back, and the little swing door under it
  s += `<path d="M${gap[0] + 2} 14L${gap[0] + 16} ${-(gap[1] - gap[0]) * 0.82}l11 2L${gap[0] + 14} 15z" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="2" stroke-linejoin="round"/><circle cx="${gap[0] + 4}" cy="12" r="4.5" fill="var(--metal-c)"/>`;
  s += `<rect x="${gap[0]}" y="14" width="7" height="156" fill="var(--wall-b)"/><rect x="${gap[1] - 7}" y="14" width="7" height="156" fill="var(--wall-b)"/>`;
  return s;
}

/* The way through to the dispensary: an opening in the back wall, with the shelves beyond. */
function archArt(w, h) {
  let s = `<rect width="${w}" height="${h}" rx="6" fill="var(--wall-a)"/><rect x="12" y="46" width="${w - 24}" height="${h - 46}" fill="#F6DCD3"/><rect x="12" y="46" width="${w - 24}" height="${h - 46}" fill="url(#shD)" opacity=".5"/>`;
  s += `<rect x="12" y="${h - 120}" width="${w - 24}" height="120" fill="var(--lino-b)"/>`;
  const bw = (w - 44) / 2;
  [0, 1].forEach((i) => {
    const x = 18 + i * (bw + 8);
    s += `<rect x="${x}" y="78" width="${bw}" height="${h - 180}" fill="var(--metal-a)"/><rect x="${x + 4}" y="84" width="${bw - 8}" height="${h - 190}" fill="#FBEDE6"/>`;
    for (let y = 132, k = 0; y < h - 110; y += 46, k++) s += stock(x + 6, x + bw - 6, y, 36, 31 + i * 13 + k * 5) + `<rect x="${x + 2}" y="${y}" width="${bw - 4}" height="5" fill="var(--metal-b)"/>`;
  });
  s += `<rect x="12" y="46" width="${w - 24}" height="${h - 46}" fill="#fff" opacity=".22"/><path d="M12 46h${(w - 24) * 0.42}L12 ${h * 0.7}z" fill="#fff" opacity=".2"/>`;
  s += `<rect x="${w / 2 - 78}" y="8" width="156" height="28" rx="4" fill="var(--sheet)"/><text x="${w / 2}" y="28" ${MONO} font-size="16" text-anchor="middle" fill="var(--sheet-ink)">DISPENSARY</text>`;
  s += `<rect x="12" y="46" width="7" height="${h - 46}" fill="var(--wall-b)"/><rect x="${w - 19}" y="46" width="7" height="${h - 46}" fill="var(--wall-b)"/>`;
  return s;
}

/* The pick-up shelf: five prescription bags. The numbers on their labels are filled in by the game. */
function bagShelfArt() {
  let s = `<rect x="4" y="112" width="362" height="12" rx="3" fill="var(--metal-b)"/><rect x="4" y="112" width="362" height="4" rx="2" fill="#fff" opacity=".4"/><path d="M30 124v10M340 124v10" stroke="var(--metal-c)" stroke-width="6" stroke-linecap="round"/><rect x="118" width="134" height="22" rx="4" fill="var(--wall-a)"/><text x="185" y="16" ${MONO} font-size="13" text-anchor="middle" fill="var(--sheet)">PICK-UP SHELF</text>`;
  const bag = (x, cold) => `<path d="M${x} 38h56v74H${x}z" fill="${cold ? 'var(--cold-b)' : '#E9BE92'}"/><path d="M${x} 38h56l-6-9H${x + 6}z" fill="${cold ? 'var(--cold-c)' : '#D29F6E'}"/><path d="M${x + 40} 38h16v74H${x + 40}z" fill="var(--trim)" opacity=".12"/><path d="M${x + 20} 29q8-12 16 0" fill="none" stroke="${cold ? 'var(--cold-c)' : '#B98352'}" stroke-width="2.4"/><rect x="${x + 9}" y="54" width="38" height="40" rx="3" fill="#fff"/><path d="M${x + 14} 62h20" stroke="var(--metal-b)" stroke-width="2.4" stroke-linecap="round"/><rect x="${x + 22}" y="99" width="12" height="7" rx="1.5" fill="${cold ? 'var(--cold-c)' : 'var(--prop-a)'}"/>`;
  [0, 1, 2, 3].forEach((i) => { s += bag(20 + i * 68); });
  s += `<g class="un-bag5"><rect x="292" y="34" width="56" height="78" rx="4" fill="none" stroke="var(--cold-c)" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M320 56v26M309 62l22 14M331 62l-22 14" stroke="var(--cold-c)" stroke-width="3" stroke-linecap="round"/></g><g class="if-bag5">${bag(292, true)}</g>`;
  s += `<g ${MONO} font-size="23" text-anchor="middle" fill="var(--sheet-ink)">${[0, 1, 2, 3].map((i) => `<text class="wb-t" x="${48 + i * 68}" y="88">?</text>`).join('')}<text class="wb-t if-bag5" x="320" y="88">?</text></g>`;
  return s;
}

const ART = {
  /* ----- shop front ----- */
  gate: { w: 360, h: 480, svg: gateArt() },

  /* The pharmacy cross: the one green thing in the building. */
  cross: { w: 100, h: 110, svg: `<path d="M50 0v10" stroke="var(--metal-c)" stroke-width="6"/><rect x="2" y="8" width="96" height="96" rx="12" fill="var(--trim)"/><rect x="2" y="8" width="96" height="96" rx="12" fill="url(#shD)" opacity=".5"/><g class="a-pulse"><path d="M38 22h24v22h22v24H62v22H38V68H16V44h22z" fill="var(--mint)"/><path d="M44 28h12v22h22v12H56v22H44V62H22V50h22z" fill="var(--mint-l)"/></g>` },

  /* Now serving. It shows the student's own ticket once the bell is rung. */
  serving: { w: 170, h: 70, svg: `<rect width="170" height="70" rx="6" fill="var(--trim)"/><rect x="5" y="5" width="160" height="60" rx="3" fill="none" stroke="var(--metal-c)" stroke-width="2"/><text x="14" y="26" ${MONO} font-size="12" fill="var(--metal-a)">NOW</text><text x="14" y="42" ${MONO} font-size="12" fill="var(--metal-a)">SERVING</text><rect x="86" y="12" width="70" height="46" rx="4" fill="#12060B"/><text class="un-served" x="121" y="47" ${MONO} font-size="34" text-anchor="middle" fill="var(--lamp)">12</text><text class="if-served" x="121" y="47" ${MONO} font-size="34" text-anchor="middle" fill="var(--mint-l)">87</text><circle class="a-led" cx="22" cy="56" r="3" fill="var(--lamp)"/>` },

  ticket: { w: 60, h: 96, svg: `<rect width="60" height="74" rx="8" fill="var(--prop-a)"/><rect width="60" height="74" rx="8" fill="url(#shD)" opacity=".6"/><circle cx="30" cy="26" r="15" fill="var(--sheet)"/><path d="M24 20v12M36 20v12M21 23h18M21 29h18" stroke="var(--prop-a)" stroke-width="2.6" stroke-linecap="round"/><rect x="12" y="52" width="36" height="6" rx="3" fill="var(--trim)"/><g class="a-ticket"><path class="un-ticket" d="M17 55h26v30l-4 5-4-5-5 5-4-5-5 5-4-5z" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.2"/><path class="if-ticket" d="M17 55h26v10l-4 4-4-4-5 4-4-4-5 4-4-4z" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.2"/></g>` },

  poster: { w: 110, h: 140, svg: `<rect width="110" height="140" rx="4" fill="var(--sheet)" stroke="var(--metal-a)" stroke-width="2"/><rect width="110" height="26" rx="4" fill="var(--prop-c)"/><path d="M14 13h54" stroke="var(--sheet)" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-32 55 72)"><rect x="23" y="56" width="64" height="32" rx="16" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="2"/><path d="M39 56h16v32H39a16 16 0 0 1 0-32z" fill="var(--prop-a)"/><rect x="34" y="61" width="26" height="5" rx="2.5" fill="#fff" opacity=".45"/></g><path d="M16 116h78M16 126h50" stroke="var(--metal-b)" stroke-width="3" stroke-linecap="round"/>` },

  leaflets: { w: 120, h: 96, svg: `<rect width="120" height="96" rx="5" fill="var(--metal-a)"/>${[0, 1].map((r) => [0, 1, 2].map((c) => `<rect x="${10 + c * 36}" y="${6 + r * 44}" width="28" height="30" rx="1.5" fill="${['var(--prop-c)', 'var(--sheet)', 'var(--lamp)', 'var(--sheet)', 'var(--prop-a)', 'var(--prop-b)'][r * 3 + c]}"/><path d="M${14 + c * 36} ${14 + r * 44}h16M${14 + c * 36} ${20 + r * 44}h11" stroke="var(--trim)" stroke-width="1.6" opacity=".45"/><rect x="${7 + c * 36}" y="${28 + r * 44}" width="34" height="13" rx="2" fill="var(--metal-b)"/>`).join('')).join('')}` },

  chairs: { w: 260, h: 150, svg: `${shadow(130, 146, 128, 6)}<path d="M22 100V142M238 100V142M130 100V142M8 144h30M116 144h28M222 144h30" stroke="var(--metal-b)" stroke-width="6" stroke-linecap="round"/><rect x="6" y="92" width="248" height="10" rx="4" fill="var(--metal-c)"/>${[0, 1, 2].map((i) => `<rect x="${12 + i * 82}" y="6" width="72" height="62" rx="12" fill="${i === 1 ? 'var(--prop-c)' : 'var(--wall-a)'}"/><rect x="${12 + i * 82}" y="6" width="72" height="20" rx="10" fill="#fff" opacity=".14"/><path d="M${30 + i * 82} 68v10M${66 + i * 82} 68v10" stroke="var(--metal-b)" stroke-width="5"/><rect x="${8 + i * 82}" y="76" width="80" height="18" rx="8" fill="${i === 1 ? 'var(--prop-c)' : 'var(--wall-a)'}"/><rect x="${8 + i * 82}" y="88" width="80" height="6" rx="3" fill="var(--trim)" opacity=".25"/>`).join('')}<g class="a-mag" transform="rotate(-8 130 70)"><rect x="104" y="56" width="50" height="24" rx="2" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.2"/><rect x="104" y="56" width="50" height="8" fill="var(--prop-a)"/><path d="M110 70h26M110 75h16" stroke="var(--metal-b)" stroke-width="2"/></g>` },

  bagshelf: { w: 370, h: 134, svg: bagShelfArt() },
  counterL: { w: 1700, h: 172, svg: counterArt(1700, [448, 688]) },
  counterP: { w: 1100, h: 172, svg: counterArt(1100, [366, 529]) },
  archL: { w: 250, h: 472, svg: archArt(250, 472) },
  archP: { w: 124, h: 340, svg: archArt(124, 340).replace(/<rect x="[^"]*" y="8" width="156"[\s\S]*?<\/text>/, `<rect x="6" y="10" width="112" height="24" rx="4" fill="var(--sheet)"/><text x="62" y="27" ${MONO} font-size="12" text-anchor="middle" fill="var(--sheet-ink)">DISPENSARY</text>`) },

  /* The counter belt. The four totes are jumbled until they are put in order. */
  conveyor: { w: 240, h: 72, svg: `<rect x="4" y="40" width="232" height="28" rx="14" fill="var(--metal-d)"/><rect x="4" y="40" width="232" height="10" rx="5" fill="var(--metal-c)"/><path class="a-belt" d="M16 45H226" stroke="var(--trim)" stroke-width="3" stroke-dasharray="6 10" stroke-linecap="round"/><g fill="var(--metal-a)"><circle cx="18" cy="54" r="9"/><circle cx="222" cy="54" r="9"/></g><g fill="var(--metal-c)"><circle cx="18" cy="54" r="3.5"/><circle cx="222" cy="54" r="3.5"/></g><rect x="100" y="58" width="40" height="12" rx="3" fill="var(--wall-b)"/><circle class="a-led" cx="110" cy="64" r="2.6" fill="var(--lamp)"/>
<g class="un-order">${[[30, 8, -7], [82, 12, 5], [134, 6, -4], [184, 12, 8]].map(([x, y, a], i) => `<g transform="rotate(${a} ${x + 20} 30)"><rect x="${x}" y="${y}" width="40" height="${40 - y}" rx="3" fill="${TOTE[i]}"/><rect x="${x - 2}" y="${y}" width="44" height="6" rx="2" fill="var(--trim)" opacity=".35"/><rect x="${x + 8}" y="${y + 12}" width="24" height="12" fill="#fff"/></g>`).join('')}</g>
<g class="if-order">${[0, 1, 2, 3].map((i) => `<rect x="${24 + i * 50}" y="10" width="40" height="30" rx="3" fill="${TOTE[i]}"/><rect x="${22 + i * 50}" y="10" width="44" height="6" rx="2" fill="var(--trim)" opacity=".35"/><rect x="${32 + i * 50}" y="21" width="24" height="12" fill="#fff"/>`).join('')}</g>${tick(222, 22, 13, 'if-order')}` },

  /* The till. Its drawer pops out on No Sale. */
  till: { w: 110, h: 110, svg: `<rect x="34" y="2" width="56" height="30" rx="4" fill="var(--trim)"/><rect x="39" y="7" width="46" height="20" rx="2" fill="#12060B"/><text class="un-tillopen" x="81" y="22" ${MONO} font-size="13" text-anchor="end" fill="var(--lamp)">0.00</text><text class="if-tillopen" x="62" y="22" ${MONO} font-size="10" text-anchor="middle" fill="var(--lamp)">NO SALE</text><rect x="56" y="30" width="12" height="12" fill="var(--metal-c)"/>
<path d="M14 84L26 40h68l10 44z" fill="var(--prop-c)"/><path d="M14 84L26 40h68l10 44z" fill="url(#shD)" opacity=".5"/><g fill="var(--sheet)">${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${32 + c * 13 - r * 2.4}" y="${46 + r * 11}" width="${9 + r * 0.6}" height="7" rx="1.5"/>`).join('')).join('')}</g><rect x="84" y="46" width="10" height="29" rx="2" fill="var(--prop-a)"/>
<rect x="8" y="84" width="100" height="24" rx="3" fill="var(--wall-a)"/><rect x="8" y="84" width="100" height="24" rx="3" fill="url(#shD)" opacity=".6"/><rect class="un-tillopen" x="44" y="93" width="28" height="6" rx="3" fill="var(--metal-a)"/>
<g class="if-tillopen"><rect x="2" y="92" width="106" height="18" rx="3" fill="var(--metal-a)"/><rect x="8" y="95" width="94" height="10" rx="2" fill="var(--trim)"/><g fill="var(--lamp)"><circle cx="22" cy="100" r="4"/><circle cx="33" cy="100" r="4"/><circle cx="84" cy="100" r="4"/></g></g>` },

  bell: { w: 44, h: 30, svg: `<g class="a-bell"><rect x="19" y="0" width="6" height="7" rx="2" fill="var(--metal-c)"/><path d="M4 24q0-19 18-19t18 19z" fill="var(--lamp)"/><path d="M10 20q1-11 10-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></g><rect y="23" width="44" height="7" rx="3" fill="var(--metal-c)"/>` },

  /* Foreground: a queue post and its rope. */
  forepost: { w: 300, h: 260, svg: `<path d="M48 36q120 110 290 60" fill="none" stroke="var(--prop-a)" stroke-width="13" stroke-linecap="round"/><path d="M48 30q120 110 290 60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/><rect x="36" y="20" width="24" height="230" rx="6" fill="var(--wall-b)"/><rect x="36" y="20" width="8" height="230" rx="4" fill="#fff" opacity=".14"/><circle cx="48" cy="16" r="17" fill="var(--lamp)"/><circle cx="43" cy="11" r="5" fill="#fff" opacity=".5"/><ellipse cx="48" cy="250" rx="46" ry="12" fill="var(--trim)"/>` },

  /* ----- dispensary ----- */
  /* The cold room door: heavy, with a porthole and a card reader. */
  colddoor: { w: 250, h: 480, svg: `<rect x="44" width="112" height="26" rx="4" fill="var(--cold-d)"/><text x="100" y="18" ${MONO} font-size="13" text-anchor="middle" fill="var(--ice)">COLD ROOM</text>
<rect y="32" width="200" height="448" rx="5" fill="var(--metal-c)"/><rect x="10" y="42" width="180" height="438" fill="var(--cold-b)"/><rect x="10" y="42" width="180" height="438" fill="url(#shR)" opacity=".55"/><path d="M10 42h70L26 480H10z" fill="#fff" opacity=".22"/>
<circle cx="100" cy="140" r="44" fill="var(--metal-a)"/><circle cx="100" cy="140" r="35" fill="var(--cold-d)"/><circle class="a-pulse" cx="100" cy="140" r="35" fill="var(--cold-c)" opacity=".55"/><path d="M76 122q10-14 26-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="M100 118v44M81 129l38 22M119 129l-38 22" stroke="var(--ice)" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<rect x="22" y="250" width="16" height="92" rx="6" fill="var(--metal-a)"/><rect x="20" y="268" width="62" height="16" rx="8" fill="var(--metal-a)"/><rect x="20" y="268" width="62" height="5" rx="2.5" fill="#fff" opacity=".6"/>
<g>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${10 + i * 30} 480l30-34h15l-30 34z" fill="var(--prop-a)"/>`).join('')}</g><rect x="10" y="440" width="180" height="6" fill="var(--metal-c)"/>
<path class="a-steam" d="M0 474q10-10 20 0t20 0M150 476q10-10 20 0t20 0" fill="none" stroke="var(--ice)" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<g class="if-coldopen"><rect x="184" y="42" width="8" height="438" fill="var(--ice)"/><path d="M192 42l26 30v408h-26z" fill="var(--cold-a)" opacity=".7"/></g>
<rect x="212" y="196" width="36" height="66" rx="6" fill="var(--trim)"/><rect x="218" y="203" width="24" height="16" rx="2" fill="#12060B"/><circle class="un-coldopen a-led" cx="230" cy="211" r="5" fill="var(--prop-a)"/><circle class="if-coldopen" cx="230" cy="211" r="5" fill="var(--mint)"/><path d="M222 232h16M222 240h16M222 248h16" stroke="var(--metal-c)" stroke-width="3" stroke-linecap="round"/>
<g class="un-coldopen" transform="rotate(5 230 290)"><rect x="213" y="272" width="34" height="34" fill="var(--lamp)"/><path d="M219 283h22M219 290h22M219 297h13" stroke="var(--lamp-ink)" stroke-width="2" stroke-linecap="round"/></g>` },

  rail: { w: 690, h: 16, svg: '<rect y="3" width="690" height="9" rx="4" fill="var(--metal-c)"/><rect y="3" width="690" height="3" rx="1.5" fill="#fff" opacity=".35"/><g fill="var(--metal-b)"><rect x="18" y="0" width="10" height="16" rx="2"/><rect x="338" y="0" width="10" height="16" rx="2"/><rect x="662" y="0" width="10" height="16" rx="2"/></g>' },

  bayA: { w: 210, h: 500, svg: bayArt('A', 5, 'var(--prop-c)', `<rect x="20" y="78" width="46" height="40" rx="2" fill="var(--prop-b)"/><rect x="27" y="88" width="32" height="9" fill="#fff"/><rect x="72" y="92" width="34" height="26" rx="2" fill="var(--wall-a)"/><g class="un-cardtaken"><path d="M150 60q-16 24 2 40" fill="none" stroke="var(--prop-a)" stroke-width="4" stroke-linecap="round"/><rect x="138" y="92" width="36" height="26" rx="4" fill="var(--sheet)" stroke="var(--prop-a)" stroke-width="3"/><circle cx="149" cy="102" r="4" fill="var(--metal-b)"/><path d="M158 100h10M158 107h10" stroke="var(--metal-b)" stroke-width="2"/></g>`) },
  bayB: { w: 210, h: 500, svg: bayArt('B', 11, 'var(--prop-b)', `<rect x="18" y="86" width="52" height="32" rx="3" fill="var(--prop-a)"/><rect x="18" y="86" width="52" height="9" rx="3" fill="var(--lamp)"/><circle cx="44" cy="104" r="7" fill="var(--sheet)"/><rect x="80" y="74" width="30" height="44" rx="2" fill="var(--prop-c)"/><rect x="85" y="84" width="20" height="8" fill="#fff"/><rect x="118" y="96" width="60" height="22" rx="2" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.2"/>`) },
  bayC: { w: 210, h: 500, svg: bayArt('C', 17, 'var(--prop-a)', `<rect x="18" y="90" width="40" height="28" rx="2" fill="var(--prop-c)"/><rect x="24" y="97" width="28" height="8" fill="#fff"/><rect x="64" y="80" width="28" height="38" rx="2" fill="var(--prop-b)"/><g class="un-bottletaken"><rect x="132" y="58" width="24" height="12" rx="3" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.4"/><rect x="122" y="68" width="44" height="50" rx="7" fill="var(--prop-a)"/><rect x="122" y="82" width="44" height="22" fill="#fff"/><path d="M129 90h22M129 97h14" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/><rect x="126" y="71" width="5" height="44" rx="2" fill="#fff" opacity=".3"/></g>`) },

  /* The rolling ladder. The game slides the inner group along the rail. */
  ladder: { w: 96, h: 520, svg: `<g class="roll"><ellipse cx="48" cy="514" rx="46" ry="5" fill="var(--trim)" opacity=".16"/><path d="M30 6L8 506M66 6l22 500" stroke="var(--wall-b)" stroke-width="8" stroke-linecap="round"/><path d="M30 6L8 506" stroke="#fff" stroke-width="2" opacity=".2"/><g stroke="var(--metal-c)" stroke-width="6" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const y = 54 + i * 52, t = (y - 6) / 500; return `<path d="M${30 - 22 * t} ${y}H${66 + 22 * t}"/>`; }).join('')}</g><g fill="var(--metal-a)" stroke="var(--metal-c)" stroke-width="2"><circle cx="30" cy="8" r="8"/><circle cx="66" cy="8" r="8"/></g><g fill="var(--trim)"><circle cx="8" cy="508" r="8"/><circle cx="88" cy="508" r="8"/></g></g>` },

  bench: { w: 430, h: 176, svg: `${shadow(215, 172, 214, 8)}<rect x="6" y="14" width="418" height="158" fill="var(--wall-a)"/><rect x="6" y="14" width="418" height="158" fill="url(#shD)" opacity=".7"/>${[0, 1, 2].map((i) => `<rect x="${16 + i * 136}" y="24" width="126" height="34" rx="3" fill="var(--wall-b)"/><rect x="${60 + i * 136}" y="37" width="38" height="7" rx="3.5" fill="var(--metal-a)"/><rect x="${16 + i * 136}" y="66" width="126" height="88" rx="3" fill="var(--wall-b)"/><rect x="${126 + i * 136 - (i === 1 ? 104 : 0)}" y="96" width="7" height="28" rx="3.5" fill="var(--metal-a)"/>`).join('')}<rect x="6" y="158" width="418" height="14" fill="var(--trim)"/><rect width="430" height="15" rx="4" fill="var(--metal-a)"/><rect width="430" height="5" rx="2" fill="#fff" opacity=".55"/>` },
  benchP: { w: 660, h: 400, svg: `<rect x="0" y="14" width="660" height="386" fill="var(--wall-a)"/><rect x="0" y="14" width="660" height="150" fill="url(#shD)" opacity=".6"/>${[0, 1, 2, 3].map((i) => `<rect x="${14 + i * 162}" y="30" width="150" height="40" rx="3" fill="var(--wall-b)"/><rect x="${66 + i * 162}" y="46" width="46" height="8" rx="4" fill="var(--metal-a)"/><rect x="${14 + i * 162}" y="80" width="150" height="300" rx="3" fill="var(--wall-b)"/>`).join('')}<rect width="660" height="16" rx="4" fill="var(--metal-a)"/><rect width="660" height="5" rx="2" fill="#fff" opacity=".55"/>` },

  /* The label printer: jammed until the stuck label is pulled out. */
  printer: { w: 120, h: 86, svg: `<rect x="6" y="20" width="108" height="64" rx="8" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="2"/><rect x="6" y="62" width="108" height="22" rx="6" fill="var(--wall-a)"/><rect x="14" y="8" width="92" height="20" rx="6" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="2"/><rect x="24" y="48" width="72" height="7" rx="3" fill="var(--trim)"/>
<g class="un-unjam"><path d="M34 50l8 10-6 8 12 4 8-9 8 12 14-6-4-12 8-7" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.6" stroke-linejoin="round"/><circle class="a-led" cx="100" cy="38" r="4" fill="var(--prop-a)"/></g>
<g class="if-unjam"><path d="M34 52h52v24l-5 4-5-4-6 4-5-4-6 4-5-4-5 4-5-4-5 4z" fill="#fff" stroke="var(--metal-b)" stroke-width="1.4"/><path d="M41 60h36M41 67h24" stroke="var(--sheet-ink)" stroke-width="2.2" stroke-linecap="round"/><circle cx="100" cy="38" r="4" fill="var(--mint)"/></g>
<rect x="16" y="33" width="22" height="9" rx="2" fill="var(--prop-c)"/>${tick(100, 16, 12, 'if-pairs')}` },

  /* The measuring cylinder, the order slip, and the place where the stock bottle stands. */
  cylinder: { w: 96, h: 122, svg: `<g class="un-stock"><rect x="52" y="68" width="40" height="50" rx="3" fill="none" stroke="var(--metal-b)" stroke-width="2" stroke-dasharray="5 4"/></g><g class="if-stock"><rect x="62" y="58" width="20" height="10" rx="3" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.4"/><rect x="52" y="66" width="40" height="52" rx="7" fill="var(--prop-a)"/><rect x="52" y="80" width="40" height="22" fill="#fff"/><path d="M58 88h20M58 95h13" stroke="var(--metal-c)" stroke-width="2.2" stroke-linecap="round"/></g>
<path d="M10 8h26M12 8v100h22V8" fill="var(--ice)" opacity=".75"/><rect class="un-dose" x="13" y="92" width="20" height="16" fill="var(--prop-c)" opacity=".5"/><rect class="if-dose" x="13" y="52" width="20" height="56" fill="var(--prop-c)"/><path d="M8 8h30M12 8v100h22V8" fill="none" stroke="var(--metal-c)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 26h-8M34 40h-5M34 54h-8M34 68h-5M34 82h-8M34 96h-5" stroke="var(--metal-c)" stroke-width="1.8"/><rect x="2" y="108" width="42" height="10" rx="4" fill="var(--metal-b)"/>${tick(23, 34, 11, 'if-dose')}` },

  /* The balance: a brass duck on one pan. It levels once the weights match. */
  scale: { w: 124, h: 98, svg: `<rect x="34" y="88" width="56" height="10" rx="4" fill="var(--wall-b)"/><rect x="58" y="22" width="8" height="68" fill="var(--metal-c)"/><circle cx="62" cy="20" r="7" fill="var(--lamp)"/>
<g class="un-balanced" transform="rotate(-9 62 22)"><rect x="12" y="19" width="100" height="6" rx="3" fill="var(--metal-c)"/></g><g class="un-balanced"><path d="M13 30L2 62h28zM111 14l-11 30h28z" fill="none" stroke="var(--metal-b)" stroke-width="1.8"/><path d="M0 62h32q-4 12-16 12T0 62zM98 44h32q-4 12-16 12T98 44z" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="1.5"/><g transform="translate(6 44)"><path d="M2 12q0-8 8-8 2-6 7-3 3 3 0 6h4q0 11-10 11T2 12z" fill="var(--lamp)"/><path d="M19 6l5 1-5 2z" fill="var(--prop-a)"/><circle cx="15" cy="5" r="1.2" fill="var(--trim)"/></g></g>
<g class="if-balanced"><rect x="12" y="19" width="100" height="6" rx="3" fill="var(--metal-c)"/><path d="M13 22L2 54h28zM111 22l-11 32h28z" fill="none" stroke="var(--metal-b)" stroke-width="1.8"/><path d="M0 54h32q-4 12-16 12T0 54zM98 54h32q-4 12-16 12T98 54z" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="1.5"/><g transform="translate(6 36)"><path d="M2 12q0-8 8-8 2-6 7-3 3 3 0 6h4q0 11-10 11T2 12z" fill="var(--lamp)"/><path d="M19 6l5 1-5 2z" fill="var(--prop-a)"/><circle cx="15" cy="5" r="1.2" fill="var(--trim)"/></g><rect x="104" y="42" width="9" height="12" rx="1.5" fill="var(--wall-b)"/><rect x="115" y="45" width="8" height="9" rx="1.5" fill="var(--wall-b)"/></g>` },

  mortar: { w: 58, h: 52, svg: `<g class="a-pestle"><path d="M44 2L26 30" stroke="var(--metal-b)" stroke-width="8" stroke-linecap="round"/><circle cx="45" cy="3" r="6" fill="var(--metal-a)"/></g><path d="M4 22h50q0 26-25 26T4 22z" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="2"/><path d="M8 30h42" stroke="var(--prop-c)" stroke-width="5"/><rect x="18" y="46" width="22" height="6" rx="2" fill="var(--metal-b)"/>` },

  /* The pneumatic tube. The capsule shoots up the pipe when it is sent. */
  tube: { w: 90, h: 262, svg: `<rect x="32" y="-60" width="26" height="232" fill="var(--ice)" opacity=".6" stroke="var(--metal-b)" stroke-width="2.4"/><rect x="36" y="-60" width="5" height="232" fill="#fff" opacity=".6"/><g fill="var(--metal-b)"><rect x="28" y="20" width="34" height="7" rx="2"/><rect x="28" y="100" width="34" height="7" rx="2"/></g>
<g class="a-capsule"><rect x="35" y="176" width="20" height="44" rx="10" fill="var(--prop-a)"/><rect x="35" y="192" width="20" height="12" fill="var(--sheet)"/><rect x="38" y="180" width="4" height="36" rx="2" fill="#fff" opacity=".4"/></g>
<rect x="4" y="166" width="82" height="94" rx="10" fill="var(--wall-a)"/><rect x="4" y="166" width="82" height="94" rx="10" fill="url(#shD)" opacity=".6"/><rect x="28" y="172" width="34" height="54" rx="6" fill="var(--trim)"/><rect x="31" y="175" width="28" height="48" rx="4" fill="var(--ice)" opacity=".28"/><rect class="tube-cap" x="35" y="178" width="20" height="42" rx="10" fill="var(--prop-a)" opacity=".85"/><circle cx="20" cy="242" r="7" fill="var(--lamp)"/><circle class="a-led" cx="45" cy="242" r="4" fill="var(--mint)"/><rect x="58" y="236" width="20" height="12" rx="3" fill="var(--metal-a)"/>` },

  phone: { w: 64, h: 132, svg: `<rect x="6" width="52" height="96" rx="9" fill="var(--wall-b)"/><rect x="6" width="52" height="96" rx="9" fill="url(#shD)" opacity=".5"/><rect x="15" y="8" width="34" height="14" rx="2" fill="#12060B"/><g fill="var(--metal-a)">${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${17 + c * 11}" y="${50 + r * 10}" width="8" height="6" rx="1.5"/>`).join('')).join('')}</g><g class="a-ring"><rect x="0" y="24" width="64" height="20" rx="10" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="1.6"/><rect x="0" y="24" width="16" height="20" rx="8" fill="var(--prop-c)"/><rect x="48" y="24" width="16" height="20" rx="8" fill="var(--prop-c)"/></g><path d="M12 96q-8 10 0 16t0 16" fill="none" stroke="var(--wall-b)" stroke-width="3.4" stroke-linecap="round"/><g class="if-hold" fill="var(--prop-a)"><path class="a-note" d="M66 14V-4l12-3v15" fill="none" stroke="var(--prop-a)" stroke-width="2.6"/><ellipse class="a-note" cx="62.5" cy="14" rx="4.5" ry="3.5"/><ellipse class="a-note" cx="74.5" cy="11" rx="4.5" ry="3.5"/></g>` },

  clock: { w: 76, h: 76, svg: `<circle cx="38" cy="38" r="37" fill="var(--wall-a)"/><circle cx="38" cy="38" r="31" fill="var(--sheet)"/><path d="M38 11v5M38 60v5M11 38h5M60 38h5" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round"/><path d="M38 38L30 24M38 38V17" stroke="var(--sheet-ink)" stroke-width="4" stroke-linecap="round"/><path class="a-second" d="M38 45V15" stroke="var(--prop-a)" stroke-width="2" stroke-linecap="round"/><circle cx="38" cy="38" r="3.5" fill="var(--prop-a)"/>` },

  rota: { w: 132, h: 110, svg: `<rect width="132" height="110" rx="5" fill="var(--metal-b)"/><rect x="6" y="6" width="120" height="98" rx="2" fill="#F0C9A6"/><rect x="14" y="14" width="54" height="46" fill="var(--sheet)" transform="rotate(-3 41 37)"/><g stroke="var(--metal-b)" stroke-width="1.3" transform="rotate(-3 41 37)"><path d="M14 26h54M14 37h54M14 48h54M28 14v46M41 14v46M54 14v46"/></g><rect x="29" y="38" width="11" height="9" fill="var(--prop-a)" opacity=".8" transform="rotate(-3 41 37)"/><rect x="80" y="12" width="36" height="36" fill="var(--lamp)" transform="rotate(4 98 30)"/><path d="M86 23h24M86 31h18M86 39h21" stroke="var(--lamp-ink)" stroke-width="2" stroke-linecap="round" transform="rotate(4 98 30)"/><rect x="18" y="68" width="96" height="28" fill="var(--sheet)"/><path d="M25 78h80M25 87h52" stroke="var(--metal-b)" stroke-width="2.4" stroke-linecap="round"/><g fill="var(--prop-a)"><circle cx="41" cy="15" r="3.2"/><circle cx="98" cy="13" r="3.2"/><circle cx="66" cy="69" r="3.2"/></g>` },

  kickstool: { w: 76, h: 62, svg: `${shadow(38, 58, 38, 5)}<path d="M10 56L18 14h40l8 42z" fill="var(--prop-c)"/><path d="M38 14h20l8 42H38z" fill="var(--trim)" opacity=".14"/><rect x="14" y="6" width="48" height="12" rx="6" fill="var(--wall-a)"/><rect x="6" y="50" width="64" height="9" rx="4" fill="var(--wall-b)"/><path d="M14 32h48" stroke="#fff" stroke-width="2" opacity=".35"/>` },

  /* Foreground: a stack of delivery totes. */
  foretotes: { w: 260, h: 250, svg: `${[[0, 150, 'var(--wall-b)'], [14, 60, 'var(--wall-a)'], [150, 170, 'var(--wall-a)']].map(([x, y, c]) => `<path d="M${x} ${y}h130l-8 88H${x + 8}z" fill="${c}"/><rect x="${x - 4}" y="${y}" width="138" height="14" rx="4" fill="var(--trim)"/><rect x="${x + 44}" y="${y + 34}" width="42" height="14" rx="7" fill="var(--trim)" opacity=".5"/><path d="M${x + 4} ${y + 14}h36l-14 74H${x + 8}z" fill="#fff" opacity=".07"/>`).join('')}` },

  /* ----- cold room ----- */
  /* The way back: a strip curtain, with the warm dispensary beyond. */
  curtain: { w: 200, h: 476, svg: `<rect width="200" height="476" rx="5" fill="var(--cold-c)"/><rect x="12" y="14" width="176" height="462" fill="var(--tile-b)"/><rect x="12" y="356" width="176" height="120" fill="var(--lino-b)"/><rect x="40" y="120" width="52" height="236" fill="var(--metal-a)"/><rect x="104" y="120" width="52" height="236" fill="var(--metal-a)"/><g class="a-strips">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${12 + i * 25.2}" y="14" width="27" height="${i % 2 ? 452 : 458}" rx="2" fill="var(--ice)" opacity=".52" stroke="var(--cold-c)" stroke-width="1.2"/><rect x="${15 + i * 25.2}" y="14" width="5" height="440" fill="#fff" opacity=".5"/>`).join('')}</g><rect x="6" y="6" width="188" height="16" rx="4" fill="var(--cold-d)"/>` },

  thermo: { w: 72, h: 72, svg: `<circle cx="36" cy="36" r="35" fill="var(--cold-d)"/><circle cx="36" cy="36" r="29" fill="var(--ice)"/><path d="M14 44a24 24 0 0 1 22-32" fill="none" stroke="var(--cold-c)" stroke-width="7" stroke-linecap="round"/><path d="M36 12a24 24 0 0 1 22 32" fill="none" stroke="var(--prop-a)" stroke-width="7" stroke-linecap="round" opacity=".5"/><g class="a-needle"><path d="M36 36L20 24" stroke="var(--cold-d)" stroke-width="3.4" stroke-linecap="round"/></g><circle cx="36" cy="36" r="4" fill="var(--cold-d)"/><path d="M36 50v10M31 52.5l10 5M41 52.5l-10 5" stroke="var(--cold-c)" stroke-width="2" stroke-linecap="round"/>` },

  jacket: { w: 124, h: 204, svg: `<rect x="34" width="56" height="8" rx="4" fill="var(--cold-d)"/><path d="M62 4v16" stroke="var(--cold-d)" stroke-width="4"/><path d="M62 18L40 26 14 60l8 96 16-2v48h48v-48l16 2 8-96-26-34z" fill="var(--prop-a)"/><path d="M86 26l26 34-8 96-16-2z" fill="var(--trim)" opacity=".16"/><g stroke="var(--trim)" stroke-width="2" opacity=".28"><path d="M22 84h80M20 112h84M22 140h80M38 170h48"/></g><path d="M62 30v172" stroke="var(--lamp)" stroke-width="4"/><path d="M62 18L46 26q4 18 16 22 12-4 16-22z" fill="var(--prop-b)"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"><path d="M26 70q8-8 20-10M24 98q8-6 18-8"/></g>` },

  /* The medicines fridge. The sealed cool box sits on the second shelf until it is taken. */
  fridge: { w: 320, h: 472, svg: `${shadow(160, 468, 160, 8)}<rect width="320" height="462" rx="10" fill="var(--ice)" stroke="var(--cold-c)" stroke-width="2.5"/><rect y="0" width="320" height="50" rx="10" fill="var(--cold-b)"/><rect x="18" y="12" width="92" height="26" rx="4" fill="var(--cold-d)"/><g fill="var(--mint-l)"><circle class="a-led" cx="34" cy="25" r="4.5"/><rect x="46" y="21" width="52" height="8" rx="4" opacity=".8"/></g><path d="M260 14v22M249 19.5l22 11M271 19.5l-22 11" stroke="var(--cold-c)" stroke-width="3.4" stroke-linecap="round"/>
${[0, 1].map((d) => { const x = 14 + d * 150; let g = `<rect x="${x}" y="60" width="142" height="364" rx="5" fill="var(--cold-d)"/><rect class="a-pulse" x="${x}" y="60" width="142" height="364" rx="5" fill="var(--cold-c)" opacity=".4"/>`; [142, 224, 306, 388].forEach((y, i) => { if (!(d === 1 && i === 1)) g += stock(x + 8, x + 134, y, 58, 41 + d * 19 + i * 7, ['var(--ice)', 'var(--cold-b)', 'var(--prop-c)', 'var(--sheet)', 'var(--lamp)']); g += `<rect x="${x + 2}" y="${y}" width="138" height="6" fill="var(--cold-b)"/>`; }); return g; }).join('')}
<g class="un-boxtaken"><rect x="196" y="180" width="78" height="44" rx="5" fill="var(--cold-c)"/><rect x="190" y="174" width="90" height="14" rx="5" fill="var(--ice)" stroke="var(--cold-c)" stroke-width="2"/><rect x="226" y="168" width="18" height="34" rx="3" fill="var(--prop-a)"/><path d="M210 206h50" stroke="var(--ice)" stroke-width="5" stroke-linecap="round"/></g>
${[0, 1].map((d) => `<path d="M${14 + d * 150} 65a5 5 0 0 1 5-5h48L${14 + d * 150 + 22} 424h-17a5 5 0 0 1-5-5z" fill="#fff" opacity=".13"/><rect x="${d ? 172 : 140}" y="200" width="8" height="86" rx="4" fill="var(--cold-b)" stroke="var(--cold-c)" stroke-width="1.5"/>`).join('')}
<rect x="6" y="432" width="308" height="30" rx="4" fill="var(--cold-b)"/><g stroke="var(--cold-c)" stroke-width="3" stroke-linecap="round"><path d="M40 441h240M40 449h240"/></g>` },

  /* The wire rack with four order totes. */
  rack: { w: 360, h: 424, svg: `${shadow(180, 420, 180, 8)}<path d="M14 4V414M346 4V414" stroke="var(--metal-b)" stroke-width="8" stroke-linecap="round"/><path d="M14 4V414" stroke="#fff" stroke-width="2.4" opacity=".5"/>${[58, 196, 330].map((y) => `<rect x="6" y="${y}" width="348" height="10" rx="4" fill="var(--metal-b)"/><rect x="6" y="${y}" width="348" height="3.4" rx="1.7" fill="#fff" opacity=".5"/><path d="M20 ${y + 12}h320" stroke="var(--metal-b)" stroke-width="2" stroke-dasharray="3 9"/>`).join('')}
<rect x="30" y="18" width="72" height="40" rx="3" fill="var(--cold-b)"/><rect x="40" y="28" width="38" height="10" fill="var(--ice)"/><rect x="112" y="28" width="56" height="30" rx="3" fill="var(--ice)" stroke="var(--cold-c)" stroke-width="1.6"/>
${[[34, 112, 0], [190, 112, 1], [34, 246, 2], [190, 246, 3]].map(([x, y, i]) => `<path d="M${x} ${y}h136l-8 84H${x + 8}z" fill="${TOTE[i]}"/><path d="M${x + 96} ${y}h40l-8 84h-32z" fill="var(--trim)" opacity=".13"/><rect x="${x - 5}" y="${y - 2}" width="146" height="15" rx="5" fill="${TOTE[i]}"/><rect x="${x - 5}" y="${y - 2}" width="146" height="15" rx="5" fill="var(--trim)" opacity=".25"/><rect x="${x + 34}" y="${y + 26}" width="68" height="40" rx="3" fill="#fff"/><path d="M${x + 42} ${y + 38}h50M${x + 42} ${y + 47}h50M${x + 42} ${y + 56}h28" stroke="var(--metal-b)" stroke-width="2.6" stroke-linecap="round"/><rect x="${x + 58}" y="${y + 20}" width="20" height="10" rx="3" fill="var(--metal-c)"/>`).join('')}
<g fill="var(--cold-d)"><circle cx="14" cy="416" r="8"/><circle cx="346" cy="416" r="8"/></g>${tick(318, 92, 16, 'if-select')}` },

  penguin: { w: 52, h: 62, svg: `<g class="a-waddle"><ellipse cx="26" cy="36" rx="19" ry="24" fill="var(--cold-d)"/><ellipse cx="26" cy="41" rx="12" ry="17" fill="var(--ice)"/><circle cx="20" cy="22" r="2.6" fill="#fff"/><circle cx="32" cy="22" r="2.6" fill="#fff"/><circle cx="20.5" cy="22.5" r="1.2" fill="var(--trim)"/><circle cx="32.5" cy="22.5" r="1.2" fill="var(--trim)"/><path d="M22 27h8l-4 6z" fill="var(--prop-a)"/><path d="M8 32q-7 10-2 18M44 32q7 10 2 18" fill="none" stroke="var(--cold-d)" stroke-width="6" stroke-linecap="round"/><path d="M12 31q14 8 28 0" fill="none" stroke="var(--prop-a)" stroke-width="5" stroke-linecap="round"/><path d="M36 33l5 13" stroke="var(--prop-a)" stroke-width="5" stroke-linecap="round"/><path d="M14 58h10l-5-6zM28 58h10l-5-6z" fill="var(--prop-a)"/></g>` },

  cupboard: { w: 132, h: 192, svg: `<rect width="132" height="192" rx="6" fill="var(--cold-c)"/><rect x="8" y="8" width="55" height="176" rx="3" fill="var(--cold-b)"/><rect x="69" y="8" width="55" height="176" rx="3" fill="var(--cold-b)"/><rect width="132" height="192" rx="6" fill="url(#shR)" opacity=".4"/><rect x="8" y="24" width="116" height="16" fill="var(--prop-a)"/><g fill="var(--sheet)">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${14 + i * 20} 40l8-16h8l-8 16z"/>`).join('')}</g><g class="a-jig"><path d="M58 92v-8a8 8 0 0 1 16 0v8" fill="none" stroke="var(--metal-a)" stroke-width="5"/><rect x="52" y="90" width="28" height="24" rx="4" fill="var(--lamp)"/><path d="M66 97v9" stroke="var(--lamp-ink)" stroke-width="4" stroke-linecap="round"/></g>` },

  vent: { w: 150, h: 76, svg: `<rect width="150" height="58" rx="6" fill="var(--cold-b)" stroke="var(--cold-c)" stroke-width="2"/><circle cx="40" cy="29" r="22" fill="var(--cold-d)"/><g class="a-spin"><path d="M40 29q-4-18 6-20 6 10-6 20zM40 29q18-4 20 6-10 6-20-6zM40 29q4 18-6 20-6-10 6-20zM40 29q-18 4-20-6 10-6 20 6z" fill="var(--cold-b)"/></g><circle cx="40" cy="29" r="4" fill="var(--ice)"/><g stroke="var(--cold-c)" stroke-width="3" stroke-linecap="round"><path d="M76 16h60M76 26h60M76 36h60M76 46h60"/></g><g fill="var(--ice)" stroke="var(--cold-c)" stroke-width="1"><path d="M20 58l4 16 4-16zM64 58l3 11 3-11zM98 58l5 18 5-18zM126 58l3 10 3-10z"/></g>` },

  pallet: { w: 190, h: 128, svg: `${shadow(95, 124, 95, 6)}<rect x="4" y="106" width="182" height="8" rx="2" fill="#C99A6B"/><g fill="#B5855A"><rect x="8" y="114" width="20" height="10"/><rect x="85" y="114" width="20" height="10"/><rect x="162" y="114" width="20" height="10"/></g><rect x="14" y="52" width="78" height="54" rx="2" fill="var(--cold-b)"/><rect x="96" y="60" width="80" height="46" rx="2" fill="var(--ice)" stroke="var(--cold-c)" stroke-width="1.5"/><rect x="40" y="6" width="84" height="46" rx="2" fill="var(--ice)" stroke="var(--cold-c)" stroke-width="1.5"/><g fill="var(--cold-c)"><rect x="46" y="52" width="14" height="54"/><rect x="128" y="60" width="14" height="46"/><rect x="74" y="6" width="14" height="46"/></g><path d="M40 6h84l52 54v46H14V52z" fill="#fff" opacity=".12"/>` },

  forefrost: { w: 320, h: 240, svg: `<path d="M-20 240V90q60-50 150-20 70 30 90 90l40 80z" fill="var(--cold-c)"/><path d="M-20 90q60-50 150-20 70 30 90 90" fill="none" stroke="var(--ice)" stroke-width="8" stroke-linecap="round"/><rect x="30" y="118" width="120" height="54" rx="4" fill="var(--ice)" opacity=".8"/><path d="M90 128v34M75 137l30 16M105 137l-30 16" stroke="var(--cold-c)" stroke-width="4" stroke-linecap="round"/>` },
};

/* ---------------------------------------------------------------------------
   FLOOR PLAN
   Depth, not width: three places, one behind the other. The student steps
   forward through the counter hatch and the cold room door, and back again.
   Each place has two layouts: L for wide screens (a 1440 x 800 frame) and
   P for phones held upright (a 600 x 900 frame).
   place: [sprite, view, L [x, y, scale] or null, P [x, y, scale] or null, layer]
   --------------------------------------------------------------------------- */
const FRAME = { L: { w: 1440, h: 800, ceil: 46, rail: 462, floor: 600, safe: [60, 740] }, P: { w: 600, h: 900, ceil: 64, rail: 548, floor: 690, safe: [96, 838] } };
const VIEWS = [
  { id: 'shop', name: 'Shop front', hint: 'the security gate, the counter and the pick-up shelf' },
  { id: 'disp', name: 'Dispensary', hint: 'three shelf bays, the workbench and the cold room door' },
  { id: 'cold', name: 'Cold room', hint: 'the medicines fridge and the wire rack' },
];
const PLACE = [
  // Shop front
  ['gate', 0, [40, 120, 1], [2, 421, 0.56], 'mid'],
  ['cross', 0, [418, 82, 1], [58, 214, 0.9], 'mid'],
  ['poster', 0, [426, 226, 1], null, 'mid'],
  ['serving', 0, [552, 104, 1], [250, 146, 0.8], 'mid'],
  ['ticket', 0, [574, 206, 1], [424, 136, 0.8], 'mid'],
  ['leaflets', 0, [556, 330, 1], null, 'mid'],
  ['chairs', 0, [414, 452, 1], [306, 724, 1], 'mid'],
  ['archL', 0, [1178, 128, 1], null, 'mid'],
  ['archP', 0, null, [474, 350, 1], 'mid'],
  ['bagshelf', 0, [776, 172, 1], [252, 222, 0.9], 'mid'],
  ['counterL', 0, [740, 430, 1], null, 'mid'],
  ['counterP', 0, null, [196, 560, 0.76], 'mid'],
  ['conveyor', 0, [762, 361, 1], [200, 517, 0.6], 'mid'],
  ['till', 0, [1020, 322, 1], [372, 490, 0.64], 'mid'],
  ['bell', 0, [1138, 402, 1], [446, 541, 0.7], 'mid'],
  ['forepost', 0, [-10, 566, 1], [-36, 706, 0.8], 'fore'],
  // Dispensary
  ['colddoor', 1, [44, 120, 1], [2, 383, 0.64], 'mid'],
  ['rail', 1, [300, 84, 1], [162, 345, 0.63], 'mid'],
  ['bayA', 1, [320, 102, 1], [166, 362, 0.66], 'mid'],
  ['bayB', 1, [540, 102, 1], [310, 362, 0.66], 'mid'],
  ['bayC', 1, [760, 102, 1], [454, 362, 0.66], 'mid'],
  ['ladder', 1, [644, 84, 1], [379, 350, 0.66], 'mid'],
  ['tube', 1, [1016, 46, 1], [504, 96, 0.8], 'mid'],
  ['clock', 1, [1140, 70, 0.9], [30, 150, 0.8], 'mid'],
  ['rota', 1, [1124, 160, 1], [176, 176, 0.9], 'mid'],
  ['phone', 1, [1300, 124, 1], [420, 170, 0.78], 'mid'],
  ['kickstool', 1, [896, 546, 1], null, 'mid'],
  ['bench', 1, [1000, 426, 1], null, 'mid'],
  ['benchP', 1, null, [-30, 800, 1], 'mid'],
  ['printer', 1, [1010, 342, 1], [20, 718, 0.98], 'mid'],
  ['cylinder', 1, [1146, 306, 1], [318, 683, 0.98], 'mid'],
  ['scale', 1, [1250, 330, 1], [160, 706, 0.98], 'mid'],
  ['mortar', 1, [1374, 376, 1], [486, 751, 1], 'mid'],
  ['foretotes', 1, [-40, 590, 1], null, 'fore'],
  // Cold room
  ['curtain', 2, [56, 126, 1], null, 'mid'],
  ['thermo', 2, [322, 138, 1], [36, 180, 1], 'mid'],
  ['jacket', 2, [296, 246, 1], null, 'mid'],
  ['vent', 2, [900, 56, 1], [150, 150, 0.8], 'mid'],
  ['fridge', 2, [470, 130, 1], [8, 296, 0.835], 'mid'],
  ['rack', 2, [850, 178, 1], [284, 321, 0.87], 'mid'],
  ['penguin', 2, [1094, 176, 1], [496, 319, 0.87], 'mid'],
  ['cupboard', 2, [1268, 150, 1], [474, 160, 0.68], 'mid'],
  ['pallet', 2, [1246, 474, 1], [396, 742, 0.9], 'mid'],
  ['forefrost', 2, [-10, 600, 1], [-30, 716, 0.8], 'fore'],
];
const LADDER_START = 1;   // the ladder begins at bay B

/* Things the student can tap. Each one sits on its sprite ("at"), or on a part of it ("in": [x, y, w, h] in the sprite's own units, or one such box per layout).
   kind: puzzle (shows a lock or tick tag), key (needed on the way, shows a glint), way (a doorway to the next place),
         door (the exit), extra (just for fun). */
const SPOTS = [
  { id: 'gate', view: 0, name: 'Security gate', kind: 'door', in: [0, 26, 360, 454] },
  { id: 'chairs', view: 0, name: 'Waiting chairs', kind: 'extra', in: [0, 0, 260, 104] },
  { id: 'ticket', view: 0, name: 'Ticket machine', kind: 'extra', in: [-10, -8, 80, 110] },
  { id: 'bags', view: 0, name: 'Pick-up shelf', kind: 'puzzle', q: 'mc', at: 'bagshelf' },
  { id: 'conveyor', view: 0, name: 'Counter belt', kind: 'puzzle', q: 'order' },
  { id: 'till', view: 0, name: 'Till', kind: 'key' },
  { id: 'bell', view: 0, name: 'Counter bell', kind: 'extra', in: [-8, -22, 60, 56] },
  { id: 'hatch', view: 0, name: 'Dispensary', kind: 'way', to: 1, at: ['archL', 'archP'], in: { L: [44, 0, 206, 472] } },
  { id: 'colddoor', view: 1, name: 'Cold room door', kind: 'way', to: 2 },
  { id: 'bayA', view: 1, name: 'Shelf bay A', kind: 'key' },
  { id: 'bayB', view: 1, name: 'Shelf bay B', kind: 'extra' },
  { id: 'bayC', view: 1, name: 'Shelf bay C', kind: 'key' },
  { id: 'tube', view: 1, name: 'Tube station', kind: 'extra', in: [0, 100, 90, 162] },
  { id: 'phone', view: 1, name: 'Wall phone', kind: 'extra', in: [-4, 0, 72, 132] },
  { id: 'printer', view: 1, name: 'Label printer', kind: 'puzzle', q: 'pairs' },
  { id: 'cylinder', view: 1, name: 'Measuring cylinder', kind: 'puzzle', q: 'dose' },
  { id: 'scale', view: 1, name: 'Balance', kind: 'extra' },
  { id: 'mortar', view: 1, name: 'Mortar and pestle', kind: 'extra', in: [-4, -6, 66, 60] },
  { id: 'thermo', view: 2, name: 'Thermometer', kind: 'extra' },
  { id: 'jacket', view: 2, name: 'Puffy jacket', kind: 'extra' },
  { id: 'fridge', view: 2, name: 'Medicines fridge', kind: 'key' },
  { id: 'rack', view: 2, name: 'Wire rack', kind: 'puzzle', q: 'select' },
  { id: 'penguin', view: 2, name: 'Penguin', kind: 'extra', in: [-6, -4, 64, 68] },
  { id: 'cupboard', view: 2, name: 'Locked cupboard', kind: 'extra' },
];
/* Where a spot is in a layout: [x, y, w, h] in the frame, or null if that layout leaves it out. */
function boxOf(s, mode) {
  const k = mode === 'L' ? 2 : 3, names = [].concat(s.at || s.id);
  const p = PLACE.find((q) => q[1] === s.view && names.includes(q[0]) && q[k]); if (!p) return null;
  const at = p[k], b = (s.in && (Array.isArray(s.in) ? s.in : s.in[mode])) || [0, 0, ART[p[0]].w, ART[p[0]].h];
  return [at[0] + b[0] * at[2], at[1] + b[1] * at[2], b[2] * at[2], b[3] * at[2]];
}

/* Walls, floor and ceiling for one place, drawn to suit the layout. They run on past the frame, so a wide window still shows a room. */
function backdrop(v, mode) {
  const F = FRAME[mode], W = F.w, c = F.ceil, r = F.rail, f = F.floor, x0 = -1200, ww = W + 2400, cold = v === 2, L = mode === 'L';
  const wallA = cold ? 'var(--cold-a)' : 'var(--tile-a)', wallB = cold ? '#D3EAF3' : 'var(--tile-b)', line = cold ? 'var(--cold-b)' : 'var(--tile-line)';
  let s = `<defs><linearGradient id="gWall${v}" gradientUnits="userSpaceOnUse" x1="0" y1="${c}" x2="0" y2="${f}"><stop offset="0" stop-color="${wallA}"/><stop offset="1" stop-color="${wallB}"/></linearGradient><linearGradient id="gFloor${v}" gradientUnits="userSpaceOnUse" x1="0" y1="${f}" x2="0" y2="${f + 260}"><stop offset="0" stop-color="${cold ? '#CFE4EE' : 'var(--lino-a)'}"/><stop offset="1" stop-color="${cold ? '#A9CCDC' : 'var(--lino-b)'}"/></linearGradient><linearGradient id="gCone${v}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  s += `<rect x="${x0}" y="-900" width="${ww}" height="${f + 900}" fill="url(#gWall${v})"/>`;
  let seams = '';
  if (cold) { for (let x = x0 + 40; x < x0 + ww; x += L ? 180 : 150) seams += `M${x} ${c}V${f}`; s += `<path d="${seams}" fill="none" stroke="${line}" stroke-width="5"/><path d="${seams}" fill="none" stroke="#fff" stroke-width="1.5" transform="translate(4 0)"/>`; }
  else { for (let x = x0 + 20; x < x0 + ww; x += L ? 103 : 75) seams += `M${x} ${c}V${r}`; for (let y = c + (L ? 52 : 60); y < r; y += L ? 52 : 60) seams += `M${x0} ${y}H${x0 + ww}`; s += `<path d="${seams}" fill="none" stroke="${line}" stroke-width="1.6" opacity=".75"/>`; }
  // the lower wall and the rail
  if (cold) s += `<rect x="${x0}" y="${r + 10}" width="${ww}" height="${f - r - 10}" fill="var(--cold-b)" opacity=".55"/><rect x="${x0}" y="${r}" width="${ww}" height="10" fill="var(--cold-c)"/><rect x="${x0}" y="${f - 12}" width="${ww}" height="14" fill="var(--cold-c)"/>`;
  else {
    let d = ''; for (let x = x0 + 20; x < x0 + ww; x += L ? 51.5 : 37.5) d += `M${x} ${r + 12}V${f - 12}`; d += `M${x0} ${(r + f) / 2}H${x0 + ww}`;
    s += `<rect x="${x0}" y="${r + 12}" width="${ww}" height="${f - r - 12}" fill="var(--dado)"/><path d="${d}" fill="none" stroke="var(--dado-line)" stroke-width="1.6" opacity=".8"/><rect x="${x0}" y="${r}" width="${ww}" height="12" fill="var(--wall-a)"/><rect x="${x0}" y="${r}" width="${ww}" height="4" fill="#fff" opacity=".25"/><rect x="${x0}" y="${f - 12}" width="${ww}" height="14" fill="var(--wall-b)"/>`;
  }
  // ceiling and its light panels: every one is on
  s += `<rect x="${x0}" y="-900" width="${ww}" height="${c + 900}" fill="${cold ? 'var(--cold-b)' : '#F1D5CB'}"/><path d="M${x0} ${c}H${x0 + ww}" stroke="${cold ? 'var(--cold-c)' : 'var(--metal-b)'}" stroke-width="4"/>`;
  const lw = L ? 200 : 130, ly = c - 26;
  const lights = L ? [-760, -260, 240, 760, 1240, 1740, 2240] : [-420, -60, 240, 480, 800];
  lights.forEach((x) => { s += `<path d="M${x} ${c}h${lw}l${L ? 150 : 100} ${f - c}h${-lw - (L ? 300 : 200)}z" fill="url(#gCone${v})" opacity="${cold ? 0.5 : 0.62}"/><rect x="${x - 6}" y="${ly - 4}" width="${lw + 12}" height="30" rx="4" fill="${cold ? 'var(--cold-c)' : 'var(--metal-b)'}"/><rect x="${x}" y="${ly}" width="${lw}" height="22" rx="2" fill="#fff"/><rect x="${x}" y="${ly + 15}" width="${lw}" height="7" rx="2" fill="${cold ? 'var(--cold-a)' : 'var(--glow)'}" opacity=".8"/>`; });
  // floor
  s += `<rect x="${x0}" y="${f}" width="${ww}" height="1400" fill="url(#gFloor${v})"/>`;
  let lines = ''; const mid = W / 2, step = L ? 92 : 75, rows = [0, 16, 38, 68, 110, 168, 250, 360, 520];
  for (let x = mid - step * 44; x <= mid + step * 44; x += step) lines += `M${x} ${f}L${mid + (x - mid) * 1.7} ${f + 420}`;
  rows.forEach((d) => { lines += `M${x0} ${f + d}H${x0 + ww}`; });
  if (!cold) {   // checkerboard lino: every other tile a shade darker
    let tiles = '';
    for (let j = 0; j < rows.length - 1; j++) for (let i = -44; i < 44; i++) if ((i + j) % 2 === 0) {
      const xa = mid + i * step, xb = xa + step, k0 = 1 + rows[j] / 420 * 0.7, k1 = 1 + rows[j + 1] / 420 * 0.7;
      tiles += `M${mid + (xa - mid) * k0} ${f + rows[j]}L${mid + (xb - mid) * k0} ${f + rows[j]}L${mid + (xb - mid) * k1} ${f + rows[j + 1]}L${mid + (xa - mid) * k1} ${f + rows[j + 1]}z`;
    }
    s += `<path d="${tiles}" fill="var(--lino-line)" opacity=".35"/>`;
  }
  s += `<path d="${lines}" fill="none" stroke="${cold ? 'var(--cold-c)' : 'var(--lino-line)'}" stroke-width="1.5" opacity="${cold ? 0.4 : 0.8}"/>`;
  lights.forEach((x) => { s += `<ellipse cx="${x + lw / 2}" cy="${f + (L ? 70 : 60)}" rx="${L ? 190 : 130}" ry="22" fill="#fff" opacity=".3"/>`; });
  if (v === 0) {
    // the sign over the counter and the waiting line on the floor
    if (L) s += `<rect x="772" y="92" width="378" height="50" rx="6" fill="var(--wall-a)"/><rect x="772" y="92" width="378" height="50" rx="6" fill="url(#shD)" opacity=".5"/><text x="961" y="127" ${MONO} font-size="27" text-anchor="middle" fill="var(--sheet)" letter-spacing="3">PRESCRIPTIONS</text><path d="M-500 100h420M1500 100h900" stroke="var(--wall-a)" stroke-width="34"/>`;
    s += L ? `<path d="M700 ${f + 62}H1190" stroke="var(--lamp)" stroke-width="12" stroke-dasharray="46 20"/>` : `<path d="M230 ${f + 58}H470" stroke="var(--lamp)" stroke-width="10" stroke-dasharray="36 16"/>`;
  }
  if (v === 1) {
    // more of the dispensary runs off to either side on a wide window
    if (L) s += [-720, -480, 1560, 1800].map((x, i) => `<g transform="translate(${x} 102)">${bayArt('', 23 + i * 6, 'var(--prop-b)')}</g>`).join('');
  }
  if (cold) {
    // frost in the corners and a low mist
    s += `<ellipse cx="${W * 0.2}" cy="${f + 6}" rx="${L ? 260 : 150}" ry="16" fill="var(--ice)" opacity=".7"/><ellipse cx="${W * 0.82}" cy="${f + 10}" rx="${L ? 300 : 170}" ry="18" fill="var(--ice)" opacity=".6"/><g class="a-mist" fill="var(--ice)" opacity=".5"><ellipse cx="${W * 0.35}" cy="${f + 60}" rx="${L ? 320 : 200}" ry="20"/><ellipse cx="${W * 0.7}" cy="${f + 110}" rx="${L ? 380 : 230}" ry="24"/></g>`;
    s += `<g fill="var(--ice)">${[[0.06, 0.3], [0.94, 0.22], [0.5, 0.12]].map(([a, b]) => `<circle cx="${W * a}" cy="${c + (r - c) * b}" r="5"/>`).join('')}</g>`;
  }
  return s;
}
/* ---------------------------------------------------------------------------
   CLOSE-UP ART
   Bigger drawings for the zoomed-in views, plus the icons for things in the basket.
   --------------------------------------------------------------------------- */
const ICON = {
  prev: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  keycard: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2q-12 8 0 16" fill="none" stroke="var(--prop-a)" stroke-width="4" stroke-linecap="round"/><rect x="7" y="16" width="34" height="26" rx="5" fill="var(--sheet)" stroke="var(--prop-a)" stroke-width="3.5"/><circle cx="18" cy="27" r="4.5" fill="var(--metal-b)"/><path d="M12 37q6-8 12 0z" fill="var(--metal-b)"/><path d="M28 25h8M28 31h8M28 37h5" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></svg>',
  scissors: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 30L40 6M31 30L8 6" stroke="var(--metal-a)" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="37" r="6.5" fill="none" stroke="var(--prop-a)" stroke-width="4.5"/><circle cx="34" cy="37" r="6.5" fill="none" stroke="var(--prop-a)" stroke-width="4.5"/><circle cx="24" cy="23" r="2.4" fill="var(--metal-c)"/></svg>',
  bottle: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="3" width="14" height="8" rx="2" fill="var(--sheet)"/><rect x="11" y="10" width="26" height="35" rx="5" fill="var(--prop-a)"/><rect x="11" y="20" width="26" height="15" fill="var(--sheet)"/><path d="M15 25h18M15 30h12" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></svg>',
  coolbox: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 16q10-14 20 0" fill="none" stroke="var(--cold-b)" stroke-width="4" stroke-linecap="round"/><rect x="6" y="20" width="36" height="24" rx="4" fill="var(--cold-c)"/><rect x="3" y="14" width="42" height="10" rx="4" fill="var(--ice)"/><rect x="20" y="11" width="8" height="19" rx="2" fill="var(--prop-a)"/><path d="M14 36h20" stroke="var(--ice)" stroke-width="3.4" stroke-linecap="round"/></svg>',
  bag5: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 14h28v30H10z" fill="var(--cold-b)"/><path d="M10 14h28l-4-6H14z" fill="var(--cold-c)"/><path d="M19 8q5-8 10 0" fill="none" stroke="var(--cold-c)" stroke-width="2.6"/><rect x="15" y="21" width="18" height="16" rx="2" fill="#fff"/><path d="M24 24v10M20 26.500l8 5M28 26.500l-8 5" stroke="var(--cold-c)" stroke-width="2" stroke-linecap="round"/></svg>',
  lock: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="1" y="6" width="10" height="7" rx="1.6" fill="currentColor"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.4 3.5L12 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  doorIcon: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="1" width="9" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="7.5" r="1.1" fill="currentColor"/></svg>',
  walk: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12V2.5M2.5 7L7 2.5 11.5 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V3M3 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const duck = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M2 12q0-8 8-8 2-6 7-3 3 3 0 6h4q0 11-10 11T2 12z" fill="var(--lamp)"/><path d="M19 6l5 1-5 2z" fill="var(--prop-a)"/><circle cx="15" cy="5" r="1.2" fill="var(--trim)"/><path d="M6 13q4 4 9 0" fill="none" stroke="var(--prop-a)" stroke-width="1.4" stroke-linecap="round"/></g>`;
const tileWall = (w, h) => { let d = ''; for (let x = 80; x < w; x += 80) d += `M${x} 0V${h}`; for (let y = 60; y < h; y += 60) d += `M0 ${y}H${w}`; return `<rect width="${w}" height="${h}" fill="var(--tile-b)"/><path d="${d}" stroke="var(--tile-line)" stroke-width="2"/>`; };

const PIC = {
  /* The till: a No Sale key, and a drawer with one useful thing in it. */
  till: `<svg viewBox="0 0 400 290" aria-hidden="true">${tileWall(400, 290)}<rect y="236" width="400" height="54" fill="var(--metal-a)"/><rect y="236" width="400" height="8" fill="#fff" opacity=".6"/>
<rect x="150" y="14" width="150" height="62" rx="8" fill="var(--trim)"/><rect x="160" y="24" width="130" height="42" rx="4" fill="#12060B"/><text class="un-tillopen" x="282" y="56" ${MONO} font-size="30" text-anchor="end" fill="var(--lamp)">0.00</text><text class="if-tillopen" x="225" y="54" ${MONO} font-size="22" text-anchor="middle" fill="var(--lamp)">NO SALE</text><rect x="212" y="74" width="26" height="20" fill="var(--metal-c)"/>
<path d="M70 186L98 90h220l24 96z" fill="var(--prop-c)"/><path d="M70 186L98 90h220l24 96z" fill="url(#shD)" opacity=".45"/>
<g fill="var(--sheet)">${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${112 + c * 36 - r * 6}" y="${102 + r * 26}" width="${28 + r * 1.5}" height="18" rx="4"/>`).join('')).join('')}</g>
<rect x="262" y="102" width="62" height="70" rx="6" fill="var(--prop-a)"/><rect x="262" y="102" width="62" height="12" rx="6" fill="#fff" opacity=".3"/><text x="293" y="134" ${MONO} font-size="15" text-anchor="middle" fill="#fff">NO</text><text x="293" y="154" ${MONO} font-size="15" text-anchor="middle" fill="#fff">SALE</text>
<rect x="56" y="186" width="300" height="52" rx="6" fill="var(--wall-a)"/><rect x="56" y="186" width="300" height="52" rx="6" fill="url(#shD)" opacity=".6"/><rect class="un-tillopen" x="176" y="206" width="60" height="12" rx="6" fill="var(--metal-a)"/>
<g class="if-tillopen"><rect x="40" y="200" width="332" height="78" rx="8" fill="var(--metal-a)"/><rect x="52" y="210" width="308" height="58" rx="4" fill="var(--trim)"/><g stroke="var(--metal-c)" stroke-width="4"><path d="M126 210v58M200 210v58"/></g><g fill="var(--lamp)"><circle cx="76" cy="248" r="11"/><circle cx="98" cy="238" r="11"/></g><circle cx="76" cy="248" r="5" fill="none" stroke="var(--lamp-ink)" stroke-width="1.5" opacity=".4"/><circle cx="163" cy="240" r="12" fill="var(--prop-c)"/><g fill="var(--trim)"><circle cx="159" cy="237" r="2"/><circle cx="167" cy="237" r="2"/><circle cx="159" cy="244" r="2"/><circle cx="167" cy="244" r="2"/></g>
<g class="un-scissors"><path d="M262 250l70-30M262 228l70 30" stroke="var(--metal-a)" stroke-width="8" stroke-linecap="round"/><circle cx="246" cy="224" r="11" fill="none" stroke="var(--prop-a)" stroke-width="7"/><circle cx="246" cy="254" r="11" fill="none" stroke="var(--prop-a)" stroke-width="7"/><circle cx="296" cy="239" r="4" fill="var(--metal-c)"/></g></g></svg>`,

  /* Beside the cold room door: the card reader and a sticky note that should not be there. */
  reader: `<svg viewBox="0 0 400 290" aria-hidden="true">${tileWall(400, 290)}<rect width="150" height="290" fill="var(--metal-c)"/><rect width="134" height="290" fill="var(--cold-b)"/><rect width="134" height="290" fill="url(#shR)" opacity=".5"/><circle cx="46" cy="96" r="70" fill="var(--metal-a)"/><circle cx="46" cy="96" r="56" fill="var(--cold-d)"/><circle class="a-pulse" cx="46" cy="96" r="56" fill="var(--cold-c)" opacity=".55"/><path d="M46 60v72M15 78l62 36M77 78l-62 36" stroke="var(--ice)" stroke-width="5" stroke-linecap="round" opacity=".85"/><path d="M8 64q16-24 42-26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/><rect x="20" y="214" width="96" height="24" rx="12" fill="var(--metal-a)"/>
<rect x="196" y="48" width="104" height="186" rx="14" fill="var(--trim)"/><rect x="196" y="48" width="104" height="186" rx="14" fill="url(#shD)" opacity=".5"/><rect x="212" y="64" width="72" height="42" rx="5" fill="#12060B"/><circle class="un-coldopen a-led" cx="248" cy="85" r="12" fill="var(--prop-a)"/><circle class="if-coldopen" cx="248" cy="85" r="12" fill="var(--mint)"/>
<rect x="214" y="124" width="68" height="88" rx="8" fill="var(--metal-d)"/><path d="M234 152q14-16 28 0M226 142q22-26 44 0" fill="none" stroke="var(--metal-a)" stroke-width="5" stroke-linecap="round"/><rect x="236" y="168" width="24" height="32" rx="4" fill="none" stroke="var(--metal-a)" stroke-width="4"/>
<g transform="rotate(6 350 110)"><rect x="318" y="76" width="68" height="68" fill="var(--lamp)"/><path d="M318 76h68v12h-68z" fill="#fff" opacity=".25"/><path d="M328 98h48M328 110h48M328 122h30" stroke="var(--lamp-ink)" stroke-width="3.4" stroke-linecap="round"/></g></svg>`,

  /* Inside the label printer. */
  printer: `<svg viewBox="0 0 400 290" aria-hidden="true">${tileWall(400, 290)}<rect y="240" width="400" height="50" fill="var(--metal-a)"/><rect y="240" width="400" height="8" fill="#fff" opacity=".6"/>
<rect x="60" y="96" width="280" height="150" rx="18" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="4"/><rect x="60" y="196" width="280" height="50" rx="14" fill="var(--wall-a)"/><rect x="100" y="160" width="200" height="16" rx="8" fill="var(--trim)"/><rect x="84" y="118" width="60" height="22" rx="5" fill="var(--prop-c)"/>
<g class="un-lid"><rect x="76" y="64" width="248" height="50" rx="14" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="4"/><rect x="170" y="80" width="60" height="12" rx="6" fill="var(--metal-b)"/></g>
<g class="if-lid"><rect x="76" y="6" width="248" height="34" rx="12" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="4" transform="rotate(-7 76 40)"/><rect x="84" y="52" width="232" height="62" rx="8" fill="var(--trim)"/><rect x="98" y="62" width="74" height="42" rx="21" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="3"/><circle cx="135" cy="83" r="9" fill="var(--metal-c)"/><rect x="186" y="78" width="118" height="12" rx="6" fill="var(--metal-c)"/>
<g class="un-unjam"><path d="M172 74l22-12 14 16 22-14 12 20 26-10-4 24-24 8-18-10-20 12-14-14z" fill="#fff" stroke="var(--metal-b)" stroke-width="2.5" stroke-linejoin="round"/><path d="M198 80l14 8M232 76l-6 14" stroke="var(--metal-b)" stroke-width="2"/></g>
<g class="if-unjam"><path d="M172 76h126" stroke="#fff" stroke-width="10"/></g></g>
<circle class="un-unjam a-led" cx="304" cy="130" r="10" fill="var(--prop-a)"/><circle class="if-unjam" cx="304" cy="130" r="10" fill="var(--mint)"/>
<g class="if-unjam"><path d="M112 168h176v46l-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8z" fill="#fff" stroke="var(--metal-b)" stroke-width="2"/><path d="M130 184h110M130 198h70" stroke="var(--sheet-ink)" stroke-width="5" stroke-linecap="round"/></g></svg>`,

  /* The workbench before the stock bottle is there: an empty cylinder, the order slip, and a marked place for the bottle. */
  bench: `<svg viewBox="0 0 400 290" aria-hidden="true">${tileWall(400, 290)}<rect y="232" width="400" height="58" fill="var(--metal-a)"/><rect y="232" width="400" height="8" fill="#fff" opacity=".6"/>
<path d="M84 40h64M90 40v186h52V40" fill="var(--ice)" opacity=".8"/><path d="M80 40h72M90 40v186h52V40" fill="none" stroke="var(--metal-c)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g stroke="var(--metal-c)" stroke-width="3.4">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M142 ${68 + i * 20}h-${i % 2 ? 12 : 20}"/>`).join('')}</g><rect x="70" y="224" width="92" height="16" rx="7" fill="var(--metal-b)"/><path d="M98 52v150" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<rect x="206" y="128" width="84" height="104" rx="8" fill="none" stroke="var(--metal-c)" stroke-width="3.4" stroke-dasharray="9 7"/><text x="248" y="186" ${MONO} font-size="15" text-anchor="middle" fill="var(--metal-c)">STOCK</text>
<g transform="rotate(4 340 120)"><rect x="308" y="56" width="74" height="112" rx="3" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="2"/><rect x="308" y="56" width="74" height="20" fill="var(--prop-a)"/><path d="M318 92h54M318 106h54M318 120h54M318 134h34" stroke="var(--metal-b)" stroke-width="4" stroke-linecap="round"/><rect x="333" y="46" width="24" height="18" rx="4" fill="var(--metal-c)"/></g></svg>`,

  /* Inside the medicines fridge. */
  fridge: `<svg viewBox="0 0 400 290" aria-hidden="true"><rect width="400" height="290" fill="var(--cold-d)"/><rect class="a-pulse" width="400" height="290" fill="var(--cold-c)" opacity=".5"/>
${[96, 192, 284].map((y, i) => stock(i === 1 ? 190 : 14, i === 0 ? 290 : 386, y, 70, 61 + i * 9, ['var(--ice)', 'var(--cold-b)', 'var(--prop-c)', 'var(--sheet)', 'var(--lamp)']) + `<rect y="${y}" width="400" height="9" fill="var(--cold-b)"/><rect y="${y}" width="400" height="3" fill="#fff" opacity=".5"/>`).join('')}
<rect x="306" y="16" width="80" height="44" rx="6" fill="#12060B" stroke="var(--cold-b)" stroke-width="3"/><circle class="a-led" cx="324" cy="38" r="6" fill="var(--mint-l)"/><path d="M360 26v24M349 32l22 12M371 32l-22 12" stroke="var(--cold-b)" stroke-width="3.4" stroke-linecap="round"/>
<g class="un-boxtaken"><rect x="34" y="122" width="132" height="70" rx="8" fill="var(--cold-c)"/><rect x="24" y="112" width="152" height="24" rx="8" fill="var(--ice)" stroke="var(--cold-c)" stroke-width="3"/><path d="M70 112q30-34 60 0" fill="none" stroke="var(--cold-b)" stroke-width="7" stroke-linecap="round"/><rect x="88" y="102" width="24" height="58" rx="4" fill="var(--prop-a)"/><circle cx="100" cy="150" r="6" fill="var(--sheet)"/><rect x="124" y="150" width="40" height="30" rx="3" fill="#fff" transform="rotate(-5 144 165)"/><path d="M130 160h26M130 169h18" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round" transform="rotate(-5 144 165)"/></g>
<g class="if-boxtaken"><rect x="34" y="150" width="132" height="42" rx="6" fill="none" stroke="var(--cold-b)" stroke-width="3" stroke-dasharray="9 7"/></g>
<path d="M0 0h130L40 290H0z" fill="#fff" opacity=".1"/></svg>`,
};

/* One shelf bay, close up: three shelves, and the ladder if it is standing here. */
function bayPic(k, ladderHere) {
  const band = ['var(--prop-c)', 'var(--prop-b)', 'var(--prop-a)'][k], letter = 'ABC'[k];
  let s = `<svg viewBox="0 0 400 330" aria-hidden="true"><rect width="400" height="330" fill="var(--metal-a)"/><rect x="14" y="44" width="372" height="286" fill="#FBEDE6"/><rect x="14" y="44" width="372" height="286" fill="url(#shD)" opacity=".22"/><rect x="14" y="8" width="372" height="30" rx="4" fill="${band}"/><rect x="176" y="2" width="48" height="42" rx="6" fill="var(--sheet)" stroke="var(--trim)" stroke-width="3"/><text x="200" y="34" ${MONO} font-size="29" text-anchor="middle" fill="var(--sheet-ink)">${letter}</text>`;
  [136, 232, 326].forEach((y, i) => {
    if (i > 0) s += stock(24, ladderHere ? 286 : 376, y, 76, 71 + k * 13 + i * 5);
    s += `<rect x="10" y="${y}" width="380" height="10" fill="var(--metal-b)"/><rect x="10" y="${y}" width="380" height="3.5" fill="#fff" opacity=".4"/>`;
  });
  // the top shelf of each bay
  if (k === 0) s += `<rect x="30" y="78" width="78" height="58" rx="3" fill="var(--prop-b)"/><rect x="42" y="92" width="54" height="14" fill="#fff"/><rect x="118" y="96" width="56" height="40" rx="3" fill="var(--wall-a)"/><g class="un-cardtaken"><path d="M236 56q-26 34 4 56" fill="none" stroke="var(--prop-a)" stroke-width="6" stroke-linecap="round"/><rect x="214" y="100" width="58" height="36" rx="6" fill="var(--sheet)" stroke="var(--prop-a)" stroke-width="4"/><circle cx="231" cy="114" r="6" fill="var(--metal-b)"/><path d="M223 129q8-10 16 0z" fill="var(--metal-b)"/><path d="M246 111h18M246 121h18" stroke="var(--metal-b)" stroke-width="3" stroke-linecap="round"/></g>`;
  if (k === 1) s += `<rect x="28" y="86" width="92" height="50" rx="5" fill="var(--prop-a)"/><rect x="28" y="86" width="92" height="14" rx="5" fill="var(--lamp)"/><circle cx="74" cy="117" r="12" fill="var(--prop-b)"/><g fill="var(--wall-a)"><circle cx="70" cy="113" r="2"/><circle cx="79" cy="116" r="2"/><circle cx="72" cy="122" r="2"/></g><rect x="134" y="66" width="46" height="70" rx="3" fill="var(--prop-c)"/><rect x="142" y="82" width="30" height="13" fill="#fff"/><path d="M204 136v-30q0-12 12-12h22q12 0 12 12v30z" fill="var(--lamp)"/><path d="M196 96h8M250 96h8" stroke="var(--lamp)" stroke-width="6" stroke-linecap="round"/><rect x="214" y="132" width="26" height="6" fill="var(--wall-b)"/>`;
  if (k === 2) s += `<rect x="30" y="92" width="64" height="44" rx="3" fill="var(--prop-c)"/><rect x="40" y="103" width="44" height="12" fill="#fff"/><rect x="104" y="76" width="44" height="60" rx="3" fill="var(--prop-b)"/><g class="un-bottletaken"><rect x="216" y="46" width="34" height="18" rx="4" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="2"/><rect x="200" y="60" width="66" height="76" rx="10" fill="var(--prop-a)"/><rect x="200" y="80" width="66" height="34" fill="#fff"/><path d="M210 92h34M210 103h22" stroke="var(--metal-c)" stroke-width="3.4" stroke-linecap="round"/><rect x="206" y="64" width="7" height="68" rx="3" fill="#fff" opacity=".3"/></g>`;
  if (ladderHere) s += `<path d="M306 -10L290 340M366 -10l16 350" stroke="var(--wall-b)" stroke-width="13" stroke-linecap="round"/><g stroke="var(--metal-c)" stroke-width="10" stroke-linecap="round"><path d="M304 60h64M300 150h72M296 240h80"/></g>`;
  return s + '<path d="M14 44h110L40 330H14z" fill="#fff" opacity=".16"/></svg>';
}

/* The pick-up shelf close up. Each label shows its number once that puzzle is done. */
function bagsPic(digits, fifth) {
  let s = `<svg viewBox="0 0 400 230" aria-hidden="true">${tileWall(400, 230)}<rect x="6" y="192" width="388" height="16" rx="4" fill="var(--metal-b)"/><rect x="6" y="192" width="388" height="5" rx="2" fill="#fff" opacity=".4"/>`;
  digits.forEach((d, i) => {
    const x = 16 + i * 76, cold = i === 4;
    if (cold && !fifth) { s += `<rect x="${x}" y="64" width="64" height="128" rx="6" fill="none" stroke="var(--cold-c)" stroke-width="3.4" stroke-dasharray="9 7"/><path d="M${x + 32} 104v44M${x + 13} 115l38 22M${x + 51} 115l-38 22" stroke="var(--cold-c)" stroke-width="4.4" stroke-linecap="round"/>`; return; }
    s += `<path d="M${x} 70h64v122H${x}z" fill="${cold ? 'var(--cold-b)' : '#E9BE92'}"/><path d="M${x} 70h64l-8-14H${x + 8}z" fill="${cold ? 'var(--cold-c)' : '#D29F6E'}"/><path d="M${x + 46} 70h18v122H${x + 46}z" fill="var(--trim)" opacity=".12"/><path d="M${x + 22} 56q10-18 20 0" fill="none" stroke="${cold ? 'var(--cold-c)' : '#B98352'}" stroke-width="3.4"/><rect x="${x + 8}" y="94" width="48" height="64" rx="4" fill="#fff"/><path d="M${x + 15} 106h26" stroke="var(--metal-b)" stroke-width="3.4" stroke-linecap="round"/><text x="${x + 32}" y="146" ${MONO} font-size="34" text-anchor="middle" fill="var(--sheet-ink)">${d == null ? '?' : esc(d)}</text><rect x="${x + 24}" y="168" width="16" height="10" rx="2" fill="${cold ? 'var(--cold-c)' : 'var(--prop-a)'}"/>`;
  });
  return s + '</svg>';
}

/* The measuring cylinder. level is 0 to 1; marks are the numbers printed up its side. */
function cylinderPic(level, marks) {
  const top = 34, bot = 226, y = bot - (bot - top) * Math.max(0, Math.min(1, level));
  let s = `<svg viewBox="0 0 300 260" aria-hidden="true">${tileWall(300, 260)}<rect y="226" width="300" height="34" fill="var(--metal-a)"/><rect y="226" width="300" height="7" fill="#fff" opacity=".6"/>`;
  s += `<rect x="196" y="112" width="34" height="18" rx="5" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="2"/><rect x="178" y="126" width="70" height="102" rx="12" fill="var(--prop-a)"/><rect x="178" y="150" width="70" height="44" fill="#fff"/><path d="M190 164h36M190 177h24" stroke="var(--metal-c)" stroke-width="4" stroke-linecap="round"/><rect x="184" y="132" width="8" height="90" rx="4" fill="#fff" opacity=".3"/>`;
  s += `<path d="M62 ${top - 14}h66M68 ${top - 14}V${bot}h54V${top - 14}" fill="var(--ice)" opacity=".85"/><rect class="pour" x="70" y="${y.toFixed(1)}" width="50" height="${(bot - y).toFixed(1)}" fill="var(--prop-c)"/>${level > 0 ? `<ellipse cx="95" cy="${y.toFixed(1)}" rx="25" ry="3.5" fill="#fff" opacity=".55"/>` : ''}<path d="M58 ${top - 14}h74M68 ${top - 14}V${bot}h54V${top - 14}" fill="none" stroke="var(--metal-c)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M77 ${top}v${bot - top - 16}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><rect x="50" y="${bot - 2}" width="90" height="14" rx="6" fill="var(--metal-b)"/>`;
  for (let i = 0; i <= 8; i++) { const ty = bot - (bot - top) * i / 8; s += `<path d="M122 ${ty}h-${i % 2 ? 10 : 18}" stroke="var(--metal-c)" stroke-width="3"/>`; if (i % 2 === 0 && i) s += `<text x="140" y="${ty + 5}" ${MONO} font-size="14" fill="var(--sheet-ink)">${marks[i / 2 - 1]}</text>`; }
  return s + '</svg>';
}

/* The balance. tilt is -1 (duck side down), 0 (level) or 1 (weights side down). */
function scalePic(tilt, weights) {
  const a = tilt * -11, rad = a * Math.PI / 180, cx = 200, cy = 74, L = 124;
  const lx = cx - L * Math.cos(rad), ly = cy - L * Math.sin(rad), rx = cx + L * Math.cos(rad), ry = cy + L * Math.sin(rad);
  const pan = (x, y) => `<path d="M${x} ${y}l-44 78h88z" fill="none" stroke="var(--metal-b)" stroke-width="3"/><path d="M${x - 52} ${y + 78}h104q-10 30-52 30t-52-30z" fill="var(--metal-a)" stroke="var(--metal-b)" stroke-width="3"/>`;
  let s = `<svg viewBox="0 0 400 290" aria-hidden="true">${tileWall(400, 290)}<rect y="250" width="400" height="40" fill="var(--metal-a)"/><rect y="250" width="400" height="7" fill="#fff" opacity=".6"/><rect x="130" y="238" width="140" height="18" rx="7" fill="var(--wall-b)"/><rect x="192" y="70" width="16" height="172" fill="var(--metal-c)"/>`;
  s += pan(lx, ly) + pan(rx, ry) + duck(lx - 30, ly + 34, 2.4);
  let wx = rx - 40; weights.forEach((g) => { const h = 16 + g * 5, w = 20 + g * 2; s += `<rect x="${wx}" y="${ry + 78 - h}" width="${w}" height="${h}" rx="3" fill="var(--wall-b)"/><rect x="${wx + w / 2 - 4}" y="${ry + 72 - h}" width="8" height="8" rx="2" fill="var(--wall-b)"/><text x="${wx + w / 2}" y="${ry + 73}" ${MONO} font-size="11" text-anchor="middle" fill="var(--sheet)">${g}</text>`; wx += w + 5; });
  s += `<g transform="rotate(${a} ${cx} ${cy})"><rect x="${cx - L - 6}" y="${cy - 6}" width="${L * 2 + 12}" height="12" rx="6" fill="var(--metal-c)"/></g><circle cx="${cx}" cy="${cy}" r="14" fill="var(--lamp)"/><path d="M${cx} ${cy - 34}l-7 16h14z" fill="${tilt === 0 ? 'var(--mint)' : 'var(--prop-a)'}"/>`;
  return s + '</svg>';
}

/* A small picture of the pharmacy for the start and end screens. */
function coverArt(open, digits) {
  const at = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[n].svg}</g>`;
  let shelf = at('bagshelf', 636, 40, 0.64); if (digits) { shelf = shelf.replace('un-bag5', 'cover-hide').replace(/if-bag5/g, 'cover-show'); digits.forEach((d) => { shelf = shelf.replace('>?</text>', `>${esc(d)}</text>`); }); }
  const gate = open
    ? `<g transform="translate(366 24) scale(0.56)"><rect x="110" width="80" height="24" rx="4" fill="var(--lamp)"/><text x="150" y="17.5" ${MONO} font-size="15" text-anchor="middle" fill="var(--lamp-ink)">EXIT</text><rect y="30" width="300" height="450" rx="5" fill="var(--trim)"/><rect x="14" y="44" width="272" height="436" fill="var(--glow)"/><rect x="14" y="330" width="272" height="150" fill="var(--lamp)" opacity=".55"/><rect x="118" y="196" width="64" height="134" fill="var(--sheet)"/><rect x="2" y="30" width="296" height="50" rx="4" fill="var(--metal-c)"/><g fill="var(--metal-b)"><rect x="14" y="48" width="272" height="9"/><rect x="14" y="62" width="272" height="9"/></g><rect x="8" y="38" width="12" height="442" fill="var(--metal-a)"/><rect x="280" y="38" width="12" height="442" fill="var(--metal-a)"/></g><path d="M374 292l-70 40h320l-70-40z" fill="var(--glow)" opacity=".7"/>`
    : at('gate', 366, 24, 0.56);
  return `<svg viewBox="0 0 900 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><defs><linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--tile-a)"/><stop offset="1" stop-color="var(--tile-b)"/></linearGradient></defs>
<rect x="-2000" y="-600" width="4900" height="930" fill="url(#cWall)"/><rect x="-2000" y="218" width="4900" height="76" fill="var(--dado)"/><rect x="-2000" y="210" width="4900" height="9" fill="var(--wall-a)"/><rect x="-2000" y="292" width="4900" height="48" fill="var(--lino-b)"/><rect x="-2000" y="284" width="4900" height="9" fill="var(--wall-b)"/>
${gate}${at('cross', 262, 30, 0.7)}${at('serving', 244, 126, 0.62)}${at('chairs', 44, 206, 0.6)}${at('poster', 110, 66, 0.72)}${shelf}${at('counterL', 600, 206, 0.52)}${at('conveyor', 616, 169, 0.52)}${at('till', 762, 149, 0.52)}${at('bell', 834, 190, 0.52)}${at('poster', -150, 66, 0.72)}${at('leaflets', 1040, 110, 0.8)}</svg>`;
}
/* ---------------------------------------------------------------------------
   QUESTIONS
   What the browser is allowed to know: the wording and the choices.
   The right answers are NOT here. They sit behind checkAnswer() below.
   --------------------------------------------------------------------------- */
const ORDER = ['order', 'pairs', 'dose', 'select', 'mc'];   // the exit code reads in this order
const QUESTIONS = {
  order: { id: 'q2', kind: 'Put it in order', prompt: 'Put on PPE in the right sequence.', hint: 'The gown is the first step.',
    items: [['gloves', 'Gloves'], ['gown', 'Gown'], ['goggles', 'Goggles or face shield'], ['mask', 'Mask or respirator']] },
  pairs: { id: 'q3', kind: 'Match the pairs', prompt: 'Match each lab to its typical adult reference range.', hint: 'Check the units. Only one of these labs uses mg/dL.',
    left: [['na', 'Sodium'], ['k', 'Potassium'], ['glu', 'Fasting glucose']], right: [['r2', '3.5 to 5.0 mEq/L'], ['r3', '70 to 99 mg/dL'], ['r1', '135 to 145 mEq/L']] },
  dose: { id: 'q1', kind: 'Dose lock', prompt: 'Ordered: amoxicillin 500 mg by mouth. Available: 250 mg per 5 mL. How many mL do you give?', unit: 'mL', hint: 'First work out how many times 250 goes into 500.' },
  select: { id: 'q4', kind: 'Select all that apply', prompt: 'Which of these call for contact precautions?', hint: 'Two of these four belong together.',
    items: [['cdiff', 'C. difficile infection'], ['tb', 'Pulmonary tuberculosis'], ['mrsa', 'MRSA wound infection'], ['flu', 'Influenza']] },
  /* Not a question: finding the missing prescription bag gives the last number. */
  mc: { id: 'q5', kind: 'Look closer', find: true, prompt: 'Find the missing prescription bag.' },
};
let TRIES = 3, HINTS = 3;   // a professor's set can change these (see quiz.js)

/* ---------------------------------------------------------------------------
   ANSWER CHECKING
   checkAnswer(questionId, answer) is the only way the game learns whether an
   answer is right. THE REAL APP MUST DO THIS ON THE SERVER: send the question
   id and the student's answer, and return the same shape. The answer key in
   mockServer below is here only so this prototype runs without a backend, and
   it must not ship to the browser.

   answer:  dose -> '10' | order -> ['gown', ...] | pairs -> { na: 'r1', ... }
            select -> ['cdiff', ...] | mc -> 'bag' (found, not answered)
   returns: { result: 'ok' | 'no' | 'out', message, triesLeft,
              digit, explanation, answer }   (the last three only when the puzzle is over)
   --------------------------------------------------------------------------- */
async function checkAnswer(questionId, answer) {
  await new Promise((r) => setTimeout(r, 220));          // stands in for the network
  return mockServer.check(questionId, answer);
}
async function checkExitCode(code) {                     // the gate is checked on the server too
  await new Promise((r) => setTimeout(r, 250));
  return mockServer.door(code);
}
const mockServer = (() => {
  const KEY = {
    q2: { type: 'order', answer: ['gown', 'mask', 'goggles', 'gloves'], digit: '6', explanation: 'The sequence is gown, mask or respirator, goggles or face shield, then gloves.' },
    q3: { type: 'pairs', answer: { na: 'r1', k: 'r2', glu: 'r3' }, digit: '2', explanation: 'Sodium is 135 to 145 mEq/L, potassium is 3.5 to 5.0 mEq/L, and fasting glucose is 70 to 99 mg/dL.' },
    q1: { type: 'dose', answer: 10, digit: '8', explanation: '500 mg divided by 250 mg is 2. Then 2 times 5 mL is 10 mL.' },
    q4: { type: 'select', answer: ['cdiff', 'mrsa'], digit: '3', explanation: 'C. difficile infection and MRSA wound infection call for contact precautions. Pulmonary tuberculosis is airborne and influenza is droplet.' },
    q5: { type: 'find', answer: 'bag', digit: '5', explanation: 'You found the missing prescription bag, and the last number was on its label.' },
  };
  let wrong = {}, done = {};
  return {
    reset() { wrong = {}; done = {}; },
    check(id, a) {
      const k = KEY[id]; let ok = false, message = '';
      if (k.type === 'dose') { ok = Math.abs(parseFloat(a) - k.answer) < 1e-9; message = `${a} ${k.unit ?? QUESTIONS.dose.unit} is not the right amount.`; }
      if (k.type === 'order') { const n = k.answer.filter((v, i) => a[i] === v).length; ok = n === k.answer.length; message = `${n} of ${k.answer.length} are in the right place.`; }
      if (k.type === 'pairs') { const ids = Object.keys(k.answer), n = ids.filter((l) => a[l] === k.answer[l]).length; ok = n === ids.length; message = `${n} of ${ids.length} matches are right.`; }
      if (k.type === 'select') { ok = a.length === k.answer.length && k.answer.every((v) => a.includes(v)); message = 'That isn\u2019t the full set of right answers.'; }
      if (k.type === 'find' || k.type === 'free') ok = a === k.answer;
      if (k.type === 'mc') { ok = a === k.answer; message = 'That isn\u2019t the right answer.'; }
      const over = { digit: k.digit, more: !!k.more, explanation: k.explanation, answer: k.answer };
      if (ok) { done[id] = true; return { result: 'ok', ...over }; }
      wrong[id] = (wrong[id] || 0) + 1;
      if (wrong[id] >= TRIES) { done[id] = true; return { result: 'out', message, ...over }; }
      return { result: 'no', message, triesLeft: TRIES - wrong[id] };
    },
    door(code) { return ORDER.every((t) => done[QUESTIONS[t].id]) && code === ORDER.map((t) => KEY[QUESTIONS[t].id].digit).join(''); },
    keys: KEY,   // for quiz.js, which adds the professor's questions
  };
})();
const quiz = eroomsQuiz({ QUESTIONS, ORDER, keys: mockServer.keys });
TRIES = quiz.tries; HINTS = quiz.hints;

/* ---------------------------------------------------------------------------
   SOUND
   Every sound is made in code with WebAudio, the same way as the eRooms app,
   so there are no audio files. Sound stays off until the student turns it on.
   T = tone [frequency, start, length, wave, volume, slide-to]
   N = noise [filter, start, length, sharpness, volume, slide-to]
   --------------------------------------------------------------------------- */
const T = (f, at, d, w, v, to) => ({ k: 't', f, at, d, w: w || 'sine', v: v || 0.2, to });
const N = (f, at, d, q, v, to) => ({ k: 'n', f, at, d, q: q || 1, v: v || 0.2, to });
const SOUNDS = {
  // the five puzzle places and the gate: the pharmacy set from the eRooms app
  order: [T(2350, 0, 0.18, 'triangle', 0.1), T(2790, 0.08, 0.18, 'triangle', 0.09), T(2100, 0.18, 0.22, 'triangle', 0.08)],
  pairs: [0, 1, 2, 3, 4, 5].map((i) => N(2100 + (i % 2) * 500, i * 0.055, 0.04, 5, 0.6)).concat([N(4200, 0.37, 0.09, 1, 0.3)]),
  dose: [N(1800, 0, 0.36, 0.8, 0.22, 900), T(520, 0.05, 0.06, 'sine', 0.05, 760), T(620, 0.2, 0.06, 'sine', 0.05, 880)],
  select: [T(1650, 0, 0.1, 'triangle', 0.13), N(5200, 0.05, 0.1, 3, 0.18), T(1430, 0.12, 0.12, 'triangle', 0.13), N(5600, 0.18, 0.12, 3, 0.18)],
  mc: [N(3800, 0, 0.09, 0.8, 0.22), N(5200, 0.1, 0.14, 0.8, 0.2), N(3200, 0.27, 0.1, 0.8, 0.14)],
  door: [0, 1, 2, 3, 4].map((i) => N(900 + (i % 2) * 400, i * 0.06, 0.05, 3, 0.7)),
  ok: [N(1500, 0, 0.03, 2, 0.6), T(1047, 0.06, 0.4, 'sine', 0.16), T(1319, 0.16, 0.4, 'sine', 0.16), T(1568, 0.26, 0.7, 'sine', 0.18)],
  no: [T(311, 0, 0.16, 'triangle', 0.28), T(233, 0.16, 0.26, 'triangle', 0.28)],
  lose: [N(1200, 0, 0.04, 2, 0.8), N(900, 0.35, 0.04, 2, 0.8), T(262, 0.42, 0.9, 'triangle', 0.22, 98)],
  // small sounds of the game itself
  key: [T(880, 0, 0.04, 'square', 0.035), N(2500, 0, 0.02, 2, 0.2)],
  del: [T(420, 0, 0.05, 'square', 0.04)],
  tap: [N(1700, 0, 0.03, 2, 0.35)],
  move: [N(700, 0, 0.05, 1.5, 0.5), T(300, 0, 0.05, 'triangle', 0.08)],
  match: [T(740, 0, 0.07, 'triangle', 0.12), T(988, 0.07, 0.1, 'triangle', 0.12)],
  hint: [T(1175, 0, 0.18, 'sine', 0.12), T(1480, 0.1, 0.18, 'sine', 0.12), T(1760, 0.2, 0.35, 'sine', 0.1)],
  close: [N(1100, 0, 0.09, 1, 0.3, 500)],
  start: [0, 1, 2, 3, 4, 5].map((i) => N(1300 - i * 120, i * 0.07, 0.06, 3, 0.6)).concat([N(260, 0.46, 0.09, 1, 1), T(95, 0.46, 0.35, 'sine', 0.45, 55)]),
  warn: [T(784, 0, 0.12, 'triangle', 0.14), T(784, 0.2, 0.12, 'triangle', 0.14)],
  tick: [N(2300, 0, 0.025, 4, 0.35)],
  ready: [T(784, 0.5, 0.15, 'triangle', 0.13), T(988, 0.65, 0.15, 'triangle', 0.13), T(1175, 0.8, 0.5, 'triangle', 0.15)],
  step: [N(300, 0, 0.07, 1.2, 0.5), N(260, 0.24, 0.07, 1.2, 0.45)],
  zoom: [N(900, 0, 0.16, 1, 0.2, 1700)],
  pickup: [N(2600, 0, 0.03, 3, 0.4), T(880, 0.03, 0.08, 'triangle', 0.14), T(1320, 0.1, 0.16, 'triangle', 0.14)],
  click: [N(2200, 0, 0.02, 4, 0.7), T(1400, 0.02, 0.04, 'sine', 0.08)],
  locked: [N(1200, 0, 0.04, 4, 0.6), N(1000, 0.09, 0.04, 4, 0.6)],
  // things in the pharmacy
  roll: [N(420, 0, 0.7, 1.4, 0.3, 520), N(1400, 0.7, 0.04, 3, 0.6)],
  beep: [T(1320, 0, 0.08, 'square', 0.06), T(1760, 0.1, 0.12, 'square', 0.06), N(700, 0.28, 0.08, 2, 0.8), T(110, 0.28, 0.14, 'triangle', 0.25, 70)],
  unjam: [N(2600, 0, 0.18, 1, 0.4, 4200), T(990, 0.25, 0.12, 'sine', 0.15)],
  snip: [N(3200, 0, 0.04, 4, 0.7), N(2600, 0.09, 0.05, 4, 0.7), N(3800, 0.24, 0.1, 0.8, 0.2)],
  kaching: [N(2400, 0, 0.03, 4, 0.7), N(500, 0.02, 0.12, 1.5, 0.4, 900), T(1568, 0.05, 0.25, 'triangle', 0.14), T(2093, 0.12, 0.4, 'triangle', 0.14)],
  bell: [T(2637, 0, 0.6, 'sine', 0.16), T(5274, 0, 0.25, 'sine', 0.05)],
  ticket: [0, 1, 2, 3].map((i) => N(2300, i * 0.05, 0.03, 5, 0.5)).concat([N(4200, 0.24, 0.08, 1, 0.3)]),
  whoosh: [N(400, 0, 0.5, 1.2, 0.4, 2600), N(2600, 0.9, 0.5, 1.2, 0.3, 400), T(180, 1.4, 0.1, 'triangle', 0.2, 120)],
  hold: [[523, 0], [659, 0.22], [784, 0.44], [659, 0.66], [698, 0.88], [587, 1.1], [659, 1.32], [523, 1.54]].map(([f, at]) => T(f, at, 0.2, 'sine', 0.1)),
  level: [T(1047, 0, 0.2, 'sine', 0.15), T(1568, 0.12, 0.5, 'sine', 0.15)],
  squeak: [T(900, 0, 0.08, 'sine', 0.12, 1500), T(1500, 0.1, 0.1, 'sine', 0.1, 1000)],
  grind: [N(900, 0, 0.18, 2, 0.3, 1300), N(1100, 0.2, 0.18, 2, 0.3, 800)],
  // the gate keypad (vault) sounds: bolts, then the shutter rolls up
  vunlock: [0, 0.16, 0.32, 0.48, 0.64].map((a, i) => T(160 + i * 22, a, 0.06, 'square', 0.09)).concat([T(70, 0.98, 0.22, 'triangle', 0.5), T(95, 1.08, 0.16, 'triangle', 0.4)]),
  vopen: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => N(700 + i * 130, i * 0.08, 0.06, 3, 0.55)).concat([T(523, 0.55, 0.4, 'sine', 0.16), T(659, 0.72, 0.4, 'sine', 0.16), T(1047, 0.89, 1, 'sine', 0.18), T(1319, 0.92, 1, 'sine', 0.1)]),
};
/* The background: a fridge hum and, now and then, glass clinking. */
const AMBIENT = { f: 120, q: 1.4, v: 0.26, every: [6, 11], bits: [[T(2350, 0, 0.12, 'triangle', 0.02)], [N(2200, 0, 0.04, 5, 0.08), N(2600, 0.06, 0.04, 5, 0.08)]] };
const sound = {
  on: false, amb: true, c: null,
  open() { if (!this.c) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; const c = this.c = new C(), lim = c.createDynamicsCompressor(); this.out = c.createGain(); this.out.gain.value = 1.25; this.out.connect(lim); lim.connect(c.destination); const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.buf = b; } if (this.c.state === 'suspended') this.c.resume(); return this.c; },
  run(list) {
    const c = this.c, t0 = c.currentTime + 0.01;
    list.forEach((s) => {
      const t = t0 + s.at, g = c.createGain(); let src;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(s.k === 'n' ? s.v * 2 : s.v, t + Math.min(0.012, s.d / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + s.d);
      if (s.k === 't') { src = c.createOscillator(); src.type = s.w; src.frequency.setValueAtTime(s.f, t); if (s.to) src.frequency.exponentialRampToValueAtTime(s.to, t + s.d); src.connect(g); }
      else { src = c.createBufferSource(); src.buffer = this.buf; src.loop = true; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = s.q; f.frequency.setValueAtTime(s.f, t); if (s.to) f.frequency.exponentialRampToValueAtTime(s.to, t + s.d); src.connect(f); f.connect(g); }
      g.connect(this.out); src.start(t); src.stop(t + s.d + 0.03);
    });
  },
  play(name) { if (!this.on || !SOUNDS[name]) return; try { if (this.open()) this.run(SOUNDS[name]); } catch (e) { /* no audio, no problem */ } },
  air(want) {   // the quiet background hum
    want = want && this.on && this.amb && !document.hidden;
    if (want === !!this.live) return;
    try {
      if (!want) { clearTimeout(this.next); const l = this.live, c = this.c; this.live = null; this.bed.gain.setTargetAtTime(0.0001, c.currentTime, 0.12); l.stop(c.currentTime + 0.6); return; }
      if (!this.open()) return;
      const c = this.c, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = this.buf; src.loop = true; f.type = 'bandpass'; f.frequency.value = AMBIENT.f; f.Q.value = AMBIENT.q; g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.linearRampToValueAtTime(AMBIENT.v * 0.45, c.currentTime + 1.5);
      src.connect(f); f.connect(g); g.connect(this.out); src.start(); this.live = src; this.bed = g;
      const again = () => { this.next = setTimeout(() => { if (!this.live) return; this.run(AMBIENT.bits[Math.floor(Math.random() * AMBIENT.bits.length)]); again(); }, (AMBIENT.every[0] + Math.random() * (AMBIENT.every[1] - AMBIENT.every[0])) * 1000); }; again();
    } catch (e) { this.live = null; }
  },
};

/* ---------------------------------------------------------------------------
   GAME STATE
   Kept in memory only. Nothing is written to the browser's storage.
   --------------------------------------------------------------------------- */
const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mmss = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
const still = () => !S.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;

const ITEMS = {
  keycard: { name: 'Staff key card', text: 'A spare staff key card on an orange lanyard. It was on the top shelf of bay A.' },
  scissors: { name: 'Scissors', text: 'A pair of scissors from the till drawer. Good for tape, string and seals.' },
  bottle: { name: 'Stock bottle', text: 'A big stock bottle from the top shelf of bay C. It belongs on the workbench, beside the measuring cylinder.' },
  coolbox: { name: 'Sealed cool box', text: 'A small cool box from the fridge. The tag says: Bag 5. Keep cold. A tamper seal holds the lid shut.' },
  bag5: { name: 'Prescription bag', text: 'The missing prescription bag, still cold. It belongs on the pick-up shelf in the shop front.' },
};
const COMBINE = { 'coolbox+scissors': { makes: 'bag5', sound: 'snip', text: 'Snip. The seal falls away and the lid lifts. Inside is the missing prescription bag. You leave the scissors in the empty box.' } };
const SURPRISES = { served: 'Now serving', kaching: 'Ka-ching', hold: 'Hold music', tube: 'Tube mail', balanced: 'Perfectly balanced', penguin: 'Cool customer', grind: 'Old school' };
const ROOM_NAME = quiz.cfg && quiz.cfg.title ? String(quiz.cfg.title) : 'Night Shift: Locked in the Pharmacy';
const DUCK = 7;   // grams: what the brass duck on the balance weighs

let S;
function freshState(keep) {
  return {
    view: 0, mode: null, scale: 1, total: 1200, left: 1200, endsAt: 0, running: false, ended: false,
    motion: keep ? keep.motion : true, hintsLeft: HINTS, hintsUsed: 0,
    flags: new Set(), bag: [], seen: new Set(), found: new Set(),
    P: quiz.fresh(),
    cu: null, says: {}, pokes: {}, ladder: LADDER_START, weights: [],
  };
}
const has = (f) => S.flags.has(f), inBag = (i) => S.bag.includes(i);
const isDone = (t) => S.P[t].done && !S.P[t].more;   // the spot's last question is answered
const solved = () => ORDER.filter(isDone).length;

/* ---------------------------------------------------------------------------
   ELEMENTS
   --------------------------------------------------------------------------- */
const el = {};
['app', 'intro', 'game', 'end', 'hud', 'clock', 'digits', 'stage', 'cam', 'where', 'nav', 'go-back', 'go-fwd', 'toast', 'cu-wrap', 'dock', 'bag', 'live', 'btn-sound', 'btn-menu', 'btn-list', 'btn-hint', 'dlg-menu', 'dlg-list', 'dlg-item', 'dlg-look', 'room-h'].forEach((id) => { el[id.replace(/-(\w)/g, (m, c) => c.toUpperCase())] = document.getElementById(id); });

let sayT;
function say(text) { el.live.textContent = ''; clearTimeout(sayT); sayT = setTimeout(() => { el.live.textContent = text; }, 60); }
let toastT;
function toast(text, ms) { if (S.cu) return say(text); el.toast.innerHTML = `<p>${esc(text)}</p>`; clearTimeout(toastT); toastT = setTimeout(() => { el.toast.innerHTML = ''; }, ms || Math.max(4200, text.length * 70)); }
function flag(f, on) { if (on === false) S.flags.delete(f); else S.flags.add(f); paintFlags(); }
function paintFlags() { const keep = [...el.game.classList].filter((c) => !c.startsWith('s-')); el.game.className = keep.concat([...S.flags].map((f) => 's-' + f)).join(' '); }
function discover(id) { if (S.found.has(id)) return false; S.found.add(id); return true; }

/* ---------------------------------------------------------------------------
   THE ROOM: build the art, place the camera, step forward and back
   The three places are stacked, one in front of the other. Only one is in
   front of the camera. Stepping through a doorway pushes the camera in
   toward it while the next place grows out of it; stepping back pulls out.
   --------------------------------------------------------------------------- */
let appZoom = 1;   // how much larger the whole game is drawn on a big window
let zoomOn = null;
/* A spot's box in this layout, grown if the drawing is too small to tap easily. However small the room is drawn,
   a spot is never less than 46 pixels across on the screen. */
function spotBox(s) {
  const b = boxOf(s, S.mode); if (!b) return null;
  const base = S.mode === 'L' ? 56 : 78, min = S.scale ? Math.max(base, 46 / S.scale) : base, w = Math.max(b[2], min), h = Math.max(b[3], min);
  return [b[0] - (w - b[2]) / 2, b[1] - (h - b[3]) / 2, w, h];
}
function layHots() {
  $$('.hot', el.cam).forEach((n) => { const b = spotBox(SPOTS.find((s) => s.id === n.dataset.id)); n.style.cssText = `left:${b[0].toFixed(1)}px;top:${b[1].toFixed(1)}px;width:${b[2].toFixed(1)}px;height:${b[3].toFixed(1)}px`; });
}
/* The doorway that leads on from a place. The push-in and pull-out happen around it. */
function doorway(v) { const b = spotBox(SPOTS.find((s) => s.kind === 'way' && s.view === v)); return [b[0] + b[2] / 2, b[1] + b[3] * 0.45]; }
function buildWorld() {
  const F = FRAME[S.mode], k = S.mode === 'L' ? 2 : 3, at = (n) => PLACE.find((p) => p[0] === n)[k];
  el.cam.style.width = F.w + 'px'; el.cam.style.height = F.h + 'px';
  const bayStep = (at('bayC')[0] - at('bayB')[0]) / at('ladder')[2];   // how far the ladder rolls from one bay to the next
  const sprite = (p) => p[k] ? `<g class="sp sp-${p[0]}" transform="translate(${p[k][0]} ${p[k][1]}) scale(${p[k][2]})"${p[0] === 'ladder' ? ` style="--step:${bayStep.toFixed(1)}px"` : ''}>${ART[p[0]].svg}</g>` : '';
  const svg = (cls, inner) => `<svg class="ly ${cls}" viewBox="0 0 ${F.w} ${F.h}" aria-hidden="true" focusable="false">${inner}</svg>`;
  const spot = (s) => boxOf(s, S.mode) ? `<button type="button" class="hot" data-id="${s.id}" data-kind="${s.kind}"><span class="tag"></span>${s.kind === 'key' ? '<i class="glint"></i>' : ''}</button>` : '';
  const layer = (v, name) => svg('ly-' + name, PLACE.filter((p) => p[1] === v && p[4] === name).map(sprite).join(''));
  el.cam.innerHTML = VIEWS.map((V, v) => `<div class="view" data-view="${v}">${svg('ly-back', backdrop(v, S.mode))}${layer(v, 'mid')}<div class="hots" role="group" aria-label="${V.name}">${SPOTS.filter((s) => s.view === v).map(spot).join('')}</div>${layer(v, 'fore')}</div>`).join('');
  S.scale = 0; place(true); paintViews(true); paintRoom();   // place() sizes the tap spots for this window
}
/* Which place is in front of the camera, which are behind it and which are still ahead. */
function paintViews(snap) {
  $$('.view', el.cam).forEach((n) => {
    const v = +n.dataset.view, at = v === S.view ? 'here' : v < S.view ? 'behind' : 'ahead';
    if (at !== 'here') { const d = doorway(at === 'behind' ? v : v - 1); n.style.transformOrigin = `${d[0].toFixed(1)}px ${d[1].toFixed(1)}px`; }
    if (snap) n.style.transition = 'none';
    n.dataset.at = at; n.inert = at !== 'here';
    if (snap) { void n.offsetWidth; n.style.transition = ''; }
  });
}
/* Names, tags and states of everything that can be tapped: [state, spoken name, name on the tag]. */
function spotState(s) {
  if (s.kind === 'door') return has('ready') ? ['ready', `${s.name}, ready to open`, s.name] : ['locked', `${s.name}, locked. ${solved()} of 5 numbers found`, s.name];
  if (s.kind === 'puzzle') { const find = QUESTIONS[s.q].find; return isDone(s.q) ? ['solved', `${s.name}, ${find ? 'all five bags are here' : 'solved'}`, s.name] : ['locked', `${s.name}, ${find ? 'one bag is missing' : 'puzzle not solved yet'}`, s.name]; }
  if (s.kind === 'way') return s.id === 'colddoor' && !has('coldopen') ? ['locked', `${s.name}, locked`, s.name] : ['way', `Step through to the ${VIEWS[s.to].name.toLowerCase()}`, VIEWS[s.to].name];
  return ['', s.name, s.name];
}
function paintRoom() {
  SPOTS.forEach((s) => {
    const b = $(`.hot[data-id="${s.id}"]`, el.cam); if (!b) return;
    const [st, label, tag] = spotState(s);
    b.dataset.state = st; b.setAttribute('aria-label', label); b.dataset.seen = S.seen.has(s.id);
    $('.tag', b).innerHTML = (st === 'solved' ? ICON.check : st === 'ready' ? ICON.doorIcon : st === 'locked' ? ICON.lock : st === 'way' ? ICON.walk : '') + esc(tag);
  });
  $$('.wb-t', el.cam).forEach((t, i) => { t.textContent = S.P[ORDER[i]].digit || '?'; });
  el.game.style.setProperty('--lad', S.ladder);
  paintFlags(); clampTags();
}
let camAt = { tx: 0, z: 1 };
function place(snap) {
  const F = FRAME[S.mode], vw = el.stage.clientWidth, vh = el.stage.clientHeight, top = el.hud.offsetHeight, bot = (S.mode === 'P' || vh < 560) ? el.dock.offsetHeight : 0;   // short landscape phones: keep the floor clear of the basket bar
  const band = F.safe[1] - F.safe[0], s = Math.min(vw / F.w, (vh - top - bot) / band);
  if (s !== S.scale) { S.scale = s; layHots(); }
  let z = s, tx = (vw - F.w * s) / 2, ty = top + (vh - top - bot - band * s) / 2 - F.safe[0] * s;
  if (zoomOn) { const b = spotBox(zoomOn), bx = b[0] + b[2] / 2, by = b[1] + b[3] / 2; z = s * 1.75; tx = vw / 2 - bx * z; ty = vh / 2 - by * z; }
  if (snap) { el.cam.style.transition = 'none'; }
  el.cam.classList.toggle('zoom', !!zoomOn);
  el.cam.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z.toFixed(4)})`;
  el.cam.style.setProperty('--inv', (1 / z).toFixed(4));
  if (snap) { void el.cam.offsetWidth; el.cam.style.transition = ''; }
  document.documentElement.style.setProperty('--hud-h', top + 'px'); document.documentElement.style.setProperty('--dock-h', el.dock.offsetHeight + 'px');
  if (!zoomOn) { camAt = { tx, z }; clampTags(); }
}
/* Name tags near the edge of the window are slid back inside it, and tags that would sit on top of each other are moved apart. */
function clampTags() {
  if (zoomOn || !S.mode) return;
  const vw = el.stage.clientWidth, { tx, z } = camAt, touch = matchMedia('(hover: none)').matches, placed = [];
  $$(`.view[data-view="${S.view}"] .hot`, el.cam).forEach((b) => {
    const s = SPOTS.find((x) => x.id === b.dataset.id), box = spotBox(s), tag = $('.tag', b), w = tag.offsetWidth, h = tag.offsetHeight, c = tx + (box[0] + box[2] / 2) * z;
    const dx = c - w / 2 < 6 ? 6 - (c - w / 2) : c + w / 2 > vw - 6 ? vw - 6 - (c + w / 2) : 0;
    tag.style.setProperty('--dx', (dx / z).toFixed(1) + 'px'); tag.style.setProperty('--dy', '0px');
    if (s.kind === 'extra' || (s.kind === 'key' && !touch)) return;   // these only show their name on hover or focus
    const me = { x: c + dx, y: (box[1] + box[3] - 0.1 * h) * z, w, h, y0: 0 }; me.y0 = me.y;
    for (let i = 0; i < placed.length; i++) { const o = placed[i]; if (Math.abs(me.x - o.x) < (me.w + o.w) / 2 + 4 && Math.abs(me.y - o.y) < (me.h + o.h) / 2 + 3) { me.y = o.y + (me.h + o.h) / 2 + 3.5; i = -1;   // a little past the limit, or rounding could keep it overlapping for ever
    } }
    placed.push(me); tag.style.setProperty('--dy', ((me.y - me.y0) / z).toFixed(1) + 'px');
  });
}
function fit() {
  const vw = el.stage.clientWidth, vh = el.stage.clientHeight, mode = vw / vh < 0.95 ? 'P' : 'L';
  if (mode !== S.mode) { S.mode = mode; buildWorld(); } else place(true);
}
function paintWhere() {
  const last = VIEWS.length - 1, B = el.goBack, Fw = el.goFwd;
  $('b', el.where).textContent = VIEWS[S.view].name;
  $$('.pips i', el.where).forEach((p, i) => { p.dataset.on = i === S.view; });
  el.roomH.textContent = `${ROOM_NAME}. ${VIEWS[S.view].name}`;
  B.disabled = S.view === 0; Fw.disabled = S.view === last;
  if (S.view > 0) { B.setAttribute('aria-label', `Step back to the ${VIEWS[S.view - 1].name.toLowerCase()}`); $('span', B).textContent = VIEWS[S.view - 1].name; }
  if (S.view < last) { Fw.setAttribute('aria-label', `Step forward to the ${VIEWS[S.view + 1].name.toLowerCase()}`); $('span', Fw).textContent = VIEWS[S.view + 1].name; }
}
function nudge(id, focus) {
  const b = $(`.hot[data-id="${id}"]`, el.cam); if (!b) return;
  b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); if (focus) b.focus({ preventScroll: true });
}
function go(v, quiet) {
  v = Math.max(0, Math.min(VIEWS.length - 1, v)); if (v === S.view) return false;
  if (v === 2 && !has('coldopen')) {   // the cold room door stays shut until the key card is used
    sound.play('locked'); toast('The cold room door is locked. The reader beside it wants a staff key card.');
    if (S.view === 1) nudge('colddoor'); return false;
  }
  const a = document.activeElement, inRoom = a && a.closest && (a.closest('#cam') || a.closest('#nav'));
  S.view = v; paintViews(); paintRoom(); paintWhere(); place(); sound.play('step');
  if (inRoom && (a.disabled || a.closest('#cam'))) el.roomH.focus({ preventScroll: true });   // the thing that had focus is behind you now
  if (!quiet) say(`${VIEWS[v].name}. You can see ${VIEWS[v].hint}.`);
  return true;
}
/* Point the student at one object: step to its place, then pulse and focus it. */
function pointAt(id) {
  const s = SPOTS.find((x) => x.id === id); if (!s || !spotBox(s)) return;
  const moved = go(s.view, true); if (S.view !== s.view) return;
  setTimeout(() => nudge(id, true), moved && !still() ? 800 : 0);
}
function wireStage() {
  el.stage.addEventListener('pointermove', look);
  el.cam.addEventListener('click', (e) => { const b = e.target.closest('.hot'); if (b) tapSpot(b.dataset.id, b); });
  el.goBack.addEventListener('click', () => go(S.view - 1)); el.goFwd.addEventListener('click', () => go(S.view + 1));
}
/* A little depth: with a mouse, the layers drift apart as the pointer moves. */
function look(e) {
  if (e.pointerType !== 'mouse' || still() || S.cu) return;
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  el.cam.style.setProperty('--lx', x.toFixed(3)); el.cam.style.setProperty('--ly', y.toFixed(3));
}

/* ---------------------------------------------------------------------------
   HUD, BASKET, CLOCK
   --------------------------------------------------------------------------- */
function paintHud(newType) {
  const d = ORDER.map((t) => S.P[t].digit);
  el.digits.innerHTML = d.map((v, i) => `<span class="digit" data-on="${v != null}"${ORDER[i] === newType ? ' data-new="true"' : ''}>${v ?? '?'}</span>`).join('');
  el.digits.setAttribute('aria-label', 'Exit code: ' + d.map((v) => v ?? 'blank').join(', '));
  el.btnList.dataset.ready = has('ready');
}
function paintClock() {
  el.clock.textContent = mmss(Math.max(0, S.left));
  el.clock.dataset.low = S.left <= 60 && S.left > 0;
  el.clock.setAttribute('aria-label', S.left >= 60 ? `${Math.ceil(S.left / 60)} minutes left` : `${S.left} seconds left`);
  el.game.style.setProperty('--late', Math.min(4, Math.floor(5 * (1 - S.left / S.total))));   // the corridor lights outside go out one by one
}
function paintBag(newItem) {
  const slots = Math.max(4, S.bag.length);
  $('ul', el.bag).innerHTML = Array.from({ length: slots }, (_, i) => { const it = S.bag[i]; return it ? `<li><button type="button" class="slot" data-item="${it}" aria-label="${esc(ITEMS[it].name)}"${it === newItem ? ' data-new="true"' : ''}>${ICON[it]}</button></li>` : '<li class="slot" aria-hidden="true"></li>'; }).join('');
  $('.sr', el.bag).textContent = S.bag.length ? `Your basket has ${S.bag.length} ${S.bag.length === 1 ? 'thing' : 'things'}.` : 'Your basket is empty.';
}
function take(item) { S.bag.push(item); paintBag(item); sound.play('pickup'); say(`${ITEMS[item].name} added to your basket.`); }
function drop(item) { S.bag = S.bag.filter((i) => i !== item); paintBag(); }
let ticker;
function startClock() {
  clearInterval(ticker);
  ticker = setInterval(() => {
    if (!S.running) return;
    const was = S.left; S.left = Math.ceil((S.endsAt - Date.now()) / 1000);   // from the time of day, so a sleeping tab cannot slow the clock
    if (S.left === was) return;
    paintClock();
    if (S.left <= 0) { finish(false); return; }
    const past = [60, 300].find((m) => was > m && S.left <= m);
    if (past) { sound.play('warn'); say(past === 300 ? '5 minutes left' : '1 minute left'); } else if (S.left <= 10) sound.play('tick');
  }, 250);
}

/* ---------------------------------------------------------------------------
   TAPPING THINGS IN THE ROOM
   Doorways step through, puzzles and key objects open a close-up, and the
   rest answer on the spot with a line, a small movement and a sound.
   --------------------------------------------------------------------------- */
function tapSpot(id, btn) {
  S.seen.add(id); btn.dataset.seen = 'true';
  const s = SPOTS.find((x) => x.id === id);
  if (POKE[id]) return POKE[id]();
  if (s.kind === 'way' && !(id === 'colddoor' && !has('coldopen'))) return go(s.to);
  sound.play({ conveyor: 'order', printer: 'pairs', cylinder: 'dose', rack: 'select', bags: 'mc', gate: 'door' }[id] || 'zoom');
  openCu(id, btn);
}
/* Play a sprite's little animation again from the start. */
function wiggle(sprite) { const g = $('.sp-' + sprite, el.cam); if (!g) return; g.classList.remove('go'); void g.getBBox(); g.classList.add('go'); }
/* The next line for a thing that says something new each time, then repeats its last line. */
function nextLine(id, lines) { const n = S.pokes[id] || 0; S.pokes[id] = n + 1; return lines[Math.min(n, lines.length - 1)]; }
const POKE = {
  chairs() { wiggle('chairs'); sound.play('mc'); toast(nextLine('chairs', ['A magazine waits on the middle chair. The cover story is 40 ways to fold a paper bag.', 'You turn a page. The crossword is already done, in pen. Bold.', 'The chairs are as comfortable as they look. Which is not very.'])); },
  ticket() {
    if (has('ticket')) return toast(has('served') ? 'One ticket is plenty. You have been served.' : 'You already have a ticket. You are number 87. Maybe the bell on the counter will help.');
    flag('ticket'); wiggle('ticket'); sound.play('ticket'); toast('The machine prints a ticket. You are number 87. The sign says: now serving 12.');
  },
  bell() {
    wiggle('bell'); sound.play('bell');
    if (has('ticket') && !has('served')) { flag('served'); discover('served'); return toast('Surprise found: now serving. Ding. The sign jumps to 87. That is you. Nobody comes, but it feels good.'); }
    toast(has('served') ? 'Ding. Still number 87. Still you.' : 'Ding. The sign still says: now serving 12. Maybe you need a ticket first.');
  },
  tube() { wiggle('tube'); sound.play('whoosh'); toast((discover('tube') ? 'Surprise found: tube mail. ' : '') + nextLine('tube', ['You press Send. The capsule shoots up the pipe, and comes back with a note: Thanks, from Ward 4.', 'Whoosh. This time the note says: Please stop.', 'Whoosh. The capsule comes back empty. Fair enough.'])); },
  phone() {
    const on = !has('hold'); flag('hold', on); wiggle('phone');
    if (on) { sound.play('hold'); toast((discover('hold') ? 'Surprise found: hold music. ' : '') + 'You lift the handset. A voice says your call is important. Then the hold music starts, and it is quite catchy.'); }
    else { sound.play('click'); toast('You hang up. The tune stays in your head.'); }
  },
  mortar() { wiggle('mortar'); sound.play('grind'); toast((discover('grind') ? 'Surprise found: old school. ' : '') + nextLine('mortar', ['You give the pestle a turn. The bowl smells faintly of peppermint.', 'Grind, grind. Very satisfying.'])); },
  thermo() { wiggle('thermo'); sound.play('tap'); toast(nextLine('thermo', ['The needle sits deep in the blue. Cold, and staying cold.', 'You tap the glass. The needle wobbles and settles back in the blue.'])); },
  jacket() { sound.play('mc'); toast(nextLine('jacket', ['Somebody left a very puffy jacket on the hook. You borrow its warmth for a moment.', 'Still puffy. Still warm.'])); },
  penguin() { wiggle('penguin'); sound.play('squeak'); toast((discover('penguin') ? 'Surprise found: cool customer. ' : '') + nextLine('penguin', ['A toy penguin in a scarf guards the top shelf. It wobbles hello.', 'The penguin wobbles again. It likes it in here.'])); },
  cupboard() { wiggle('cupboard'); sound.play('locked'); toast('This cupboard is locked, and it stays locked. Nothing for tonight is in there.'); },
};
/* ---------------------------------------------------------------------------
   CLOSE-UPS
   Each one has: title, kicker (small label), body() that returns its HTML,
   act(name, arg, button) for the things in it, and use[item]() for basket items
   that work here. body() is drawn again after every change.
   --------------------------------------------------------------------------- */
let cuOpener = null;
function openCu(id, opener) {
  const def = CU[id]; S.cu = id; cuOpener = opener || null;
  zoomOn = SPOTS.find((s) => s.id === id) || null; el.stage.inert = true; el.nav.inert = true; place();
  el.toast.innerHTML = ''; el.cuWrap.hidden = false;
  el.cuWrap.innerHTML = `<section class="cu" role="dialog" aria-labelledby="cu-h" data-cu="${id}"><div class="cu-top"><div><p class="kicker"></p><h2 id="cu-h" tabindex="-1">${esc(def.title)}</h2></div><button type="button" class="btn btn-night btn-small" data-act="back">Back to the room</button></div><div class="cu-main"></div></section>`;
  drawCu(); $('#cu-h').focus({ preventScroll: true });
  if (def.open) def.open();
}
function drawCu(just) {
  const def = CU[S.cu]; if (!def) return;
  const box = $('.cu', el.cuWrap), main = $('.cu-main', box), keep = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.k : null;
  $('.kicker', box).textContent = typeof def.kicker === 'function' ? def.kicker() : def.kicker || 'Close-up';
  box.dataset.skin = def.skin || 'device';
  main.innerHTML = def.body(just || '');
  if (keep) { const again = $(`[data-k="${keep}"]`, main); if (again && !again.disabled) { again.focus({ preventScroll: true }); if (again.matches('input')) again.setSelectionRange(99, 99); } else $('#cu-h').focus({ preventScroll: true }); }
}
function closeCu(silent) {
  if (!S.cu) return;
  if (vault) { vault.destroy(); vault = null; }
  S.cu = null; zoomOn = null; el.cuWrap.hidden = true; el.cuWrap.innerHTML = ''; el.stage.inert = false; el.nav.inert = false; place(); paintRoom();
  if (!silent) sound.play('close');
  const back = cuOpener && cuOpener.isConnected ? cuOpener : el.roomH; cuOpener = null;
  back.focus({ preventScroll: true });
}
el.cuWrap.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
  if (b.dataset.act === 'back') return closeCu();
  if (b.dataset.act === 'done') { closeCu(); if (has('ready')) pointAt('gate'); return; }
  if (b.dataset.act === 'use') return useItem(b.dataset.arg);
  if (b.dataset.act === 'hint') return useHint(b.dataset.arg);
  if (b.dataset.act === 'nextq') { const t = b.dataset.arg; quiz.next(S, t); drawCu(); $('#cu-h').focus({ preventScroll: true }); return say('Next question. ' + QUESTIONS[t].prompt); }
  CU[S.cu].act(b.dataset.act, b.dataset.arg, e.detail > 0);   // the last argument: true for a mouse or touch press
});
el.cuWrap.addEventListener('input', (e) => { const def = CU[S.cu]; if (def && def.input) def.input(e.target); });
el.cuWrap.addEventListener('submit', (e) => { e.preventDefault(); const def = CU[S.cu]; if (def && def.submit) def.submit(); });
function setSay(text, speak) { S.says[S.cu] = text; if (speak !== false) say(text); }
const sayBox = (text, extra) => `<div class="cu-say"><p>${esc(text)}</p>${extra || ''}</div>`;
const useBtn = (item, label) => `<button type="button" class="btn btn-lamp" data-act="use" data-arg="${item}" data-k="use-${item}">${label}</button>`;
/* A picture with tappable parts. ar is its shape, as "width/height", so the parts stay on the drawing at any size. */
const pic = (svg, ar, zones) => `<div class="pic" style="--ar:${ar}">${svg}${zones || ''}</div>`;
const nameOf = (list, id) => list.find((i) => i[0] === id)[1];
const zone = (act, label, box, done, arg) => `<button type="button" class="zone" data-act="${act}"${arg ? ` data-arg="${arg}"` : ''} data-k="z-${act}${arg || ''}" aria-label="${esc(label)}" data-done="${!!done}" style="left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%"></button>`;

/* The parts every puzzle shares: hint, feedback, and the buttons under it. */
function puzzleFoot(type, checkLabel) {
  const p = S.P[type], q = QUESTIONS[type]; let h = '';
  if (p.hint && !p.done && q.hint) h += `<p class="hintbox"><strong>Hint.</strong> ${esc(q.hint)}</p>`;
  if (p.fb) {
    const kind = p.fb.kind, icon = kind === 'ok' ? 'M8 14.5l4.5 4.5L20.5 10' : kind === 'empty' ? 'M14 8v7M14 19.5v.1' : 'M9.5 9.5l9 9M18.5 9.5l-9 9';
    const title = { ok: q.find ? 'Bag found' : p.more ? 'Correct' : 'Correct. A label prints', no: 'Not yet', out: 'Here\u2019s the answer', empty: 'Almost there' }[kind];
    h += `<div class="fb" data-kind="${kind}" id="fb" tabindex="-1"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="${icon}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>${title}</b><p>${esc(p.fb.text)}</p>${quiz.extra(p)}</div>${p.done && !p.more ? `<div class="piece"><span class="digit" data-on="true">${p.digit}</span>Code piece</div>` : ''}</div>`;
  }
  if (p.done && p.more) h += `<button type="button" class="btn btn-lamp" data-act="nextq" data-arg="${type}" data-k="nextq">Next question</button>`;
  else if (p.done) h += `<button type="button" class="btn btn-lamp" data-act="done" data-k="done">${has('ready') ? 'Go to the security gate' : q.find ? 'Take the number and keep looking' : 'Take the label and keep looking'}</button>`;
  else h += `<div class="row">${!q.hint || !HINTS ? '' : `<button type="button" class="btn btn-night" data-act="hint" data-arg="${type}" data-k="hint"${p.hint || !S.hintsLeft ? ' disabled' : ''}>${p.hint ? 'Hint shown' : S.hintsLeft ? `Use a hint (${S.hintsLeft} left)` : 'No hints left'}</button>`}<button type="button" class="btn btn-lamp" data-act="check" data-k="check"${p.busy ? ' aria-disabled="true"' : ''}>${p.busy ? 'Checking\u2026' : q.free ? 'Take the number' : checkLabel || 'Check my answer'}</button></div>`;
  return h;
}
function useHint(type) { const p = S.P[type]; if (p.hint || !S.hintsLeft) return; p.hint = true; S.hintsLeft--; S.hintsUsed++; sound.play('hint'); drawCu(); say('Hint. ' + QUESTIONS[type].hint); }
function notReady(type, text) { S.P[type].fb = { kind: 'empty', text }; drawCu(); say('Almost there. ' + text); }
async function submit(type, answer) {
  const p = S.P[type]; if (p.busy || p.done) return;
  p.busy = true; quiz.before(S, type, answer); drawCu();
  let r; try { r = await checkAnswer(QUESTIONS[type].id, answer); } catch (e) { p.busy = false; return notReady(type, 'We could not check your answer. Check your connection and try again.'); }
  p.busy = false; if (S.ended) return;
  quiz.after(S, type, r);
  if (r.result === 'no') { p.wrong++; p.fb = { kind: 'no', text: `${r.message} ${r.triesLeft} ${r.triesLeft === 1 ? 'try' : 'tries'} left.` }; sound.play('no'); }
  else {
    p.done = true; p.digit = r.digit; p.key = r.answer;
    if (r.result === 'ok') { p.fb = { kind: 'ok', text: quiz.explain(true, r.explanation) }; sound.play('ok'); }
    else { p.wrong++; p.out = true; p.fb = { kind: 'out', text: `${quiz.explain(false, r.explanation)} You can review this one at the end.` }; sound.play('no'); }
    p.expl = r.explanation; p.more = !!r.more; if (!p.more) S.flags.add(type);
    if (solved() === ORDER.length) { S.flags.add('ready'); sound.play('ready'); }
    paintHud(p.more ? null : type); paintRoom();
  }
  if (S.cu) { drawCu(); const fb = $('#fb'); if (fb) fb.focus({ preventScroll: true }); if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest' }); }
  const title = { ok: QUESTIONS[type].find ? 'Bag found.' : 'Correct. A label prints.', no: 'Not yet.', out: 'Here\u2019s the answer.' }[p.fb.kind];
  say(`${title} ${p.fb.text} ${quiz.spoken(p)}${isDone(type) ? ` Code number ${p.digit} found. ${solved()} of 5.${has('ready') ? ' You have every number. Go to the security gate.' : ''}` : ''}`);
}


let vault = null;
/* The clock waits while the code is checked, and stops for good when it is right. */
async function tryExit(code) {
  S.running = false; let ok = false;
  try { ok = await checkExitCode(code); } finally { if (!ok && !S.ended) S.running = true; }
  return ok;
}
/* What is on each shelf bay. The top shelf can only be reached with the ladder. */
const BAY = [
  { intro: 'Bay A has a pink band. Boxes, bottles and tubs stand in tidy rows with their labels to the front.', mid: 'Boxes, bottles and tubs, all facing the front. Somebody loves this shelf.', low: 'The heavy tubs live down here. Nothing you need.',
    topName: () => has('cardtaken') ? 'Top shelf, two boxes' : 'Top shelf, something orange is tucked behind the boxes', topDone: () => has('cardtaken'),
    top() { if (has('cardtaken')) return setSay('Only two boxes are left up here.'); flag('cardtaken'); take('keycard'); setSay('A staff key card on an orange lanyard was tucked behind the boxes. You put it in your basket.'); } },
  { intro: 'Bay B has a cream band. The ladder started the night here.', mid: 'Rows of little boxes. The jar of jelly beans says staff only. It says so twice.', low: 'Spare paper bags, in three sizes.',
    topName: () => 'Top shelf, a tin, a box and a small trophy', topDone: () => true,
    top() { setSay('A biscuit tin, a pink box and a small trophy. The trophy says: Tidiest shelf. The tin is empty, and the note inside says sorry.'); } },
  { intro: 'Bay C has an orange band. The big stock bottles are kept up high.', mid: 'More stock, lined up like a choir.', low: 'Refill packs and a box of spare caps.',
    topName: () => has('bottletaken') ? 'Top shelf, two boxes' : 'Top shelf, a big stock bottle', topDone: () => has('bottletaken'),
    top() { if (has('bottletaken')) return setSay('The stock bottle is gone. Two boxes are left.'); flag('bottletaken'); take('bottle'); setSay('You lift down the big stock bottle and put it in your basket.'); } },
];
const bayCu = (k) => ({
  title: `Shelf bay ${'ABC'[k]}`, kicker: 'Look closer',
  body() {
    const here = S.ladder === k, B = BAY[k];
    return `<div class="cu-body">${pic(bayPic(k, here), '400/330', zone('top', B.topName() + (here ? '' : '. Out of reach'), [3, 13, 94, 30], B.topDone()) + zone('mid', 'Middle shelf', [3, 44, 94, 28], true) + zone('low', 'Bottom shelf', [3, 73, 94, 27], true))}
<div class="cu-side">${sayBox(S.says[S.cu] || B.intro, here ? '' : '<button type="button" class="btn btn-lamp" data-act="roll" data-k="roll">Roll the ladder to this bay</button>')}<p class="tip">${here ? 'The ladder is here, so you can reach the top shelf.' : `The ladder is at bay ${'ABC'[S.ladder]}. The top shelf is too high without it.`}</p></div></div>`;
  },
  act(a) {
    const B = BAY[k];
    if (a === 'roll') { S.ladder = k; el.game.style.setProperty('--lad', k); sound.play('roll'); setSay(`The ladder rolls along its rail and stops at bay ${'ABC'[k]}.`); }
    if (a === 'top') { if (S.ladder === k) B.top(); else { sound.play('locked'); setSay(`The top shelf is too high to reach. The ladder is over at bay ${'ABC'[S.ladder]}.`); } }
    if (a === 'mid') setSay(B.mid);
    if (a === 'low') setSay(B.low);
    drawCu(); paintRoom();
    if (a === 'roll') { const top = $('[data-k="z-top"]', el.cuWrap); if (top) top.focus({ preventScroll: true }); }   // the button is gone now: move on to what the ladder is for
  },
});

const CU = {
  /* --- Shop front --- */
  conveyor: {
    title: 'Counter belt', kicker: () => QUESTIONS.order.kind,
    body() {
      const p = S.P.order, q = QUESTIONS.order, chosen = p.done ? p.key : p.ans, n = q.items.length;
      const col = (id) => TOTE[q.items.findIndex((i) => i[0] === id) % TOTE.length];
      const totes = q.items.map(([id, t]) => { const k = chosen.indexOf(id) + 1; return `<button type="button" class="tote" style="--c:${col(id)}" data-act="pick" data-arg="${id}" data-k="tote-${id}" aria-pressed="${k > 0}" aria-label="${esc(t)}${k ? `, number ${k} on the belt` : ', not on the belt yet'}"${p.done ? ' disabled' : ''}>${k ? `<i>${k}</i>` : ''}<span>${esc(t)}</span></button>`; }).join('');
      const seq = Array.from({ length: n }, (_, i) => { const id = chosen[i]; return `<li data-on="${!!id}"${id ? ` style="--c:${col(id)}"` : ''}${p.done ? ' data-res="ok"' : ''}><span>${i + 1}</span><span>${id ? esc(nameOf(q.items, id)) : 'Empty'}</span>${id && !p.done ? `<button type="button" class="mini" data-act="up" data-arg="${i}" data-k="up-${id}" aria-label="Move ${esc(nameOf(q.items, id))} earlier"${i === 0 ? ' disabled' : ''}>${ICON.up}</button><button type="button" class="mini" data-act="down" data-arg="${i}" data-k="down-${id}" aria-label="Move ${esc(nameOf(q.items, id))} later"${i >= chosen.length - 1 ? ' disabled' : ''}>${ICON.down}</button>` : ''}</li>`; }).join('');
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="beltbox"><div class="totes">${totes}</div><ol class="seq" aria-label="The belt, first to last">${seq}</ol></div>
<div class="cu-side"><p class="tip">${p.done ? 'This is the right order.' : 'Send the totes down the belt in the right order. Tap each one in turn. Tap a tote again to take it off, or use the arrows on the belt to swap two.'}</p>${puzzleFoot('order', 'Check my order')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.order, q = QUESTIONS.order;
      if (a === 'pick') { const i = p.ans.indexOf(arg); if (i >= 0) { p.ans.splice(i, 1); say(`${nameOf(q.items, arg)} taken off the belt.`); } else { p.ans.push(arg); say(`${nameOf(q.items, arg)} is number ${p.ans.length}.`); } sound.play('move'); }
      if (a === 'up' || a === 'down') { const i = +arg, j = a === 'up' ? i - 1 : i + 1; if (j < 0 || j >= p.ans.length) return; [p.ans[i], p.ans[j]] = [p.ans[j], p.ans[i]]; sound.play('move'); say(`${nameOf(q.items, p.ans[j])} is now number ${j + 1}.`); }
      if (a === 'check') { if (p.ans.length < q.items.length) return notReady('order', 'Put every tote on the belt first.'); return submit('order', [...p.ans]); }
      if (p.fb && p.fb.kind !== 'ok') p.fb = null;
      drawCu();
    },
  },
  bags: {
    title: 'Pick-up shelf', kicker: () => QUESTIONS.mc.kind,
    body() {
      const p = S.P.mc, digits = ORDER.map((t) => S.P[t].digit);
      const zones = ORDER.map((t, i) => zone('bag', i === 4 && !has('bag5') ? 'An empty place for bag 5' : `Bag ${i + 1}, ${digits[i] ? `number ${digits[i]}` : 'no number yet'}`, [3 + i * 19, 22, 18, 64], true, String(i))).join('');
      const side = p.done ? puzzleFoot('mc')
        : has('bag5') ? `<button type="button" class="btn btn-lamp" data-act="check" data-k="check"${p.busy ? ' aria-disabled="true"' : ''}>${p.busy ? 'Reading\u2026' : 'Read the label on bag 5'}</button>`
          : sayBox(S.says.bags || 'Tonight\u2019s prescription bags wait here for their labels. There should be five. The last place is empty, and it has a snowflake on it.', inBag('bag5') ? useBtn('bag5', 'Put the bag on the shelf') : '');
      return `<div class="cu-body">${pic(bagsPic(digits, has('bag5')), '400/230', zones)}<div class="cu-side">${side}<p class="tip">Each puzzle you solve prints a label with one number on it. The numbers read from left to right.</p></div></div>`;
    },
    act(a, arg) {
      if (a === 'check') return submit('mc', 'bag');   // only needed if the first try could not reach the server
      const i = +arg, d = S.P[ORDER[i]].digit, from = SPOTS.find((s) => s.q === ORDER[i]);
      if (i === 4) setSay(has('bag5') ? `Bag 5 is back in its place${d ? `, and its label says ${d}` : ''}.` : 'This place is for bag 5. Its tag says: Keep cold. So where do the cold things live?');
      else setSay(d ? `Bag ${i + 1} has its label. The number is ${d}.` : `Bag ${i + 1} has no label yet. Its label will come from the ${from.name.toLowerCase()}.`);
      drawCu();
    },
    use: { bag5() { if (has('bag5')) return false; drop('bag5'); flag('bag5'); sound.play('mc'); drawCu(); $('#cu-h').focus({ preventScroll: true }); say('You set the missing bag in its place on the shelf.'); submit('mc', 'bag'); return true; } },
  },
  till: {
    title: 'Till', kicker: 'Look closer',
    body() {
      const open = has('tillopen');
      return `<div class="cu-body">${pic(PIC.till, '400/290', zone('screen', 'Till display', [37, 4, 39, 23], true) + zone('nosale', 'No Sale key', [63, 33, 20, 28], open) + (open ? zone('drawer', has('scissors') ? 'Till drawer, coins and a button' : 'Till drawer, something useful is inside', [10, 69, 84, 28], has('scissors')) : ''))}
<div class="cu-side">${sayBox(S.says.till || 'An old till with chunky keys. One big orange key says No Sale.')}<p class="tip">${open ? (has('scissors') ? 'The drawer is open.' : 'Tap the drawer to look inside.') : 'Tap a part of the till.'}</p></div></div>`;
    },
    act(a) {
      if (a === 'nosale') { if (has('tillopen')) setSay('The drawer is already open. No sale, again.'); else { flag('tillopen'); sound.play('kaching'); setSay((discover('kaching') ? 'Surprise found: ka-ching. ' : '') + 'Ka-ching. The drawer springs open. Inside are three coins, a button and a pair of scissors.'); } }
      if (a === 'drawer') { if (has('scissors')) setSay('Three coins and one lonely button. You leave them.'); else { flag('scissors'); take('scissors'); setSay('You take the scissors. The coins and the button can stay.'); } }
      if (a === 'screen') setSay(has('tillopen') ? 'The display says: No sale.' : 'The display says 0.00. A quiet night.');
      drawCu(); paintRoom();
    },
  },
  gate: {
    title: 'Security gate', kicker: 'The way out',
    body() { return '<div class="cu-body one"><div id="vault"></div></div>'; },
    open() {
      const top = $('.cu-top', el.cuWrap); top.hidden = true;           // the keypad has its own heading and Back button
      $('.cu', el.cuWrap).setAttribute('aria-label', 'Security gate keypad'); $('.cu', el.cuWrap).removeAttribute('aria-labelledby');
      vault = mountVault($('#vault'), {
        digits: ORDER.map((t) => S.P[t].digit), motion: S.motion, thing: 'gate', onBack: () => closeCu(),
        sound: (n) => sound.play({ key: 'key', del: 'del', no: 'no', unlock: 'vunlock', open: 'vopen' }[n]),
        onSubmit: tryExit, onOpen: () => finish(true),
      });
    },
    act() {},
  },
  /* --- Dispensary --- */
  colddoor: {
    title: 'Cold room door', kicker: 'Look closer',
    body() {
      const open = has('coldopen');
      const extra = open ? '<button type="button" class="btn btn-lamp" data-act="enter" data-k="use-keycard">Step into the cold room</button>' : inBag('keycard') ? useBtn('keycard', 'Tap the key card on the reader') : '';
      return `<div class="cu-body">${pic(PIC.reader, '400/290', zone('port', 'Porthole in the door', [0, 12, 27, 44], true) + zone('reader', open ? 'Card reader, green light' : 'Card reader, red light', [47, 14, 30, 70], open) + zone('note', 'Sticky note', [78, 22, 21, 32], has('note')))}
<div class="cu-side">${sayBox(S.says.colddoor || 'A heavy door with a frosty porthole. The card reader beside it shows a red light, and somebody has stuck a note next to it.', extra)}</div></div>`;
    },
    act(a) {
      if (a === 'enter') { closeCu(true); go(2); return; }
      if (a === 'port') setSay('Through the frost you can see a tall fridge and a wire rack. It looks very cold in there.');
      if (a === 'reader') { if (has('coldopen')) setSay('The light is green. The door is unlocked.'); else if (inBag('keycard')) return this.use.keycard(); else { sound.play('locked'); setSay('The reader gives a sad double beep. It wants a staff key card.'); } }
      if (a === 'note') { flag('note'); setSay('The note says: Spare card is on the top shelf of bay A. Do not tell anyone.'); }
      drawCu();
    },
    use: { keycard() { if (has('coldopen')) return false; drop('keycard'); flag('coldopen'); sound.play('beep'); setSay('Beep. The light turns green and the heavy door clicks open. You hang the card on the hook beside it.'); drawCu(); paintRoom(); return true; } },
  },
  bayA: bayCu(0), bayB: bayCu(1), bayC: bayCu(2),
  printer: {
    title: 'Label printer', kicker: () => has('unjam') ? QUESTIONS.pairs.kind : 'Look closer',
    body() {
      const p = S.P.pairs, q = QUESTIONS.pairs, lid = has('lid');
      if (!has('unjam')) return `<div class="cu-body">${pic(PIC.printer, '400/290', zone('lid', lid ? 'Printer lid, open' : 'Printer lid, closed', lid ? [16, 0, 68, 18] : [17, 20, 66, 21], lid) + (lid ? zone('jam', 'A crumpled label, wound around the roller', [40, 18, 30, 23], false) : '') + zone('light', 'Warning light, red', [66, 33, 18, 22], true))}
<div class="cu-side">${sayBox(S.says.printer || 'The label printer shows a red light, and nothing is coming out. Something is stuck inside.')}<p class="tip">${lid ? 'Tap the stuck label to pull it out.' : 'Tap the lid to open it.'}</p></div></div>`;
      const pair = p.done ? p.key : p.ans;
      const rows = q.left.map(([id, t]) => `<button type="button" class="jar" data-act="jar" data-arg="${id}" data-k="jar-${id}" aria-pressed="${p.sel === id}" data-set="${!!pair[id]}"${p.done ? ' disabled' : ''}><span>${esc(t)}</span><span>${pair[id] ? esc(nameOf(q.right, pair[id])) : 'No label yet'}</span></button>`).join('');
      const chips = p.done ? '' : `<div class="printout"><p>Fresh from the printer</p><div class="chips" role="group" aria-label="Labels to stick on">${q.right.map(([id, t]) => { const used = Object.values(p.ans).includes(id); return `<button type="button" class="chip" data-act="label" data-arg="${id}" data-k="r-${id}" data-used="${used}" aria-label="${esc(t)}${used ? ', already stuck on' : ''}">${esc(t)}</button>`; }).join('')}</div></div>`;
      const tip = p.done ? '' : p.sel ? `Now tap the label for ${nameOf(q.left, p.sel)}.` : 'Tap a jar, then tap the label that belongs on it.';
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="labelbox"><div class="jars">${rows}</div>${chips}</div>
<div class="cu-side">${tip ? `<p class="tip">${esc(tip)}</p>` : ''}${puzzleFoot('pairs')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.pairs, q = QUESTIONS.pairs;
      if (a === 'lid') { const on = !has('lid'); flag('lid', on); sound.play('click'); setSay(on ? 'The lid lifts. A crumpled label is wound around the roller.' : 'You close the lid. The light stays red.'); return drawCu(); }
      if (a === 'light') { setSay('A steady red light. That means a paper jam.'); return drawCu(); }
      if (a === 'jam') { flag('unjam'); sound.play('unjam'); sound.play('pairs'); drawCu(); $('#cu-h').focus({ preventScroll: true }); say('You pull the crumpled label free. The light turns green, the printer hums, and fresh labels roll out. ' + q.prompt); paintRoom(); return; }
      if (a === 'jar') { p.sel = p.sel === arg ? null : arg; sound.play('tap'); }
      if (a === 'label') {
        const l = p.sel || (q.left.find(([id]) => !p.ans[id]) || [])[0]; if (!l) return;
        Object.keys(p.ans).forEach((k) => { if (p.ans[k] === arg) delete p.ans[k]; });
        p.ans[l] = arg; sound.play('match'); say(`${nameOf(q.left, l)} labelled ${nameOf(q.right, arg)}.`);
        p.sel = (q.left.find(([id]) => !p.ans[id]) || [null])[0];
      }
      if (a === 'check') { if (Object.keys(p.ans).length < q.left.length) return notReady('pairs', 'Put a label on every jar first.'); p.sel = null; return submit('pairs', { ...p.ans }); }
      if (p.fb && p.fb.kind !== 'ok') p.fb = null;
      drawCu();
    },
  },
  cylinder: {
    title: 'Measuring cylinder', kicker: () => has('stock') ? QUESTIONS.dose.kind : 'Look closer',
    /* How full the cylinder is drawn. The scale grows to fit the number, so it never gives the answer away. */
    level() { const p = S.P.dose, v = Math.max(0, parseFloat(p.done ? p.key : p.ans) || 0), max = [20, 50, 100, 200, 500, 1000, 2000, 5000].find((m) => m >= v) || v; return cylinderPic(v / max, [1, 2, 3, 4].map((i) => max * i / 4)); },
    body() {
      const p = S.P.dose, q = QUESTIONS.dose, unit = esc(q.unit);
      if (!has('stock')) return `<div class="cu-body">${pic(PIC.bench, '400/290', zone('glass', 'Measuring cylinder, empty', [16, 7, 26, 80], true) + zone('spot', 'An empty place marked Stock', [49, 41, 26, 42], true) + zone('slip', 'Order slip', [75, 13, 23, 48], has('slip')))}
<div class="cu-side">${sayBox(S.says.cylinder || 'A clean measuring cylinder stands on the workbench, next to an empty place marked Stock. An order slip is clipped beside it.', inBag('bottle') ? useBtn('bottle', 'Put the stock bottle on the bench') : '')}</div></div>`;
      const step = (s) => `<button type="button" class="key" data-act="pour" data-arg="${s}" data-k="pour${s}" aria-label="${s > 0 ? `Pour in ${s} ${unit} more` : `Pour ${-s} ${unit} back`}">${s > 0 ? '+' : '\u2212'}${Math.abs(s)}</button>`;
      const pour = p.done ? '' : `<div class="keys" role="group" aria-label="Pour">${[0.1, 1, 10, -0.1, -1, -10].map(step).join('')}</div><p class="tip">Pour with the buttons, or type the amount.</p>`;
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt).replace(/(\d) ([a-zA-Z]{1,4}\b)/g, '$1&nbsp;$2')}</h3><div class="cylbox">${this.level()}</div>
<div class="cu-side"><form class="readout" novalidate><input id="dose-in" data-k="dose-in" inputmode="decimal" autocomplete="off" aria-label="Your answer in ${unit}" value="${esc(p.done ? String(p.key) : p.ans)}"${p.done ? ' disabled' : ''}><span>${unit}</span></form>${pour}${puzzleFoot('dose')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.dose, q = QUESTIONS.dose;
      if (a === 'slip') { flag('slip'); setSay('The slip says: Measure from the stock bottle. Stock bottles are kept on the top shelf of bay C.'); return drawCu(); }
      if (a === 'glass') { setSay('The cylinder is clean, dry and empty. It needs something to measure.'); return drawCu(); }
      if (a === 'spot') { setSay(inBag('bottle') ? 'The stock bottle in your basket would fit here exactly.' : 'A dotted outline, just the size of a big bottle. The stock bottle is not here.'); return drawCu(); }
      if (a === 'pour') { if (p.done) return; const v = Math.max(0, Math.round(((parseFloat(p.ans) || 0) + +arg) * 100) / 100); p.ans = v ? String(v) : ''; sound.play(+arg > 0 ? 'move' : 'del'); if (p.fb && p.fb.kind !== 'ok') p.fb = null; drawCu(); say(`${v} ${q.unit} in the cylinder.`); return; }
      if (a === 'check') return this.submit();
    },
    input(t) {
      if (t.id !== 'dose-in') return;
      const p = S.P.dose; let v = t.value.replace(/[^0-9.]/g, '').slice(0, 7); const d = v.indexOf('.'); if (d >= 0) v = v.slice(0, d + 1) + v.slice(d + 1).replace(/\./g, '');
      p.ans = v; if (t.value !== v) t.value = v;
      if (p.fb && p.fb.kind !== 'ok') { p.fb = null; drawCu(); } else $('.cylbox', el.cuWrap).innerHTML = this.level();
    },
    /* number keys work anywhere in this close-up, the same as on the gate keypad */
    keydown(e) {
      const t = e.target, p = S.P.dose; if (!has('stock') || p.done || (t.matches && t.matches('input'))) return;
      const type = (v) => { e.preventDefault(); p.ans = v; if (p.fb && p.fb.kind !== 'ok') p.fb = null; sound.play('key'); drawCu(); };
      if (/^[0-9.]$/.test(e.key)) { if (!(e.key === '.' && p.ans.includes('.')) && p.ans.length < 7) type(p.ans + e.key); }
      else if (e.key === 'Backspace') type(p.ans.slice(0, -1));
      else if (e.key === 'Enter' && !(t.matches && t.matches('button'))) { e.preventDefault(); this.submit(); }
    },
    submit() { const p = S.P.dose; if (!has('stock') || p.done) return; if (p.ans.trim() === '' || isNaN(parseFloat(p.ans))) return notReady('dose', 'Pour or type an amount first.'); submit('dose', p.ans); },
    use: { bottle() { if (has('stock')) return false; drop('bottle'); flag('stock'); sound.play('dose'); drawCu(); const i = $('#dose-in'); if (i) i.focus({ preventScroll: true }); say('You set the stock bottle in its place on the bench. ' + QUESTIONS.dose.prompt); paintRoom(); return true; } },
  },
  scale: {
    title: 'Balance', kicker: 'Look closer',
    body() {
      const W = S.weights, sum = W.reduce((a, b) => a + b, 0), tilt = Math.sign(sum - DUCK);
      const btns = [1, 2, 5].map((g) => `<button type="button" class="chip" data-act="w" data-arg="${g}" data-k="w-${g}" aria-pressed="${W.includes(g)}">${g} g</button>`).join('');
      return `<div class="cu-body">${pic(scalePic(tilt, W), '400/290')}<div class="cu-side">${sayBox(S.says.scale || 'A brass duck sits on one pan of the balance, and that pan hangs low. Three small weights wait beside it.')}<div class="chips" role="group" aria-label="Weights for the other pan">${btns}</div><p class="tip">${tilt === 0 ? 'The pans are level.' : 'Tap a weight to put it on the other pan. Tap it again to take it off.'}</p></div></div>`;
    },
    act(a, arg) {
      const g = +arg, W = S.weights, i = W.indexOf(g); if (i >= 0) W.splice(i, 1); else W.push(g); W.sort(); sound.play('move');
      const sum = W.reduce((x, y) => x + y, 0);
      if (sum === DUCK) { flag('balanced'); sound.play('level'); setSay((discover('balanced') ? 'Surprise found: perfectly balanced. ' : '') + `The pans swing level. The duck weighs ${DUCK} grams exactly.`); }
      else { flag('balanced', false); setSay(sum > DUCK ? 'Too much. Now the weights hang low and the duck rides high.' : sum ? 'Not enough. The duck still hangs low.' : 'The pan is empty again. The duck hangs low.'); }
      drawCu();
    },
  },
  /* --- Cold room --- */
  fridge: {
    title: 'Medicines fridge', kicker: 'Look closer',
    body() {
      return `<div class="cu-body">${pic(PIC.fridge, '400/290', zone('box', has('boxtaken') ? 'An empty place on the shelf' : 'A small cool box with a tag', [5, 33, 41, 35], has('boxtaken')) + zone('display', 'Fridge display', [75, 4, 23, 19], true) + zone('stock', 'Shelves of cold stock', [48, 38, 50, 60], true))}
<div class="cu-side">${sayBox(S.says.fridge || 'Cold air rolls out. The shelves are full of boxes and bottles, and one small cool box with an orange seal.')}</div></div>`;
    },
    act(a) {
      if (a === 'box') { if (has('boxtaken')) setSay('The cool box stood here. You took it already.'); else { flag('boxtaken'); take('coolbox'); setSay('You lift out the cool box. Its tag says: Bag 5. Keep cold. A tamper seal holds the lid shut, and it will not tear by hand.'); } }
      if (a === 'display') setSay('The display shows a steady green light and a snowflake. All is well in here.');
      if (a === 'stock') setSay('Rows of cold stock, every label facing out. Nothing else here has a tag for tonight.');
      drawCu(); paintRoom();
    },
  },
  rack: {
    title: 'Wire rack', kicker: () => QUESTIONS.select.kind,
    body() {
      const p = S.P.select, q = QUESTIONS.select, chosen = p.done ? p.key : p.ans;
      const crates = q.items.map(([id, t], i) => `<button type="button" class="crate" style="--c:${TOTE[i % TOTE.length]}" role="checkbox" aria-checked="${chosen.includes(id)}" data-act="crate" data-arg="${id}" data-k="crate-${id}"${p.done ? ' disabled' : ''}${p.done && p.key.includes(id) ? ' data-res="ok"' : ''}><span class="slipcard"><small>TOTE ${i + 1}</small>${esc(t)}</span><span class="stick">${ICON.check}In your basket</span></button>`).join('');
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="rackbox">${crates}</div>
<div class="cu-side"><p class="tip">${p.done ? 'The totes marked in your basket are the right ones.' : 'Each tote on the rack has a ticket. Put every tote that fits in your basket. Tap a tote again to put it back.'}</p>${puzzleFoot('select')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.select;
      if (a === 'crate') { const i = p.ans.indexOf(arg); if (i >= 0) p.ans.splice(i, 1); else p.ans.push(arg); sound.play('tap'); say(`${nameOf(QUESTIONS.select.items, arg)}: ${i >= 0 ? 'back on the rack' : 'in your basket'}.`); if (p.fb && p.fb.kind !== 'ok') p.fb = null; return drawCu(); }
      if (a === 'check') { if (!p.ans.length) return notReady('select', 'Put at least one tote in your basket first.'); return submit('select', [...p.ans]); }
    },
  },
};
/* The four puzzle spots, for quiz.js: which close-up, when its question shows, and what gets it there. */
quiz.adopt(CU, {
  order: { cu: 'conveyor' },
  pairs: { cu: 'printer', ready: () => has('unjam'), flags: ['lid', 'unjam'] },
  dose: { cu: 'cylinder', ready: () => has('stock'), flags: ['stock'] },
  select: { cu: 'rack', flags: ['coldopen'] },
}, { state: () => S, foot: puzzleFoot, submit, notReady, say, draw: () => drawCu(), play: (n) => sound.play(n) });

/* ---------------------------------------------------------------------------
   THE BASKET: look at a thing, use it where you are, or put two things together
   --------------------------------------------------------------------------- */
let dlgItem = null;
function openItem(item, msg) {
  dlgItem = item; const it = ITEMS[item], d = el.dlgItem;
  const here = S.cu ? CU[S.cu].title.toLowerCase() : '';
  const others = S.bag.filter((o) => o !== item);
  d.innerHTML = `<h2 tabindex="-1">${esc(it.name)}</h2><div class="itempic">${ICON[item]}</div><p>${esc(it.text)}</p><p role="status" class="tip" id="item-msg">${esc(msg || '')}</p>
${S.cu && S.cu !== 'gate' ? `<button type="button" class="btn btn-lamp" data-do="use">Use it on the ${esc(here)}</button>` : '<p class="tip">To use this on something, open that thing first, then come back to your basket.</p>'}
${others.map((o) => `<button type="button" class="btn btn-night" data-do="mix" data-with="${o}">Put it together with the ${esc(ITEMS[o].name.toLowerCase())}</button>`).join('')}
<button type="button" class="btn btn-night" data-do="close">Back</button>`;
  if (!d.open) d.showModal(); $('h2', d).focus();
}
el.dlgItem.addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]'); if (!b) return;
  if (b.dataset.do === 'close') return el.dlgItem.close();
  if (b.dataset.do === 'use') { el.dlgItem.close(); if (!useItem(dlgItem)) { sound.play('locked'); openItem(dlgItem, 'That does not help here.'); } return; }
  if (b.dataset.do === 'mix') {
    const made = COMBINE[[dlgItem, b.dataset.with].sort().join('+')];
    if (!made) { sound.play('locked'); return openItem(dlgItem, 'Those two do not go together.'); }
    S.bag = S.bag.filter((i) => i !== dlgItem && i !== b.dataset.with); S.bag.push(made.makes); paintBag(made.makes); sound.play(made.sound);
    if (S.cu) drawCu();
    openItem(made.makes, made.text);
  }
});
// The basket is repainted when things are used or put together, so the button that opened the card may be gone.
el.dlgItem.addEventListener('close', () => {
  setTimeout(() => {
    const a = document.activeElement;
    if (a && a !== document.body && a.isConnected) return;
    const b = (S.cu && $('#cu-h')) || $(`button[data-item="${dlgItem}"]`, el.bag) || $('button[data-item]', el.bag) || el.btnList;
    if (b) b.focus({ preventScroll: true });
  }, 0);
});
function useItem(item) {
  const def = S.cu && CU[S.cu]; if (!def || !def.use || !def.use[item] || !inBag(item)) return false;
  return def.use[item]() !== false;
}
el.bag.addEventListener('click', (e) => { const b = e.target.closest('button[data-item]'); if (b) { sound.play('tap'); openItem(b.dataset.item); } });

/* ---------------------------------------------------------------------------
   THE LIST AND THE HINT: nobody should be stuck on where to go
   --------------------------------------------------------------------------- */
function blockers() {   // for each puzzle: where it is, what is in the way, where to look next
  const card = inBag('keycard') ? ['colddoor', 'You have a staff key card. Tap it on the reader by the cold room door.']
    : S.ladder === 0 ? ['bayA', 'The ladder is at bay A now. Look on the top shelf.'] : ['bayA', 'The cold room needs a staff key card. A spare one is on the top shelf of bay A. Roll the ladder there first.'];
  const bag = has('bag5') ? ['bags', 'Read the label on bag 5 at the pick-up shelf.']
    : inBag('bag5') ? ['bags', 'Put the missing bag in its place on the pick-up shelf.']
      : inBag('coolbox') && inBag('scissors') ? [null, 'Tap the cool box in your basket and put it together with the scissors.']
        : inBag('coolbox') ? ['till', has('tillopen') ? 'The seal on the cool box needs cutting. Look in the open till drawer.' : 'The seal on the cool box needs cutting. Try the No Sale key on the till in the shop front.']
          : !has('coldopen') ? card : ['fridge', 'Bag 5 has to be kept cold. Look in the medicines fridge in the cold room.'];
  return {
    order: { spot: 'conveyor', why: 'Not solved yet', next: ['conveyor', 'Start with the counter belt in the shop front.'] },
    pairs: { spot: 'printer', why: has('unjam') ? 'Printing again. Not solved yet' : 'Paper jam', next: ['printer', has('unjam') ? 'The label printer works again. Match the labels.' : has('lid') ? 'Pull the crumpled label out of the label printer.' : 'The label printer in the dispensary is jammed. Open its lid.'] },
    dose: { spot: 'cylinder', why: has('stock') ? 'Not solved yet' : 'The stock bottle is missing', next: has('stock') ? ['cylinder', 'The measuring cylinder is waiting for your answer.'] : inBag('bottle') ? ['cylinder', 'Put the stock bottle on the workbench, beside the measuring cylinder.'] : S.ladder === 2 ? ['bayC', 'The ladder is at bay C now. Lift down the stock bottle from the top shelf.'] : ['bayC', 'The workbench needs the stock bottle from the top shelf of bay C. Roll the ladder there first.'] },
    select: { spot: 'rack', why: has('coldopen') ? 'Not solved yet' : 'Behind the locked cold room door', next: has('coldopen') ? ['rack', 'Sort the totes on the wire rack in the cold room.'] : card },
    mc: { spot: 'bags', why: has('bag5') ? 'Bag found. Number not read yet' : 'One bag is missing', next: bag },
  };
}
function nextStep() {
  if (has('ready')) return ['gate', 'You have every number. Go to the security gate and punch in the code.'];
  const b = blockers(), open = ORDER.filter((t) => !isDone(t));
  const easy = open.find((t) => b[t].next[0] === b[t].spot) || open[0];
  return b[easy].next;
}
function openList() {
  const b = blockers(), d = el.dlgList;
  const rows = ORDER.map((t) => { const p = S.P[t], s = SPOTS.find((x) => x.id === b[t].spot); return `<li data-done="${isDone(t)}"><span class="st">${isDone(t) ? ICON.check : ''}</span><span><b>${esc(s.name)}</b><small>${esc(VIEWS[s.view].name)}. ${isDone(t) ? `${QUESTIONS[t].find ? 'Found' : 'Solved'}. Number ${p.digit}.` : esc(b[t].why) + '.'}</small></span>${isDone(t) ? '' : `<button type="button" class="btn btn-line btn-small" data-go="${s.id}" aria-label="Go to the ${esc(s.name.toLowerCase())}">Go</button>`}</li>`; }).join('');
  const sur = Object.entries(SURPRISES).map(([k, n]) => `<li data-on="${S.found.has(k)}">${S.found.has(k) ? esc(n) : '?'}</li>`).join('');
  d.innerHTML = `<h2 tabindex="-1"><span>Tonight\u2019s list</span><span class="digits" role="img" aria-label="Exit code so far: ${ORDER.map((t) => S.P[t].digit ?? 'blank').join(', ')}">${ORDER.map((t) => `<span class="digit" data-on="${isDone(t)}">${S.P[t].digit ?? '?'}</span>`).join('')}</span></h2>
<p>${solved()} of 5 done. Each one gives you a number for the security gate.</p><ul class="todo">${rows}</ul>
${has('ready') ? '<button type="button" class="btn btn-ink" data-go="gate">Go to the security gate</button>' : ''}
<div class="found"><p>Surprises found: ${S.found.size} of ${Object.keys(SURPRISES).length}. They are just for fun.</p><ul aria-label="Surprises">${sur}</ul></div>
<button type="button" class="btn ${has('ready') ? 'btn-line' : 'btn-ink'}" data-close>Back to the pharmacy</button>`;
  d.showModal(); $('h2', d).focus();
}
function openHint() {
  const [spot, text] = nextStep(), d = el.dlgLook; sound.play('hint');
  d.innerHTML = `<h2 tabindex="-1">What to do next</h2><p>${esc(text)}</p>${spot ? '<button type="button" class="btn btn-lamp" data-go="' + spot + '">Show me where</button>' : ''}<button type="button" class="btn btn-night" data-close>Back</button><p class="tip">Tips about where to go are free. Hints inside a puzzle are limited: ${S.hintsLeft} left.</p>`;
  d.showModal(); $('h2', d).focus();
}
[el.dlgList, el.dlgLook, el.dlgMenu].forEach((d) => d.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]'), c = e.target.closest('[data-close]');
  if (g) { d.close(); if (S.cu) closeCu(true); pointAt(g.dataset.go); } else if (c) d.close();
}));

/* ---------------------------------------------------------------------------
   MENU, START, FINISH
   --------------------------------------------------------------------------- */
function paintSound() { el.btnSound.setAttribute('aria-pressed', sound.on); $('path:last-child', el.btnSound).setAttribute('d', sound.on ? 'M14.5 6.5a5 5 0 0 1 0 7M17.5 3.5a9 9 0 0 1 0 13' : 'M14.5 7l6 6M20.5 7l-6 6'); $$('[data-sound]').forEach((i) => { i.checked = sound.on; }); sound.air(S && S.running); }
function setSound(on) { sound.on = on; if (on) sound.play('hint'); paintSound(); }
function openMenu() {
  const d = el.dlgMenu;
  d.innerHTML = `<h2 tabindex="-1">Game menu</h2><p class="soft">The clock keeps running while this is open.</p>
<div><label class="switch"><input type="checkbox" role="switch" data-sound${sound.on ? ' checked' : ''}><span><strong>Sound effects</strong><small>Off until you turn it on.</small></span></label>
<label class="switch"><input type="checkbox" role="switch" data-amb${sound.amb ? ' checked' : ''}><span><strong>Background sound</strong><small>Plays only while sound is on.</small></span></label>
<label class="switch"><input type="checkbox" role="switch" data-motion${S.motion ? ' checked' : ''}><span><strong>Room animation</strong><small>Turn it off for a still pharmacy.</small></span></label></div>
<button type="button" class="btn btn-lamp" data-close>Keep playing</button><button type="button" class="btn btn-night" data-do="leave">Leave the room</button>${quiz.cfg && quiz.cfg.preview ? `
<button type="button" class="btn btn-night" data-do="solve">Preview only: solve every puzzle</button><button type="button" class="btn btn-night" data-do="timeout">Preview only: run out the clock</button>` : ''}`;
  d.showModal(); $('h2', d).focus();
}
el.dlgMenu.addEventListener('change', (e) => {
  const t = e.target;
  if (t.matches('[data-sound]')) setSound(t.checked);
  if (t.matches('[data-amb]')) { sound.amb = t.checked; sound.air(S.running); }
  if (t.matches('[data-motion]')) { S.motion = t.checked; el.app.dataset.motion = t.checked ? 'on' : 'off'; }
});
el.dlgMenu.addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]'); if (!b) return; el.dlgMenu.close();
  if (b.dataset.do === 'leave') { S.running = false; sound.air(false); if (S.cu) closeCu(true); showIntro(); }
  if (b.dataset.do === 'timeout') finish(false);
  if (b.dataset.do === 'solve') {
    if (S.cu) closeCu(true);
    quiz.solveAll(S, mockServer);
    ['lid', 'unjam', 'stock', 'coldopen', 'bag5', 'ready'].forEach((f) => S.flags.add(f)); S.bag = []; paintBag(); paintHud(); paintRoom(); paintWhere(); pointAt('gate');
  }
});

function showIntro() {
  el.game.hidden = true; el.end.hidden = true; el.intro.hidden = false; clearInterval(ticker);
  $('.cover', el.intro).innerHTML = coverArt(false); $('h1', el.intro).focus({ preventScroll: true });
}
function begin() {
  const keep = S; S = freshState(keep); mockServer.reset();
  S.total = S.left = ($('input[name=time]:checked', el.intro).value | 0) * 60;
  el.intro.hidden = true; el.end.hidden = true; el.game.hidden = false; el.cuWrap.hidden = true; el.stage.inert = false; el.nav.inert = false; el.toast.innerHTML = '';
  el.app.dataset.motion = S.motion ? 'on' : 'off';
  S.mode = null; fit(); paintBag(); paintHud(); paintClock(); paintWhere();
  S.running = true; S.endsAt = Date.now() + S.total * 1000; startClock(); sound.play('start'); sound.air(true);
  el.roomH.focus({ preventScroll: true });
  toast('The gate just rolled shut. Tap things to look closer. Step through the hatch to go deeper into the pharmacy.', 7000);
}
function finish(won) {
  if (S.ended) return; S.ended = true; S.running = false; clearInterval(ticker); sound.air(false);
  [el.dlgMenu, el.dlgList, el.dlgItem, el.dlgLook].forEach((d) => d.open && d.close());
  if (S.cu) closeCu(true);
  if (!won) sound.play('lose');
  const k = solved(), R = quiz.results(S), first = R.first, used = S.total - Math.max(0, S.left);
  const missed = R.missed;
  const stats = won ? [['Right first try', `${first} of ${R.asked}`], ['Time', mmss(used)], ...(HINTS ? [['Hints used', `${S.hintsUsed} of ${HINTS}`]] : []), ['Surprises found', `${S.found.size} of ${Object.keys(SURPRISES).length}`]] : [['Unlocked', `${k} of 5`], ['Time', mmss(used)]];
  el.end.innerHTML = `<div class="cover">${coverArt(won, won ? ORDER.map((t) => S.P[t].digit) : null)}</div><div class="page"><div><h1 tabindex="-1">${won ? 'You\u2019re out!' : 'Time ran out'}</h1><p class="soft" style="margin-top:8px">${won ? 'The gate rolls up and the hallway lights come on.' : `${k === 5 ? 'You had every number and only the gate was left.' : `You were ${5 - k === 1 ? 'one number' : (5 - k) + ' numbers'} away.`} You know the pharmacy now, so the next run will be quicker.`}</p></div>
<dl class="stats">${stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
${!won ? '<button type="button" class="btn btn-lamp" data-again>Try the room again</button>' : ''}
${missed.length ? `<section style="display:grid;gap:12px"><div class="review-top"><h2 style="font:650 22px/1.2 var(--font-display)">${quiz.atEnd ? 'Review your answers' : won ? 'Review what you missed' : 'Look these over first'}</h2>${missed.length > 1 ? `<div class="pager"><button type="button" class="btn btn-night btn-icon" data-page="-1" aria-label="Previous question">${ICON.prev}</button><span role="status">1 of ${missed.length}</span><button type="button" class="btn btn-night btn-icon" data-page="1" aria-label="Next question">${ICON.next}</button></div>` : ''}</div><ul class="review">${missed.map((t, i) => `<li${i ? ' hidden' : ''}>${quiz.review(t)}</li>`).join('')}</ul></section>` : won ? '<p>You got every question right the first time. Nothing to review.</p>' : ''}
${won ? '<button type="button" class="btn btn-lamp" data-again>Play the room again</button>' : ''}</div>`;
  el.game.hidden = true; el.end.hidden = false; $('h1', el.end).focus({ preventScroll: true });
  if (won && !still()) confetti();
}
function confetti() {
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('i'); s.className = 'confetti'; s.style.background = ['var(--lamp)', 'var(--glow)', 'var(--prop-a)', '#fff'][i % 4]; document.body.append(s);
    const x = innerWidth * (0.15 + Math.random() * 0.7), d = 1400 + Math.random() * 1200;
    s.animate([{ transform: `translate(${x}px,-20px) rotate(0)`, opacity: 1 }, { transform: `translate(${x + (Math.random() - 0.5) * 200}px,${innerHeight * (0.5 + Math.random() * 0.4)}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: d, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => s.remove();
  }
}

/* ---------------------------------------------------------------------------
   WIRING
   --------------------------------------------------------------------------- */
quiz.dress(document.title);
S = freshState();
wireStage();
$('#start').addEventListener('click', begin);
el.end.addEventListener('click', (e) => {
  if (e.target.closest('[data-again]')) return begin();
  const b = e.target.closest('[data-page]'); if (!b) return;       // the review shows one question at a time
  const cards = $$('.review li', el.end), at = (cards.findIndex((c) => !c.hidden) + +b.dataset.page + cards.length) % cards.length;
  cards.forEach((c, i) => { c.hidden = i !== at; }); $('.pager span', el.end).textContent = `${at + 1} of ${cards.length}`;
});
$('#intro-sound').addEventListener('change', (e) => setSound(e.target.checked));
el.btnSound.addEventListener('click', () => setSound(!sound.on));
el.btnMenu.addEventListener('click', openMenu);
el.btnList.addEventListener('click', openList);
el.btnHint.addEventListener('click', openHint);
document.addEventListener('keydown', (e) => {
  if (el.game.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if ($('dialog[open]')) return;                                   // dialogs handle their own keys
  const t = e.target, typing = t.matches && t.matches('input,textarea,select');
  if (S.cu) { if (e.key === 'Escape' && S.cu !== 'gate') { e.preventDefault(); closeCu(); } else if (CU[S.cu].keydown) CU[S.cu].keydown(e); return; }
  if (typing) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); go(S.view + 1); }     // deeper in
  if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); go(S.view - 1); }    // back toward the gate
});
document.addEventListener('visibilitychange', () => sound.air(S.running));
/* ---------------------------------------------------------------------------
   FIT TO THE WINDOW
   The room never scrolls. On a big window the whole game is drawn larger. A
   close-up, dialog or full screen that is too tall first gets a tighter layout
   ([data-tight] in room.css). On a phone it then scrolls at full size. On a
   bigger screen it shrinks a little, down to MIN_ZOOM, and scrolls after that.
   Only the exit keypad always shrinks to fit.
   --------------------------------------------------------------------------- */
const MIN_ZOOM = 0.9;
const onPhone = () => Math.min(innerWidth, innerHeight) <= 600;
let fitted = null, fitTight = false, fitZoom = 1;
function fitPanel() {
  const d = $('dialog[open]'), cu = $('.cu', el.cuWrap), page = $('.screen:not([hidden]) > .page');
  const body = d || cu || page, box = d || cu || (page && page.parentElement);
  if (!body) { fitted = null; return; }
  /* Within one panel the size only goes down, so it does not jump as hints come and go. */
  const id = body === cu ? S.cu + $('.kicker', cu).textContent : '';
  if (!fitted || fitted.body !== body || fitted.id !== id) { fitted = { body, id }; fitTight = false; fitZoom = 1; }
  const over = () => { box.toggleAttribute('data-tight', fitTight); body.style.zoom = fitZoom === 1 ? '' : fitZoom; body.style.setProperty('--own-zoom', fitZoom); return box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1; };
  if (!over()) return;
  if (!fitTight) { fitTight = true; fitZoom = 1; if (!over()) return; }
  if (onPhone() && !$('.vk', box)) return;   // on a phone the panel scrolls and the text keeps its size
  let lo = onPhone() ? 0.6 : MIN_ZOOM, hi = fitZoom;
  for (let i = 0; i < 7; i++) { fitZoom = (lo + hi) / 2; if (over()) hi = fitZoom; else lo = fitZoom; }
  fitZoom = lo; over();
}
function fitWindow() {
  const w = innerWidth, h = innerHeight, wide = w >= h;
  appZoom = Math.min(2.6, Math.max(1, Math.min(w / (wide ? 1280 : 480), h / (wide ? 760 : 860))));
  el.app.style.setProperty('--app-zoom', appZoom.toFixed(3));
  if (!el.game.hidden) fit();
  fitted = null; fitPanel();
}
const watch = new MutationObserver(fitPanel);
[el.cuWrap, el.intro, el.end, el.dlgMenu, el.dlgList, el.dlgItem, el.dlgLook].forEach((n) => watch.observe(n, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['open', 'hidden'] }));
addEventListener('resize', fitWindow);
if (document.fonts) document.fonts.ready.then(fitWindow);
fitWindow();
showIntro();
quiz.boot(begin, () => S, (t, spot) => { (spot.flags || []).forEach((f) => S.flags.add(f)); paintFlags(); paintRoom(); el.toast.innerHTML = ''; openCu(spot.cu); });
window.eroomsRoom = { state: () => S, go, pointAt };   // handy in the console; not used by the game
})();
