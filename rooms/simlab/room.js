/* eRooms big room: the simulation lab at night.
   One plain script, no build step. Sections, in order:
   room art, floor plan, close-up art, questions, answer checking, sound, state, room and camera, HUD, close-ups, bag, list and hint, menu and flow.
   Needs vault.js (the exit door keypad) loaded first. */
(() => {
'use strict';
/* Sprites lifted from the existing SceneDesk artwork, moved to their own local coordinates. */
const REF = {
  sanitizer: { w: 34, h: 75, svg: '<g transform="translate(-585 -300)"><rect x="585" y="300" width="34" height="58" rx="6" fill="var(--sheet)"/><rect x="591" y="308" width="22" height="18" rx="3" fill="var(--prop-c)"/><path d="M596 358h12l-2 10h-8z" fill="var(--metal-b)"/><circle cx="602" cy="372" r="2.4" fill="var(--glow)" class="a-drip"/></g>' },
  skeleton: { w: 104, h: 260, svg: '<g transform="translate(-184 -396)"><ellipse cx="236" cy="652" rx="52" ry="4.68" fill="#000" opacity="0.32"/><g transform="translate(206 402) scale(1.08)"><path d="M0 -6V228M-16 230H22" fill="none" stroke="var(--metal-b)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 12V-6h34" fill="none" stroke="var(--metal-b)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g class="a-bones"><ellipse cx="34" cy="24" rx="15" ry="18" fill="var(--sheet)"/><ellipse cx="28" cy="24" rx="4" ry="5" fill="var(--trim)"/><ellipse cx="41" cy="24" rx="4" ry="5" fill="var(--trim)"/><path d="M28 36h13M31 33v6M35 33v6M39 33v6" fill="none" stroke="var(--trim)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 44V122" fill="none" stroke="var(--sheet)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 60q-20 2-17 9M34 60q20 2 17 9" fill="none" stroke="var(--sheet)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 69q-19 2-16 9M34 69q19 2 16 9" fill="none" stroke="var(--sheet)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 78q-18 2-15 9M34 78q18 2 15 9" fill="none" stroke="var(--sheet)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 87q-17 2-14 9M34 87q17 2 14 9" fill="none" stroke="var(--sheet)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 96q-16 2-13 9M34 96q16 2 13 9" fill="none" stroke="var(--sheet)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 54H56" fill="none" stroke="var(--sheet)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 118q16-10 32 0l-6 16H24z" fill="var(--sheet)"/><path d="M12 54L2 92 6 128" fill="none" stroke="var(--sheet)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><g class="a-bonewave"><path d="M56 54L70 88 64 122M64 122l-3 9M64 122l4 10" fill="none" stroke="var(--sheet)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M26 132L22 180 25 228h-9M42 132L46 180 43 228h9" fill="none" stroke="var(--sheet)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>' },
  sink: { w: 192, h: 224, svg: '<g transform="translate(-282 -424)"><ellipse cx="378" cy="640" rx="96" ry="8.64" fill="#000" opacity="0.32"/><rect x="290" y="474" width="170" height="12" rx="3" fill="var(--metal-a)"/><rect x="296" y="486" width="158" height="150" fill="var(--metal-b)"/><rect x="296" y="486" width="158" height="150" fill="url(#shR)"/><rect x="302" y="494" width="70" height="132" rx="3" fill="var(--metal-c)"/><rect x="330" y="548" width="5" height="24" rx="2" fill="var(--metal-a)"/><rect x="378" y="494" width="70" height="132" rx="3" fill="var(--metal-c)"/><rect x="350" y="548" width="5" height="24" rx="2" fill="var(--metal-a)"/><path d="M352 474V438q0-14 14-14h8q10 0 10 12" fill="none" stroke="var(--metal-a)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="384" cy="446" r="2.6" fill="var(--glow)" class="a-drip2"/><path d="M356 474h56l-6 10h-44z" fill="var(--metal-d)"/><rect x="307.2" y="434" width="11.5" height="8.0" rx="2" fill="var(--sheet)"/><rect x="304" y="442.0" width="18" height="32.0" rx="3" fill="var(--prop-c)"/><rect x="304" y="453.2" width="18" height="12.0" fill="var(--sheet)"/><rect x="306" y="443.6" width="2.9" height="28.0" rx="1" fill="#fff" opacity=".25"/><rect x="420" y="465" width="32" height="8" rx="2" fill="var(--prop-b)"/><rect x="420" y="456" width="32" height="8" rx="2" fill="var(--sheet)"/><rect x="420" y="447" width="32" height="8" rx="2" fill="var(--prop-b)"/><rect x="420" y="438" width="32" height="8" rx="2" fill="var(--sheet)"/></g>' },
  wallpanel: { w: 250, h: 114, svg: '<g transform="translate(-958 -332)"><rect x="958" y="332" width="250" height="42" rx="5" fill="var(--metal-c)"/><circle cx="980" cy="353" r="8" fill="var(--prop-c)"/><circle cx="980" cy="353" r="3.5" fill="var(--trim)"/><circle cx="1010" cy="353" r="8" fill="var(--prop-b)"/><circle cx="1010" cy="353" r="3.5" fill="var(--trim)"/><circle cx="1040" cy="353" r="8" fill="var(--prop-a)"/><circle cx="1040" cy="353" r="3.5" fill="var(--trim)"/><rect x="1076" y="342" width="58" height="22" rx="3" fill="var(--metal-d)"/><rect x="1082" y="347" width="10" height="12" rx="2" fill="var(--metal-a)"/><rect x="1099" y="347" width="10" height="12" rx="2" fill="var(--metal-a)"/><rect x="1116" y="347" width="10" height="12" rx="2" fill="var(--metal-a)"/><circle cx="1156" cy="353" r="5" fill="var(--lamp)" class="a-led"/><path d="M1180 366q8 40-6 80" fill="none" stroke="var(--metal-d)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>' },
  bed: { w: 340, h: 276, svg: '<g transform="translate(-880 -392)"><ellipse cx="1050" cy="652" rx="170" ry="15.299999999999999" fill="#000" opacity="0.32"/><rect x="1196" y="392" width="14" height="186" rx="6" fill="var(--metal-a)"/><rect x="1172" y="410" width="28" height="96" rx="8" fill="var(--metal-b)"/><rect x="884" y="440" width="12" height="132" rx="6" fill="var(--metal-a)"/><rect x="890" y="524" width="310" height="22" rx="5" fill="var(--metal-c)"/><rect x="896" y="496" width="300" height="32" rx="10" fill="var(--sheet)"/><rect x="896" y="496" width="300" height="32" rx="10" fill="url(#shD)"/><path d="M898 498q0-20 24-20h146q14 2 12 22v30H898z" fill="var(--prop-c)"/><path d="M930 480v46M972 479v46M1014 479v46M1056 480v46" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".25"/><path d="M1118 498q0-28 30-26h34q16 2 14 26z" fill="#fff"/><path d="M1118 498q0-28 30-26h34q16 2 14 26z" fill="url(#shD)"/><path d="M960 540V498M960 498H1092V540M1004 498v40M1048 498v40" fill="none" stroke="var(--metal-a)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M930 546L1150 612M1150 546L930 612" fill="none" stroke="var(--metal-b)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="908" y="606" width="270" height="12" rx="5" fill="var(--metal-c)"/><circle cx="926" cy="630" r="14" fill="var(--metal-d)"/><circle cx="926" cy="630" r="5" fill="var(--metal-a)"/><circle cx="1160" cy="630" r="14" fill="var(--metal-d)"/><circle cx="1160" cy="630" r="5" fill="var(--metal-a)"/><rect x="1010" y="528" width="46" height="14" rx="3" fill="var(--trim)"/><circle cx="1020" cy="535" r="3" fill="var(--glow)" class="a-led"/><circle cx="1032" cy="535" r="3" fill="var(--prop-a)"/><circle cx="1044" cy="535" r="3" fill="var(--lamp)"/></g>' },
  ivpole: { w: 71, h: 171, svg: '<g transform="translate(-1175 -367)"><g transform="translate(1158 352) scale(1.05)"><g class="x"><ellipse cx="50" cy="172" rx="34" ry="5" fill="#000" opacity=".25"/><path d="M50 16v148M26 170l24-14 24 14M30 22q0-8 10-8h20q10 0 10 8" fill="none" stroke="var(--metal-a)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="a-sway"><path d="M18 28h26v40q-13 10-26 0z" fill="var(--sheet)" opacity=".9"/><path d="M18 46h26v22q-13 10-26 0z" fill="var(--prop-c)"/><path d="M24 34h14" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round"/></g><rect x="27" y="80" width="8" height="16" rx="3" fill="none" stroke="var(--metal-a)" stroke-width="2"/><circle class="a-drip" cx="31" cy="83" r="2.4" fill="var(--glow)"/><path d="M31 96c0 30 34 14 30 44" fill="none" stroke="var(--metal-b)" stroke-width="2.5"/></g></g></g>' },
};
/* ---------------------------------------------------------------------------
   ROOM ART
   Every object is a small SVG sprite drawn in its own coordinates (w x h),
   in the same flat style and colour tokens as the existing eRooms scenes.
   Parts that change with the game carry a class:
     if-<flag>  shown only when the room has that flag     (e.g. if-power)
     un-<flag>  shown only until the room has that flag    (e.g. un-power)
   Flags are set as classes s-<flag> on #game by the game code.
   --------------------------------------------------------------------------- */
const MONO = 'font-family="DM Mono, monospace"';
const tick = (cx, cy, r, cls) => `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--glow)"/><path d="M${cx - r * 0.45} ${cy}l${r * 0.35} ${r * 0.4} ${r * 0.6}-${r * 0.75}" fill="none" stroke="#0B2A22" stroke-width="${r * 0.28}" stroke-linecap="round" stroke-linejoin="round"/></g>`;

/* The night window: a skyline made from a fixed seed, so it is the same every visit. */
function windowArt() {
  let s = '<rect width="300" height="282" rx="5" fill="var(--metal-c)"/><rect x="10" y="10" width="280" height="262" fill="#0A1B2B"/>';
  [[40, 96], [95, 108], [130, 88], [180, 100], [262, 112], [70, 124], [205, 128], [28, 140]].forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="1.6" fill="#DCEBFF" opacity=".8" class="a-twinkle d${i % 4 + 1}"/>`; });
  s += '<circle cx="232" cy="118" r="22" fill="var(--prop-b)"/><circle cx="222" cy="111" r="20" fill="#0A1B2B"/>';
  s += '<path class="shoot" d="M44 96l52 20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let x = 10; x < 290;) {
    const w = 26 + Math.floor(rnd() * 3) * 8, h = 50 + Math.floor(rnd() * 80), bw = Math.min(w, 290 - x);
    s += `<rect x="${x}" y="${272 - h}" width="${bw}" height="${h}" fill="${rnd() > 0.5 ? '#123248' : '#0E2A3D'}"/>`;
    for (let wy = 272 - h + 10; wy < 262; wy += 17) for (let wx = x + 6; wx < x + bw - 8; wx += 12) if (rnd() > 0.5) s += `<rect x="${wx}" y="${wy}" width="6" height="8" fill="var(--lamp)" opacity=".8" class="a-twinkle d${1 + Math.floor(rnd() * 4)}"/>`;
    x += w;
  }
  for (let i = 0; i < 6; i++) s += `<rect x="10" y="${10 + i * 12}" width="280" height="4" fill="var(--metal-b)" opacity=".75"/>`;
  s += '<path d="M150 10V272" stroke="var(--metal-c)" stroke-width="7"/><path d="M276 16V168" stroke="var(--metal-a)" stroke-width="2" stroke-linecap="round"/><circle cx="276" cy="172" r="4" fill="var(--metal-a)"/><rect x="-8" y="278" width="316" height="13" rx="2" fill="var(--metal-b)"/><path d="M10 10h90L40 272H10z" fill="#fff" opacity=".05"/>';
  return s;
}

const ART = Object.assign({}, REF, {
  window: { w: 300, h: 292, svg: windowArt() },

  clock: { w: 72, h: 72, svg: `<g transform="translate(-14 -9)"><circle cx="50" cy="45" r="36" fill="var(--metal-a)"/><circle cx="50" cy="45" r="30" fill="var(--sheet)"/><path d="M50 18v5M50 67v5M23 45h5M72 45h5" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round"/><path d="M50 45L42 31M50 45V24" stroke="var(--sheet-ink)" stroke-width="4" stroke-linecap="round"/><path class="a-second" d="M50 52V22" stroke="var(--prop-a)" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="45" r="3.5" fill="var(--prop-a)"/></g>` },

  /* Whiteboard: the exit code so far. The five <text class="wb-t"> are filled in by the game. */
  whiteboard: { w: 180, h: 112, svg: `<rect x="4" y="6" width="172" height="100" rx="4" fill="var(--metal-c)"/><rect x="9" y="11" width="162" height="88" rx="2" fill="var(--sheet)"/>
<text x="17" y="27" ${MONO} font-size="10" fill="var(--sheet-ink)">EXIT CODE</text><rect x="17" y="32" width="44" height="3" rx="1.5" fill="var(--metal-b)"/>
<rect x="100" y="17" width="16" height="15" fill="var(--prop-b)"/><rect x="120" y="15" width="16" height="16" fill="var(--lamp)" transform="rotate(6 128 23)"/><path d="M123 22h9M123 26h6" stroke="var(--sheet-ink)" stroke-width="1.2" stroke-linecap="round"/><circle cx="148" cy="24" r="5" fill="var(--prop-a)"/><circle cx="161" cy="24" r="5" fill="var(--prop-c)"/>
<g fill="none" stroke="var(--metal-c)" stroke-width="2" stroke-dasharray="4 3">${[0, 1, 2, 3, 4].map((i) => `<rect x="${16 + i * 30}" y="43" width="26" height="34" rx="3"/>`).join('')}</g>
<g ${MONO} font-size="18" text-anchor="middle" fill="var(--sheet-ink)">${[0, 1, 2, 3, 4].map((i) => `<text class="wb-t" x="${29 + i * 30}" y="67">?</text>`).join('')}</g>
<path d="M20 89q8-5 16 0t16 0 16 0" fill="none" stroke="var(--prop-c)" stroke-width="1.6" stroke-linecap="round"/><path d="M96 87h40M96 92h26" stroke="var(--prop-a)" stroke-width="1.6" stroke-linecap="round"/>
<rect x="46" y="103" width="88" height="7" rx="2" fill="var(--metal-a)"/><rect x="56" y="99" width="22" height="5" rx="2" fill="var(--prop-a)"/><rect x="84" y="99" width="22" height="5" rx="2" fill="var(--sheet-ink)"/><path d="M9 11h50L23 99H9z" fill="#fff" opacity=".22"/>` },

  /* PPE station: gown on a hanger, mask box, goggles, glove boxes. */
  pperack: { w: 260, h: 270, svg: `<rect y="26" width="260" height="240" rx="8" fill="var(--metal-d)"/><rect y="26" width="260" height="240" rx="8" fill="url(#shD)"/>
<rect x="84" y="6" width="92" height="32" rx="4" fill="var(--lamp)"/><text x="130" y="29" ${MONO} font-size="19" text-anchor="middle" fill="var(--lamp-ink)">PPE</text>
<rect x="14" y="60" width="232" height="6" rx="3" fill="var(--metal-b)"/>
<path d="M66 60v12M38 90l28-18 28 18" fill="none" stroke="var(--metal-a)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M38 88q28-12 56 0l16 50-15 8-5-20v118H42V126l-5 20-15-8z" fill="var(--prop-b)"/><path d="M54 85q12 12 24 0" fill="none" stroke="var(--metal-c)" stroke-width="2.5"/><path d="M42 158h48" stroke="var(--lamp)" stroke-width="6"/><path d="M90 126v118H76V96z" fill="#000" opacity=".1"/>
<rect x="124" y="124" width="124" height="6" rx="2" fill="var(--metal-b)"/><rect x="130" y="86" width="56" height="38" rx="3" fill="var(--sheet)"/><rect x="130" y="86" width="56" height="11" rx="3" fill="var(--prop-c)"/><rect x="144" y="104" width="28" height="13" rx="5" fill="var(--prop-c)" opacity=".55"/><path d="M140 110h4M172 110h4" stroke="var(--metal-b)" stroke-width="2"/>
<path d="M200 98q20-30 40 0" fill="none" stroke="var(--metal-a)" stroke-width="3"/><rect x="196" y="94" width="21" height="17" rx="7" fill="var(--glow)" opacity=".85"/><rect x="221" y="94" width="21" height="17" rx="7" fill="var(--glow)" opacity=".85"/><path d="M217 102h4" stroke="var(--metal-a)" stroke-width="3"/>
<rect x="124" y="206" width="124" height="6" rx="2" fill="var(--metal-b)"/><rect x="130" y="158" width="54" height="48" rx="3" fill="var(--prop-c)"/><rect x="143" y="158" width="28" height="7" rx="3.5" fill="var(--trim)"/><path d="M151 162q6-9 12 0z" fill="var(--sheet)"/><rect x="138" y="178" width="38" height="16" rx="2" fill="var(--sheet)"/><text x="157" y="190.5" ${MONO} font-size="11" text-anchor="middle" fill="var(--sheet-ink)">M</text><rect x="190" y="158" width="54" height="48" rx="3" fill="var(--prop-a)"/><rect x="203" y="158" width="28" height="7" rx="3.5" fill="var(--trim)"/><path d="M211 162q6-9 12 0z" fill="var(--sheet)"/><rect x="198" y="178" width="38" height="16" rx="2" fill="var(--sheet)"/><text x="217" y="190.5" ${MONO} font-size="11" text-anchor="middle" fill="var(--sheet-ink)">L</text>
<rect x="130" y="226" width="44" height="26" rx="3" fill="var(--sheet)"/><path d="M137 235h30M137 242h20" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/><path d="M0 34a8 8 0 0 1 8-8h70L20 266H8a8 8 0 0 1-8-8z" fill="#fff" opacity=".05"/>${tick(226, 238, 15, 'if-order')}` },

  /* Coat hooks: a stethoscope and a lab coat with two pockets. */
  coat: { w: 150, h: 278, svg: `<rect y="8" width="150" height="10" rx="5" fill="var(--metal-b)"/><g fill="var(--metal-a)"><circle cx="24" cy="13" r="6"/><circle cx="90" cy="13" r="6"/></g>
<path d="M17 16q-10 62 7 82 17-20 7-82" fill="none" stroke="var(--metal-d)" stroke-width="4" stroke-linecap="round"/><path d="M24 98v16" stroke="var(--metal-d)" stroke-width="4"/><circle cx="24" cy="122" r="10" fill="var(--metal-a)"/><circle cx="24" cy="122" r="5" fill="var(--metal-c)"/>
<path d="M90 20l-34 18-18 34 6 132 14-2v66h64v-66l14 2 6-132-18-34z" fill="var(--sheet)"/><path d="M122 62l20 10-6 132-14-2z" fill="#000" opacity=".12"/><path d="M90 30V268" stroke="var(--metal-a)" stroke-width="2"/><path d="M90 20l-15 30 15 24 15-24z" fill="var(--metal-a)"/>
<g fill="var(--metal-b)"><circle cx="97" cy="112" r="2.6"/><circle cx="97" cy="152" r="2.6"/><circle cx="97" cy="192" r="2.6"/></g>
<rect x="102" y="96" width="22" height="26" rx="2" fill="none" stroke="var(--metal-b)" stroke-width="2"/><rect class="un-pen" x="109" y="82" width="7" height="26" rx="3.5" fill="var(--lamp)"/><rect class="un-pen" x="109" y="82" width="7" height="6" rx="3" fill="var(--metal-c)"/>
<rect x="60" y="206" width="24" height="28" rx="2" fill="none" stroke="var(--metal-b)" stroke-width="2"/><rect x="60" y="98" width="17" height="23" rx="2" fill="var(--prop-c)"/><rect x="63" y="103" width="11" height="8" fill="var(--sheet)"/><path d="M68 92v6" stroke="var(--metal-c)" stroke-width="3"/>` },

  /* Wall switch panel: lights, bedside power, radio. */
  panel: { w: 90, h: 120, svg: `<rect x="4" y="6" width="82" height="108" rx="8" fill="var(--metal-b)"/><rect x="12" y="14" width="66" height="92" rx="4" fill="var(--metal-d)"/><path d="M45 17l-5 8h4l-2 7 8-10h-4l2-5z" fill="var(--lamp)"/>
${[['lights', 40], ['power', 62], ['radio', 84]].map(([f, y]) => `<rect x="22" y="${y}" width="28" height="14" rx="7" fill="var(--metal-c)"/><circle class="un-${f}" cx="29" cy="${y + 7}" r="5.5" fill="var(--metal-a)"/><circle class="if-${f}" cx="43" cy="${y + 7}" r="5.5" fill="var(--glow)"/><circle cx="64" cy="${y + 7}" r="4" fill="var(--trim)"/><circle class="if-${f}" cx="64" cy="${y + 7}" r="4" fill="var(--lamp)"/>`).join('')}
<rect x="4" y="6" width="82" height="108" rx="8" fill="url(#shD)"/>` },

  /* The exit door, from the existing scene. Its keypad lights up when every number is found. */
  door: { w: 140, h: 272, svg: `<rect x="44" y="2" width="52" height="17" rx="3" fill="var(--lamp)"/><text x="70" y="15" ${MONO} font-size="13" text-anchor="middle" fill="var(--lamp-ink)">EXIT</text><rect x="8" y="26" width="124" height="244" rx="3" fill="var(--trim)"/>
<rect x="16" y="34" width="108" height="236" fill="var(--prop-c)"/><rect x="16" y="34" width="108" height="236" fill="#000" opacity=".22"/><rect x="34" y="52" width="46" height="84" rx="4" fill="var(--metal-d)"/><rect x="38" y="56" width="38" height="76" rx="2" fill="var(--night-bg)"/><path d="M38 56h20L38 108z" fill="#fff" opacity=".14"/><rect x="16" y="226" width="108" height="30" fill="var(--metal-b)"/><rect x="28" y="178" width="60" height="7" rx="3" fill="var(--metal-a)"/>
<rect class="if-ready a-halo" x="86" y="138" width="36" height="54" rx="7" fill="none" stroke="var(--glow)" stroke-width="3"/><rect x="90" y="142" width="28" height="46" rx="4" fill="#0A1514"/><rect class="un-ready" x="94" y="147" width="20" height="9" fill="var(--lamp)"/><rect class="if-ready" x="94" y="147" width="20" height="9" fill="var(--glow)"/><g fill="var(--metal-a)">${[163, 171, 179].map((y) => [98, 104, 110].map((x) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')).join('')}</g>
<rect x="16" y="34" width="108" height="192" fill="url(#shR)"/><path d="M40 200h56M40 206h30" fill="none" stroke="var(--metal-a)" stroke-linecap="round" opacity=".6"/>` },

  /* Bedside monitor: dark until the bedside power is switched on. */
  monitor: { w: 150, h: 150, svg: `<path d="M70 0h10v26h-10z" fill="var(--metal-c)"/><rect x="58" width="34" height="8" rx="2" fill="var(--metal-b)"/><rect x="8" y="22" width="134" height="96" rx="9" fill="var(--metal-a)"/><rect x="16" y="30" width="118" height="80" rx="4" fill="#061716"/>
<g class="un-power"><path d="M62 70h26" stroke="var(--metal-d)" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/><circle cx="130" cy="114" r="2.4" fill="var(--prop-a)"/></g>
<g class="if-power"><g ${MONO} font-size="13" fill="var(--glow)"><text x="24" y="51">Na</text><text x="24" y="75">K</text><text x="24" y="99">Glu</text></g><g class="un-pairs" fill="none" stroke="var(--glow)" stroke-width="1.6" stroke-dasharray="4 3"><rect class="a-row" x="60" y="38" width="64" height="17" rx="3"/><rect class="a-row d2" x="60" y="62" width="64" height="17" rx="3"/><rect class="a-row d3" x="60" y="86" width="64" height="17" rx="3"/></g><circle class="a-led" cx="130" cy="114" r="2.4" fill="var(--lamp)"/></g>
<g class="if-pairs">${[47, 71, 95].map((y) => `<rect x="60" y="${y - 9}" width="64" height="17" rx="3" fill="var(--glow)"/><path d="M86 ${y}l4 4 8-9" fill="none" stroke="#0B2A22" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>
<path d="M16 34a4 4 0 0 1 4-4h40L30 110H20a4 4 0 0 1-4-4z" fill="#fff" opacity=".07"/><path d="M118 118c0 20-14 12-14 30" stroke="var(--metal-d)" stroke-width="4" fill="none"/><rect x="8" y="22" width="134" height="96" rx="9" fill="url(#shD)"/><g fill="var(--metal-c)"><circle cx="30" cy="114" r="2.2"/><circle cx="42" cy="114" r="2.2"/><circle cx="54" cy="114" r="2.2"/><circle cx="66" cy="114" r="2.2"/></g>` },

  /* Supply cabinet with a padlock, from the existing scene. */
  cabinet: { w: 120, h: 232, svg: `<g transform="translate(0 16)"><rect x="4" y="4" width="112" height="210" rx="5" fill="var(--metal-b)"/><rect x="11" y="12" width="98" height="142" rx="3" fill="var(--metal-d)"/><g fill="var(--metal-c)"><rect x="11" y="54" width="98" height="5"/><rect x="11" y="101" width="98" height="5"/></g>
<rect x="17" y="30" width="27" height="24" fill="var(--prop-b)"/><rect x="22" y="37" width="17" height="5" fill="var(--prop-a)"/><rect x="48" y="22" width="22" height="32" fill="var(--prop-c)"/><rect x="52" y="30" width="14" height="8" fill="var(--sheet)"/><rect x="74" y="36" width="29" height="18" fill="var(--sheet)"/><rect x="79" y="42" width="19" height="4" fill="var(--metal-c)"/>
<rect x="16" y="78" width="36" height="23" fill="var(--prop-a)"/><rect x="22" y="85" width="24" height="7" fill="var(--sheet)"/><path d="M60 101V80q0-6 6-6t6 6v21z" fill="var(--sheet)"/><rect x="62" y="70" width="8" height="6" fill="var(--prop-a)"/><path d="M80 101V84q0-6 6-6t6 6v17z" fill="var(--prop-b)"/>
<path d="M18 154v-30h26v30z" fill="var(--prop-c)"/><path d="M24 124q7-10 14 0" fill="var(--sheet)"/><rect x="52" y="132" width="48" height="22" fill="var(--prop-b)"/><rect x="58" y="139" width="24" height="6" fill="var(--metal-c)"/>
<path class="un-unlocked" d="M11 12h40L17 154h-6z" fill="#fff" opacity=".1"/><path class="un-unlocked" d="M60 12v142" stroke="var(--metal-b)" stroke-width="5"/><rect x="11" y="162" width="98" height="44" rx="3" fill="var(--metal-c)"/><rect x="50" y="180" width="20" height="5" rx="2" fill="var(--metal-a)"/>
<g class="un-unlocked a-jig"><path d="M53 82v-6a7 7 0 0 1 14 0v6" fill="none" stroke="var(--metal-a)" stroke-width="4"/><rect x="48" y="81" width="24" height="20" rx="3" fill="var(--lamp)"/><path d="M60 87v7" stroke="var(--lamp-ink)" stroke-width="4" stroke-linecap="round"/></g>
<rect x="4" y="4" width="112" height="210" rx="5" fill="url(#shR)"/><rect x="18" y="166" width="34" height="8" rx="1" fill="var(--sheet)"/><rect x="68" y="166" width="34" height="8" rx="1" fill="var(--sheet)"/><path d="M23 170h20M73 170h18" fill="none" stroke="var(--sheet-ink)" stroke-width="1.4" stroke-linecap="round"/><rect x="26" y="-8" width="40" height="12" rx="1" fill="var(--prop-b)"/><rect x="70" y="-14" width="34" height="18" rx="1" fill="var(--prop-c)"/><rect x="76" y="-9" width="18" height="5" fill="var(--sheet)"/>
<path class="if-unlocked" d="M4 12h7v142H4zM109 12h7v142h-7z" fill="var(--metal-a)"/>${tick(60, 91, 13, 'if-select')}</g>` },

  /* Med cart, from the existing scene. The top drawer shows open once the student opens it. */
  cart: { w: 140, h: 200, svg: `<ellipse cx="70" cy="192" rx="62" ry="6" fill="#000" opacity=".28"/><path d="M118 40V14h12" stroke="var(--metal-a)" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect x="26" y="16" width="17" height="25" rx="3" fill="var(--prop-a)"/><rect x="28" y="10" width="13" height="7" rx="2" fill="var(--sheet)"/><rect x="28" y="24" width="13" height="10" fill="var(--sheet)"/><rect x="48" y="24" width="13" height="17" rx="3" fill="var(--prop-b)"/><path d="M72 41l3-15h14l3 15z" fill="var(--sheet)"/>
<rect x="10" y="40" width="116" height="10" rx="3" fill="var(--metal-a)"/><rect x="15" y="50" width="106" height="126" rx="4" fill="var(--metal-b)"/><g fill="var(--metal-c)"><rect x="21" y="56" width="94" height="42" rx="3"/><rect x="21" y="103" width="94" height="31" rx="3"/><rect x="21" y="139" width="94" height="31" rx="3"/></g><g fill="var(--metal-a)"><rect x="52" y="116" width="32" height="5" rx="2"/><rect x="52" y="152" width="32" height="5" rx="2"/></g>
<rect x="28" y="61" width="80" height="32" rx="3" fill="#061716"/><rect x="32" y="65" width="36" height="24" rx="2" fill="var(--glow)"/><text class="un-dose" x="50" y="82" ${MONO} font-size="13" text-anchor="middle" fill="#0B2A22">? mL</text><text class="if-dose" x="50" y="82" ${MONO} font-size="12" text-anchor="middle" fill="#0B2A22">OK</text>
<g fill="var(--metal-a)">${[69, 77, 85].map((y) => [77, 87, 97].map((x) => (x === 97 && y === 85) ? '' : `<circle cx="${x}" cy="${y}" r="3"/>`).join('')).join('')}</g><circle class="a-led" cx="97" cy="85" r="3" fill="var(--lamp)"/>
<g fill="var(--metal-d)"><circle cx="30" cy="185" r="9"/><circle cx="106" cy="185" r="9"/></g><g fill="var(--metal-a)"><circle cx="30" cy="185" r="3"/><circle cx="106" cy="185" r="3"/></g>
<rect x="15" y="50" width="106" height="126" rx="4" fill="url(#shR)"/><rect x="24" y="106" width="26" height="7" rx="1" fill="var(--sheet)"/><rect x="24" y="142" width="26" height="7" rx="1" fill="var(--sheet)"/>
<g class="if-drawer"><rect x="28" y="99" width="80" height="18" rx="2" fill="var(--metal-a)"/><rect x="32" y="92" width="15" height="11" rx="1" fill="var(--prop-a)"/><rect x="52" y="90" width="12" height="13" rx="1" fill="var(--sheet)"/></g>${tick(94, 103, 8, 'if-dose')}
<rect x="121" y="70" width="14" height="36" rx="3" fill="var(--prop-a)"/><rect x="123" y="76" width="10" height="9" fill="var(--sheet)"/><path d="M10 58H4v50h6" fill="none" stroke="var(--metal-a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` },

  /* Overbed table with a reading lamp. The chart is only on it once it has been found. */
  table: { w: 140, h: 112, svg: `<ellipse cx="72" cy="104" rx="56" ry="5" fill="#000" opacity=".3"/><path d="M108 66v34M64 101h62" stroke="var(--metal-b)" stroke-width="6" stroke-linecap="round"/><rect x="8" y="60" width="124" height="9" rx="4" fill="var(--metal-a)"/>
<path d="M112 60V30l-18-14" stroke="var(--metal-a)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 24L98 8l8 10-16 12z" fill="var(--prop-a)"/><path class="a-pulse" d="M86 28L34 60h62z" fill="var(--lamp)" opacity=".35"/>
<g class="if-chart"><path d="M22 60l12-42h44L66 60z" fill="var(--prop-a)"/><path d="M28 57l10-35h35L63 57z" fill="var(--sheet)"/><path d="M49 14h16l-2 8H47z" fill="var(--metal-a)"/><path d="M44 30h22M42 37h22M40 44h13" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></g>${tick(66, 48, 8, 'if-mc')}
<rect x="14" y="48" width="14" height="12" rx="2" fill="var(--prop-c)"/><path d="M28 51q7 1 0 7" fill="none" stroke="var(--prop-c)" stroke-width="2.4" stroke-linecap="round"/><path class="a-steam" d="M18 44q-3-4 0-8t0-8M24 44q-3-4 0-8t0-8" fill="none" stroke="var(--sheet)" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>` },

  curtain: { w: 350, h: 390, svg: `<path d="M22 0V32M322 0V32" stroke="var(--metal-b)" stroke-width="3"/><path d="M4 32H348" stroke="var(--metal-a)" stroke-width="5" stroke-linecap="round"/><g class="a-curtain">${[0, 1, 2, 3, 4].map((i) => `<path d="M${i * 13} 36q7 6 13 0V${i % 2 ? 386 : 380}q-7 6-13 0z" fill="var(${i % 2 ? '--prop-c' : '--metal-c'})" opacity=".92"/>`).join('')}</g>` },

  /* Charting desk with a computer and a lamp (wide screens only). */
  desk: { w: 340, h: 300, svg: `<ellipse cx="170" cy="290" rx="170" ry="9" fill="#000" opacity=".28"/><rect x="10" y="160" width="14" height="128" fill="var(--metal-c)"/><rect x="24" y="160" width="192" height="64" fill="var(--metal-d)"/><rect x="216" y="160" width="114" height="128" rx="3" fill="var(--metal-b)"/><g fill="var(--metal-c)"><rect x="224" y="168" width="98" height="34" rx="2"/><rect x="224" y="208" width="98" height="34" rx="2"/><rect x="224" y="248" width="98" height="34" rx="2"/></g><g fill="var(--metal-a)"><rect x="258" y="182" width="30" height="5" rx="2"/><rect x="258" y="222" width="30" height="5" rx="2"/><rect x="258" y="262" width="30" height="5" rx="2"/></g><rect x="216" y="160" width="114" height="128" rx="3" fill="url(#shR)"/>
<rect y="150" width="340" height="12" rx="3" fill="var(--metal-a)"/><path d="M122 150v-18h30v18z" fill="var(--metal-c)"/><rect x="104" y="144" width="66" height="6" rx="2" fill="var(--metal-b)"/><rect x="60" y="36" width="154" height="100" rx="7" fill="var(--metal-d)"/><rect x="67" y="43" width="140" height="84" rx="2" fill="#061716"/>
<g fill="var(--glow)"><rect x="77" y="53" width="54" height="6" rx="3" opacity=".9"/><rect x="77" y="66" width="84" height="4" rx="2" opacity=".45"/><rect x="77" y="76" width="70" height="4" rx="2" opacity=".45"/><rect x="77" y="86" width="78" height="4" rx="2" opacity=".45"/></g><path class="a-trace" d="M77 110h22l6-12 8 20 7-14 5 6h62" fill="none" stroke="var(--glow)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M67 43h50L80 127H67z" fill="#fff" opacity=".06"/>
<rect x="182" y="143" width="72" height="7" rx="2" fill="var(--metal-c)"/><rect x="22" y="128" width="20" height="22" rx="3" fill="var(--prop-c)"/><path d="M42 133q9 1 0 9" fill="none" stroke="var(--prop-c)" stroke-width="3" stroke-linecap="round"/>
<rect x="290" y="144" width="38" height="6" rx="3" fill="var(--metal-c)"/><path d="M309 144V92l-26-26" stroke="var(--metal-a)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M262 78l22-24 15 13-22 24z" fill="var(--prop-a)"/><path class="a-pulse" d="M272 86L230 150h88z" fill="var(--lamp)" opacity=".3"/><rect x="240" y="139" width="44" height="5" fill="var(--sheet)"/><rect x="244" y="134" width="44" height="5" fill="var(--prop-b)"/>
<rect x="112" y="176" width="92" height="74" rx="14" fill="var(--trim)"/><rect x="112" y="176" width="92" height="74" rx="14" fill="none" stroke="var(--metal-c)" stroke-width="2" opacity=".6"/><rect x="154" y="250" width="8" height="26" fill="var(--metal-d)"/><path d="M124 288q34-22 68 0" stroke="var(--metal-d)" stroke-width="6" fill="none" stroke-linecap="round"/>` },

  noticeboard: { w: 200, h: 140, svg: `<rect width="200" height="140" rx="5" fill="var(--metal-c)"/><rect x="7" y="7" width="186" height="126" rx="2" fill="var(--prop-b)"/><rect x="7" y="7" width="186" height="126" rx="2" fill="#3A2A12" opacity=".42"/>
<rect x="18" y="18" width="62" height="52" fill="var(--sheet)" transform="rotate(-3 49 44)"/><g stroke="var(--metal-b)" stroke-width="1.4" transform="rotate(-3 49 44)"><path d="M18 31h62M18 44h62M18 57h62M34 18v52M49 18v52M64 18v52"/></g><rect x="35" y="45" width="13" height="11" fill="var(--prop-a)" opacity=".8" transform="rotate(-3 49 44)"/>
<rect x="96" y="16" width="40" height="40" fill="var(--lamp)" transform="rotate(4 116 36)"/><path d="M103 28h26M103 36h20M103 44h23" stroke="var(--lamp-ink)" stroke-width="2" stroke-linecap="round" transform="rotate(4 116 36)"/>
<rect x="146" y="22" width="38" height="50" fill="var(--prop-c)"/><path d="M153 34h24M153 42h24M153 50h16" stroke="var(--sheet)" stroke-width="2.4" stroke-linecap="round"/>
<rect x="22" y="82" width="74" height="40" fill="var(--sheet)"/><path d="M30 94h58M30 102h58M30 110h36" stroke="var(--metal-b)" stroke-width="2.4" stroke-linecap="round"/><rect x="108" y="78" width="76" height="46" fill="var(--sheet)" transform="rotate(2 146 101)"/><path d="M118 112l12-14 10 8 12-18 14 12" fill="none" stroke="var(--prop-a)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="rotate(2 146 101)"/>
<g fill="var(--prop-a)"><circle cx="49" cy="18" r="3.5"/><circle cx="116" cy="17" r="3.5"/><circle cx="59" cy="84" r="3.5"/></g><g fill="var(--metal-a)"><circle cx="165" cy="24" r="3.5"/><circle cx="146" cy="80" r="3.5"/></g>` },

  posterhands: { w: 110, h: 140, svg: `<rect width="110" height="140" rx="4" fill="var(--sheet)"/><rect width="110" height="28" rx="4" fill="var(--prop-c)"/><path d="M14 14h52" stroke="var(--sheet)" stroke-width="5" stroke-linecap="round"/>
<path d="M38 96V62a5 5 0 0 1 10 0v-8a5 5 0 0 1 10 0v6a5 5 0 0 1 10 0v10a5 5 0 0 1 10 0v24q0 18-20 18t-20-16z" fill="var(--prop-b)" stroke="var(--metal-c)" stroke-width="2" stroke-linejoin="round"/><g fill="var(--prop-c)"><path d="M24 52q5 8 0 12-5-4 0-12zM90 44q5 8 0 12-5-4 0-12zM22 84q4 6 0 10-4-4 0-10z"/></g><path d="M16 122h78M16 131h50" stroke="var(--metal-b)" stroke-width="3" stroke-linecap="round"/>` },

  posterheart: { w: 110, h: 140, svg: `<rect width="110" height="140" rx="4" fill="var(--sheet)"/><path d="M14 16h60M14 26h36" stroke="var(--sheet-ink)" stroke-width="4" stroke-linecap="round"/>
<path d="M48 54V40M60 54V36M70 58l10-12" stroke="var(--prop-c)" stroke-width="7" stroke-linecap="round"/><path d="M55 108Q22 90 28 66q6-16 27-6 21-10 27 6 6 24-27 42z" fill="var(--prop-a)"/><path d="M40 70q6 14 16 24M68 68q-2 10-10 18" fill="none" stroke="var(--sheet)" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M86 62h14M86 80h14M10 76h14" stroke="var(--metal-b)" stroke-width="2"/><path d="M16 122h78M16 131h50" stroke="var(--metal-b)" stroke-width="3" stroke-linecap="round"/>` },

  /* A thirsty plant. It perks up and flowers once it is watered. */
  plant: { w: 120, h: 200, svg: `<ellipse cx="60" cy="194" rx="46" ry="5" fill="#000" opacity=".28"/>
<g class="un-bloom" fill="var(--metal-c)"><path d="M60 136Q28 84 4 122Q34 104 60 136z"/><path d="M60 136Q92 84 116 122Q86 104 60 136z"/><path d="M60 136Q40 70 16 86Q46 84 60 136z"/><path d="M60 136Q80 70 104 86Q74 84 60 136z"/><path d="M60 136Q58 80 66 62Q70 90 60 136z"/></g>
<g class="if-bloom a-sway"><g fill="var(--prop-c)"><path d="M60 136Q26 96 8 60Q50 84 60 136z"/><path d="M60 136Q94 96 112 60Q70 84 60 136z"/><path d="M60 136Q36 70 34 24Q60 70 60 136z"/><path d="M60 136Q84 70 86 24Q60 70 60 136z"/></g><path d="M60 136V40" stroke="var(--metal-c)" stroke-width="4" stroke-linecap="round"/><g fill="var(--lamp)"><circle cx="60" cy="16" r="9"/><circle cx="46" cy="27" r="9"/><circle cx="74" cy="27" r="9"/><circle cx="51" cy="43" r="9"/><circle cx="69" cy="43" r="9"/></g><circle cx="60" cy="31" r="8" fill="var(--prop-a)"/></g>
<path d="M30 142h60l-8 52H38z" fill="var(--prop-a)"/><rect x="25" y="132" width="70" height="14" rx="4" fill="var(--prop-a)"/><path d="M60 146h30l-8 48H60z" fill="#000" opacity=".16"/><rect x="25" y="132" width="70" height="5" rx="2" fill="#fff" opacity=".18"/>` },

  linen: { w: 160, h: 170, svg: `<ellipse cx="80" cy="164" rx="78" ry="5" fill="#000" opacity=".28"/><path d="M10 10V150M150 10V150" stroke="var(--metal-a)" stroke-width="6" stroke-linecap="round"/><rect x="8" y="66" width="144" height="8" rx="3" fill="var(--metal-b)"/><rect x="8" y="132" width="144" height="8" rx="3" fill="var(--metal-b)"/><rect x="4" y="4" width="152" height="8" rx="3" fill="var(--metal-b)"/>
<g><rect x="22" y="48" width="52" height="18" rx="4" fill="var(--sheet)"/><rect x="22" y="32" width="52" height="18" rx="4" fill="var(--prop-c)"/><rect x="22" y="18" width="52" height="16" rx="4" fill="var(--sheet)"/><rect x="86" y="44" width="52" height="22" rx="4" fill="var(--prop-b)"/><rect x="86" y="26" width="52" height="20" rx="4" fill="var(--sheet)"/><rect x="22" y="112" width="52" height="20" rx="4" fill="var(--prop-c)"/><rect x="22" y="94" width="52" height="20" rx="4" fill="var(--prop-c)" opacity=".7"/><rect x="86" y="100" width="54" height="32" rx="3" fill="var(--prop-a)"/><rect x="94" y="109" width="26" height="8" fill="var(--sheet)"/></g><path d="M22 57h52M22 41h52M86 55h52M22 122h52" stroke="#000" stroke-width="1.5" opacity=".14"/><g fill="var(--metal-d)"><circle cx="14" cy="156" r="8"/><circle cx="146" cy="156" r="8"/></g><g fill="var(--metal-a)"><circle cx="14" cy="156" r="3"/><circle cx="146" cy="156" r="3"/></g>` },

  stool: { w: 70, h: 112, svg: `<ellipse cx="35" cy="106" rx="34" ry="4" fill="#000" opacity=".28"/><path d="M8 100l27-26 27 26M35 74v28" stroke="var(--metal-b)" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="32" y="12" width="6" height="64" fill="var(--metal-b)"/><rect x="4" width="62" height="15" rx="7" fill="var(--prop-c)"/><rect x="4" width="62" height="5" rx="2.5" fill="#fff" opacity=".2"/><g fill="var(--metal-d)"><circle cx="8" cy="103" r="5"/><circle cx="62" cy="103" r="5"/><circle cx="35" cy="105" r="5"/></g>` },

  bin: { w: 60, h: 86, svg: `<ellipse cx="30" cy="82" rx="28" ry="4" fill="#000" opacity=".28"/><path d="M7 16h46l-5 66H12z" fill="var(--metal-c)"/><path d="M30 16h23l-5 66H30z" fill="#000" opacity=".15"/><rect x="2" y="6" width="56" height="12" rx="5" fill="var(--metal-b)"/><rect x="22" y="78" width="16" height="6" rx="2" fill="var(--metal-a)"/>` },

  sign: { w: 150, h: 54, svg: `<rect width="150" height="54" rx="5" fill="var(--trim)"/><rect x="4" y="4" width="142" height="46" rx="3" fill="none" stroke="var(--metal-c)" stroke-width="2"/><text x="75" y="24" ${MONO} font-size="13" text-anchor="middle" fill="var(--glow)">SIM LAB 2</text><text x="75" y="42" ${MONO} font-size="11" text-anchor="middle" fill="var(--metal-a)">NIGHT MODE</text>` },

  /* Foreground silhouettes, from the existing scene. */
  forechair: { w: 200, h: 240, svg: `<g transform="translate(60 -620)"><path d="M-60 860V640q40-26 92-14 60 10 66 60l-4 40h46v26H86l-10 60v48z" fill="var(--night-bg)"/><path d="M-60 640q40-26 92-14 60 10 66 60" fill="none" stroke="var(--metal-c)" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>` },
  foreplant: { w: 290, h: 290, svg: `<g transform="translate(142 206) scale(1.75)"><g class="a-sway2">${['-34 -40 -58 -70Q-10 -44', '-18 -58 -31 -102Q-5 -64', '4 -66 7 -116Q1 -73', '24 -54 41 -94Q7 -59', '40 -36 68 -63Q12 -40', '-46 -18 -78 -32Q-14 -20', '48 -14 82 -24Q14 -15'].map((d) => `<path d="M0 0Q${d} 0 0z" fill="var(--night-bg)"/>`).join('')}</g><path d="M-26 0H26L18 46H-18z" fill="var(--trim)"/><path d="M-26 0H26" fill="none" stroke="var(--metal-c)" stroke-width="1.5" stroke-linecap="round"/></g>` },
});

/* ---------------------------------------------------------------------------
   FLOOR PLAN
   Three views side by side. Each view has two layouts: L for wide screens
   (a 1440 x 800 frame) and P for phones held upright (a 600 x 900 frame).
   place: [sprite, view, L [x, y, scale] or null, P [x, y, scale] or null, layer]
   --------------------------------------------------------------------------- */
const FRAME = { L: { w: 1440, h: 800, ceil: 46, rail: 462, floor: 600, safe: [60, 740] }, P: { w: 600, h: 900, ceil: 64, rail: 548, floor: 690, safe: [96, 838] } };
const VIEWS = [
  { id: 'scrub', name: 'Scrub corner', hint: 'the window, the sink and the PPE station' },
  { id: 'bed', name: 'Bedside', hint: 'the exit door, the whiteboard and the bed' },
  { id: 'med', name: 'Med station', hint: 'the med cart and the supply cabinet' },
];
const PLACE = [
  // Scrub corner
  ['window', 0, [96, 78, 1.1], [22, 112, 0.92], 'mid'],
  ['sink', 0, [166, 424, 1], [26, 552, 1.08], 'mid'],
  ['panel', 0, [468, 178, 1.05], [238, 396, 0.9], 'mid'],
  ['skeleton', 0, [486, 372, 1.08], [248, 508, 1.02], 'mid'],
  ['pperack', 0, [668, 128, 1.2], [322, 108, 1.02], 'mid'],
  ['bin', 0, [716, 566, 1], null, 'mid'],
  ['stool', 0, [850, 540, 1], null, 'mid'],
  ['coat', 0, [1058, 150, 1.22], [382, 430, 0.98], 'mid'],
  ['posterhands', 0, [1272, 150, 1.05], null, 'mid'],
  ['forechair', 0, [-30, 600, 1], null, 'fore'],
  // Bedside
  ['whiteboard', 1, [84, 122, 1.9], [292, 112, 1.62], 'mid'],
  ['linen', 1, [96, 486, 1], null, 'mid'],
  ['stool', 1, [300, 540, 1], null, 'mid'],
  ['bin', 1, [420, 566, 1], null, 'mid'],
  ['clock', 1, [500, 84, 0.95], [196, 150, 0.9], 'mid'],
  ['sanitizer', 1, [540, 300, 1], [258, 430, 0.95], 'mid'],
  ['door', 1, [590, 136, 1.72], [14, 292, 1.72], 'mid'],
  ['curtain', 1, [866, 46, 1], null, 'mid'],
  ['monitor', 1, [968, 84, 1.5], [338, 306, 1.24], 'mid'],
  ['wallpanel', 1, [958, 332, 1], null, 'mid'],
  ['bed', 1, [880, 392, 1], [276, 500, 0.92], 'mid'],
  ['ivpole', 1, [1175, 367, 1], null, 'mid'],
  ['table', 1, [978, 540, 1.5], [330, 676, 1.2], 'mid'],
  ['sign', 1, [1262, 118, 1], null, 'mid'],
  // Med station
  ['noticeboard', 2, [70, 120, 1.15], [34, 116, 1.34], 'mid'],
  ['cart', 2, [112, 372, 1.45], [34, 470, 1.62], 'mid'],
  ['posterheart', 2, [352, 150, 1.05], null, 'mid'],
  ['cabinet', 2, [520, 132, 2.12], [338, 292, 2.04], 'mid'],
  ['desk', 2, [838, 344, 1.04], null, 'mid'],
  ['posterhands', 2, [920, 138, 1], [404, 124, 1.08], 'mid'],
  ['plant', 2, [1246, 420, 1.2], [252, 630, 0.86], 'mid'],
  ['foreplant', 2, [1300, 610, 1], null, 'fore'],
];

/* Things the student can tap. Boxes are [x, y, w, h] inside the view's frame.
   kind: puzzle (shows a lock or tick tag), key (needed on the way, shows a glint), extra (a surprise). */
const SPOTS = [
  { id: 'window', view: 0, name: 'Window', kind: 'extra', L: [96, 78, 330, 320], P: [22, 112, 276, 268] },
  { id: 'sink', view: 0, name: 'Sink', kind: 'extra', L: [166, 424, 192, 224], P: [26, 552, 208, 242] },
  { id: 'panel', view: 0, name: 'Switch panel', kind: 'key', L: [462, 172, 106, 136], P: [232, 392, 94, 116] },
  { id: 'skeleton', view: 0, name: 'Skeleton', kind: 'extra', L: [480, 372, 122, 284], P: [244, 512, 112, 262] },
  { id: 'ppe', view: 0, name: 'PPE station', kind: 'puzzle', q: 'order', L: [668, 128, 312, 324], P: [322, 108, 266, 276] },
  { id: 'coat', view: 0, name: 'Lab coat', kind: 'key', L: [1058, 150, 184, 340], P: [382, 430, 148, 274] },
  { id: 'whiteboard', view: 1, name: 'Whiteboard', kind: 'extra', L: [84, 122, 342, 214], P: [292, 112, 292, 182] },
  { id: 'door', view: 1, name: 'Exit door', kind: 'door', L: [590, 136, 242, 468], P: [14, 292, 242, 468] },
  { id: 'monitor', view: 1, name: 'Monitor', kind: 'puzzle', q: 'pairs', L: [968, 100, 226, 172], P: [338, 322, 186, 142] },
  { id: 'bed', view: 1, name: 'Bed', kind: 'puzzle', q: 'mc', L: [880, 430, 340, 250], P: [276, 536, 314, 250] },
  { id: 'cart', view: 2, name: 'Med cart', kind: 'puzzle', q: 'dose', L: [112, 372, 204, 290], P: [34, 470, 228, 324] },
  { id: 'cabinet', view: 2, name: 'Supply cabinet', kind: 'puzzle', q: 'select', L: [520, 132, 255, 492], P: [338, 292, 245, 474] },
  { id: 'plant', view: 2, name: 'Plant', kind: 'extra', L: [1246, 430, 144, 232], P: [258, 640, 86, 160] },
];

/* Walls, floor and ceiling for the whole three-view world, drawn to suit the layout. */
function backdrop(mode) {
  const F = FRAME[mode], W = F.w * 3, c = F.ceil, r = F.rail, f = F.floor, x0 = -900, ww = W + 1800;
  let s = `<defs><linearGradient id="gWall" gradientUnits="userSpaceOnUse" x1="0" y1="${c}" x2="0" y2="${f}"><stop offset="0" stop-color="var(--wall-b)"/><stop offset="1" stop-color="var(--wall-a)"/></linearGradient><linearGradient id="gFloor" gradientUnits="userSpaceOnUse" x1="0" y1="${f}" x2="0" y2="${f + 260}"><stop offset="0" stop-color="var(--floor-a)"/><stop offset="1" stop-color="var(--floor-b)"/></linearGradient><linearGradient id="gMoon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3FF" stop-opacity=".2"/><stop offset="1" stop-color="#BFE3FF" stop-opacity="0"/></linearGradient></defs>`;
  s += `<rect x="${x0}" y="-900" width="${ww}" height="${f + 900}" fill="url(#gWall)"/>`;
  let seams = ''; for (let x = 20; x < W; x += mode === 'L' ? 206 : 150) seams += `M${x} ${c}V${r + 8}`;
  s += `<path d="${seams}" fill="none" stroke="var(--wall-b)" stroke-width="2" opacity=".7"/>`;
  s += `<rect x="${x0}" y="${r + 14}" width="${ww}" height="${f - r - 14}" fill="var(--wall-b)" opacity=".75"/><rect x="${x0}" y="${r}" width="${ww}" height="12" fill="var(--metal-c)"/><rect x="${x0}" y="${r}" width="${ww}" height="4" fill="var(--metal-b)"/><rect x="${x0}" y="${f - 12}" width="${ww}" height="14" fill="var(--trim)"/>`;
  s += `<rect x="${x0}" y="-900" width="${ww}" height="${c + 900}" fill="var(--trim)"/><path d="M${x0} ${c}H${x0 + ww}" stroke="var(--metal-d)" stroke-width="4"/>`;
  // floor
  s += `<rect x="${x0}" y="${f}" width="${ww}" height="1200" fill="url(#gFloor)"/>`;
  let lines = ''; const mid = W / 2, step = mode === 'L' ? 92 : 75;
  for (let x = mid - step * 40; x <= mid + step * 40; x += step) lines += `M${x} ${f}L${mid + (x - mid) * 1.7} ${f + 420}`;
  [16, 38, 68, 110, 168, 250, 360].forEach((d) => { lines += `M${x0} ${f + d}H${x0 + ww}`; });
  s += `<path d="${lines}" fill="none" stroke="var(--metal-d)" stroke-width="1.5" opacity=".6"/>`;
  // the two end walls
  s += `<rect x="${x0}" y="-900" width="${-x0 + 8}" height="${f + 900}" fill="#000" opacity=".3"/><path d="M8 ${c}V${f}" stroke="var(--trim)" stroke-width="5"/><rect x="${W - 8}" y="-900" width="900" height="${f + 900}" fill="#000" opacity=".3"/><path d="M${W - 8} ${c}V${f}" stroke="var(--trim)" stroke-width="5"/>`;
  // ceiling lights: one bright panel over the exit, the rest wake up with the lights switch
  const lw = mode === 'L' ? 190 : 130, ly = c - 26;
  const light = (x, on) => on ? `<g class="flicker"><rect x="${x}" y="${ly}" width="${lw}" height="22" rx="2" fill="var(--lamp)"/><rect x="${x}" y="${ly}" width="${lw}" height="6" rx="2" fill="#fff" opacity=".5"/></g>` : `<rect x="${x}" y="${ly + 2}" width="${lw}" height="18" rx="2" fill="var(--metal-d)"/><rect x="${x + 6}" y="${ly + 6}" width="${lw - 12}" height="9" fill="var(--metal-c)" opacity=".7"/><rect class="if-lights" x="${x}" y="${ly}" width="${lw}" height="22" rx="2" fill="#F4FFF8"/>`;
  const door = PLACE.find((p) => p[0] === 'door')[mode === 'L' ? 2 : 3], dcx = F.w + door[0] + 70 * door[2];
  [0, 1, 2].forEach((v) => { const o = v * F.w; if (mode === 'L') { s += light(o + 300, false) + light(o + 950, false); } else { if (v !== 1) s += light(o + 235, false); else s += light(o + 420, false); } });
  s += light(dcx - lw / 2, true);
  s += `<path d="M${dcx - lw / 2} ${c}h${lw}l${mode === 'L' ? 180 : 120} ${f + 120 - c}h${-lw - (mode === 'L' ? 360 : 240)}z" fill="url(#gBeam)" opacity=".5"/><ellipse cx="${dcx}" cy="${f + 50}" rx="${mode === 'L' ? 230 : 170}" ry="30" fill="var(--lamp)" opacity=".12"/>`;
  // moonlight from the window
  const win = PLACE.find((p) => p[0] === 'window')[mode === 'L' ? 2 : 3], wx = win[0] + 20 * win[2], wy = win[1] + 280 * win[2], wl = 260 * win[2];
  s += `<path d="M${wx} ${wy}h${wl}l${mode === 'L' ? 150 : 90} ${f + 150 - wy}h${-wl}z" fill="url(#gMoon)"/>`;
  return s;
}
/* ---------------------------------------------------------------------------
   CLOSE-UP ART
   Bigger drawings for the zoomed-in views, plus the icons for things in the bag.
   --------------------------------------------------------------------------- */
const ICON = {
  prev: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  key: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="16" r="8.5" fill="none" stroke="var(--lamp)" stroke-width="5"/><path d="M22 22l18 18M33 33l5-5M39 39l4-4" fill="none" stroke="var(--lamp)" stroke-width="5" stroke-linecap="round"/></svg>',
  penlight: '<svg viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(-40 24 24)"><rect x="5" y="19" width="34" height="10" rx="5" fill="var(--metal-a)"/><rect x="33" y="17" width="9" height="14" rx="3" fill="var(--metal-c)"/><rect x="9" y="15" width="18" height="3" rx="1.5" fill="var(--metal-b)"/><circle cx="18" cy="24" r="2.5" fill="var(--prop-a)"/></g></svg>',
  batteries: '<svg viewBox="0 0 48 48" aria-hidden="true"><g><rect x="8" y="12" width="13" height="29" rx="3" fill="var(--prop-a)"/><rect x="8" y="12" width="13" height="10" rx="3" fill="var(--sheet-ink)"/><rect x="11.5" y="7" width="6" height="6" rx="1.5" fill="var(--metal-a)"/><rect x="27" y="12" width="13" height="29" rx="3" fill="var(--prop-a)"/><rect x="27" y="12" width="13" height="10" rx="3" fill="var(--sheet-ink)"/><rect x="30.5" y="7" width="6" height="6" rx="1.5" fill="var(--metal-a)"/></g></svg>',
  torch: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 14L46 2v20z" fill="var(--lamp)" opacity=".75"/><g transform="rotate(-40 22 28)"><rect x="3" y="23" width="34" height="10" rx="5" fill="var(--metal-a)"/><rect x="31" y="21" width="9" height="14" rx="3" fill="var(--lamp)"/><rect x="7" y="19" width="18" height="3" rx="1.5" fill="var(--metal-b)"/><circle cx="16" cy="28" r="2.5" fill="var(--glow)"/></g></svg>',
  cup: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 9h26l-4 32H15z" fill="var(--sheet)"/><path d="M12 17h24" stroke="var(--prop-c)" stroke-width="4"/><ellipse cx="24" cy="9" rx="13" ry="3" fill="var(--metal-a)"/></svg>',
  water: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 9h26l-4 32H15z" fill="var(--sheet)"/><path d="M12 17h24" stroke="var(--prop-c)" stroke-width="4"/><ellipse cx="24" cy="9" rx="13" ry="3" fill="#7CCBFF"/><path d="M40 20q5 8 0 12-5-4 0-12z" fill="#7CCBFF"/></svg>',
  lock: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="1" y="6" width="10" height="7" rx="1.6" fill="currentColor"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.4 3.5L12 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  doorIcon: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="1" width="9" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="7.5" r="1.1" fill="currentColor"/></svg>',
  left: '<svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M15 4L6 13l9 9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  right: '<svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M7 4l9 9-9 9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V3M3 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  note: '<svg width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="M8 22V4l11-3v17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="5" cy="22" rx="4.5" ry="3.5" fill="currentColor"/><ellipse cx="16" cy="19" rx="4.5" ry="3.5" fill="currentColor"/></svg>',
  del: '<svg width="28" height="20" viewBox="0 0 30 22" aria-hidden="true"><path d="M9 2h18v18H9L2 11z M14 7l8 8M22 7l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  padlock: '<svg viewBox="0 0 96 110" aria-hidden="true"><path d="M26 52V34a22 22 0 0 1 44 0v18" fill="none" stroke="var(--metal-a)" stroke-width="11"/><rect x="12" y="48" width="72" height="56" rx="9" fill="var(--lamp)"/><rect x="12" y="48" width="72" height="14" rx="7" fill="#fff" opacity=".3"/><circle cx="48" cy="72" r="7" fill="var(--lamp-ink)"/><path d="M48 74v14" stroke="var(--lamp-ink)" stroke-width="7" stroke-linecap="round"/></svg>',
  bottle: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="3" width="14" height="8" rx="2" fill="var(--sheet)"/><rect x="11" y="10" width="26" height="35" rx="5" fill="var(--prop-a)"/><rect x="11" y="20" width="26" height="15" fill="var(--sheet)"/><path d="M15 25h18M15 30h12" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></svg>',
};

/* The four PPE items, drawn to hang on the rack. */
const PPE_ART = {
  gown: '<svg viewBox="0 0 80 90" aria-hidden="true"><path d="M40 4v8M18 26l22-14 22 14" fill="none" stroke="var(--metal-a)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 24q22-10 44 0l12 30-11 6-5-14v40H22V46l-5 14-11-6z" fill="var(--prop-b)"/><path d="M31 22q9 9 18 0" fill="none" stroke="var(--metal-c)" stroke-width="2.4"/><path d="M22 58h36" stroke="var(--lamp)" stroke-width="5"/></svg>',
  mask: '<svg viewBox="0 0 80 90" aria-hidden="true"><path d="M18 40q-12-2-12 8t12 6M62 40q12-2 12 8t-12 6" fill="none" stroke="var(--metal-a)" stroke-width="3"/><rect x="16" y="28" width="48" height="36" rx="12" fill="var(--sheet)"/><rect x="16" y="28" width="48" height="36" rx="12" fill="var(--prop-c)" opacity=".45"/><path d="M22 40h36M22 47h36M22 54h36" stroke="var(--metal-c)" stroke-width="2" stroke-linecap="round" opacity=".7"/><rect x="30" y="29" width="20" height="4" rx="2" fill="var(--metal-b)"/></svg>',
  goggles: '<svg viewBox="0 0 80 90" aria-hidden="true"><path d="M12 42q28-30 56 0" fill="none" stroke="var(--metal-d)" stroke-width="5" stroke-linecap="round"/><rect x="6" y="36" width="30" height="26" rx="11" fill="var(--glow)" opacity=".9"/><rect x="44" y="36" width="30" height="26" rx="11" fill="var(--glow)" opacity=".9"/><rect x="6" y="36" width="30" height="26" rx="11" fill="none" stroke="var(--metal-a)" stroke-width="3.5"/><rect x="44" y="36" width="30" height="26" rx="11" fill="none" stroke="var(--metal-a)" stroke-width="3.5"/><path d="M36 48h8" stroke="var(--metal-a)" stroke-width="4"/><path d="M12 44l8-5M50 44l8-5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></svg>',
  gloves: '<svg viewBox="0 0 80 90" aria-hidden="true"><path d="M27 82V52l-9-15a4.2 4.2 0 0 1 7-5l6 9V16a4.5 4.5 0 0 1 9 0v-3a4.5 4.5 0 0 1 9 0v5a4.5 4.5 0 0 1 9 0v8a4.2 4.2 0 0 1 8 0v30q0 10-7 13v13z" fill="var(--prop-c)"/><path d="M27 72h41" stroke="var(--sheet)" stroke-width="3" opacity=".7"/><path d="M40 16v22M49 18v20M58 26v14" stroke="var(--metal-c)" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>',
};

/* "You", getting dressed as items are chosen. Layers: w-gown, w-mask, w-goggles, w-gloves. */
const YOU_ART = `<svg viewBox="0 0 120 190" aria-hidden="true"><path d="M44 150v34M76 150v34" stroke="var(--prop-c)" stroke-width="16" stroke-linecap="round"/><path d="M34 76L18 134M86 76l16 58" stroke="var(--prop-c)" stroke-width="14" stroke-linecap="round"/><path d="M32 68q28-12 56 0l6 86H26z" fill="var(--prop-c)"/><path d="M50 64q10 12 20 0" fill="var(--prop-b)"/>
<g class="w-gown"><path d="M34 76L18 132M86 76l16 56" stroke="var(--prop-b)" stroke-width="17" stroke-linecap="round"/><path d="M30 66q30-13 60 0l8 96H22z" fill="var(--prop-b)"/><path d="M27 112h66" stroke="var(--lamp)" stroke-width="6"/><path d="M50 63q10 10 20 0" fill="none" stroke="var(--metal-c)" stroke-width="2.5"/></g>
<circle cx="17" cy="140" r="9" fill="var(--prop-b)"/><circle cx="103" cy="140" r="9" fill="var(--prop-b)"/><g class="w-gloves"><circle cx="17" cy="140" r="10.5" fill="#7C6BD6"/><circle cx="103" cy="140" r="10.5" fill="#7C6BD6"/><path d="M12 128l12 4M108 128l-12 4" stroke="#7C6BD6" stroke-width="7" stroke-linecap="round"/></g>
<circle cx="60" cy="36" r="24" fill="var(--prop-b)"/><path d="M36 34q2-24 24-24t24 24q-10-14-24-14T36 34z" fill="var(--sheet-ink)"/><circle cx="51" cy="36" r="2.6" fill="var(--sheet-ink)"/><circle cx="69" cy="36" r="2.6" fill="var(--sheet-ink)"/><path d="M53 47q7 5 14 0" fill="none" stroke="var(--sheet-ink)" stroke-width="2.4" stroke-linecap="round"/>
<g class="w-mask"><path d="M42 44q-6-8-5-14M78 44q6-8 5-14" fill="none" stroke="var(--metal-a)" stroke-width="2"/><rect x="42" y="40" width="36" height="18" rx="8" fill="var(--sheet)"/><path d="M47 46h26M47 52h26" stroke="var(--metal-b)" stroke-width="1.6" stroke-linecap="round"/></g>
<g class="w-goggles"><path d="M36 36h48" stroke="var(--metal-d)" stroke-width="4"/><rect x="41" y="28" width="38" height="15" rx="7" fill="var(--glow)" opacity=".85"/><rect x="41" y="28" width="38" height="15" rx="7" fill="none" stroke="var(--metal-a)" stroke-width="2.5"/></g></svg>`;

const PIC = {
  /* Lab coat on its hook: badge, chest pocket (penlight) and side pocket (key). */
  coat: `<svg viewBox="0 0 320 330" aria-hidden="true"><rect width="320" height="330" fill="var(--wall-b)"/><path d="M60 0V330M250 0V330" stroke="var(--wall-a)" stroke-width="2" opacity=".5"/><rect y="20" width="320" height="12" fill="var(--metal-b)"/><circle cx="160" cy="26" r="10" fill="var(--metal-a)"/>
<path d="M160 28v14M100 82l60-40 60 40" fill="none" stroke="var(--metal-a)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M160 44l-68 32-42 72 12 150 32-4v36h132v-36l32 4 12-150-42-72z" fill="var(--sheet)"/><path d="M228 76l42 72-12 150-32-4z" fill="#000" opacity=".1"/><path d="M160 70V330" stroke="var(--metal-a)" stroke-width="3"/><path d="M160 44l-32 56 32 46 32-46z" fill="var(--metal-a)"/><path d="M160 58l-16 36 16 24 16-24z" fill="var(--prop-c)"/>
<g fill="var(--metal-b)"><circle cx="173" cy="190" r="4.5"/><circle cx="173" cy="240" r="4.5"/><circle cx="173" cy="290" r="4.5"/></g>
<path d="M115 136v14" stroke="var(--metal-c)" stroke-width="6"/><rect x="94" y="148" width="42" height="54" rx="4" fill="var(--prop-c)"/><rect x="100" y="155" width="30" height="22" rx="2" fill="var(--sheet)"/><circle cx="115" cy="163" r="5" fill="var(--metal-b)"/><path d="M106 177q9-11 18 0z" fill="var(--metal-b)"/><path d="M101 185h28M101 193h18" stroke="var(--sheet)" stroke-width="3" stroke-linecap="round"/>
<g class="un-pen"><rect x="212" y="116" width="13" height="62" rx="6.5" fill="var(--lamp)"/><rect x="212" y="116" width="13" height="13" rx="5" fill="var(--metal-c)"/><path d="M229 124v32" stroke="var(--metal-c)" stroke-width="3.5" stroke-linecap="round"/></g><path d="M192 150h50v50q-25 10-50 0z" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="3"/>
<g class="un-keytaken"><circle cx="112" cy="246" r="10" fill="none" stroke="var(--lamp)" stroke-width="5"/></g><path d="M84 250h58v56q-29 10-58 0z" fill="var(--sheet)" stroke="var(--metal-b)" stroke-width="3"/></svg>`,

  /* The bed, the manikin and the dark space underneath. */
  bed: `<svg viewBox="0 0 400 290" aria-hidden="true"><rect width="400" height="290" fill="var(--wall-b)"/><rect y="226" width="400" height="64" fill="var(--floor-a)"/><rect y="220" width="400" height="8" fill="var(--trim)"/>
<path d="M330 30v120" stroke="var(--metal-b)" stroke-width="4"/><path d="M316 36h28v34q-14 10-28 0z" fill="var(--sheet)" opacity=".9"/><path d="M316 52h28v18q-14 10-28 0z" fill="var(--prop-c)"/><path d="M330 80c0 40-30 30-36 62" fill="none" stroke="var(--metal-a)" stroke-width="2.5"/>
<rect x="16" y="50" width="18" height="196" rx="7" fill="var(--metal-a)"/><rect x="368" y="110" width="16" height="136" rx="7" fill="var(--metal-a)"/>
<rect x="30" y="146" width="344" height="44" rx="9" fill="var(--sheet)"/><rect x="30" y="170" width="344" height="20" rx="9" fill="#000" opacity=".1"/><rect x="24" y="186" width="356" height="18" rx="5" fill="var(--metal-c)"/>
<rect x="38" y="112" width="118" height="44" rx="20" fill="var(--sheet)"/><rect x="38" y="136" width="118" height="20" rx="10" fill="#000" opacity=".08"/>
<ellipse cx="96" cy="110" rx="34" ry="31" fill="var(--prop-b)"/><path d="M62 106q4-28 34-28t34 28q-12-12-34-12t-34 12z" fill="var(--metal-c)"/>
<g class="un-pupils" fill="none" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round"><path d="M80 110q6 5 12 0M102 110q6 5 12 0"/></g><g class="if-pupils"><circle cx="86" cy="110" r="6" fill="#fff"/><circle cx="108" cy="110" r="6" fill="#fff"/><circle cx="86" cy="110" r="2.6" fill="var(--sheet-ink)"/><circle cx="108" cy="110" r="2.6" fill="var(--sheet-ink)"/></g><path d="M88 126q8 6 16 0" fill="none" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round"/>
<path d="M130 150q8-36 60-36h184v76H130z" fill="var(--prop-c)"/><path d="M130 150q8-36 60-36h34q-46 8-56 44z" fill="var(--sheet)"/><path d="M240 114v76M300 114v76M356 114v76" stroke="#000" stroke-width="2" opacity=".12"/>
<path d="M178 140q64-12 124 8" fill="none" stroke="var(--prop-b)" stroke-width="22" stroke-linecap="round"/><rect x="248" y="126" width="30" height="27" rx="5" fill="var(--sheet)" stroke="var(--prop-a)" stroke-width="3" transform="rotate(8 263 140)"/><path d="M254 136h18M254 143h12" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round" transform="rotate(8 263 140)"/>
<rect x="44" y="204" width="10" height="36" fill="var(--metal-b)"/><rect x="350" y="204" width="10" height="36" fill="var(--metal-b)"/><g fill="var(--metal-d)"><circle cx="49" cy="248" r="11"/><circle cx="355" cy="248" r="11"/></g><g fill="var(--metal-a)"><circle cx="49" cy="248" r="4"/><circle cx="355" cy="248" r="4"/></g>
<rect x="60" y="204" width="284" height="52" fill="#020B0A"/>
<g class="un-lit"><path d="M186 244l10-22h40" fill="none" stroke="var(--metal-d)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="118" cy="238" r="2.4" fill="var(--metal-b)"/><circle cx="128" cy="238" r="2.4" fill="var(--metal-b)"/></g>
<g class="if-lit"><ellipse cx="204" cy="244" rx="132" ry="20" fill="var(--lamp)" opacity=".3"/><path d="M60 204h284v20q-142 26-284 0z" fill="var(--lamp)" opacity=".12"/><g transform="rotate(-7 210 232)"><rect x="176" y="214" width="70" height="36" rx="3" fill="var(--prop-a)"/><rect x="182" y="218" width="58" height="28" fill="var(--sheet)"/><rect x="198" y="210" width="26" height="9" rx="2" fill="var(--metal-a)"/><path d="M188 226h44M188 233h44M188 240h26" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></g><circle cx="122" cy="240" r="11" fill="var(--metal-b)"/><circle cx="110" cy="244" r="6" fill="var(--metal-b)"/><circle cx="133" cy="245" r="6" fill="var(--metal-b)"/><circle cx="118" cy="238" r="2.4" fill="var(--sheet-ink)"/><circle cx="127" cy="238" r="2.4" fill="var(--sheet-ink)"/></g></svg>`,

  /* The sink: tap handle, soap, paper cups. */
  sink: `<svg viewBox="0 0 400 290" aria-hidden="true"><rect width="400" height="290" fill="var(--wall-a)"/><path d="M0 60H400M0 120H400M0 180H400M80 0V200M160 0V200M240 0V200M320 0V200" stroke="var(--wall-b)" stroke-width="2" opacity=".6"/>
<rect y="200" width="400" height="90" fill="var(--metal-b)"/><rect y="200" width="400" height="8" fill="var(--metal-a)"/><rect x="96" y="206" width="210" height="66" rx="16" fill="var(--metal-d)"/><rect x="106" y="214" width="190" height="50" rx="12" fill="var(--trim)"/><circle cx="201" cy="246" r="8" fill="var(--metal-d)"/>
<path d="M228 204V112q0-36-36-36t-36 36v14" fill="none" stroke="var(--metal-a)" stroke-width="20" stroke-linecap="round"/><path d="M228 204V112q0-36-36-36" fill="none" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/><rect x="212" y="192" width="32" height="12" rx="4" fill="var(--metal-c)"/>
<g class="un-tap"><rect x="256" y="170" width="52" height="16" rx="8" fill="var(--metal-a)"/></g><g class="if-tap"><rect x="256" y="170" width="52" height="16" rx="8" fill="var(--metal-a)" transform="rotate(-38 262 178)"/></g><circle cx="262" cy="178" r="11" fill="var(--metal-c)"/><circle cx="262" cy="178" r="4" fill="var(--prop-c)"/><rect x="254" y="188" width="16" height="14" fill="var(--metal-c)"/>
<g class="if-tap"><path class="a-flow" d="M156 132V240" stroke="#7CCBFF" stroke-width="10" stroke-linecap="round" stroke-dasharray="16 8"/><path d="M156 132V240" stroke="#BFE7FF" stroke-width="4" opacity=".6"/><ellipse cx="156" cy="246" rx="24" ry="6" fill="#7CCBFF" opacity=".55"/></g>
<rect x="34" y="112" width="46" height="80" rx="9" fill="var(--sheet)"/><rect x="42" y="124" width="30" height="30" rx="4" fill="var(--prop-c)"/><path d="M50 192h14l-2 10h-10z" fill="var(--metal-b)"/><rect x="34" y="112" width="46" height="12" rx="6" fill="var(--metal-a)"/>
<g class="un-cup"><path d="M330 150h46l-6 50h-34z" fill="var(--sheet)"/><path d="M331 160h44" stroke="var(--prop-c)" stroke-width="5"/><path d="M328 138h50M329 144h48" stroke="var(--metal-a)" stroke-width="4" stroke-linecap="round"/><ellipse cx="353" cy="150" rx="23" ry="4" fill="var(--metal-a)"/></g><g class="if-cup"><path d="M330 198h46" stroke="var(--metal-c)" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/></g></svg>`,
};

/* A small picture of the room for the start and end screens. */
function coverArt(open, digits) {
  const at = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[n].svg}</g>`;
  let board = at('whiteboard', 60, 60, 1.3); (digits || []).forEach((d) => { board = board.replace('>?</text>', `>${d}</text>`); });
  return `<svg viewBox="0 0 900 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><defs><linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wall-b)"/><stop offset="1" stop-color="var(--wall-a)"/></linearGradient></defs>
<rect x="-2000" y="-600" width="4900" height="930" fill="url(#cWall)"/><rect x="-2000" y="282" width="4900" height="48" fill="var(--floor-a)"/><rect x="-2000" y="270" width="4900" height="12" fill="var(--trim)"/><rect x="-2000" y="206" width="4900" height="8" fill="var(--metal-c)"/>
<path d="M392 -40h116l100 370H292z" fill="url(#gBeam)" opacity=".6"/>${open ? '<rect x="386" y="52" width="128" height="230" fill="var(--lamp)"/><path d="M386 282l-60 48h248l-60-48z" fill="var(--lamp)" opacity=".35"/>' : ''}
${board}${at('clock', 318, 40, 0.8)}${open ? '<rect x="424" y="14" width="52" height="17" rx="3" fill="var(--lamp)"/><text x="450" y="27" ' + MONO + ' font-size="13" text-anchor="middle" fill="var(--lamp-ink)">EXIT</text><rect x="376" y="42" width="10" height="244" fill="var(--trim)"/><rect x="514" y="42" width="10" height="244" fill="var(--trim)"/><rect x="376" y="40" width="148" height="12" fill="var(--trim)"/>' : at('door', 380, 14, 1)}${at('monitor', 612, 20, 0.95)}${at('bed', 560, 108, 0.72)}${at('skeleton', 250, 96, 0.76)}${at('cabinet', 800, 86, 0.9)}${at('sink', 880, 122, 0.74)}${at('window', -190, 30, 0.6)}</svg>`;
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
  /* Not a question: finding the chart under the bed gives the last number. */
  mc: { id: 'q5', kind: 'Look closer', find: true, prompt: 'Find the missing chart.' },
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
            select -> ['cdiff', ...] | mc -> 'chart' (found, not answered)
   returns: { result: 'ok' | 'no' | 'out', message, triesLeft,
              digit, explanation, answer }   (the last three only when the puzzle is over)
   --------------------------------------------------------------------------- */
async function checkAnswer(questionId, answer) {
  await new Promise((r) => setTimeout(r, 220));          // stands in for the network
  return mockServer.check(questionId, answer);
}
async function checkExitCode(code) {                     // the door is checked on the server too
  await new Promise((r) => setTimeout(r, 250));
  return mockServer.door(code);
}
const mockServer = (() => {
  const KEY = {
    q2: { type: 'order', answer: ['gown', 'mask', 'goggles', 'gloves'], digit: '4', explanation: 'The sequence is gown, mask or respirator, goggles or face shield, then gloves.' },
    q3: { type: 'pairs', answer: { na: 'r1', k: 'r2', glu: 'r3' }, digit: '1', explanation: 'Sodium is 135 to 145 mEq/L, potassium is 3.5 to 5.0 mEq/L, and fasting glucose is 70 to 99 mg/dL.' },
    q1: { type: 'dose', answer: 10, digit: '7', explanation: '500 mg divided by 250 mg is 2. Then 2 times 5 mL is 10 mL.' },
    q4: { type: 'select', answer: ['cdiff', 'mrsa'], digit: '2', explanation: 'C. difficile infection and MRSA wound infection call for contact precautions. Pulmonary tuberculosis is airborne and influenza is droplet.' },
    q5: { type: 'find', answer: 'chart', digit: '9', explanation: 'You found the missing chart, and the last number was clipped to it.' },
  };
  let wrong = {}, done = {};
  return {
    reset() { wrong = {}; done = {}; },
    check(id, a) {
      const k = KEY[id]; let ok = false, message = '';
      if (k.type === 'dose') { ok = Math.abs(parseFloat(a) - k.answer) < 1e-9; message = `${a} ${k.unit ?? 'mL'} doesn\u2019t open this lock.`; }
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
   Every sound is made in code with WebAudio, the same way as the existing app,
   so there are no audio files. Sound stays off until the student turns it on.
   T = tone [frequency, start, length, wave, volume, slide-to]
   N = noise [filter, start, length, sharpness, volume, slide-to]
   --------------------------------------------------------------------------- */
const T = (f, at, d, w, v, to) => ({ k: 't', f, at, d, w: w || 'sine', v: v || 0.2, to });
const N = (f, at, d, q, v, to) => ({ k: 'n', f, at, d, q: q || 1, v: v || 0.2, to });
const SOUNDS = {
  dose: [N(700, 0, 0.22, 1.2, 0.5, 1600), N(300, 0.22, 0.06, 1, 0.7), T(1180, 0.34, 0.08, 'square', 0.06), T(1180, 0.46, 0.08, 'square', 0.06)],
  order: [N(2600, 0, 0.1, 6, 0.5, 3300), N(3100, 0.13, 0.12, 6, 0.5, 2300), T(1900, 0.27, 0.05, 'sine', 0.05, 2300)],
  pairs: [T(660, 0, 0.09, 'sine', 0.2), T(990, 0.12, 0.16, 'sine', 0.2)],
  select: [N(2400, 0, 0.04, 5, 0.6), N(2900, 0.07, 0.04, 5, 0.5), N(2200, 0.15, 0.06, 5, 0.5), T(2100, 0.02, 0.2, 'triangle', 0.05)],
  mc: [N(3800, 0, 0.09, 0.8, 0.22), N(5200, 0.1, 0.14, 0.8, 0.2), N(3200, 0.27, 0.1, 0.8, 0.14)],
  door: [N(420, 0, 0.05, 2, 0.8), N(380, 0.12, 0.05, 2, 0.8), T(120, 0.12, 0.1, 'triangle', 0.25, 80)],
  ok: [N(1800, 0, 0.03, 2, 0.6), T(523, 0.06, 0.2, 'triangle', 0.2), T(659, 0.16, 0.2, 'triangle', 0.2), T(784, 0.26, 0.45, 'triangle', 0.22)],
  no: [T(196, 0, 0.13, 'triangle', 0.3), T(165, 0.17, 0.22, 'triangle', 0.3)],
  lose: [T(440, 0, 1.1, 'triangle', 0.22, 70), N(500, 0, 1.1, 0.7, 0.2, 100)],
  key: [T(880, 0, 0.04, 'square', 0.035), N(2500, 0, 0.02, 2, 0.2)],
  del: [T(420, 0, 0.05, 'square', 0.04)],
  tap: [N(1700, 0, 0.03, 2, 0.35)],
  move: [N(700, 0, 0.05, 1.5, 0.5), T(300, 0, 0.05, 'triangle', 0.08)],
  match: [T(740, 0, 0.07, 'triangle', 0.12), T(988, 0.07, 0.1, 'triangle', 0.12)],
  hint: [T(1175, 0, 0.18, 'sine', 0.12), T(1480, 0.1, 0.18, 'sine', 0.12), T(1760, 0.2, 0.35, 'sine', 0.1)],
  close: [N(1100, 0, 0.09, 1, 0.3, 500)],
  start: [N(260, 0, 0.09, 1, 1), T(95, 0, 0.35, 'sine', 0.45, 55), N(1700, 0.2, 0.04, 3, 0.6)],
  warn: [T(784, 0, 0.12, 'triangle', 0.14), T(784, 0.2, 0.12, 'triangle', 0.14)],
  tick: [N(2300, 0, 0.025, 4, 0.35)],
  ready: [T(784, 0.5, 0.15, 'triangle', 0.13), T(988, 0.65, 0.15, 'triangle', 0.13), T(1175, 0.8, 0.5, 'triangle', 0.15)],
  // new for the big room
  pan: [N(500, 0, 0.3, 0.6, 0.12, 900)],
  zoom: [N(900, 0, 0.16, 1, 0.2, 1700)],
  pickup: [N(2600, 0, 0.03, 3, 0.4), T(880, 0.03, 0.08, 'triangle', 0.14), T(1320, 0.1, 0.16, 'triangle', 0.14)],
  switch: [N(1500, 0, 0.025, 3, 0.9), T(180, 0, 0.05, 'square', 0.06)],
  power: [T(220, 0, 0.5, 'sawtooth', 0.04, 880), T(660, 0.45, 0.09, 'sine', 0.18), T(990, 0.57, 0.16, 'sine', 0.18)],
  lights: [N(1500, 0, 0.025, 3, 0.9), T(120, 0.05, 0.5, 'sine', 0.07), N(6000, 0.05, 0.25, 2, 0.08)],
  unlock: [N(1900, 0, 0.03, 4, 0.8), N(900, 0.12, 0.05, 2, 0.9), T(150, 0.12, 0.12, 'triangle', 0.25, 90), N(600, 0.3, 0.3, 0.8, 0.25, 1400)],
  locked: [N(1200, 0, 0.04, 4, 0.6), N(1000, 0.09, 0.04, 4, 0.6)],
  drawer: [N(700, 0, 0.22, 1.2, 0.5, 1600), N(300, 0.22, 0.06, 1, 0.7)],
  water: [N(3000, 0, 0.7, 0.7, 0.16, 2200), T(900, 0.1, 0.08, 'sine', 0.04, 1500), T(1100, 0.3, 0.08, 'sine', 0.04, 1700)],
  click: [N(2200, 0, 0.02, 4, 0.7), T(1400, 0.02, 0.04, 'sine', 0.08)],
  bones: [0, 1, 2, 3, 4, 5].map((i) => N(1800 + (i % 3) * 500, i * 0.07, 0.03, 6, 0.6)),
  star: [T(2200, 0, 0.5, 'sine', 0.08, 900), T(3300, 0.05, 0.4, 'sine', 0.04, 1400)],
  bloom: [T(523, 0, 0.14, 'sine', 0.14), T(659, 0.1, 0.14, 'sine', 0.14), T(784, 0.2, 0.14, 'sine', 0.14), T(1047, 0.3, 0.5, 'sine', 0.14)],
  radio: [[392, 0], [494, 0.2], [587, 0.4], [494, 0.6], [659, 0.8], [587, 1.1], [494, 1.3], [392, 1.5]].map(([f, at]) => T(f, at, 0.22, 'triangle', 0.1)).concat([N(4000, 0, 0.12, 1, 0.12)]),
  // the exit door (vault) sounds
  vunlock: [0, 0.16, 0.32, 0.48, 0.64].map((a, i) => T(160 + i * 22, a, 0.06, 'square', 0.09)).concat([T(70, 0.98, 0.22, 'triangle', 0.5), T(95, 1.08, 0.16, 'triangle', 0.4)]),
  vopen: [T(523, 0, 0.3, 'triangle', 0.18), T(659, 0.12, 0.3, 'triangle', 0.18), T(784, 0.24, 0.3, 'triangle', 0.18), T(1047, 0.38, 0.9, 'triangle', 0.22), T(58, 0, 0.9, 'sine', 0.4)],
};
const AMBIENT = { f: 210, q: 0.6, v: 0.16, every: [5, 9], bits: [[T(880, 0, 0.07, 'sine', 0.035)], [T(660, 0, 0.06, 'sine', 0.03), T(660, 0.18, 0.06, 'sine', 0.03)]] };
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
  key: { name: 'Small brass key', text: 'A small key on a ring. It was in the side pocket of the lab coat.' },
  penlight: { name: 'Penlight', text: 'A penlight for checking pupils. It will not switch on. It feels empty.' },
  batteries: { name: 'Batteries', text: 'Two small batteries from the med cart drawer.' },
  torch: { name: 'Working penlight', text: 'The penlight, with fresh batteries. It throws a small, bright circle of light.' },
  cup: { name: 'Paper cup', text: 'An empty paper cup from the sink.' },
  water: { name: 'Cup of water', text: 'A paper cup filled with water.' },
};
const COMBINE = { 'batteries+penlight': 'torch' };
const SURPRISES = { bones: 'Bones says hi', star: 'Shooting star', lights: 'Lights on', radio: 'Night radio', bloom: 'Green thumb', pupils: 'Pupil check' };

let S;
function freshState(keep) {
  return {
    view: 1, mode: null, scale: 1, total: 1200, left: 1200, endsAt: 0, running: false, ended: false,
    motion: keep ? keep.motion : true, hintsLeft: HINTS, hintsUsed: 0,
    flags: new Set(), bag: [], seen: new Set(), found: new Set(),
    P: quiz.fresh(),
    cu: null, bedView: 'bed', says: {}, skel: 0,
  };
}
const has = (f) => S.flags.has(f), inBag = (i) => S.bag.includes(i);
const isDone = (t) => S.P[t].done && !S.P[t].more;   // the spot's last question is answered
const solved = () => ORDER.filter(isDone).length;

/* ---------------------------------------------------------------------------
   ELEMENTS
   --------------------------------------------------------------------------- */
const el = {};
['app', 'intro', 'game', 'end', 'hud', 'clock', 'digits', 'stage', 'cam', 'where', 'go-left', 'go-right', 'toast', 'cu-wrap', 'dock', 'bag', 'live', 'btn-sound', 'btn-menu', 'btn-list', 'btn-hint', 'dlg-menu', 'dlg-list', 'dlg-item', 'dlg-look', 'room-h'].forEach((id) => { el[id.replace(/-(\w)/g, (m, c) => c.toUpperCase())] = document.getElementById(id); });

let sayT;
function say(text) { el.live.textContent = ''; clearTimeout(sayT); sayT = setTimeout(() => { el.live.textContent = text; }, 60); }
let toastT;
function toast(text, ms) { if (S.cu) return say(text); el.toast.innerHTML = `<p>${esc(text)}</p>`; clearTimeout(toastT); toastT = setTimeout(() => { el.toast.innerHTML = ''; }, ms || Math.max(4200, text.length * 70)); }
function flag(f, on) { if (on === false) S.flags.delete(f); else S.flags.add(f); paintFlags(); }
function paintFlags() { const keep = [...el.game.classList].filter((c) => !c.startsWith('s-')); el.game.className = keep.concat([...S.flags].map((f) => 's-' + f)).join(' '); }
function discover(id) { if (S.found.has(id)) return false; S.found.add(id); return true; }

/* ---------------------------------------------------------------------------
   THE ROOM: build the art, place the camera, move between views
   --------------------------------------------------------------------------- */
let appZoom = 1;   // how much larger the whole game is drawn on a big window
let drag = null, dragDx = 0, zoomOn = null, swallow = false;
function buildWorld() {
  const F = FRAME[S.mode], W = F.w * 3, k = S.mode === 'L' ? 2 : 3;
  el.cam.style.width = W + 'px'; el.cam.style.height = F.h + 'px';
  const sprite = (p) => { const at = p[k]; return at ? `<g class="sp sp-${p[0]}" transform="translate(${p[1] * F.w + at[0]} ${at[1]}) scale(${at[2]})">${ART[p[0]].svg}</g>` : ''; };
  const svg = (cls, inner) => `<svg class="ly ${cls}" viewBox="0 0 ${W} ${F.h}" aria-hidden="true" focusable="false">${inner}</svg>`;
  const spot = (s) => {
    const b = s[S.mode];
    return `<button type="button" class="hot" data-id="${s.id}" data-kind="${s.kind}" style="left:${s.view * F.w + b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px"><span class="tag"></span>${s.kind === 'key' ? '<i class="glint"></i>' : ''}</button>`;
  };
  el.cam.innerHTML = svg('ly-back', backdrop(S.mode)) + svg('ly-mid', PLACE.filter((p) => p[4] === 'mid').map(sprite).join(''))
    + [0, 1, 2].map((v) => `<div class="hots" data-view="${v}" role="group" aria-label="${VIEWS[v].name}">${SPOTS.filter((s) => s.view === v).map(spot).join('')}</div>`).join('')
    + svg('ly-fore', PLACE.filter((p) => p[4] === 'fore').map((p) => `<g class="par" data-view="${p[1]}">${sprite(p)}</g>`).join(''));
  paintRoom(); place(true);
}
/* Names, tags and states of everything that can be tapped. */
function spotState(s) {
  if (s.kind === 'door') return has('ready') ? ['ready', 'Exit door, ready to open'] : ['locked', `Exit door, locked. ${solved()} of 5 numbers found`];
  if (s.kind === 'puzzle') return isDone(s.q) ? ['solved', `${s.name}, solved`] : ['locked', `${s.name}, puzzle not solved yet`];
  return ['', s.name];
}
function paintRoom() {
  SPOTS.forEach((s) => {
    const b = $(`.hot[data-id="${s.id}"]`, el.cam); if (!b) return;
    const [st, label] = spotState(s);
    b.dataset.state = st; b.setAttribute('aria-label', label); b.dataset.seen = S.seen.has(s.id);
    $('.tag', b).innerHTML = (st === 'solved' ? ICON.check : st === 'ready' ? ICON.doorIcon : st === 'locked' ? ICON.lock : '') + esc(s.name);
  });
  $$('.wb-t', el.cam).forEach((t, i) => { t.textContent = S.P[ORDER[i]].digit || '?'; });
  $$('.hots', el.cam).forEach((h) => { h.inert = +h.dataset.view !== S.view; });
  paintFlags();
}
function place(snap) {
  const F = FRAME[S.mode], vw = el.stage.clientWidth, vh = el.stage.clientHeight, top = el.hud.offsetHeight, bot = (S.mode === 'P' || vh < 560) ? el.dock.offsetHeight : 0;   // short landscape phones: keep the floor clear of the bag bar
  const band = F.safe[1] - F.safe[0], s = Math.min(vw / F.w, (vh - top - bot) / band), cx = S.view * F.w + F.w / 2;
  S.scale = s;
  let z = s, tx = vw / 2 - cx * s + dragDx, ty = top + (vh - top - bot - band * s) / 2 - F.safe[0] * s;
  if (zoomOn) { const b = zoomOn[S.mode], bx = zoomOn.view * F.w + b[0] + b[2] / 2, by = b[1] + b[3] / 2; z = s * 1.75; tx = vw / 2 - bx * z; ty = vh / 2 - by * z; }
  if (snap) { el.cam.style.transition = 'none'; }
  el.cam.classList.toggle('zoom', !!zoomOn); el.stage.dataset.zoom = !!zoomOn;
  el.stage.style.setProperty('--side', Math.max(0, (vw - F.w * s) / 2).toFixed(1) + 'px');
  el.cam.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z.toFixed(4)})`;
  el.cam.style.setProperty('--inv', (1 / z).toFixed(4));
  $$('.par', el.cam).forEach((g) => { g.style.transform = `translateX(${(((+g.dataset.view) * F.w + F.w / 2 - cx) * 0.22 + dragDx / s * 0.22).toFixed(1)}px)`; });
  if (snap) { void el.cam.offsetWidth; el.cam.style.transition = ''; }
  document.documentElement.style.setProperty('--hud-h', top + 'px'); document.documentElement.style.setProperty('--dock-h', el.dock.offsetHeight + 'px');
}
function fit() {
  const vw = el.stage.clientWidth, vh = el.stage.clientHeight, mode = vw / vh < 0.95 ? 'P' : 'L';
  if (mode !== S.mode) { S.mode = mode; buildWorld(); } else place(true);
}
function paintWhere() {
  $('b', el.where).textContent = VIEWS[S.view].name;
  $$('.pips i', el.where).forEach((p, i) => { p.dataset.on = i === S.view; });
  const L = el.goLeft, R = el.goRight;
  L.disabled = S.view === 0; R.disabled = S.view === 2;
  if (S.view > 0) { L.setAttribute('aria-label', `Go left to the ${VIEWS[S.view - 1].name.toLowerCase()}`); $('span', L).textContent = VIEWS[S.view - 1].name; }
  if (S.view < 2) { R.setAttribute('aria-label', `Go right to the ${VIEWS[S.view + 1].name.toLowerCase()}`); $('span', R).textContent = VIEWS[S.view + 1].name; }
}
function go(v, quiet) {
  v = Math.max(0, Math.min(2, v)); if (v === S.view) return false;
  const focusOn = document.activeElement;
  S.view = v; paintRoom(); paintWhere(); place(); sound.play('pan');
  if (focusOn && focusOn.disabled) (v === 0 ? el.goRight : el.goLeft).focus();
  if (!quiet) say(`${VIEWS[v].name}. You can see ${VIEWS[v].hint}.`);
  return true;
}
/* Point the student at one object: pan to its view, then pulse and focus it. */
function pointAt(id) {
  const s = SPOTS.find((x) => x.id === id); if (!s) return;
  go(s.view, true);
  const b = $(`.hot[data-id="${id}"]`, el.cam);
  setTimeout(() => { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); b.focus({ preventScroll: true }); }, still() ? 0 : 500);
}

/* Swipe or drag sideways to turn the camera. Arrow buttons and arrow keys do the same. */
function wireStage() {
  el.stage.addEventListener('pointerdown', (e) => { if (e.button > 0 || S.cu) return; drag = { x: e.clientX / appZoom, y: e.clientY / appZoom, id: e.pointerId, on: false }; });
  el.stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) { look(e); return; }
    const dx = e.clientX / appZoom - drag.x, dy = e.clientY / appZoom - drag.y;
    if (!drag.on) { if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.2) return; drag.on = true; el.cam.dataset.drag = 'true'; try { el.stage.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } }
    const edge = (S.view === 0 && dx > 0) || (S.view === 2 && dx < 0);
    dragDx = edge ? dx * 0.25 : dx; place();
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX / appZoom - drag.x, was = drag.on; drag = null;
    if (!was) return;
    delete el.cam.dataset.drag; dragDx = 0; swallow = true; setTimeout(() => { swallow = false; }, 80);
    if (e.type === 'pointerup' && Math.abs(dx) > 56) { if (!go(S.view + (dx < 0 ? 1 : -1))) place(); } else place();
  };
  el.stage.addEventListener('pointerup', end); el.stage.addEventListener('pointercancel', end);
  el.stage.addEventListener('click', (e) => { if (swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
  el.cam.addEventListener('click', (e) => { const b = e.target.closest('.hot'); if (b) tapSpot(b.dataset.id, b); });
  el.goLeft.addEventListener('click', () => go(S.view - 1)); el.goRight.addEventListener('click', () => go(S.view + 1));
}
/* A little depth: with a mouse, the layers drift apart as the pointer moves. */
function look(e) {
  if (e.pointerType !== 'mouse' || still() || S.cu) return;
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  el.cam.style.setProperty('--lx', x.toFixed(3)); el.cam.style.setProperty('--ly', y.toFixed(3));
}

/* ---------------------------------------------------------------------------
   HUD, BAG, CLOCK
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
}
function paintBag(newItem) {
  const slots = Math.max(4, S.bag.length);
  $('ul', el.bag).innerHTML = Array.from({ length: slots }, (_, i) => { const it = S.bag[i]; return it ? `<li><button type="button" class="slot" data-item="${it}" aria-label="${esc(ITEMS[it].name)}"${it === newItem ? ' data-new="true"' : ''}>${ICON[it]}</button></li>` : '<li class="slot" aria-hidden="true"></li>'; }).join('');
  $('.sr', el.bag).textContent = S.bag.length ? `Your bag has ${S.bag.length} ${S.bag.length === 1 ? 'thing' : 'things'}.` : 'Your bag is empty.';
}
function take(item, line) { S.bag.push(item); paintBag(item); sound.play('pickup'); if (line) toast(line); say(`${ITEMS[item].name} added to your bag.`); }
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
   --------------------------------------------------------------------------- */
function tapSpot(id, btn) {
  S.seen.add(id); btn.dataset.seen = 'true';
  if (id === 'skeleton') return bones(btn);
  if (id === 'window') return star(btn);
  if (id === 'whiteboard') { sound.play('order'); return openList(); }
  sound.play({ ppe: 'order', monitor: 'pairs', cart: 'dose', cabinet: 'select', bed: 'mc', door: 'door' }[id] || 'zoom');
  openCu(id, btn);
}
function bones() {
  const g = $('.sp-skeleton', el.cam); g.classList.remove('wave'); void g.getBBox(); g.classList.add('wave'); sound.play('bones');
  const lines = ['The skeleton gives you a little wave. Its name tag says Bones.', 'Bones waves again. Still no key, but a lot of enthusiasm.', 'Bones points a finger bone toward the lab coat by the door.'];
  toast((discover('bones') ? 'Surprise found: Bones says hi. ' : '') + lines[Math.min(S.skel++, 2)]);
}
function star() {
  const g = $('.sp-window', el.cam); g.classList.remove('shooting'); void g.getBBox(); g.classList.add('shooting'); sound.play('star');
  toast((discover('star') ? 'Surprise found: a shooting star. ' : '') + 'The city is asleep. A shooting star slides past the moon. Make a wish for a good shift.');
}

/* ---------------------------------------------------------------------------
   CLOSE-UPS
   Each one has: title, kicker (small label), body() that returns its HTML,
   act(name, arg, button) for the things in it, and use[item]() for bag items
   that work here. body() is drawn again after every change.
   --------------------------------------------------------------------------- */
let cuOpener = null;
function openCu(id, opener) {
  const def = CU[id]; S.cu = id; cuOpener = opener || null;
  zoomOn = SPOTS.find((s) => s.id === id) || null; el.stage.inert = true; el.goLeft.parentElement.inert = true; place();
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
  S.cu = null; zoomOn = null; el.cuWrap.hidden = true; el.cuWrap.innerHTML = ''; el.stage.inert = false; el.goLeft.parentElement.inert = false; place(); paintRoom();
  if (!silent) sound.play('close');
  const back = cuOpener && cuOpener.isConnected ? cuOpener : el.roomH; cuOpener = null;
  back.focus({ preventScroll: true });
}
el.cuWrap.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
  if (b.dataset.act === 'back') return closeCu();
  if (b.dataset.act === 'done') { closeCu(); if (has('ready')) pointAt('door'); return; }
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
const zone = (act, label, box, done, arg) => `<button type="button" class="zone" data-act="${act}"${arg ? ` data-arg="${arg}"` : ''} data-k="z-${act}${arg || ''}" aria-label="${esc(label)}" data-done="${!!done}" style="left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%"></button>`;

/* The parts every puzzle shares: hint, feedback, and the buttons under it. */
function puzzleFoot(type, checkLabel) {
  const p = S.P[type], q = QUESTIONS[type]; let h = '';
  if (p.hint && !p.done && q.hint) h += `<p class="hintbox"><strong>Hint.</strong> ${esc(q.hint)}</p>`;
  if (p.fb) {
    const kind = p.fb.kind, icon = kind === 'ok' ? 'M8 14.5l4.5 4.5L20.5 10' : kind === 'empty' ? 'M14 8v7M14 19.5v.1' : 'M9.5 9.5l9 9M18.5 9.5l-9 9';
    const title = { ok: q.find ? 'Chart found' : p.more ? 'Correct' : 'Correct, it\u2019s open', no: 'Not yet', out: 'Here\u2019s the answer', empty: 'Almost there' }[kind];
    h += `<div class="fb" data-kind="${kind}" id="fb" tabindex="-1"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="${icon}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>${title}</b><p>${esc(p.fb.text)}</p>${quiz.extra(p)}</div>${p.done && !p.more ? `<div class="piece"><span class="digit" data-on="true">${p.digit}</span>Code piece</div>` : ''}</div>`;
  }
  if (p.done && p.more) h += `<button type="button" class="btn btn-lamp" data-act="nextq" data-arg="${type}" data-k="nextq">Next question</button>`;
  else if (p.done) h += `<button type="button" class="btn btn-lamp" data-act="done" data-k="done">${has('ready') ? 'Go to the exit door' : 'Take the number and keep looking'}</button>`;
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
  const title = { ok: QUESTIONS[type].find ? 'Chart found.' : 'Correct, it\u2019s open.', no: 'Not yet.', out: 'Here\u2019s the answer.' }[p.fb.kind];
  say(`${title} ${p.fb.text} ${quiz.spoken(p)}${isDone(type) ? ` Code number ${p.digit} found. ${solved()} of 5.${has('ready') ? ' You have every number. Go to the exit door.' : ''}` : ''}`);
}

const LABEL = quiz.custom ? 'The label says: Practice bottle. Not real medicine.' : 'The label says: Amoxicillin oral suspension, 250 mg per 5 mL.';
let vault = null;
/* The clock waits while the code is checked, and stops for good when it is right. */
async function tryExit(code) {
  S.running = false; let ok = false;
  try { ok = await checkExitCode(code); } finally { if (!ok && !S.ended) S.running = true; }
  return ok;
}
const CU = {
  /* --- Scrub corner --- */
  ppe: {
    title: 'PPE station', kicker: () => QUESTIONS.order.kind,
    body() {
      const p = S.P.order, q = QUESTIONS.order, chosen = p.done ? p.key : p.ans, name = (id) => q.items.find((i) => i[0] === id)[1];
      const pegs = q.items.map(([id, t]) => { const n = chosen.indexOf(id) + 1; return `<button type="button" class="peg" data-act="pick" data-arg="${id}" data-k="peg-${id}" aria-pressed="${n > 0}" aria-label="${esc(t)}${n ? `, number ${n} in your order` : ', not chosen yet'}"${p.done ? ' disabled' : ''}>${n ? `<i>${n}</i>` : ''}${PPE_ART[id]}<span>${esc(t)}</span></button>`; }).join('');
      const seq = [0, 1, 2, 3].map((i) => { const id = chosen[i]; return `<li data-on="${!!id}"${p.done ? ' data-res="ok"' : ''}><span>${i + 1}</span><span>${id ? esc(name(id)) : 'Empty'}</span>${id && !p.done ? `<button type="button" class="mini" data-act="up" data-arg="${i}" data-k="up-${id}" aria-label="Move ${esc(name(id))} earlier"${i === 0 ? ' disabled' : ''}>${ICON.up}</button><button type="button" class="mini" data-act="down" data-arg="${i}" data-k="down-${id}" aria-label="Move ${esc(name(id))} later"${i >= chosen.length - 1 ? ' disabled' : ''}>${ICON.down}</button>` : ''}</li>`; }).join('');
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="rack"><div class="pegs">${pegs}</div><div class="you" ${chosen.map((c) => `data-${c}`).join(' ')}>${YOU_ART}<span>You</span></div></div>
<div class="cu-side"><p class="tip">${p.done ? 'This is the right order.' : 'Tap each item in the order you would put it on. Tap an item again to take it off.'}</p><ol class="seq" aria-label="Your order">${seq}</ol>${puzzleFoot('order', 'Check my order')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.order, q = QUESTIONS.order, name = (id) => q.items.find((i) => i[0] === id)[1];
      if (a === 'pick') { const i = p.ans.indexOf(arg); if (i >= 0) { p.ans.splice(i, 1); say(`${name(arg)} taken off.`); } else { p.ans.push(arg); say(`${name(arg)} is number ${p.ans.length}.`); } sound.play('move'); }
      if (a === 'up' || a === 'down') { const i = +arg, j = a === 'up' ? i - 1 : i + 1; if (j < 0 || j >= p.ans.length) return; [p.ans[i], p.ans[j]] = [p.ans[j], p.ans[i]]; sound.play('move'); say(`${name(p.ans[j])} is now number ${j + 1}.`); }
      if (a === 'check') { if (p.ans.length < 4) return notReady('order', 'Put all four items in your order first.'); return submit('order', [...p.ans]); }
      if (p.fb && p.fb.kind !== 'ok') p.fb = null;
      drawCu();
    },
  },
  coat: {
    title: 'Lab coat', kicker: 'Look closer',
    body() {
      const left = !has('keytaken') || !has('pen');
      return `<div class="cu-body"><div class="pic tall">${PIC.coat}${zone('chest', has('pen') ? 'Chest pocket, empty' : 'Chest pocket, something is clipped inside', [57, 33, 22, 30], has('pen'))}${zone('side', has('keytaken') ? 'Side pocket, empty' : 'Side pocket, something is inside', [24, 70, 23, 26], has('keytaken'))}${zone('badge', 'Name badge', [27, 40, 18, 23], true)}</div>
<div class="cu-side">${sayBox(S.says.coat || 'Somebody left their lab coat on the hook. Coats have pockets.')}<p class="tip">${left ? 'Tap a pocket to look inside.' : 'Both pockets are empty now.'}</p></div></div>`;
    },
    act(a) {
      if (a === 'chest') { if (has('pen')) setSay('The chest pocket is empty now.'); else { flag('pen'); take('penlight'); setSay('You take a penlight from the chest pocket. It will not switch on. It feels empty.'); } }
      if (a === 'side') { if (has('keytaken')) setSay('The side pocket is empty now.'); else { flag('keytaken'); take('key'); setSay('A small brass key was in the side pocket. You put it in your bag.'); } }
      if (a === 'badge') setSay('The badge says: Student Nurse. The photo looks tired but hopeful.');
      drawCu();
    },
  },
  panel: {
    title: 'Switch panel', kicker: 'Look closer',
    body() {
      const sw = (f, name, note) => `<button type="button" class="sw" role="switch" aria-checked="${has(f)}" data-act="flip" data-arg="${f}" data-k="sw-${f}"><b>${name}<small>${note}</small></b><i></i><em></em></button>`;
      return `<div class="cu-body one"><div class="swpanel">${sw('lights', 'Ceiling lights', has('lights') ? 'On' : 'Off. Night mode')}${sw('power', 'Bedside power', has('power') ? 'On' : 'Off')}${sw('radio', 'Radio', has('radio') ? 'On' : 'Off')}<div class="notes" aria-hidden="true">${has('radio') ? ICON.note + ICON.note + ICON.note : ''}</div></div>
<div class="cu-side">${sayBox(S.says.panel || 'Three switches. Night mode has turned most of the lab off.')}</div></div>`;
    },
    act(a, f) {
      const on = !has(f); flag(f, on); sound.play('switch');
      if (f === 'power') { if (on) sound.play('power'); setSay(on ? 'A soft beep comes from the bedside. The monitor has power now.' : 'The bedside goes dark again.'); }
      if (f === 'lights') { if (on) sound.play('lights'); setSay((on && discover('lights') ? 'Surprise found: lights on. ' : '') + (on ? 'The ceiling lights hum and the whole lab brightens.' : 'Back to night mode.')); }
      if (f === 'radio') { if (on) sound.play('radio'); setSay((on && discover('radio') ? 'Surprise found: night radio. ' : '') + (on ? 'A quiet tune plays from a radio somewhere in the ceiling.' : 'The radio goes quiet.')); }
      drawCu();
    },
  },
  sink: {
    title: 'Sink', kicker: 'Look closer',
    body() {
      const fill = has('tap') && inBag('cup') ? useBtn('cup', 'Fill the paper cup') : '';
      return `<div class="cu-body"><div class="pic">${PIC.sink}${zone('tap', has('tap') ? 'Tap handle. The water is running' : 'Tap handle. The water is off', [61, 52, 20, 20], true)}${zone('soap', 'Soap dispenser', [6, 36, 17, 36], true)}${zone('cups', has('cup') ? 'Paper cups, you already took one' : 'Paper cups', [80, 44, 17, 28], has('cup'))}</div>
<div class="cu-side">${sayBox(S.says.sink || 'A clean steel sink with soap and a stack of paper cups.', fill)}</div></div>`;
    },
    act(a) {
      if (a === 'tap') { const on = !has('tap'); flag('tap', on); if (on) sound.play('water'); else sound.play('switch'); setSay(on ? 'Water runs into the sink.' : 'You turn the water off.'); }
      if (a === 'soap') { sound.play('click'); setSay('A squirt of soap. Wash for at least 20 seconds, the poster says.'); }
      if (a === 'cups') { if (has('cup')) setSay('One cup is plenty.'); else { flag('cup'); take('cup'); setSay('You take a paper cup.'); } }
      drawCu();
    },
    use: { cup() { if (!has('tap')) { setSay('The cup is still empty. The tap is off.'); drawCu(); return true; } S.bag[S.bag.indexOf('cup')] = 'water'; paintBag('water'); sound.play('water'); setSay('You fill the paper cup with water.'); drawCu(); return true; } },
  },
  /* --- Bedside --- */
  monitor: {
    title: 'Bedside monitor', kicker: () => has('power') ? QUESTIONS.pairs.kind : 'Look closer',
    body() {
      const p = S.P.pairs, q = QUESTIONS.pairs;
      if (!has('power')) return `<div class="cu-body"><div class="mon" data-on="false"><div class="mon-screen"><p class="mon-off">NO POWER</p></div></div><div class="cu-side">${sayBox('The screen is dark and the little light is red. The monitor has no power. There must be a switch for the bedside somewhere in the lab.')}</div></div>`;
      const pair = p.done ? p.key : p.ans, rname = (id) => q.right.find((r) => r[0] === id)[1];
      const rows = q.left.map(([id, t]) => `<button type="button" class="lab" data-act="lab" data-arg="${id}" data-k="lab-${id}" aria-pressed="${p.sel === id}" data-set="${!!pair[id]}"${p.done ? ' disabled' : ''}><span>${esc(t)}</span><span>${pair[id] ? esc(rname(pair[id])) : 'No match yet'}</span></button>`).join('');
      const chips = p.done ? '' : `<div class="chips" role="group" aria-label="Ranges to place">${q.right.map(([id, t]) => { const used = Object.values(p.ans).includes(id); return `<button type="button" class="chip" data-act="range" data-arg="${id}" data-k="r-${id}" data-used="${used}" aria-label="${esc(t)}${used ? ', already placed' : ''}">${esc(t)}</button>`; }).join('')}</div>`;
      const tip = p.done ? '' : p.sel ? `Now tap the ${quiz.custom ? 'match' : 'range'} for ${q.left.find((l) => l[0] === p.sel)[1]}.` : quiz.custom ? 'Tap an item, then tap its match.' : 'Tap a lab, then tap its range.';
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="mon" data-on="true"><div class="mon-screen"><div class="mon-head"><span>${quiz.custom ? 'MATCH UP' : 'LAB RESULTS'}</span><span>SIM MANIKIN 07</span></div><svg class="trace" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18h40l6-12 8 22 7-16 5 6h50l6-12 8 22 7-16 5 6h50l6-12 8 22 7-16 5 6h70"/></svg>${rows}${chips}</div></div>
<div class="cu-side">${tip ? `<p class="tip">${esc(tip)}</p>` : ''}${puzzleFoot('pairs')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.pairs, q = QUESTIONS.pairs;
      if (a === 'lab') { p.sel = p.sel === arg ? null : arg; sound.play('tap'); }
      if (a === 'range') {
        let l = p.sel || (q.left.find(([id]) => !p.ans[id]) || [])[0]; if (!l) return;
        Object.keys(p.ans).forEach((k) => { if (p.ans[k] === arg) delete p.ans[k]; });
        p.ans[l] = arg; sound.play('match'); say(`${q.left.find((x) => x[0] === l)[1]} matched with ${q.right.find((x) => x[0] === arg)[1]}.`);
        p.sel = (q.left.find(([id]) => !p.ans[id]) || [null])[0];
      }
      if (a === 'check') { if (Object.keys(p.ans).length < q.left.length) return notReady('pairs', quiz.custom ? 'Match every item first.' : 'Match every lab first.'); p.sel = null; return submit('pairs', { ...p.ans }); }
      if (p.fb && p.fb.kind !== 'ok') p.fb = null;
      drawCu();
    },
  },
  bed: {
    title: 'Bed', kicker: () => S.bedView === 'chart' ? QUESTIONS.mc.kind : 'Look closer',
    open() { if (has('chart')) { S.bedView = 'chart'; drawCu(); } },
    body() {
      const p = S.P.mc;
      if (S.bedView === 'chart') {
        const lines = [['Station', 'Bed 1'], ['Bed', 'Made'], ['Pillow', 'Fluffed'], ['Pulse', 'None. It is a manikin']].map(([a, b]) => `<li style="display:flex;justify-content:space-between;gap:12px;border-bottom:1.5px solid;padding:8px 0"><span>${a}</span><strong>${b}</strong></li>`).join('');
        return `<div class="cu-body one"><div class="clip"><div class="paper"><p class="kicker">Sim chart \u00B7 Practice manikin 07 \u00B7 Not a real patient</p><h3>Night check</h3><ul style="list-style:none;margin:8px 0 0;padding:0">${lines}</ul></div></div>
<div class="cu-side">${p.done ? puzzleFoot('mc') : `<button type="button" class="btn btn-lamp" data-act="check" data-k="check"${p.busy ? ' aria-disabled="true"' : ''}>${p.busy ? 'Reading\u2026' : 'Read the back of the chart'}</button>`}<button type="button" class="btn btn-night btn-small" data-act="view" data-arg="bed" data-k="view">Look at the bed again</button></div></div>`;
      }
      let extra = '';
      if (has('chart')) extra = '<button type="button" class="btn btn-lamp" data-act="view" data-arg="chart" data-k="view">Read the chart</button>';
      else if (has('lit')) extra = '<button type="button" class="btn btn-lamp" data-act="grab" data-k="grab">Pick up the chart</button>';
      else if (S.says.bedDark && inBag('torch')) extra = useBtn('torch', 'Use the working penlight');
      return `<div class="cu-body"><div class="pic">${PIC.bed}${zone('face', 'The manikin\u2019s face', [14, 26, 20, 28], true)}${zone('band', 'Wristband', [60, 40, 12, 16], true)}${zone('under', has('chart') ? 'Under the bed' : has('lit') ? 'Under the bed. A chart is lying there' : 'Under the bed. It is dark', [15, 70, 71, 19], has('chart'))}</div>
<div class="cu-side">${sayBox(S.says.bed || 'The practice manikin is tucked in for the night. The chart that should hang on this bed is missing.', extra)}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.mc;
      if (a === 'view') { S.bedView = arg; drawCu(); $('#cu-h').focus({ preventScroll: true }); return; }
      if (a === 'face') { if (inBag('torch')) return this.use.torch('face'); setSay('The manikin has its eyes closed. It is very good at resting.'); }
      if (a === 'band') setSay('The wristband says: Practice manikin 07. Date of birth 01/01/2000. A name and a date of birth, just like a real wristband.');
      if (a === 'under') {
        if (has('chart')) setSay('Only a friendly dust bunny lives under here now.');
        else if (has('lit')) return this.act('grab');
        else { S.says.bedDark = true; sound.play('locked'); setSay(inBag('torch') ? 'It is too dark to see under the bed. Something flat is lying there.' : inBag('penlight') ? 'It is too dark to see under the bed. Something flat is lying there. Your penlight would help, if it worked.' : 'It is too dark to see under the bed. Something flat is lying there. You need a light.'); }
      }
      if (a === 'grab') { flag('chart'); sound.play('mc'); S.says.bed = 'You hang the chart back on the bed. A dust bunny watches you go.'; S.bedView = 'chart'; drawCu(); $('#cu-h').focus({ preventScroll: true }); say('You pick up the chart.'); return submit('mc', 'chart'); }
      if (a === 'check') return submit('mc', 'chart');   // only needed if the first try could not reach the server
      drawCu();
    },
    use: { torch(where) {
      if (S.bedView !== 'bed') return false;
      if (where === 'face') { flag('pupils'); sound.play('click'); setSay((discover('pupils') ? 'Surprise found: pupil check. ' : '') + 'You shine the penlight in each eye. Pupils equal, round, and made of plastic.'); drawCu(); return true; }
      if (has('chart')) { setSay('The light finds a dust bunny and nothing else.'); drawCu(); return true; }
      flag('lit'); sound.play('click'); setSay('You shine the penlight under the bed. There is the missing chart, next to a dust bunny.'); drawCu(); return true;
    } },
  },
  door: {
    title: 'Exit door', kicker: 'The way out',
    body() { return '<div class="cu-body one"><div id="vault"></div></div>'; },
    open() {
      const top = $('.cu-top', el.cuWrap); top.hidden = true;           // the keypad has its own heading and Back button
      $('.cu', el.cuWrap).setAttribute('aria-label', 'Exit door'); $('.cu', el.cuWrap).removeAttribute('aria-labelledby');
      vault = mountVault($('#vault'), {
        digits: ORDER.map((t) => S.P[t].digit), motion: S.motion, onBack: () => closeCu(),
        sound: (n) => sound.play({ key: 'key', del: 'del', no: 'no', unlock: 'vunlock', open: 'vopen' }[n]),
        onSubmit: tryExit, onOpen: () => finish(true),
      });
    },
    act() {},
  },
  /* --- Med station --- */
  cart: {
    title: 'Med cart', kicker: () => has('bottle') ? QUESTIONS.dose.kind : 'Look closer',
    body(just) {
      const p = S.P.dose, q = QUESTIONS.dose, open = has('drawer'), read = has('bottle');
      const slip = quiz.custom ? '<div class="slip"><b>FOR MANIKIN 07</b><strong>Tonight\u2019s order</strong><br>is on the pump</div>' : '<div class="slip"><b>ORDER FOR MANIKIN 07</b><strong>Amoxicillin 500 mg</strong><br>by mouth</div>';
      const bottle = read ? quiz.custom ? '<div class="bottle"><div><b>PRACTICE BOTTLE</b><strong>Not real medicine</strong><br>For the sim lab only</div></div>' : '<div class="bottle"><div><b>ORAL SUSPENSION</b><strong>Amoxicillin</strong><br>250 mg per 5 mL</div></div>' : '';
      const things = open ? `<div class="drawer-in"><button type="button" class="thing" data-act="bottle" data-k="bottle">${ICON.bottle}<span>${read ? 'Medicine bottle' : 'Medicine bottle. Read the label'}</span></button><button type="button" class="thing" data-act="bat" data-k="bat"${has('bat') ? ' disabled' : ''}>${ICON.batteries}<span>${has('bat') ? 'Batteries, taken' : 'Batteries'}</span></button></div>` : '';
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button type="button" class="key" data-act="key" data-arg="${k}" data-k="key-${k}" aria-label="${k === 'del' ? 'Delete last number' : k === '.' ? 'Decimal point' : k}">${k === 'del' ? ICON.del : k}</button>`).join('');
      const pump = !read ? '<div class="pump"><p class="pump-sleep">PUMP ASLEEP<br>Read the medicine label to wake it</p></div>'
        : `<form class="pump" novalidate><div class="pump-screen"><input id="dose-in" data-k="dose-in" inputmode="none" autocomplete="off" aria-label="Your answer in ${q.unit}" value="${esc(p.done ? String(p.key) : p.ans)}"${p.done ? ' disabled' : ''}><span>${q.unit}</span></div>${p.done ? '' : `<div class="keys">${keys}</div>`}</form>`;
      const side = read ? (quiz.plain('dose') ? quiz.side('dose') : `${pump}${puzzleFoot('dose')}`) : `${sayBox(S.says.cart || 'An order slip is clipped to the med cart, and the pump is asleep. The medicine must be in a drawer.')}${pump}`;
      return `<div class="cu-body${read ? ' q' : ''}">${read ? `<h3 class="cu-q">${esc(q.prompt).replace(/(\d) (mL|mg)/g, '$1&nbsp;$2')}</h3>` : ''}<div class="cartbox" data-just="${just}"><div class="cart-top">${slip}${bottle}</div><button type="button" class="drawer" data-act="drawer" data-k="drawer" aria-expanded="${open}">${open ? 'Close the top drawer' : 'Open the top drawer'}</button>${things}</div><div class="cu-side">${side}</div></div>`;
    },
    act(a, arg, pointer) {
      const p = S.P.dose;
      if (a === 'drawer') { const on = !has('drawer'); flag('drawer', on); sound.play('drawer'); setSay(on ? 'The drawer slides open. Inside are a medicine bottle and two batteries.' : 'You slide the drawer shut.'); return drawCu(on ? 'drawer' : ''); }
      if (a === 'bottle') { const first = !has('bottle'); flag('bottle'); sound.play('click'); drawCu(); if (first) { say(`${LABEL} The pump wakes up. ${QUESTIONS.dose.prompt}`); const i = $('#dose-in'); if (i) i.focus({ preventScroll: true }); } else say(LABEL); return; }
      if (a === 'bat') { if (!has('bat')) { flag('bat'); take('batteries'); setSay('You take the two batteries.'); } return drawCu(); }
      if (a === 'key') { if (p.done) return; if (arg === 'del') { p.ans = p.ans.slice(0, -1); sound.play('del'); } else if (!(arg === '.' && p.ans.includes('.')) && p.ans.length < 7) { p.ans += arg; sound.play('key'); } if (p.fb && p.fb.kind !== 'ok') p.fb = null; drawCu(); if (pointer) $('#dose-in').focus({ preventScroll: true }); return; }
      if (a === 'check') return this.submit();
    },
    input(t) { if (t.id === 'dose-in') { const p = S.P.dose; let v = t.value.replace(/[^0-9.]/g, '').slice(0, 7); const d = v.indexOf('.'); if (d >= 0) v = v.slice(0, d + 1) + v.slice(d + 1).replace(/\./g, ''); p.ans = v; if (t.value !== v) t.value = v; if (p.fb && p.fb.kind !== 'ok') { p.fb = null; drawCu(); } } },
    /* number keys work anywhere in this close-up, the same as on the exit door */
    keydown(e) { const t = e.target; if (!has('bottle') || S.P.dose.done || (t.matches && t.matches('input'))) return; if (/^[0-9.]$/.test(e.key)) { e.preventDefault(); this.act('key', e.key); } else if (e.key === 'Backspace') { e.preventDefault(); this.act('key', 'del'); } else if (e.key === 'Enter' && !(t.matches && t.matches('button'))) { e.preventDefault(); this.submit(); } },
    submit() { const p = S.P.dose; if (!has('bottle') || p.done) return; if (p.ans.trim() === '' || isNaN(parseFloat(p.ans))) return notReady('dose', 'Type a number first.'); submit('dose', p.ans); },
  },
  cabinet: {
    title: 'Supply cabinet', kicker: () => has('unlocked') ? QUESTIONS.select.kind : 'Look closer',
    body(just) {
      const p = S.P.select, q = QUESTIONS.select, open = has('unlocked'), chosen = p.done ? p.key : p.ans;
      const cards = !open ? '' : q.items.map(([id, t], i) => `<button type="button" class="card" role="checkbox" aria-checked="${chosen.includes(id)}" data-act="card" data-arg="${id}" data-k="card-${id}"${p.done ? ' disabled' : ''}${p.done && p.key.includes(id) ? ' data-res="ok"' : ''}><small>ROOM ${i + 1}</small><span>${esc(t)}</span><span class="stick">CONTACT</span></button>`).join('');
      const lock = open ? '' : `<button type="button" class="cab-lock" data-act="lock" data-k="lock" aria-label="Padlock">${ICON.padlock}</button>`;
      const side = open ? `<p class="tip">${p.done ? 'The cards with a contact sign are the right ones.' : 'Inside are four door cards. Tap every card that needs a contact precautions sign.'}</p>${puzzleFoot('select')}`
        : sayBox(S.says.cabinet || 'The supply cabinet is closed with a padlock. Behind the glass you can see a stack of door cards.', inBag('key') ? useBtn('key', 'Use the small brass key') : '');
      return `<div class="cu-body${open ? ' q' : ''}">${open ? `<h3 class="cu-q">${esc(q.prompt)}</h3>` : ''}<div class="cab" data-open="${open}" data-just="${just}"><div class="cab-in"${open ? '' : ' inert aria-hidden="true"'}>${cards}</div><div class="cab-doors" aria-hidden="true"><i></i><i></i></div>${lock}</div><div class="cu-side">${side}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.select;
      if (a === 'lock') { sound.play('locked'); setSay(inBag('key') ? 'The padlock is shut tight. The small brass key looks like the right size.' : 'The padlock is shut tight. It needs a small key.'); return drawCu('nokey'); }
      if (a === 'card') { const i = p.ans.indexOf(arg), name = QUESTIONS.select.items.find((x) => x[0] === arg)[1]; if (i >= 0) p.ans.splice(i, 1); else p.ans.push(arg); sound.play('tap'); say(`${name}: ${i >= 0 ? 'sign removed' : 'contact sign added'}.`); if (p.fb && p.fb.kind !== 'ok') p.fb = null; return drawCu(); }
      if (a === 'check') { if (!p.ans.length) return notReady('select', 'Choose at least one card first.'); return submit('select', [...p.ans]); }
    },
    use: { key() { if (has('unlocked')) return false; drop('key'); el.cuWrap.querySelector('.cab').dataset.open = 'true'; flag('unlocked'); sound.play('unlock'); S.says.cabinet = ''; setTimeout(() => { if (S.cu === 'cabinet') { drawCu(); $('#cu-h').focus({ preventScroll: true }); } }, still() ? 0 : 650); say('The key turns. The padlock drops off and the glass doors swing open. ' + QUESTIONS.select.prompt); paintRoom(); return true; } },
  },
  plant: {
    title: 'Plant', kicker: 'Look closer',
    body() {
      return `<div class="cu-body one"><div class="pic tall" style="background:var(--wall-a)"><svg viewBox="-40 -10 200 215" aria-hidden="true" style="max-height:32vh">${ART.plant.svg}</svg></div>
<div class="cu-side">${sayBox(S.says.plant || (has('bloom') ? 'The plant is standing tall, with a new yellow flower.' : 'The leaves hang low and the soil is dry. This plant has been waiting a long time for a drink.'), !has('bloom') && inBag('water') ? useBtn('water', 'Water the plant') : '')}</div></div>`;
    },
    act() {},
    use: { water() { if (has('bloom')) return false; S.bag[S.bag.indexOf('water')] = 'cup'; paintBag(); flag('bloom'); sound.play('bloom'); setSay((discover('bloom') ? 'Surprise found: green thumb. ' : '') + 'You pour the water in. The leaves lift, and a yellow flower pops open. Somebody is grateful.'); drawCu(); paintRoom(); return true; } },
  },
};
/* The four puzzle spots, for quiz.js: which close-up, when its question shows, and what gets it there. */
quiz.adopt(CU, {
  order: { cu: 'ppe', fits: () => false },                          // the pegs are drawn for the four PPE items only
  pairs: { cu: 'monitor', ready: () => has('power'), flags: ['power'] },
  dose: { cu: 'cart', ready: () => has('bottle'), flags: ['drawer', 'bottle'], inline: true },
  select: { cu: 'cabinet', ready: () => has('unlocked'), flags: ['unlocked'], fits: () => false },   // its stickers say CONTACT
}, { state: () => S, foot: puzzleFoot, submit, notReady, say, draw: () => drawCu(), play: (n) => sound.play(n) });

/* ---------------------------------------------------------------------------
   THE BAG: look at a thing, use it where you are, or put two things together
   --------------------------------------------------------------------------- */
let dlgItem = null;
function openItem(item, msg) {
  dlgItem = item; const it = ITEMS[item], d = el.dlgItem;
  const here = S.cu ? CU[S.cu].title.toLowerCase() : '';
  const others = S.bag.filter((o) => o !== item);
  d.innerHTML = `<h2 tabindex="-1">${esc(it.name)}</h2><div class="itempic">${ICON[item]}</div><p>${esc(it.text)}</p><p role="status" class="tip" id="item-msg">${esc(msg || '')}</p>
${S.cu && S.cu !== 'door' ? `<button type="button" class="btn btn-lamp" data-do="use">Use it on the ${esc(here)}</button>` : '<p class="tip">To use this on something, open that thing first, then come back to your bag.</p>'}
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
    S.bag = S.bag.filter((i) => i !== dlgItem && i !== b.dataset.with); S.bag.push(made); paintBag(made); sound.play('power');
    if (S.cu) drawCu();
    openItem(made, 'You slide the batteries in. Click. The penlight shines.');
  }
});
// The bag is repainted when things are used or put together, so the button that opened the card may be gone.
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
  return {
    order: { spot: 'ppe', why: 'Not solved yet', next: ['ppe', 'Start with the PPE station in the scrub corner.'] },
    pairs: { spot: 'monitor', why: has('power') ? 'Switched on. Not solved yet' : 'No power', next: has('power') ? ['monitor', 'The bedside monitor is on now. Solve what is on its screen.'] : ['panel', 'The bedside monitor has no power. Look at the switch panel in the scrub corner.'] },
    dose: { spot: 'cart', why: has('bottle') ? 'Not solved yet' : 'The pump is asleep', next: ['cart', has('bottle') ? 'The med cart is waiting for your answer.' : has('drawer') ? 'Read the label on the medicine bottle in the cart drawer.' : 'Open the top drawer of the med cart and look inside.'] },
    select: { spot: 'cabinet', why: has('unlocked') ? 'Open. Not solved yet' : 'Padlocked', next: has('unlocked') ? ['cabinet', 'The supply cabinet is open. Answer what is inside.'] : inBag('key') ? ['cabinet', 'You have a small key. Try it on the supply cabinet.'] : ['coat', 'The supply cabinet needs a key. Check the pockets of the lab coat in the scrub corner.'] },
    mc: { spot: 'bed', why: has('chart') ? 'Chart found. Number not read yet' : 'The chart is missing', next: has('chart') ? ['bed', 'Read the back of the chart at the bed.'] : has('lit') ? ['bed', 'Pick up the chart from under the bed.'] : inBag('torch') ? ['bed', 'Look under the bed and use your working penlight.'] : !has('pen') ? ['coat', 'Something is under the bed, but it is dark. A penlight is clipped in the lab coat\u2019s chest pocket.'] : !has('bat') ? ['cart', 'The penlight needs batteries. Look in the top drawer of the med cart.'] : [null, 'Tap the penlight in your bag and put it together with the batteries.'] },
  };
}
function nextStep() {
  if (has('ready')) return ['door', 'You have every number. Go to the exit door and punch in the code.'];
  const b = blockers(), open = ORDER.filter((t) => !isDone(t));
  const easy = open.find((t) => b[t].next[0] === b[t].spot) || open[0];
  return b[easy].next;
}
function openList() {
  const b = blockers(), d = el.dlgList;
  const rows = ORDER.map((t) => { const p = S.P[t], s = SPOTS.find((x) => x.id === b[t].spot); return `<li data-done="${isDone(t)}"><span class="st">${isDone(t) ? ICON.check : ''}</span><span><b>${esc(s.name)}</b><small>${esc(VIEWS[s.view].name)}. ${isDone(t) ? `${QUESTIONS[t].find ? 'Found' : 'Solved'}. Number ${p.digit}.` : esc(b[t].why) + '.'}</small></span>${isDone(t) ? '' : `<button type="button" class="btn btn-line btn-small" data-go="${s.id}" aria-label="Go to the ${esc(s.name.toLowerCase())}">Go</button>`}</li>`; }).join('');
  const sur = Object.entries(SURPRISES).map(([k, n]) => `<li data-on="${S.found.has(k)}">${S.found.has(k) ? esc(n) : '?'}</li>`).join('');
  d.innerHTML = `<h2 tabindex="-1"><span>Tonight\u2019s list</span><span class="digits" role="img" aria-label="Exit code so far: ${ORDER.map((t) => S.P[t].digit ?? 'blank').join(', ')}">${ORDER.map((t) => `<span class="digit" data-on="${isDone(t)}">${S.P[t].digit ?? '?'}</span>`).join('')}</span></h2>
<p>${solved()} of 5 done. Each one gives you a number for the exit door.</p><ul class="todo">${rows}</ul>
${has('ready') ? '<button type="button" class="btn btn-ink" data-go="door">Go to the exit door</button>' : ''}
<div class="found"><p>Surprises found: ${S.found.size} of ${Object.keys(SURPRISES).length}. They are just for fun.</p><ul aria-label="Surprises">${sur}</ul></div>
<button type="button" class="btn ${has('ready') ? 'btn-line' : 'btn-ink'}" data-close>Back to the room</button>`;
  d.showModal(); $('h2', d).focus();
}
function openHint() {
  const [spot, text] = nextStep(), d = el.dlgLook; sound.play('hint');
  d.innerHTML = `<h2 tabindex="-1">What to do next</h2><p>${esc(text)}</p>${spot ? '<button type="button" class="btn btn-lamp" data-go="' + spot + '">Show me where</button>' : ''}<button type="button" class="btn btn-night" data-close>Back</button><p class="tip">Tips about the room are free. Hints inside a puzzle are limited: ${S.hintsLeft} left.</p>`;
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
<label class="switch"><input type="checkbox" role="switch" data-motion${S.motion ? ' checked' : ''}><span><strong>Room animation</strong><small>Turn it off for a still room.</small></span></label></div>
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
    ['power', 'unlocked', 'chart', 'bottle', 'ready'].forEach((f) => S.flags.add(f)); drop('key'); paintHud(); paintRoom(); pointAt('door');
  }
});

function showIntro() {
  el.game.hidden = true; el.end.hidden = true; el.intro.hidden = false; clearInterval(ticker);
  $('.cover', el.intro).innerHTML = coverArt(false); $('h1', el.intro).focus({ preventScroll: true });
}
function begin() {
  const keep = S; S = freshState(keep); mockServer.reset();
  S.total = S.left = ($('input[name=time]:checked', el.intro).value | 0) * 60;
  el.intro.hidden = true; el.end.hidden = true; el.game.hidden = false; el.cuWrap.hidden = true; el.stage.inert = false; el.goLeft.parentElement.inert = false; el.toast.innerHTML = '';
  el.app.dataset.motion = S.motion ? 'on' : 'off';
  S.mode = null; paintBag(); paintHud(); paintClock(); paintWhere(); fit();
  S.running = true; S.endsAt = Date.now() + S.total * 1000; startClock(); sound.play('start'); sound.air(true);
  el.roomH.focus({ preventScroll: true });
  toast('The door just locked. Look around: swipe or use the arrows to turn, and tap things to look closer.', 7000);
}
function finish(won) {
  if (S.ended) return; S.ended = true; S.running = false; clearInterval(ticker); sound.air(false);
  [el.dlgMenu, el.dlgList, el.dlgItem, el.dlgLook].forEach((d) => d.open && d.close());
  if (S.cu) closeCu(true);
  if (!won) sound.play('lose');
  const k = solved(), R = quiz.results(S), first = R.first, used = S.total - Math.max(0, S.left);
  const missed = R.missed;
  const stats = won ? [['Right first try', `${first} of ${R.asked}`], ['Time', mmss(used)], ...(HINTS ? [['Hints used', `${S.hintsUsed} of ${HINTS}`]] : []), ['Surprises found', `${S.found.size} of ${Object.keys(SURPRISES).length}`]] : [['Unlocked', `${k} of 5`], ['Time', mmss(used)]];
  el.end.innerHTML = `<div class="cover">${coverArt(won, won ? ORDER.map((t) => S.P[t].digit) : null)}</div><div class="page"><div><h1 tabindex="-1">${won ? 'You\u2019re out!' : 'Time ran out'}</h1><p class="soft" style="margin-top:8px">${won ? 'The door swings open and the hallway lights come on.' : `${k === 5 ? 'You had every number and only the door was left.' : `You were ${5 - k === 1 ? 'one number' : (5 - k) + ' numbers'} away.`} You know the room now, so the next run will be quicker.`}</p></div>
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
  if (S.cu) { if (e.key === 'Escape' && S.cu !== 'door') { e.preventDefault(); closeCu(); } else if (CU[S.cu].keydown) CU[S.cu].keydown(e); return; }
  if (typing) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(S.view - 1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); go(S.view + 1); }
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
  const id = body === cu ? S.cu + (S.bedView || '') : '';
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
