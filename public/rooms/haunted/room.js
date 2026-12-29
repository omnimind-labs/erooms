/* eRooms big room: the haunted hospital, "Locked in the Haunted Ward".
   One plain script, no build step. Sections, in order:
   room art, floor plan, close-up art, questions, answer checking, sound, state, the building and the camera,
   the lantern, HUD, close-ups, key ring, list and hint, menu and flow.
   Needs vault.js (the lift keypad) loaded first. */
(() => {
'use strict';
/* ---------------------------------------------------------------------------
   ROOM ART
   Every object is a small SVG sprite drawn in its own coordinates (w x h),
   in the same flat style and colour tokens as the existing eRooms scenes.
   Parts that change with the game carry a class:
     if-<flag>  shown only when the room has that flag     (e.g. if-wound)
     un-<flag>  shown only until the room has that flag    (e.g. un-wound)
   Flags are set as classes s-<flag> on #game by the game code. A solved puzzle
   sets a flag with its own name (order, pairs, dose, select, mc), and that is
   also what turns the real lights on.
   --------------------------------------------------------------------------- */
const MONO = 'font-family="DM Mono, monospace"';
const INK = '#0C0E22';
const tick = (cx, cy, r, cls) => `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--glow)"/><path d="M${cx - r * 0.45} ${cy}l${r * 0.35} ${r * 0.4} ${r * 0.6}-${r * 0.75}" fill="none" stroke="#10203A" stroke-width="${r * 0.28}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const flame = (x, y, r) => `<circle cx="${x}" cy="${y + 2}" r="${r || 24}" fill="url(#gGlow)" class="a-breathe"/><path class="a-flame" d="M${x} ${y - 9}q7 9 0 16-7-7 0-16z" fill="#FFB54A"/>`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${Math.max(4, rx * 0.09).toFixed(1)}" fill="#000" opacity=".3"/>`;
const sign = (x, w, text) => `<rect x="${x}" width="${w}" height="22" rx="3" fill="var(--wood-c)"/><rect x="${x}" width="${w}" height="22" rx="3" fill="none" stroke="var(--brass-d)" stroke-width="1.5"/><text x="${x + w / 2}" y="15.5" ${MONO} font-size="11.5" text-anchor="middle" fill="var(--prop-b)">${text}</text>`;

/* A side room door. It stands ajar once it has been opened, and its glass glows once the room's own lights are on. */
function doorArt(id, name, q) {
  return `${sign(22, 106, name)}<rect x="6" y="28" width="138" height="262" rx="3" fill="var(--wood-c)"/><rect x="15" y="37" width="120" height="253" fill="var(--wood-a)"/>
<rect x="29" y="52" width="92" height="98" rx="4" fill="var(--wood-b)"/><rect x="35" y="58" width="80" height="86" rx="2" fill="${INK}"/><rect class="if-open-${id}" x="35" y="58" width="80" height="86" rx="2" fill="#FFB54A" opacity=".26"/><rect class="if-${q}" x="35" y="58" width="80" height="86" rx="2" fill="#FFE2A6" opacity=".85"/>
<path d="M35 58h34L43 144h-8z" fill="#fff" opacity=".1"/><path d="M75 58v86M35 101h80" stroke="var(--wood-b)" stroke-width="4"/>
<rect x="29" y="164" width="92" height="50" rx="3" fill="var(--wood-b)"/><rect x="29" y="224" width="92" height="52" rx="3" fill="var(--wood-b)"/><rect x="15" y="37" width="120" height="253" fill="url(#shR)"/>
<rect x="104" y="150" width="13" height="32" rx="3" fill="var(--brass-d)"/><circle cx="110.5" cy="158" r="6.5" fill="var(--brass)"/><path d="M110.5 169v6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<g class="if-open-${id}"><path d="M135 37v253h-13V44z" fill="${INK}"/><path d="M135 37v253h-7V41z" fill="#FFB54A" opacity=".8"/><path d="M122 290h13l44 36H92z" fill="#FFB54A" opacity=".16"/></g>`;
}

/* An old iron bed seen from its foot, with its number on the rail. */
function bedArt(n, extra) {
  return `${shadow(100, 224, 96)}<path d="M22 204V56q0-34 78-34t78 34v148" fill="none" stroke="var(--metal-b)" stroke-width="7" stroke-linecap="round"/><path d="M61 30v92M100 24v98M139 30v92" stroke="var(--metal-c)" stroke-width="4"/><circle cx="22" cy="54" r="7" fill="var(--brass)"/><circle cx="178" cy="54" r="7" fill="var(--brass)"/>
<rect x="46" y="90" width="108" height="38" rx="15" fill="var(--sheet)"/><rect x="46" y="110" width="108" height="18" rx="9" fill="#000" opacity=".08"/>
<path d="M30 128h140l12 46H18z" fill="var(--prop-c)"/><path d="M30 128h140l4 14H26z" fill="var(--sheet)"/><path d="M66 142l-8 32M100 142v32M134 142l8 32" stroke="#fff" stroke-width="2" opacity=".22"/>${extra || ''}
<rect x="22" y="176" width="156" height="36" fill="${INK}" opacity=".55"/><path d="M12 222V124q0-24 88-24t88 24v98" fill="none" stroke="var(--metal-a)" stroke-width="8" stroke-linecap="round"/><path d="M56 108v66M100 102v72M144 108v66" stroke="var(--metal-b)" stroke-width="5"/>
<rect x="12" y="170" width="176" height="9" rx="3" fill="var(--metal-b)"/><circle cx="12" cy="122" r="8" fill="var(--brass)"/><circle cx="188" cy="122" r="8" fill="var(--brass)"/>
<rect x="84" y="132" width="32" height="26" rx="4" fill="var(--sheet)"/><rect x="84" y="132" width="32" height="26" rx="4" fill="none" stroke="var(--metal-c)" stroke-width="2"/><text x="100" y="151" ${MONO} font-size="17" text-anchor="middle" fill="var(--sheet-ink)">${n}</text>
<g fill="var(--metal-d)"><circle cx="12" cy="224" r="6"/><circle cx="188" cy="224" r="6"/></g>`;
}
const CAT = { fur: '#E9A869', dark: '#C47F45' };
/* Biscuit the ward cat, sitting up. Drawn around his own middle (0, 0), about 76 wide and 84 tall. */
const catArt = `<path class="a-tail" d="M24 30q26 4 22-22" fill="none" stroke="${CAT.fur}" stroke-width="9" stroke-linecap="round"/><path d="M-26 38q-6-52 26-52t26 52z" fill="${CAT.fur}"/><path d="M-10 38q-2-26 10-26t10 26z" fill="var(--sheet)"/>
<path d="M-22-34l4-22 16 12zM22-34l-4-22-16 12z" fill="${CAT.fur}"/><path d="M-18-38l2-11 8 6zM18-38l-2-11-8 6z" fill="#F3B3B0"/><ellipse cy="-26" rx="25" ry="21" fill="${CAT.fur}"/>
<path d="M-6-46v8M0-47v9M6-46v8M-25 4h9M-24 14h8M25 4h-9M24 14h-8" stroke="${CAT.dark}" stroke-width="3" stroke-linecap="round"/><ellipse cx="-9" cy="-28" rx="4.5" ry="5.5" fill="var(--lamp)"/><ellipse cx="9" cy="-28" rx="4.5" ry="5.5" fill="var(--lamp)"/><ellipse cx="-9" cy="-28" rx="1.6" ry="4.6" fill="${INK}"/><ellipse cx="9" cy="-28" rx="1.6" ry="4.6" fill="${INK}"/>
<path d="M-3-19h6l-3 4z" fill="#F3B3B0"/><path d="M0-15q-4 5-8 1M0-15q4 5 8 1" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/><path d="M-14-18l-18-3M-14-14l-17 4M14-18l18-3M14-14l17 4" stroke="var(--sheet)" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`;

/* The foggy night window. The fog is a fixed drawing, so it is the same every visit. */
const windowArt = `<path d="M0 330V96Q0 0 130 0t130 96v234z" fill="var(--wood-c)"/><path d="M14 316V98q0-84 116-84t116 84v218z" fill="#11163A"/>
<circle cx="182" cy="104" r="34" fill="var(--prop-b)" opacity=".92"/><circle cx="172" cy="96" r="6" fill="#000" opacity=".06"/><circle cx="194" cy="116" r="9" fill="#000" opacity=".05"/>
<path d="M14 250q34-70 60-92M52 200q-22-10-30-34M70 164q4-28-8-44M62 190q26-6 40 8" fill="none" stroke="#070818" stroke-width="5" stroke-linecap="round"/>
<g fill="#C9D2F0"><ellipse class="a-fog" cx="96" cy="118" rx="96" ry="20" opacity=".2"/><ellipse class="a-fog d2" cx="170" cy="178" rx="110" ry="26" opacity=".22"/><ellipse class="a-fog" cx="90" cy="244" rx="104" ry="30" opacity=".26"/><ellipse class="a-fog d2" cx="160" cy="296" rx="120" ry="26" opacity=".3"/></g>
<g class="if-fog" fill="none" stroke="var(--prop-b)" stroke-width="5" stroke-linecap="round" opacity=".85"><circle cx="78" cy="238" r="30"/><path d="M68 230v6M88 230v6M64 246q14 12 28 0"/></g>
<path d="M130 14V316M14 176H246" stroke="var(--wood-c)" stroke-width="9"/><path d="M14 98q0-84 116-84h-40L28 316H14z" fill="#fff" opacity=".06"/><rect x="-10" y="314" width="280" height="16" rx="3" fill="var(--wood-b)"/><rect x="-10" y="314" width="280" height="5" rx="2" fill="var(--wood-a)"/>`;

const cobweb = `<g fill="none" stroke="var(--metal-a)" stroke-width="1.6" stroke-linecap="round" opacity=".4"><path d="M0 0L118 30M0 0L92 84M0 0L34 116M0 0L64 104"/><path d="M40 10Q40 30 30 38Q22 44 12 40M78 20Q76 52 56 68Q36 84 22 76M112 28Q106 74 82 76M82 76Q60 98 60 98M60 98Q44 112 32 108"/></g>`;

const ART = {
  /* ----- the corridor ----- */
  /* The front door. It creaked shut, and somebody nailed boards across it long ago. */
  frontdoor: { w: 200, h: 316, svg: `<path d="M0 300V70Q0 0 100 0t100 70v230z" fill="var(--wood-c)"/><path d="M14 80q0-66 86-66t86 66z" fill="#11163A"/><ellipse class="a-fog" cx="100" cy="62" rx="70" ry="14" fill="#C9D2F0" opacity=".22"/><path d="M100 80V14M100 80L42 36M100 80l58-44" stroke="var(--wood-c)" stroke-width="6"/>
<rect x="14" y="86" width="84" height="214" fill="var(--wood-b)"/><rect x="102" y="86" width="84" height="214" fill="var(--wood-b)"/><g fill="var(--wood-a)"><rect x="24" y="98" width="64" height="82" rx="2"/><rect x="24" y="192" width="64" height="96" rx="2"/><rect x="112" y="98" width="64" height="82" rx="2"/><rect x="112" y="192" width="64" height="96" rx="2"/></g>
<rect x="14" y="86" width="172" height="214" fill="url(#shR)"/><circle cx="88" cy="186" r="9" fill="none" stroke="var(--brass)" stroke-width="4"/><circle cx="112" cy="186" r="9" fill="none" stroke="var(--brass)" stroke-width="4"/>
<path d="M2 152l196-26v24L2 176z" fill="var(--wood-a)"/><path d="M2 232l196 20v24L2 256z" fill="var(--wood-a)"/><path d="M2 152l196-26M2 232l196 20" stroke="#fff" stroke-width="2" opacity=".14"/><g fill="var(--metal-a)"><circle cx="16" cy="162" r="3"/><circle cx="184" cy="140" r="3"/><circle cx="16" cy="246" r="3"/><circle cx="184" cy="264" r="3"/></g>
<path d="M18 300h164l16 16H2z" fill="var(--prop-a)" opacity=".75"/><path d="M34 306h132" stroke="var(--prop-b)" stroke-width="2" stroke-dasharray="8 6" opacity=".7"/>` },

  window: { w: 260, h: 330, svg: windowArt },

  /* The matron's portrait. The two pupils are moved by the game so her eyes follow the lantern. */
  portrait: { w: 170, h: 226, svg: `<path d="M85-16L30 6M85-16l55 22" stroke="var(--metal-b)" stroke-width="2"/><circle cx="85" cy="-16" r="4" fill="var(--metal-a)"/>
<rect width="170" height="200" rx="7" fill="var(--brass-d)"/><rect x="5" y="5" width="160" height="190" rx="4" fill="none" stroke="var(--brass)" stroke-width="3"/><rect x="15" y="15" width="140" height="170" fill="var(--metal-d)"/><path d="M15 15h140v170H15z" fill="url(#shD)"/>
<path d="M32 185q0-52 53-52t53 52z" fill="var(--metal-b)"/><path d="M62 185q2-40 23-40t23 40z" fill="var(--sheet)"/><path d="M73 132h24v14q-12 8-24 0z" fill="var(--prop-b)"/>
<path d="M56 96q-6-46 29-46t29 46q0 18-8 22H64q-8-4-8-22z" fill="var(--wood-c)"/><ellipse cx="85" cy="92" rx="25" ry="30" fill="var(--prop-b)"/><path d="M60 82q6-26 25-26t25 26q-12-12-25-12T60 82z" fill="var(--wood-c)"/>
<path d="M57 60q28-30 56 0l-5 11q-23-14-46 0z" fill="#fff" stroke="var(--metal-b)" stroke-width="2" stroke-linejoin="round"/><path d="M62 64q23-15 46 0" fill="none" stroke="var(--prop-a)" stroke-width="4"/>
<ellipse cx="75" cy="92" rx="6.5" ry="5" fill="#fff"/><ellipse cx="96" cy="92" rx="6.5" ry="5" fill="#fff"/><g class="eyes" fill="${INK}"><circle cx="75" cy="92" r="2.9"/><circle cx="96" cy="92" r="2.9"/></g>
<path d="M67 84q8-5 15 0M89 84q7-5 15 0" fill="none" stroke="var(--wood-c)" stroke-width="2.6" stroke-linecap="round"/><path d="M85 96v8" stroke="#000" stroke-width="2" opacity=".15" stroke-linecap="round"/><path d="M77 110q8-3 16 0" fill="none" stroke="var(--sheet-ink)" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="85" cy="150" r="5" fill="var(--brass)"/><path d="M15 15h46L27 185H15z" fill="#fff" opacity=".06"/>
<rect x="42" y="206" width="86" height="18" rx="3" fill="var(--brass)"/><text x="85" y="219" ${MONO} font-size="10.5" text-anchor="middle" fill="#2B1E00">MATRON</text>` },

  sconce: { w: 60, h: 92, svg: `<path d="M30 54q-17 0-17 16h34q0-16-17-16z" fill="var(--brass-d)"/><path d="M30 46v28M16 82h28" stroke="var(--brass-d)" stroke-width="5" stroke-linecap="round"/><path d="M13 44h34l-4 9H17z" fill="var(--brass)"/><rect x="25" y="22" width="10" height="23" rx="2" fill="var(--prop-b)"/>${flame(30, 14, 28)}` },

  /* The medicine trolley. Under its dust sheet it looks a lot like a ghost. */
  trolley: { w: 180, h: 204, svg: `${shadow(90, 196, 76)}
<g class="un-uncovered"><g fill="var(--metal-d)"><circle cx="46" cy="190" r="9"/><circle cx="134" cy="190" r="9"/></g><g fill="var(--metal-a)"><circle cx="46" cy="190" r="3"/><circle cx="134" cy="190" r="3"/></g>
<path d="M18 184Q8 84 46 42Q90 4 134 42Q172 84 162 184q-12 12-24 0-12-10-24 0-12 12-24 0-12-10-24 0-12 12-24 0-12-10-24 0z" fill="var(--sheet)"/><path d="M134 42Q172 84 162 184q-12 12-24 0Q150 96 118 34z" fill="#BFCDEE" opacity=".7"/>
<path d="M46 60q-10 40-8 100M88 30q-6 60 0 140" fill="none" stroke="#BFCDEE" stroke-width="3" stroke-linecap="round" opacity=".8"/><ellipse cx="72" cy="86" rx="8" ry="11" fill="var(--sheet-ink)" opacity=".5"/><ellipse cx="108" cy="86" rx="8" ry="11" fill="var(--sheet-ink)" opacity=".5"/><path d="M80 112q10 8 20 0" fill="none" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round" opacity=".35"/></g>
<g class="if-uncovered"><path d="M152 66V34h16" stroke="var(--brass)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 176v10M154 176v10" stroke="var(--wood-c)" stroke-width="7"/><g fill="var(--metal-d)"><circle cx="30" cy="190" r="9"/><circle cx="150" cy="190" r="9"/></g><g fill="var(--metal-a)"><circle cx="30" cy="190" r="3"/><circle cx="150" cy="190" r="3"/></g>
<path d="M104 64V44q0-6 5-7v-8h14v8q5 1 5 7v20z" fill="var(--glow)" opacity=".75"/><rect x="107" y="24" width="18" height="7" rx="2" fill="var(--wood-c)"/><rect x="134" y="40" width="16" height="24" rx="3" fill="var(--prop-a)"/><rect x="136" y="46" width="12" height="9" fill="var(--sheet)"/><rect x="137" y="34" width="10" height="7" rx="2" fill="var(--sheet)"/>
<rect x="26" y="30" width="64" height="34" rx="4" fill="var(--brass-d)"/><rect x="31" y="35" width="54" height="24" rx="2" fill="${INK}"/><text class="un-dose" x="58" y="53" ${MONO} font-size="15" text-anchor="middle" fill="var(--glow)">?</text>${tick(58, 47, 9, 'if-dose')}
<rect x="12" y="64" width="156" height="10" rx="3" fill="var(--wood-a)"/><rect x="18" y="74" width="144" height="102" rx="4" fill="var(--wood-b)"/><g fill="var(--wood-a)"><rect class="un-drawer" x="26" y="82" width="128" height="26" rx="3"/><rect x="26" y="114" width="128" height="25" rx="3"/><rect x="26" y="145" width="128" height="25" rx="3"/></g>
<g class="if-drawer"><rect x="26" y="82" width="128" height="26" rx="3" fill="${INK}"/><rect x="22" y="92" width="136" height="24" rx="3" fill="var(--wood-a)"/><rect x="22" y="92" width="136" height="5" rx="2" fill="#fff" opacity=".18"/></g>
<g fill="var(--brass)"><rect class="un-drawer" x="76" y="92" width="28" height="6" rx="3"/><rect class="if-drawer" x="76" y="102" width="28" height="6" rx="3"/><rect x="76" y="124" width="28" height="6" rx="3"/><rect x="76" y="155" width="28" height="6" rx="3"/></g><rect x="18" y="74" width="144" height="102" rx="4" fill="url(#shR)"/></g>` },

  doorstation: { w: 150, h: 290, svg: doorArt('station', 'NURSES', 'order') },
  doorrecords: { w: 150, h: 290, svg: doorArt('records', 'RECORDS', 'select') },
  /* The double doors of the old ward, with two round windows. */
  doorward: { w: 260, h: 290, svg: `${sign(66, 128, 'OLD WARD')}<rect x="4" y="28" width="252" height="262" rx="3" fill="var(--wood-c)"/>
${[0, 1].map((i) => { const x = 13 + i * 119; return `<rect x="${x}" y="37" width="115" height="253" fill="var(--wood-a)"/><circle cx="${x + 57.5}" cy="104" r="35" fill="var(--wood-b)"/><circle cx="${x + 57.5}" cy="104" r="28" fill="${INK}"/><circle class="if-open-ward" cx="${x + 57.5}" cy="104" r="28" fill="#FFB54A" opacity=".26"/><circle class="if-pairs" cx="${x + 57.5}" cy="104" r="28" fill="#FFE2A6" opacity=".85"/><path d="M${x + 36} 86a28 28 0 0 1 24-10l-15 54a28 28 0 0 1-9-44z" fill="#fff" opacity=".1"/><rect x="${x + 16}" y="172" width="83" height="104" rx="3" fill="var(--wood-b)"/><rect x="${i ? x + 9 : x + 94}" y="146" width="12" height="48" rx="3" fill="var(--brass)"/>`; }).join('')}
<rect x="13" y="37" width="234" height="253" fill="url(#shR)"/><path d="M130 37v253" stroke="var(--wood-c)" stroke-width="3"/>
<g class="if-open-ward"><path d="M123 37h14v253h-14z" fill="${INK}"/><path d="M127 37h6v253h-6z" fill="#FFB54A" opacity=".8"/><path d="M123 290h14l42 36H81z" fill="#FFB54A" opacity=".16"/></g>` },

  /* The grandfather clock. It stopped at ten past three, until somebody winds it. */
  gclock: { w: 130, h: 420, svg: `${shadow(65, 414, 62)}<path d="M8 46Q65-14 122 46v12H8z" fill="var(--wood-c)"/><circle cx="65" cy="20" r="6" fill="var(--brass)"/><rect x="14" y="54" width="102" height="108" rx="3" fill="var(--wood-a)"/>
<circle cx="65" cy="108" r="42" fill="var(--brass-d)"/><circle cx="65" cy="108" r="37" fill="var(--prop-b)"/><path d="M65 76v7M65 133v7M33 108h7M90 108h7M42.4 85.4l5 5M82.6 125.6l5 5M87.6 85.4l-5 5M47.4 125.6l-5 5" stroke="var(--sheet-ink)" stroke-width="3" stroke-linecap="round"/>
<g class="un-wound" fill="none" stroke="var(--sheet-ink)" stroke-linecap="round"><path d="M65 108l18 2" stroke-width="5"/><path d="M65 108l23-14" stroke-width="3.5"/></g><g class="if-wound" fill="none" stroke="var(--sheet-ink)" stroke-linecap="round"><path d="M65 108V90" stroke-width="5"/><path d="M65 108V80" stroke-width="3.5"/></g><circle cx="65" cy="108" r="4" fill="var(--prop-a)"/>
<circle cx="65" cy="128" r="3.4" fill="${INK}"/><circle cx="65" cy="128" r="5.4" fill="none" stroke="var(--brass-d)" stroke-width="1.6"/>
<rect x="22" y="162" width="86" height="200" fill="var(--wood-b)"/><rect x="33" y="174" width="64" height="172" rx="4" fill="#070818"/>
<g class="un-wound"><path d="M65 178V296" stroke="var(--metal-b)" stroke-width="3" stroke-linecap="round"/><circle cx="65" cy="304" r="15" fill="var(--brass)"/><circle cx="60" cy="299" r="4" fill="#fff" opacity=".3"/></g>
<g class="if-wound"><g class="a-pendulum"><path d="M65 178V296" stroke="var(--metal-b)" stroke-width="3" stroke-linecap="round"/><circle cx="65" cy="304" r="15" fill="var(--brass)"/><circle cx="60" cy="299" r="4" fill="#fff" opacity=".3"/></g>
<g class="un-smalltaken"><path d="M84 178v20" stroke="var(--prop-a)" stroke-width="2"/><circle cx="84" cy="204" r="6" fill="none" stroke="var(--lamp)" stroke-width="3.4"/><path d="M84 210v18M84 220h6M84 226h5" stroke="var(--lamp)" stroke-width="3.4" stroke-linecap="round"/></g>
<path d="M97 174l11 7v170l-11-5z" fill="var(--wood-a)"/><path d="M97 174l11 7v170l-11-5z" fill="#fff" opacity=".1"/></g>
<path d="M33 178a4 4 0 0 1 4-4h22L41 346h-4a4 4 0 0 1-4-4z" fill="#fff" opacity=".08"/><rect x="100" y="254" width="5" height="16" rx="2" fill="var(--brass)" class="un-wound"/>
<rect x="10" y="362" width="110" height="50" rx="3" fill="var(--wood-a)"/><rect x="22" y="372" width="86" height="30" rx="2" fill="var(--wood-b)"/><rect x="10" y="54" width="110" height="358" fill="url(#shR)"/>` },

  /* The wheelchair, from the existing scene. It is never where it was. */
  wheelchair: { w: 126, h: 110, svg: `<g transform="translate(-10 -4)"><ellipse cx="68" cy="109" rx="52" ry="4" fill="#000" opacity=".35"/><g class="a-rock"><path d="M36 10h14M42 10l8 56h46l10 30h14" fill="none" stroke="var(--metal-a)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 18h9l6 42H51z" fill="var(--prop-a)"/><rect x="50" y="58" width="48" height="9" rx="4" fill="var(--prop-a)"/><path d="M54 42h36" stroke="var(--metal-b)" stroke-width="4" stroke-linecap="round"/>
<g class="a-wheel"><circle cx="54" cy="78" r="27" fill="none" stroke="var(--metal-b)" stroke-width="4"/><path d="M54 51v54M27 78h54M35 59l38 38M73 59L35 97" stroke="var(--metal-b)" stroke-width="1.6"/></g><circle cx="54" cy="78" r="5" fill="var(--metal-a)"/><circle cx="106" cy="98" r="7" fill="none" stroke="var(--metal-b)" stroke-width="4"/></g></g>` },

  /* The polite ghost of the night nurse, from the existing scene. */
  ghost: { w: 100, h: 124, svg: `<g class="a-ghost" opacity=".88"><g transform="translate(0 -32)"><path d="M16 140V74a34 34 0 0 1 68 0v66q-6 12-12 0-5-9-11 0-5 11-11 0-6-9-11 0-6 11-12 0-5-10-11 0z" fill="#F2F6FF"/><path d="M70 46a34 34 0 0 1 14 28v66q-6 12-12 0V74q0-16-10-31z" fill="#BFCDEE"/>
<path d="M28 46q22-20 44 0l-4 9q-18-11-36 0z" fill="#fff" stroke="var(--metal-b)" stroke-width="2" stroke-linejoin="round"/><path d="M31 50q19-13 38 0" fill="none" stroke="var(--prop-a)" stroke-width="4"/>
<g fill="#1B1E3C"><ellipse cx="40" cy="78" rx="4.5" ry="6.5"/><ellipse cx="60" cy="78" rx="4.5" ry="6.5"/></g><path d="M43 92q7 8 14 0" fill="none" stroke="#1B1E3C" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="90" r="4" fill="#F3B3B0"/><circle cx="68" cy="90" r="4" fill="#F3B3B0"/>
<path class="a-wave" d="M18 104q-14-4-12-18 10 0 16 8z" fill="#F2F6FF"/></g></g>` },

  nightstaff: { w: 190, h: 112, svg: `<rect x="40" width="110" height="18" rx="3" fill="var(--prop-b)"/><text x="95" y="13" ${MONO} font-size="10.5" text-anchor="middle" fill="var(--sheet-ink)">NIGHT STAFF</text>
${[0, 1, 2].map((i) => { const x = 8 + i * 62, r = [3, -2, 2.5][i]; return `<g transform="rotate(${r} ${x + 25} 70)"><path d="M${x + 25} 24l-11 9M${x + 25} 24l11 9" stroke="var(--metal-b)" stroke-width="1.5"/><rect x="${x}" y="32" width="50" height="66" rx="3" fill="var(--wood-a)"/><rect x="${x + 5}" y="37" width="40" height="56" fill="var(--metal-d)"/><path d="M${x + 13} ${[72, 78, 70][i]}q-4-24 12-24t12 24z" fill="var(--wood-c)"/><ellipse cx="${x + 25}" cy="61" rx="9" ry="11.5" fill="var(--prop-c)"/><path d="M${x + 9} 93q0-18 16-18t16 18z" fill="var(--metal-b)"/><path d="M${x + 14} 50q11-13 22 0z" fill="var(--sheet)"/><g fill="${INK}"><circle cx="${x + 21.5}" cy="61" r="1.9"/><circle cx="${x + 28.5}" cy="61" r="1.9"/></g><path d="M${x + 21} 67q4 3 8 0" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/></g>`; }).join('')}` },

  quiet: { w: 180, h: 74, svg: `<path d="M90-12L40 4M90-12l50 16" stroke="var(--metal-b)" stroke-width="2"/><rect width="180" height="70" rx="6" fill="var(--sheet)"/><rect x="5" y="5" width="170" height="60" rx="3" fill="none" stroke="var(--prop-a)" stroke-width="3"/><text x="90" y="31" ${MONO} font-size="15" text-anchor="middle" fill="var(--sheet-ink)">QUIET PLEASE</text><text x="90" y="52" ${MONO} font-size="11" text-anchor="middle" fill="#3D4275">GHOSTS RESTING</text>` },

  bench: { w: 230, h: 112, svg: `${shadow(115, 106, 108)}<path d="M22 60v44M208 60v44M22 10v56M208 10v56" stroke="var(--wood-c)" stroke-width="10" stroke-linecap="round"/><rect x="14" y="14" width="202" height="12" rx="4" fill="var(--wood-b)"/><rect x="14" y="34" width="202" height="12" rx="4" fill="var(--wood-b)"/><rect x="6" y="58" width="218" height="14" rx="5" fill="var(--wood-a)"/><rect x="6" y="58" width="218" height="5" rx="2" fill="#fff" opacity=".16"/><rect x="18" y="72" width="194" height="7" fill="var(--wood-c)"/>` },

  /* The old cage lift, which is the way out. The five little windows show the code so far. */
  lift: { w: 250, h: 304, svg: `<rect x="6" y="38" width="198" height="264" rx="4" fill="var(--wood-c)"/><rect x="6" y="38" width="198" height="264" rx="4" fill="none" stroke="var(--brass-d)" stroke-width="3"/>
<rect x="6" width="198" height="38" rx="5" fill="var(--wood-b)"/><rect x="6" width="198" height="38" rx="5" fill="none" stroke="var(--brass-d)" stroke-width="2"/>
${[0, 1, 2, 3, 4].map((i) => `<rect x="${15 + i * 37}" y="6" width="32" height="26" rx="3" fill="${INK}" stroke="var(--brass)" stroke-width="2"/>`).join('')}<g ${MONO} font-size="17" text-anchor="middle" fill="var(--dawn)">${[0, 1, 2, 3, 4].map((i) => `<text class="wb-t" x="${31 + i * 37}" y="25.5">?</text>`).join('')}</g>
<rect x="20" y="52" width="170" height="248" fill="#070818"/><rect class="un-ready" x="34" y="66" width="142" height="234" fill="var(--metal-d)" opacity=".45"/><g class="if-ready"><rect x="20" y="52" width="170" height="248" fill="var(--dawn)" opacity=".55"/><rect x="34" y="66" width="142" height="234" fill="#FFE9BE" opacity=".5"/></g>
<rect x="20" y="52" width="170" height="248" fill="url(#pGate)"/><path d="M20 52v248M54 52v248M88 52v248M122 52v248M156 52v248M190 52v248" stroke="var(--brass-d)" stroke-width="3"/><rect x="20" y="168" width="170" height="8" fill="var(--brass-d)"/><rect x="98" y="160" width="14" height="24" rx="4" fill="var(--brass)"/>
<rect x="6" y="296" width="198" height="8" rx="2" fill="var(--brass)"/><rect x="6" y="38" width="198" height="264" fill="url(#shR)" opacity=".7"/>
<rect class="if-ready a-halo" x="212" y="122" width="36" height="76" rx="8" fill="none" stroke="var(--lamp)" stroke-width="3"/><rect x="216" y="126" width="28" height="68" rx="5" fill="${INK}" stroke="var(--brass-d)" stroke-width="2"/><rect class="un-ready" x="221" y="132" width="18" height="9" rx="2" fill="var(--prop-a)"/><rect class="if-ready" x="221" y="132" width="18" height="9" rx="2" fill="var(--lamp)"/>
<g fill="var(--metal-a)">${[150, 162, 174].map((y) => [224, 230, 236].map((x) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')).join('')}</g>` },

  fern: { w: 120, h: 196, svg: `${shadow(60, 190, 46)}<g fill="var(--metal-c)"><path d="M60 132Q28 80 4 118Q34 100 60 132z"/><path d="M60 132Q92 80 116 118Q86 100 60 132z"/><path d="M60 132Q40 66 16 82Q46 80 60 132z"/><path d="M60 132Q80 66 104 82Q74 80 60 132z"/><path d="M60 132Q58 76 66 58Q70 86 60 132z"/></g><path d="M30 138h60l-8 52H38z" fill="var(--prop-a)"/><rect x="25" y="128" width="70" height="14" rx="4" fill="var(--prop-a)"/><path d="M60 142h30l-8 48H60z" fill="#000" opacity=".16"/><rect x="25" y="128" width="70" height="5" rx="2" fill="#fff" opacity=".18"/>` },

  cobwebl: { w: 120, h: 120, svg: cobweb },
  cobwebr: { w: 120, h: 120, svg: `<g transform="translate(120 0) scale(-1 1)">${cobweb}</g>` },

  linen: { w: 160, h: 170, svg: `<ellipse cx="80" cy="164" rx="78" ry="5" fill="#000" opacity=".28"/><path d="M10 10V150M150 10V150" stroke="var(--metal-a)" stroke-width="6" stroke-linecap="round"/><rect x="8" y="66" width="144" height="8" rx="3" fill="var(--metal-b)"/><rect x="8" y="132" width="144" height="8" rx="3" fill="var(--metal-b)"/><rect x="4" y="4" width="152" height="8" rx="3" fill="var(--metal-b)"/>
<g><rect x="22" y="48" width="52" height="18" rx="4" fill="var(--sheet)"/><rect x="22" y="32" width="52" height="18" rx="4" fill="var(--prop-c)"/><rect x="22" y="18" width="52" height="16" rx="4" fill="var(--sheet)"/><rect x="86" y="44" width="52" height="22" rx="4" fill="var(--prop-b)"/><rect x="86" y="26" width="52" height="20" rx="4" fill="var(--sheet)"/><rect x="22" y="112" width="52" height="20" rx="4" fill="var(--prop-c)"/><rect x="22" y="94" width="52" height="20" rx="4" fill="var(--prop-c)" opacity=".7"/><rect x="86" y="100" width="54" height="32" rx="3" fill="var(--prop-a)"/><rect x="94" y="109" width="26" height="8" fill="var(--sheet)"/></g><path d="M22 57h52M22 41h52M86 55h52M22 122h52" stroke="#000" stroke-width="1.5" opacity=".14"/><g fill="var(--metal-d)"><circle cx="14" cy="156" r="8"/><circle cx="146" cy="156" r="8"/></g><g fill="var(--metal-a)"><circle cx="14" cy="156" r="3"/><circle cx="146" cy="156" r="3"/></g>` },

  /* ----- the nurses' station ----- */
  /* The handover board: loose notes until the order puzzle is solved, then four in a tidy row. */
  handboard: { w: 240, h: 172, svg: `<rect width="240" height="172" rx="6" fill="var(--wood-a)"/><rect x="9" y="9" width="222" height="154" rx="2" fill="var(--prop-b)"/><rect x="9" y="9" width="222" height="154" rx="2" fill="#3A2A12" opacity=".42"/>
<rect x="72" y="15" width="96" height="18" rx="2" fill="var(--sheet)"/><text x="120" y="28" ${MONO} font-size="11" text-anchor="middle" fill="var(--sheet-ink)">HANDOVER</text>
<g fill="var(--brass)">${[0, 1, 2, 3].map((i) => `<circle cx="${42 + i * 52}" cy="50" r="4.5"/>`).join('')}</g><g ${MONO} font-size="9" text-anchor="middle" fill="var(--prop-b)">${[0, 1, 2, 3].map((i) => `<text x="${42 + i * 52}" y="43">${i + 1}</text>`).join('')}</g>
<g class="un-order">${[[30, 96, -8, 'var(--sheet)'], [84, 110, 6, 'var(--lamp)'], [130, 88, -3, 'var(--prop-c)'], [182, 106, 9, 'var(--sheet)']].map(([x, y, r, c]) => `<g transform="rotate(${r} ${x + 20} ${y + 22})"><rect x="${x}" y="${y}" width="40" height="46" rx="2" fill="${c}"/><path d="M${x + 7} ${y + 14}h26M${x + 7} ${y + 23}h26M${x + 7} ${y + 32}h15" stroke="var(--sheet-ink)" stroke-width="2" stroke-linecap="round" opacity=".6"/><circle cx="${x + 20}" cy="${y + 5}" r="3" fill="var(--prop-a)"/></g>`).join('')}</g>
<g class="if-order">${[0, 1, 2, 3].map((i) => { const x = 22 + i * 52; return `<rect x="${x}" y="52" width="40" height="50" rx="2" fill="${['var(--sheet)', 'var(--lamp)', 'var(--prop-c)', 'var(--sheet)'][i]}"/><path d="M${x + 7} 68h26M${x + 7} 77h26M${x + 7} 86h15" stroke="var(--sheet-ink)" stroke-width="2" stroke-linecap="round" opacity=".6"/>`; }).join('')}</g>${tick(120, 136, 15, 'if-order')}` },

  /* The little wall cupboard. Locked, until the small key from the clock turns up. */
  cupboard: { w: 150, h: 172, svg: `<rect width="150" height="164" rx="5" fill="var(--wood-b)"/><rect x="8" y="8" width="134" height="148" rx="2" fill="#070818"/>
<g class="if-cupopen"><rect x="8" y="80" width="134" height="6" fill="var(--wood-a)"/><rect x="20" y="42" width="30" height="38" rx="3" fill="var(--prop-c)"/><rect x="24" y="52" width="22" height="12" fill="var(--sheet)"/><path d="M60 80V60q0-6 8-6t8 6v20z" fill="var(--prop-b)"/><rect x="92" y="54" width="34" height="26" rx="3" fill="var(--wood-a)"/>
<g class="un-tin"><rect x="48" y="128" width="54" height="24" rx="6" fill="var(--prop-a)"/><rect x="56" y="133" width="38" height="14" rx="3" fill="var(--sheet)"/><path d="M62 140q9-8 18 0-9 8-18 0zM80 140l7-5v10z" fill="var(--metal-c)"/></g><rect x="112" y="118" width="18" height="34" rx="3" fill="var(--metal-b)"/>
<path d="M0 6l-16 10v146l16-6z" fill="var(--wood-a)"/><path d="M150 6l16 10v146l-16-6z" fill="var(--wood-a)"/></g>
<g class="un-cupopen"><rect x="8" y="8" width="65" height="148" rx="2" fill="var(--wood-a)"/><rect x="77" y="8" width="65" height="148" rx="2" fill="var(--wood-a)"/><rect x="18" y="20" width="45" height="124" rx="2" fill="none" stroke="var(--wood-b)" stroke-width="3"/><rect x="87" y="20" width="45" height="124" rx="2" fill="none" stroke="var(--wood-b)" stroke-width="3"/><rect x="8" y="8" width="134" height="148" fill="url(#shR)"/>
<g class="a-jig"><path d="M68 78v-7a7 7 0 0 1 14 0v7" fill="none" stroke="var(--metal-a)" stroke-width="4"/><rect x="63" y="77" width="24" height="20" rx="3" fill="var(--lamp)"/><path d="M75 83v7" stroke="var(--lamp-ink)" stroke-width="4" stroke-linecap="round"/></g></g>
<rect x="-4" y="160" width="158" height="10" rx="3" fill="var(--wood-c)"/>` },

  /* The bell board. The bell for bed 3 keeps ringing, with a dropped flag and little waves to show it. */
  bellboard: { w: 220, h: 152, svg: `<rect width="220" height="152" rx="6" fill="var(--wood-b)"/><rect x="7" y="7" width="206" height="138" rx="3" fill="none" stroke="var(--wood-a)" stroke-width="3"/><rect x="74" y="12" width="72" height="16" rx="2" fill="var(--brass)"/><text x="110" y="24" ${MONO} font-size="10" text-anchor="middle" fill="#2B1E00">WARD BELLS</text>
${[0, 1, 2, 3, 4, 5].map((i) => { const x = 42 + (i % 3) * 68, y = 50 + Math.floor(i / 3) * 54, hot = i === 2; return `<g${hot ? ' class="un-fed a-ring"' : ''}><path d="M${x - 10} ${y + 6}q0-17 10-17t10 17z" fill="var(--brass)"/><circle cx="${x}" cy="${y + 8}" r="3" fill="var(--brass-d)"/><rect x="${x - 2}" y="${y - 15}" width="4" height="5" fill="var(--brass-d)"/></g>${hot ? `<g class="if-fed"><path d="M${x - 10} ${y + 6}q0-17 10-17t10 17z" fill="var(--brass)"/><circle cx="${x}" cy="${y + 8}" r="3" fill="var(--brass-d)"/><rect x="${x - 2}" y="${y - 15}" width="4" height="5" fill="var(--brass-d)"/></g><g class="un-fed" fill="none" stroke="var(--lamp)" stroke-width="2.4" stroke-linecap="round"><path class="a-led" d="M${x - 17} ${y - 8}q-6 8 0 16M${x + 17} ${y - 8}q6 8 0 16"/><path class="a-led d2" d="M${x - 24} ${y - 12}q-9 12 0 24M${x + 24} ${y - 12}q9 12 0 24"/></g>` : ''}<rect x="${x - 15}" y="${y + 16}" width="30" height="19" rx="2" fill="var(--sheet)"/><text x="${x}" y="${y + 30}" ${MONO} font-size="12" text-anchor="middle" fill="var(--sheet-ink)">${i + 1}</text>${hot ? `<rect class="un-fed" x="${x - 15}" y="${y + 16}" width="30" height="6" fill="var(--prop-a)"/>` : ''}`; }).join('')}` },

  /* The night desk: a green lamp, the ledger and a cup of tea that is somehow still warm. */
  desk: { w: 380, h: 256, svg: `${shadow(190, 248, 184)}<rect x="8" y="110" width="126" height="134" rx="3" fill="var(--wood-b)"/><g fill="var(--wood-a)"><rect x="18" y="120" width="106" height="32" rx="3"/><rect x="18" y="160" width="106" height="32" rx="3"/><rect x="18" y="200" width="106" height="34" rx="3"/></g><g fill="var(--brass)"><rect x="58" y="132" width="26" height="6" rx="3"/><rect x="58" y="172" width="26" height="6" rx="3"/><rect x="58" y="213" width="26" height="6" rx="3"/></g>
<rect x="134" y="110" width="222" height="56" fill="var(--wood-c)"/><rect x="350" y="110" width="16" height="134" fill="var(--wood-b)"/><rect x="8" y="110" width="358" height="134" fill="url(#shR)" opacity=".6"/><rect y="96" width="380" height="16" rx="4" fill="var(--wood-a)"/><rect y="96" width="380" height="5" rx="2" fill="#fff" opacity=".16"/>
<path class="a-pulse" d="M284 44L226 96h130z" fill="var(--dawn)" opacity=".3"/><rect x="298" y="88" width="42" height="8" rx="3" fill="var(--brass-d)"/><path d="M318 88V52" stroke="var(--brass)" stroke-width="5"/><path d="M262 50q0-22 30-22h26q30 0 30 22z" fill="var(--lamp)" opacity=".9"/><path d="M262 50q0-22 30-22h8q-24 4-26 22z" fill="#fff" opacity=".25"/>
<path d="M142 96l8-22h48l6 4 6-4h48l8 22z" fill="var(--sheet)"/><path d="M204 78v18" stroke="var(--metal-b)" stroke-width="2"/><path d="M156 82h38M154 89h40M216 82h38M216 89h30" stroke="var(--metal-c)" stroke-width="2" stroke-linecap="round"/>
<rect x="88" y="78" width="20" height="18" rx="3" fill="${INK}"/><path d="M98 78L122 30" stroke="var(--sheet)" stroke-width="3" stroke-linecap="round"/><path d="M122 30q-12 10-12 26l8-12z" fill="var(--sheet)"/>
<rect x="30" y="80" width="26" height="16" rx="3" fill="var(--prop-c)"/><path d="M56 84q10 1 0 9" fill="none" stroke="var(--prop-c)" stroke-width="3" stroke-linecap="round"/><path class="a-steam" d="M38 74q-3-5 0-10t0-10M48 74q-3-5 0-10t0-10" fill="none" stroke="var(--sheet)" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
<path d="M176 250V150q0-18 40-18t40 18v100" fill="none" stroke="var(--wood-c)" stroke-width="12" stroke-linecap="round"/><path d="M196 138v70M216 134v74M236 138v70" stroke="var(--wood-c)" stroke-width="7"/><rect x="170" y="204" width="92" height="14" rx="5" fill="var(--wood-b)"/>` },

  /* The gramophone. Musical notes float out of the horn while it plays. */
  gramophone: { w: 150, h: 252, svg: `${shadow(76, 246, 62)}<path d="M30 160v84M122 160v84M30 206h92" stroke="var(--wood-c)" stroke-width="8" stroke-linecap="round"/><rect x="14" y="150" width="124" height="12" rx="4" fill="var(--wood-a)"/>
<rect x="34" y="112" width="86" height="38" rx="4" fill="var(--wood-b)"/><rect x="34" y="112" width="86" height="38" rx="4" fill="url(#shR)"/><ellipse cx="74" cy="112" rx="36" ry="7" fill="${INK}"/><ellipse cx="74" cy="112" rx="9" ry="2.4" fill="var(--prop-a)"/><path d="M120 128h14v-12" fill="none" stroke="var(--brass)" stroke-width="4" stroke-linecap="round"/><circle cx="134" cy="114" r="4.5" fill="var(--wood-a)"/>
<path d="M96 110q6-34-22-52" fill="none" stroke="var(--brass-d)" stroke-width="9" stroke-linecap="round"/><path d="M82 66L18 12q-22 34-2 72z" fill="var(--brass)"/><path d="M82 66L18 12q-8 12-8 30z" fill="#fff" opacity=".2"/><ellipse cx="14" cy="48" rx="11" ry="37" fill="var(--brass-d)" transform="rotate(4 14 48)"/><ellipse cx="14" cy="48" rx="6" ry="27" fill="${INK}" transform="rotate(4 14 48)"/>
<g class="if-music" fill="var(--lamp)" stroke="var(--lamp)" stroke-width="2.6" stroke-linecap="round"><g class="a-note"><path d="M104 40V18l14-4" fill="none"/><ellipse cx="100" cy="40" rx="5" ry="4" stroke="none"/></g><g class="a-note d2"><path d="M130 66V46" fill="none"/><ellipse cx="126" cy="66" rx="5" ry="4" stroke="none"/></g><g class="a-note d3"><path d="M64 14V-6l12-3" fill="none"/><ellipse cx="60" cy="14" rx="5" ry="4" stroke="none"/></g></g>` },

  shelfjars: { w: 260, h: 78, svg: `<path d="M24 66v12M236 66v12" stroke="var(--wood-c)" stroke-width="7"/><rect y="60" width="260" height="9" rx="3" fill="var(--wood-a)"/>
${[[14, 34, 'var(--prop-c)', 0.75], [58, 42, 'var(--glow)', 0.7], [100, 30, 'var(--prop-b)', 0.9], [140, 40, 'var(--prop-a)', 0.85], [186, 34, 'var(--prop-c)', 0.75], [222, 26, 'var(--metal-b)', 0.9]].map(([x, h, c, o]) => `<rect x="${x}" y="${60 - h}" width="28" height="${h}" rx="5" fill="${c}" opacity="${o}"/><rect x="${x + 4}" y="${54 - h}" width="20" height="7" rx="2" fill="var(--wood-c)"/><rect x="${x + 5}" y="${70 - h}" width="18" height="9" fill="var(--sheet)" opacity=".85"/>`).join('')}` },

  /* ----- the old ward ----- */
  bed1: { w: 200, h: 230, svg: bedArt(1) },
  bed2: { w: 200, h: 230, svg: bedArt(2) },
  /* Bed 3. The lump under the blanket is Biscuit the cat, who is lying on the missing chart. */
  bed3: { w: 200, h: 230, svg: bedArt(3, `<g class="un-fed"><path class="a-tail" d="M148 140q20 4 22-16" fill="none" stroke="${CAT.fur}" stroke-width="8" stroke-linecap="round"/><path d="M58 142q4-42 44-40l8-12 8 13q26 4 30 39z" fill="var(--prop-c)"/><path d="M58 142q4-42 44-40l8-12 8 13q26 4 30 39z" fill="#000" opacity=".08"/><path class="a-breathe2" d="M76 132q26-22 56 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".35"/></g>
<g class="if-fed"><g class="un-chart" transform="rotate(-8 100 140)"><rect x="52" y="124" width="74" height="20" rx="2" fill="var(--prop-a)"/><rect x="57" y="127" width="64" height="14" fill="var(--sheet)"/></g><g transform="translate(118 98) scale(.74)">${catArt}</g></g>${tick(60, 112, 12, 'if-mc')}`) },

  /* The bed board: a wall slate with one chalk row for each bed and a hook for its tag. */
  slateboard: { w: 250, h: 184, svg: `<rect width="250" height="170" rx="6" fill="var(--wood-a)"/><rect x="10" y="10" width="230" height="150" rx="2" fill="#1B1E3C"/><path d="M10 10h70L34 160H10z" fill="#fff" opacity=".04"/>
<path d="M24 30h46" stroke="var(--sheet)" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M24 42h206" stroke="var(--sheet)" stroke-width="1.5" opacity=".3"/>
${[0, 1, 2].map((i) => { const y = 66 + i * 34; return `<path d="M24 ${y}h${[70, 52, 84][i]}" stroke="var(--sheet)" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="140" cy="${y - 9}" r="3.5" fill="var(--brass)"/><rect class="un-pairs" x="150" y="${y - 11}" width="76" height="22" rx="4" fill="none" stroke="var(--glow)" stroke-width="1.8" stroke-dasharray="5 4"/><g class="if-pairs"><rect x="150" y="${y - 11}" width="76" height="22" rx="4" fill="var(--brass)"/><path d="M181 ${y}l5 5 9-11" fill="none" stroke="#2B1E00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`; }).join('')}
<rect x="-6" y="168" width="262" height="10" rx="3" fill="var(--wood-b)"/><rect x="30" y="162" width="26" height="6" rx="2" fill="var(--sheet)"/><rect x="62" y="162" width="18" height="6" rx="2" fill="var(--prop-a)"/><rect x="180" y="158" width="34" height="10" rx="2" fill="var(--metal-b)"/>` },

  bellpull: { w: 40, h: 262, svg: `<path d="M4 6h32" stroke="var(--brass-d)" stroke-width="6" stroke-linecap="round"/><g class="a-sway"><path d="M20 8v196" stroke="var(--prop-a)" stroke-width="6" stroke-linecap="round"/><path d="M20 8v196" stroke="var(--prop-b)" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round" opacity=".7"/><circle cx="20" cy="208" r="8" fill="var(--brass)"/><path d="M10 214h20l4 40q-14 8-28 0z" fill="var(--prop-a)"/><path d="M14 222v30M20 222v33M26 222v30" stroke="var(--prop-b)" stroke-width="1.6" opacity=".6"/></g>` },

  /* Bedside locker with a jug and a glass of wind-up teeth. */
  locker: { w: 110, h: 152, svg: `${shadow(55, 146, 50)}<path d="M14 136v10M96 136v10" stroke="var(--wood-c)" stroke-width="7"/><rect x="6" y="52" width="98" height="88" rx="4" fill="var(--wood-b)"/><rect x="14" y="60" width="82" height="24" rx="3" fill="var(--wood-a)"/><rect x="14" y="90" width="82" height="42" rx="3" fill="var(--wood-a)"/><circle cx="55" cy="72" r="4" fill="var(--brass)"/><circle cx="86" cy="111" r="4" fill="var(--brass)"/><rect x="6" y="52" width="98" height="88" rx="4" fill="url(#shR)"/><rect y="44" width="110" height="10" rx="3" fill="var(--wood-a)"/>
<path d="M18 44V22q0-6 6-6h14q6 0 6 6v22z" fill="var(--prop-c)"/><path d="M44 24q12 0 10 12-2 6-10 4" fill="none" stroke="var(--prop-c)" stroke-width="4"/><path d="M20 16l-6-6h10z" fill="var(--prop-c)"/>
<path d="M66 18h30l-3 26H69z" fill="var(--glow)" opacity=".3"/><path d="M66 18h30l-3 26H69z" fill="none" stroke="var(--metal-a)" stroke-width="2"/><g class="a-teeth"><path d="M72 30q9-7 18 0v3H72z" fill="var(--sheet)"/><path d="M72 35h18v3q-9 6-18 0z" fill="var(--sheet)"/><path d="M76 29v4M81 27v6M86 29v4" stroke="var(--metal-b)" stroke-width="1"/></g>` },

  /* The folding screen. The tall shape behind it turns out to be a mop in a hat once the lights are on. */
  screen: { w: 230, h: 334, svg: `${shadow(115, 328, 108)}<g class="if-pairs"><path d="M118 30V-4" stroke="var(--wood-a)" stroke-width="6" stroke-linecap="round"/><path d="M96 16q4-26 22-26t22 26q-8 10-22 10T96 16z" fill="var(--sheet)"/><path d="M104 12v10M112 12v13M124 12v13M132 12v10" stroke="var(--metal-b)" stroke-width="2" stroke-linecap="round"/><path d="M92-6h52M100-6q0-20 18-20t18 20z" fill="var(--wood-c)" stroke="var(--wood-c)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g>
${[0, 1, 2].map((i) => { const x = 10 + i * 70, y = 22 + (i % 2) * 10; return `<rect x="${x}" y="${y}" width="70" height="${300 - (i % 2) * 6}" rx="3" fill="var(--wood-b)"/><rect x="${x + 7}" y="${y + 8}" width="56" height="${260 - (i % 2) * 6}" fill="var(--prop-b)" opacity=".88"/><path d="M${x + 16} ${y + 8}v${254 - (i % 2) * 6}M${x + 35} ${y + 8}v${254 - (i % 2) * 6}M${x + 54} ${y + 8}v${254 - (i % 2) * 6}" stroke="#000" stroke-width="2" opacity=".07"/><path d="M${x + 6} ${y + 300 - (i % 2) * 6}v10M${x + 64} ${y + 300 - (i % 2) * 6}v10" stroke="var(--wood-c)" stroke-width="6"/>`; }).join('')}
<path class="un-pairs" d="M88 300V110q0-12-10-12h80q-10 0-10 12v190z M96 98q0-30 22-30t22 30z" fill="#1B1E3C" opacity=".42"/><path class="if-pairs" d="M115 60v236M92 296h46l-6 22H98z" fill="none" stroke="#1B1E3C" stroke-width="5" opacity=".22"/><rect x="10" y="22" width="210" height="300" fill="url(#shR)" opacity=".5"/>` },

  /* ----- the records room ----- */
  /* A wall of wooden filing drawers. The one that matters is open a crack, then pulled right out. */
  filecab: { w: 300, h: 324, svg: `${shadow(150, 318, 148)}<rect x="2" y="8" width="296" height="304" rx="4" fill="var(--wood-b)"/><rect x="-4" width="308" height="12" rx="3" fill="var(--wood-c)"/><rect x="-2" y="304" width="304" height="12" rx="3" fill="var(--wood-c)"/>
${[0, 1, 2].map((c) => [0, 1, 2, 3].map((r) => { const x = 9 + c * 97, y = 18 + r * 71, me = c === 1 && r === 1; const face = (dx, dy) => `<rect x="${x + dx}" y="${y + dy}" width="88" height="64" rx="3" fill="var(--wood-a)"/><rect x="${x + 26 + dx}" y="${y + 12 + dy}" width="36" height="16" rx="2" fill="var(--brass)"/><rect x="${x + 29 + dx}" y="${y + 15 + dy}" width="30" height="10" fill="var(--sheet)"/><rect x="${x + 30 + dx}" y="${y + 40 + dy}" width="28" height="7" rx="3.5" fill="var(--brass-d)"/>`; return me ? `<rect x="${x}" y="${y}" width="88" height="64" rx="3" fill="#070818"/><g class="un-fileopen">${face(0, 5)}<path d="M${x + 60} ${y + 5}l12-9 8 9z" fill="var(--sheet)"/></g><g class="if-fileopen"><g fill="var(--prop-b)"><rect x="${x + 8}" y="${y + 2}" width="22" height="16" rx="2"/><rect x="${x + 56}" y="${y + 4}" width="22" height="14" rx="2"/></g><rect x="${x + 32}" y="${y}" width="22" height="18" rx="2" fill="var(--glow)"/><rect x="${x - 3}" y="${y + 14}" width="94" height="8" rx="2" fill="var(--wood-c)"/>${face(0, 20)}</g>` : face(0, 0); }).join('')).join('')}
<rect x="2" y="8" width="296" height="304" rx="4" fill="url(#shR)" opacity=".7"/>${tick(160, 136, 14, 'if-select')}` },

  shelves: { w: 280, h: 204, svg: `<path d="M8 0v204M272 0v204" stroke="var(--wood-c)" stroke-width="10"/>${[60, 128, 196].map((y) => `<rect y="${y}" width="280" height="9" rx="3" fill="var(--wood-a)"/>`).join('')}
${[[20, 14, 44, 'var(--metal-b)'], [36, 12, 40, 'var(--prop-a)'], [50, 16, 48, 'var(--wood-a)'], [68, 12, 42, 'var(--metal-c)'], [82, 14, 46, 'var(--prop-a)']].map(([x, w, h, c]) => `<rect x="${x}" y="${60 - h}" width="${w}" height="${h}" rx="1" fill="${c}"/><rect x="${x + 2}" y="${68 - h}" width="${w - 4}" height="3" fill="var(--prop-b)" opacity=".7"/>`).join('')}
<rect x="118" y="22" width="68" height="38" rx="2" fill="var(--prop-b)"/><rect x="118" y="22" width="68" height="38" rx="2" fill="#3A2A12" opacity=".28"/><rect x="136" y="34" width="32" height="12" fill="var(--sheet)"/><rect x="200" y="14" width="58" height="46" rx="2" fill="var(--prop-b)"/><rect x="200" y="14" width="58" height="46" rx="2" fill="#3A2A12" opacity=".38"/><rect x="214" y="28" width="30" height="12" fill="var(--sheet)"/>
<rect x="22" y="84" width="74" height="44" rx="2" fill="var(--prop-b)"/><rect x="22" y="84" width="74" height="44" rx="2" fill="#3A2A12" opacity=".34"/><rect x="42" y="98" width="34" height="12" fill="var(--sheet)"/>
${[[112, 13, 46, 'var(--wood-a)'], [127, 15, 40, 'var(--metal-b)'], [144, 12, 50, 'var(--prop-a)'], [158, 14, 44, 'var(--metal-c)']].map(([x, w, h, c]) => `<rect x="${x}" y="${128 - h}" width="${w}" height="${h}" rx="1" fill="${c}"/><rect x="${x + 2}" y="${136 - h}" width="${w - 4}" height="3" fill="var(--prop-b)" opacity=".7"/>`).join('')}<path d="M180 128l10-48 14 3-10 45z" fill="var(--metal-b)"/>
<rect x="212" y="94" width="46" height="34" rx="2" fill="var(--prop-b)"/><rect x="212" y="94" width="46" height="34" rx="2" fill="#3A2A12" opacity=".3"/>
<rect x="24" y="150" width="96" height="46" rx="2" fill="var(--prop-b)"/><rect x="24" y="150" width="96" height="46" rx="2" fill="#3A2A12" opacity=".4"/><rect x="52" y="166" width="40" height="12" fill="var(--sheet)"/><path d="M24 172h96" stroke="var(--prop-a)" stroke-width="3" opacity=".5"/>
${[[136, 14, 42, 'var(--prop-a)'], [152, 12, 38, 'var(--wood-a)'], [166, 16, 46, 'var(--metal-b)']].map(([x, w, h, c]) => `<rect x="${x}" y="${196 - h}" width="${w}" height="${h}" rx="1" fill="${c}"/>`).join('')}<rect x="198" y="160" width="62" height="36" rx="2" fill="var(--prop-b)"/><rect x="198" y="160" width="62" height="36" rx="2" fill="#3A2A12" opacity=".34"/>` },

  /* The typewriter desk. After it types by itself, the page says BOO. */
  typedesk: { w: 260, h: 232, svg: `${shadow(130, 226, 122)}<path d="M26 122v102M222 122v102" stroke="var(--wood-c)" stroke-width="10" stroke-linecap="round"/><rect x="30" y="122" width="188" height="34" fill="var(--wood-b)"/><circle cx="124" cy="139" r="4" fill="var(--brass)"/><rect x="10" y="110" width="228" height="14" rx="4" fill="var(--wood-a)"/><rect x="10" y="110" width="228" height="5" rx="2" fill="#fff" opacity=".16"/>
<rect x="88" y="14" width="72" height="62" rx="2" fill="var(--sheet)"/><g class="un-boo" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"><path d="M98 30h52M98 40h44M98 50h50"/></g><g class="if-boo"><text x="124" y="44" ${MONO} font-size="22" text-anchor="middle" fill="var(--sheet-ink)">BOO</text><path d="M104 56h40" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></g>
<rect x="66" y="62" width="116" height="14" rx="7" fill="var(--metal-b)"/><circle cx="62" cy="69" r="8" fill="var(--metal-c)"/><circle cx="186" cy="69" r="8" fill="var(--metal-c)"/><path d="M60 110l12-36h104l12 36z" fill="var(--metal-d)"/><path d="M60 110l12-36h30l-10 36z" fill="#fff" opacity=".07"/>
<g fill="var(--metal-a)">${[0, 1, 2].map((r) => Array.from({ length: 8 - r }, (_, i) => `<circle cx="${86 + r * 5 + i * 11.5}" cy="${84 + r * 9}" r="3.6"/>`).join('')).join('')}</g><rect x="96" y="106" width="56" height="5" rx="2" fill="var(--metal-b)"/>
<path d="M196 166l6 56h36l6-56z" fill="var(--metal-c)"/><path d="M220 166h24l-6 56h-18z" fill="#000" opacity=".16"/><circle cx="212" cy="162" r="10" fill="var(--sheet)"/><circle cx="228" cy="158" r="9" fill="var(--prop-b)"/>` },

  /* It looks like a ghost. It is a sheet on a coat stand by a draughty window. */
  sheetghost: { w: 150, h: 330, svg: `${shadow(75, 324, 60)}<path d="M75 300l-36 22M75 300l36 22M75 296v26" stroke="var(--wood-c)" stroke-width="8" stroke-linecap="round"/>
<g class="un-sheet a-sway"><path d="M24 292Q14 120 34 70Q46 22 75 22t41 48q20 50 10 222-10 12-20 0-10-10-21 0-10 12-20 0-10-10-21 0-10 12-20 0z" fill="var(--sheet)"/><path d="M116 70q20 50 10 222-10 12-20 0Q118 150 100 40q10 10 16 30z" fill="#BFCDEE" opacity=".7"/><path d="M46 110q-8 80-4 170M78 60q-6 110 0 230" fill="none" stroke="#BFCDEE" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="60" cy="92" rx="8" ry="12" fill="var(--sheet-ink)" opacity=".6"/><ellipse cx="92" cy="92" rx="8" ry="12" fill="var(--sheet-ink)" opacity=".6"/><ellipse cx="76" cy="124" rx="9" ry="12" fill="var(--sheet-ink)" opacity=".4"/></g>
<g class="if-sheet"><path d="M75 44v256" stroke="var(--wood-b)" stroke-width="9" stroke-linecap="round"/><path d="M75 70q-30-4-34-26M75 70q30-4 34-26M75 96q-24 0-30-18M75 96q24 0 30-18" fill="none" stroke="var(--wood-b)" stroke-width="6" stroke-linecap="round"/>
<path d="M44 30h62M52 30q0-24 23-24t23 24z" fill="var(--wood-c)" stroke="var(--wood-c)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M53 24h44" stroke="var(--prop-a)" stroke-width="5"/>
<path d="M104 52q14 6 12 40l-6 70q-6 6-12 0l4-70q0-24-8-34z" fill="var(--prop-a)"/><path d="M100 160l-2 18M106 162v18M112 160l2 18" stroke="var(--prop-a)" stroke-width="3" stroke-linecap="round"/>
<path d="M-6 322q4-34 40-30 20-16 42 2 26-2 30 28z" fill="var(--sheet)"/><path d="M34 292q20-16 42 2 26-2 30 28H70q6-20-36-30z" fill="#BFCDEE" opacity=".6"/></g>` },

  boxstack: { w: 170, h: 226, svg: `${shadow(85, 220, 80)}${[[10, 146, 150, 70], [22, 86, 124, 62], [36, 34, 96, 54]].map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="var(--prop-b)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#3A2A12" opacity="${[0.42, 0.34, 0.26][i]}"/><rect x="${x + w / 2 - 9}" y="${y}" width="18" height="${h}" fill="var(--prop-a)" opacity=".35"/><rect x="${x + 12}" y="${y + h - 28}" width="${Math.round(w * 0.34)}" height="16" fill="var(--sheet)"/><path d="M${x + w / 2} ${y}h${w / 2}v${h}h${-w / 2}z" fill="#000" opacity=".12"/>`).join('')}
<g class="a-spider"><path d="M150 0v64" stroke="var(--metal-a)" stroke-width="1.4" opacity=".6"/><circle cx="150" cy="70" r="6" fill="${INK}"/><path d="M144 66l-8-5M144 70h-9M144 74l-8 5M156 66l8-5M156 70h9M156 74l8 5" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/><circle cx="148" cy="69" r="1.2" fill="var(--lamp)"/><circle cx="152" cy="69" r="1.2" fill="var(--lamp)"/></g>` },

};


/* ---------------------------------------------------------------------------
   FLOOR PLAN
   A long corridor with four stops to walk between, and three side rooms that
   open off it through doors. Only one place is drawn at a time. Each place has
   two layouts: L for wide screens (1440 x 800 for each stop or room) and P for
   phones held upright (600 x 900).
   place: [sprite, where, stop, L [x, y, scale] or null, P [x, y, scale] or null]
   --------------------------------------------------------------------------- */
const FRAME = { L: { w: 1440, h: 800, ceil: 46, rail: 462, floor: 600, safe: [60, 740] }, P: { w: 600, h: 900, ceil: 64, rail: 548, floor: 690, safe: [96, 838] } };
/* The corridor. lit: the puzzle that turns on the real lights over that stretch. */
const STOPS = [
  { name: 'Front hall', hint: 'the front door, a foggy window and something under a dust sheet', lit: 'dose' },
  { name: 'Clock corner', hint: 'the door to the nurses\u2019 station and a tall clock', lit: 'order' },
  { name: 'Ward doors', hint: 'the doors of the old ward and a very polite ghost', lit: 'pairs' },
  { name: 'Lift lobby', hint: 'the records room door and the lift', lit: 'select' },
];
/* The side rooms. stop: where the door is. q: the puzzle that turns the lights on. key: what opens the door. */
const ROOMS = {
  station: { name: 'Nurses\u2019 station', the: 'the nurses\u2019 station', hint: 'the handover board, the bell board and the night desk', stop: 1, door: 'd-station', q: 'order', key: null },
  ward: { name: 'Old ward', the: 'the old ward', hint: 'the iron beds, the bed board and a lump under a blanket', stop: 2, door: 'd-ward', q: 'pairs', key: 'wardkey' },
  records: { name: 'Records room', the: 'the records room', hint: 'the filing drawers, a typewriter and a tall white shape', stop: 3, door: 'd-records', q: 'select', key: 'reckey' },
};
const PLACE = [
  // Corridor, front hall
  ['cobwebl', 'hall', 0, [10, 48, 1.3], [8, 66, 1]],
  ['frontdoor', 'hall', 0, [70, 128, 1.5], [14, 470, 0.98]],
  ['window', 'hall', 0, [440, 112, 1], [20, 190, 0.86]],
  ['sconce', 'hall', 0, [750, 180, 1], [264, 330, 0.9]],
  ['portrait', 'hall', 0, [850, 166, 1.05], [350, 200, 1.12]],
  ['trolley', 'hall', 0, [1090, 376, 1.4], [296, 494, 1.5]],
  // Corridor, clock corner
  ['sconce', 'hall', 1, [110, 180, 1], null],
  ['doorstation', 'hall', 1, [230, 150, 1.56], [24, 330, 1.5]],
  ['gclock', 'hall', 1, [560, 200, 1.05], [300, 330, 1.08]],
  ['nightstaff', 'hall', 1, [800, 150, 1.5], [330, 196, 1.1]],
  ['bench', 'hall', 1, [1080, 536, 1.15], null],
  ['sconce', 'hall', 1, [1180, 190, 1], null],
  // Corridor, ward doors
  ['quiet', 'hall', 2, [130, 200, 1.1], [396, 204, 1]],
  ['linen', 'hall', 2, [150, 486, 1], null],
  ['sconce', 'hall', 2, [420, 180, 1], null],
  ['doorward', 'hall', 2, [520, 156, 1.54], [16, 350, 1.43]],
  ['sconce', 'hall', 2, [960, 180, 1], null],
  ['ghost', 'hall', 2, [1050, 330, 1.35], [432, 396, 1.25]],
  // Corridor, lift lobby
  ['doorrecords', 'hall', 3, [150, 150, 1.56], [14, 330, 1.5]],
  ['sconce', 'hall', 3, [450, 190, 1], null],
  ['lift', 'hall', 3, [730, 118, 1.6], [248, 366, 1.32]],
  ['fern', 'hall', 3, [1200, 470, 1], null],
  ['cobwebr', 'hall', 3, [1280, 48, 1.3], [476, 66, 1]],
  // Nurses' station
  ['cobwebl', 'station', 0, [10, 48, 1.3], [8, 66, 1]],
  ['handboard', 'station', 0, [110, 128, 1.5], [14, 190, 1.08]],
  ['sconce', 'station', 0, [486, 190, 1], null],
  ['cupboard', 'station', 0, [560, 150, 1.2], [56, 400, 1]],
  ['bellboard', 'station', 0, [810, 138, 1.3], [318, 190, 1.05]],
  ['shelfjars', 'station', 0, [1140, 190, 1], [318, 392, 0.9]],
  ['bench', 'station', 0, [150, 536, 1.15], null],
  ['desk', 'station', 0, [620, 404, 1.02], [14, 570, 0.9]],
  ['gramophone', 'station', 0, [1150, 396, 1.06], [420, 548, 1]],
  // Old ward
  ['slateboard', 'ward', 0, [70, 128, 1.4], [14, 190, 1.06]],
  ['window', 'ward', 0, [500, 96, 0.9], [330, 186, 0.82]],
  ['sconce', 'ward', 0, [800, 180, 1], null],
  ['bed1', 'ward', 0, [110, 400, 1.14], [20, 550, 1.05]],
  ['bed2', 'ward', 0, [470, 400, 1.14], null],
  ['locker', 'ward', 0, [716, 516, 0.96], null],
  ['bed3', 'ward', 0, [850, 400, 1.14], [330, 540, 1.14]],
  ['bellpull', 'ward', 0, [1094, 150, 1.05], [268, 400, 0.9]],
  ['screen', 'ward', 0, [1170, 300, 1.06], null],
  // Records room
  ['cobwebl', 'records', 0, [10, 48, 1.3], [8, 66, 1]],
  ['filecab', 'records', 0, [110, 186, 1.44], [14, 438, 1.1]],
  ['shelves', 'records', 0, [620, 116, 1], [16, 190, 0.92]],
  ['window', 'records', 0, [990, 104, 0.72], [338, 186, 0.78]],
  ['sheetghost', 'records', 0, [1010, 340, 0.96], [430, 330, 0.86]],
  ['typedesk', 'records', 0, [630, 404, 1.1], [352, 590, 0.92]],
  ['boxstack', 'records', 0, [1220, 430, 1.02], null],
  ['cobwebr', 'records', 0, [1280, 48, 1.3], [476, 66, 1]],
];
/* The wheelchair is never where you left it: it moves on each time you come out of a room. */
const CHAIR = [
  { view: 1, L: [840, 520, 1.25], P: [452, 660, 1.05] },
  { view: 2, L: [1210, 520, 1.25], P: [440, 662, 1.05] },
  { view: 3, L: [470, 520, 1.25], P: null },
];

/* Things the student can tap. Boxes are [x, y, w, h] inside the stop's or room's frame.
   kind: puzzle (shows a lock or tick tag), key (needed on the way, shows a glint), way (a door to a side room),
   door (the lift, which is the way out), extra (just for fun). A name can change as the game goes on. */
const SPOTS = [
  { id: 'frontdoor', place: 'hall', view: 0, name: 'Front door', kind: 'extra', L: [70, 128, 300, 474], P: [14, 470, 196, 310] },
  { id: 'window', place: 'hall', view: 0, name: 'Foggy window', kind: 'extra', L: [440, 112, 260, 330], P: [20, 190, 224, 284] },
  { id: 'portrait', place: 'hall', view: 0, name: 'Portrait of the matron', kind: 'extra', L: [850, 156, 178, 250], P: [350, 190, 190, 264] },
  { id: 'trolley', place: 'hall', view: 0, name: () => has('uncovered') ? 'Medicine trolley' : 'Dust sheet', kind: 'puzzle', q: 'dose', L: [1090, 376, 252, 286], P: [296, 494, 270, 306] },
  { id: 'd-station', place: 'hall', view: 1, name: 'Nurses\u2019 station', kind: 'way', to: 'station', L: [230, 150, 234, 452], P: [24, 330, 225, 435] },
  { id: 'clock', place: 'hall', view: 1, name: 'Grandfather clock', kind: 'key', L: [560, 200, 137, 441], P: [300, 330, 140, 454] },
  { id: 'chair', place: 'hall', view: 1, name: 'Wheelchair', kind: 'extra', L: [0, 0, 158, 138], P: [0, 0, 132, 116] },
  { id: 'd-ward', place: 'hall', view: 2, name: 'Old ward', kind: 'way', to: 'ward', L: [520, 156, 400, 447], P: [16, 350, 372, 415] },
  { id: 'ghost', place: 'hall', view: 2, name: 'Ghost nurse', kind: 'extra', L: [1050, 330, 135, 167], P: [432, 396, 125, 155] },
  { id: 'd-records', place: 'hall', view: 3, name: 'Records room', kind: 'way', to: 'records', L: [150, 150, 234, 452], P: [14, 330, 225, 435] },
  { id: 'lift', place: 'hall', view: 3, name: 'Lift', kind: 'door', L: [730, 118, 400, 486], P: [248, 366, 330, 401] },
  { id: 'board', place: 'station', view: 0, name: 'Handover board', kind: 'puzzle', q: 'order', L: [110, 128, 360, 258], P: [14, 190, 259, 186] },
  { id: 'cupboard', place: 'station', view: 0, name: 'Wall cupboard', kind: 'key', L: [560, 150, 180, 206], P: [56, 400, 150, 172] },
  { id: 'bells', place: 'station', view: 0, name: 'Bell board', kind: 'extra', L: [810, 138, 286, 198], P: [318, 190, 231, 160] },
  { id: 'desk', place: 'station', view: 0, name: 'Night desk', kind: 'extra', L: [620, 420, 388, 245], P: [14, 590, 342, 210] },
  { id: 'gramophone', place: 'station', view: 0, name: 'Gramophone', kind: 'extra', L: [1150, 396, 159, 267], P: [420, 548, 150, 252] },
  { id: 'bedboard', place: 'ward', view: 0, name: 'Bed board', kind: 'puzzle', q: 'pairs', L: [70, 128, 350, 258], P: [14, 190, 265, 195] },
  { id: 'locker', place: 'ward', view: 0, name: 'Bedside locker', kind: 'extra', L: [716, 516, 106, 146], P: null },
  { id: 'catbed', place: 'ward', view: 0, name: 'Bed 3', kind: 'puzzle', q: 'mc', L: [850, 400, 228, 262], P: [330, 540, 228, 262] },
  { id: 'pull', place: 'ward', view: 0, name: 'Bell pull', kind: 'extra', L: [1088, 150, 54, 275], P: [258, 400, 56, 236] },
  { id: 'screen', place: 'ward', view: 0, name: 'Folding screen', kind: 'extra', L: [1170, 300, 244, 354], P: null },
  { id: 'files', place: 'records', view: 0, name: 'Filing drawers', kind: 'puzzle', q: 'select', L: [110, 186, 432, 467], P: [14, 438, 330, 356] },
  { id: 'typer', place: 'records', view: 0, name: 'Typewriter', kind: 'extra', L: [630, 404, 286, 255], P: [352, 590, 239, 213] },
  { id: 'sheet', place: 'records', view: 0, name: () => has('sheet') ? 'Coat stand' : 'Tall white shape', kind: 'extra', L: [1010, 340, 144, 317], P: [430, 330, 129, 284] },
  { id: 'boxes', place: 'records', view: 0, name: 'Old boxes', kind: 'extra', L: [1220, 430, 173, 231], P: [16, 190, 258, 188] },
];
const spotOf = (id) => SPOTS.find((s) => s.id === id);
const nameOf = (s) => typeof s.name === 'function' ? s.name() : s.name;

/* Walls, floor, ceiling and hanging lamps for one place, drawn to suit the layout. */
function backdrop(place, mode) {
  const F = FRAME[mode], n = place === 'hall' ? STOPS.length : 1, W = F.w * n, c = F.ceil, r = F.rail, f = F.floor, x0 = -900, ww = W + 1800, wide = mode === 'L';
  let s = `<defs><linearGradient id="gWall" gradientUnits="userSpaceOnUse" x1="0" y1="${c}" x2="0" y2="${f}"><stop offset="0" stop-color="var(--wall-b)"/><stop offset="1" stop-color="var(--wall-a)"/></linearGradient><linearGradient id="gFloor" gradientUnits="userSpaceOnUse" x1="0" y1="${f}" x2="0" y2="${f + 260}"><stop offset="0" stop-color="var(--floor-a)"/><stop offset="1" stop-color="var(--floor-b)"/></linearGradient><linearGradient id="gMoon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D2F0" stop-opacity=".22"/><stop offset="1" stop-color="#C9D2F0" stop-opacity="0"/></linearGradient></defs>`;
  s += `<rect x="${x0}" y="-900" width="${ww}" height="${f + 900}" fill="url(#gWall)"/>`;
  // wallpaper: faint stripes with a small diamond in each
  let stripes = '', dots = ''; const step = wide ? 96 : 75;
  for (let x = 24, i = 0; x < W; x += step, i++) { stripes += `M${x} ${c}V${r}`; dots += `M${x + step / 2} ${c + 70 + (i % 2) * 90}l7 10-7 10-7-10zM${x + step / 2} ${c + 250 + (i % 2) * 90}l7 10-7 10-7-10z`; }
  s += `<path d="${stripes}" fill="none" stroke="var(--wall-b)" stroke-width="2" opacity=".6"/><path d="${dots}" fill="var(--wall-b)" opacity=".5"/>`;
  // below the rail: wood panels in the corridor and the records room, tiles in the station, plain paint in the ward
  if (place === 'station') {
    let grid = ''; for (let x = 10; x < W; x += wide ? 46 : 40) grid += `M${x} ${r + 12}V${f - 12}`; for (let y = r + 46; y < f - 12; y += 34) grid += `M${x0} ${y}H${x0 + ww}`;
    s += `<rect x="${x0}" y="${r + 12}" width="${ww}" height="${f - r - 12}" fill="var(--prop-c)" opacity=".2"/><path d="${grid}" fill="none" stroke="var(--wall-b)" stroke-width="2" opacity=".55"/>`;
  } else if (place === 'ward') {
    s += `<rect x="${x0}" y="${r + 12}" width="${ww}" height="${f - r - 12}" fill="var(--wall-b)" opacity=".75"/>`;
  } else {
    let panels = ''; for (let x = 20; x < W - 40; x += wide ? 120 : 100) panels += `<rect x="${x}" y="${r + 28}" width="${wide ? 96 : 78}" height="${f - r - 56}" rx="3" fill="none" stroke="var(--wood-b)" stroke-width="3"/>`;
    s += `<rect x="${x0}" y="${r + 12}" width="${ww}" height="${f - r - 12}" fill="var(--wood-c)"/>${panels}`;
  }
  s += `<rect x="${x0}" y="${r}" width="${ww}" height="13" fill="var(--wood-b)"/><rect x="${x0}" y="${r}" width="${ww}" height="4" fill="var(--wood-a)"/><rect x="${x0}" y="${f - 12}" width="${ww}" height="14" fill="var(--trim)"/>`;
  s += `<rect x="${x0}" y="-900" width="${ww}" height="${c + 900}" fill="var(--trim)"/><path d="M${x0} ${c}H${x0 + ww}" stroke="var(--metal-d)" stroke-width="4"/>`;
  // floorboards, with a runner down the corridor and a round rug in each room
  s += `<rect x="${x0}" y="${f}" width="${ww}" height="1200" fill="url(#gFloor)"/>`;
  let lines = ''; const mid = W / 2, gap = wide ? 92 : 75;
  for (let x = mid - gap * 60; x <= mid + gap * 60; x += gap) lines += `M${x} ${f}L${mid + (x - mid) * 1.7} ${f + 420}`;
  [16, 38, 68, 110, 168, 250, 360].forEach((d) => { lines += `M${x0} ${f + d}H${x0 + ww}`; });
  s += `<path d="${lines}" fill="none" stroke="var(--wood-c)" stroke-width="1.5" opacity=".7"/>`;
  if (place === 'hall') s += `<rect x="${x0}" y="${f + 44}" width="${ww}" height="${wide ? 84 : 110}" fill="var(--prop-a)" opacity=".5"/><path d="M${x0} ${f + 54}H${x0 + ww}M${x0} ${f + (wide ? 118 : 144)}H${x0 + ww}" stroke="var(--prop-b)" stroke-width="3" stroke-dasharray="14 10" opacity=".5"/>`;
  else s += `<path d="M${W * 0.3} ${f + 44}Q${W / 2} ${f + 18} ${W * 0.7} ${f + 44}L${W * 0.8} ${f + 150}Q${W / 2} ${f + 194} ${W * 0.2} ${f + 150}z" fill="var(--prop-a)" opacity=".5"/><path d="M${W * 0.32} ${f + 52}Q${W / 2} ${f + 30} ${W * 0.68} ${f + 52}L${W * 0.76} ${f + 142}Q${W / 2} ${f + 180} ${W * 0.24} ${f + 142}z" fill="none" stroke="var(--prop-b)" stroke-width="3" stroke-dasharray="14 10" opacity=".5"/>`;
  // the end walls
  s += `<rect x="${x0}" y="-900" width="${-x0 + 8}" height="${f + 900}" fill="#000" opacity=".34"/><path d="M8 ${c}V${f}" stroke="var(--trim)" stroke-width="5"/><rect x="${W - 8}" y="-900" width="900" height="${f + 900}" fill="#000" opacity=".34"/><path d="M${W - 8} ${c}V${f}" stroke="var(--trim)" stroke-width="5"/>`;
  // moonlight falling from each window onto the floor
  PLACE.filter((p) => p[0] === 'window' && p[1] === place).forEach((p) => { const at = p[wide ? 3 : 4]; if (!at) return; const wx = p[2] * F.w + at[0] + 14 * at[2], wy = at[1] + 316 * at[2], wl = 232 * at[2]; s += `<path d="M${wx} ${wy}h${wl}l${wide ? 150 : 90} ${f + 150 - wy}h${-wl}z" fill="url(#gMoon)"/>`; });
  // hanging lamps: dark until the puzzle for that stretch is solved, then lit for good
  const lamp = (x, q) => { const y = c + (wide ? 22 : 96), w = wide ? 180 : 120; return `<path d="M${x} ${c}V${y}" stroke="var(--metal-c)" stroke-width="3"/><g class="un-${q}"><path d="M${x - 30} ${y + 26}l12-24h36l12 24z" fill="var(--metal-c)"/><ellipse cx="${x}" cy="${y + 27}" rx="13" ry="5" fill="var(--metal-d)"/></g><g class="if-${q}"><path d="M${x - 30} ${y + 26}h60l${w} ${f + 120 - y - 26}h${-60 - w * 2}z" fill="url(#gBeam)" opacity=".42"/><ellipse cx="${x}" cy="${f + 62}" rx="${wide ? 250 : 180}" ry="32" fill="var(--dawn)" opacity=".13"/><circle cx="${x}" cy="${y + 26}" r="46" fill="url(#gGlow)"/><path d="M${x - 30} ${y + 26}l12-24h36l12 24z" fill="var(--dawn)"/><ellipse cx="${x}" cy="${y + 27}" rx="15" ry="6" fill="#FFF3D6"/></g>`; };
  for (let v = 0; v < n; v++) { const o = v * F.w, q = place === 'hall' ? STOPS[v].lit : ROOMS[place].q; s += wide ? lamp(o + F.w * 0.33, q) + lamp(o + F.w * 0.71, q) : lamp(o + F.w / 2, q); }
  return s;
}


/* ---------------------------------------------------------------------------
   CLOSE-UP ART
   Bigger drawings for the zoomed-in views, plus the icons for the key ring.
   --------------------------------------------------------------------------- */
const keyIcon = (c, bow) => `<svg viewBox="0 0 48 48" aria-hidden="true">${bow}<path d="M22 22l18 18M33 33l5-5M39 39l4-4" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
const ICON = {
  prev: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  wardkey: keyIcon('var(--lamp)', '<circle cx="16" cy="16" r="8.5" fill="none" stroke="var(--lamp)" stroke-width="5"/>'),
  reckey: keyIcon('var(--dawn)', '<rect x="6" y="6" width="19" height="19" rx="4" fill="none" stroke="var(--dawn)" stroke-width="5" transform="rotate(45 15.5 15.5)"/>'),
  smallkey: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="18" r="6.5" fill="none" stroke="var(--glow)" stroke-width="4.5"/><path d="M23 23l13 13M31 31l4-4M35 35l3-3" fill="none" stroke="var(--glow)" stroke-width="4.5" stroke-linecap="round"/></svg>',
  windkey: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 20v22" stroke="var(--brass)" stroke-width="7" stroke-linecap="round"/><rect x="19" y="36" width="10" height="8" rx="1" fill="var(--brass-d)"/><path d="M24 20Q4 22 8 10t16 8Q32-2 40 10t-16 10z" fill="none" stroke="var(--brass)" stroke-width="5" stroke-linejoin="round"/></svg>',
  sardines: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="13" width="40" height="24" rx="8" fill="var(--prop-a)"/><rect x="9" y="18" width="30" height="14" rx="4" fill="var(--sheet)"/><path d="M14 25q8-7 16 0-8 7-16 0zM30 25l6-4v8z" fill="var(--metal-c)"/><circle cx="18" cy="24" r="1.2" fill="var(--sheet)"/><path d="M38 10q6 0 6 5" fill="none" stroke="var(--metal-a)" stroke-width="3" stroke-linecap="round"/></svg>',
  duck: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 30q0-10 12-9 2-12 12-10t8 13q6 2 4 9-3 8-18 8T8 30z" fill="#FFD24D"/><path d="M39 20l8 2-7 4z" fill="var(--prop-a)"/><circle cx="34" cy="17" r="2" fill="#1B1E3C"/><path d="M16 30q8 6 16 0" fill="none" stroke="#C99A1E" stroke-width="2.4" stroke-linecap="round"/></svg>',
  lantern: '<svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M6 5a4 4 0 0 1 8 0" fill="none" stroke="currentColor" stroke-width="2"/><rect x="5" y="5" width="10" height="3" rx="1" fill="currentColor"/><path d="M4.5 9h11l-1.2 11H5.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 11.5q3 3 0 6-3-3 0-6z" fill="var(--dawn)"/><rect x="4" y="20" width="12" height="3" rx="1" fill="currentColor"/></svg>',
  lock: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="1" y="6" width="10" height="7" rx="1.6" fill="currentColor"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.4 3.5L12 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  doorIcon: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="1" width="9" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="7.5" r="1.1" fill="currentColor"/></svg>',
  up: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V3M3 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  del: '<svg width="28" height="20" viewBox="0 0 30 22" aria-hidden="true"><path d="M9 2h18v18H9L2 11z M14 7l8 8M22 7l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

const wallBg = (w, h, tiles) => `<rect width="${w}" height="${h}" fill="var(--wall-b)"/>${tiles ? `<path d="M0 ${h * 0.25}H${w}M0 ${h * 0.5}H${w}M0 ${h * 0.75}H${w}M${w * 0.25} 0V${h}M${w * 0.5} 0V${h}M${w * 0.75} 0V${h}" stroke="var(--wall-a)" stroke-width="2" opacity=".35"/>` : `<path d="M${w * 0.2} 0V${h}M${w * 0.8} 0V${h}" stroke="var(--wall-a)" stroke-width="2" opacity=".5"/>`}`;
const PIC = {
  /* The lump under the dust sheet in the front hall. */
  dust: `<svg viewBox="0 0 320 300" aria-hidden="true">${wallBg(320, 300)}<rect y="262" width="320" height="38" fill="var(--floor-a)"/><rect y="256" width="320" height="8" fill="var(--trim)"/><rect y="270" width="320" height="18" fill="var(--prop-a)" opacity=".45"/><g transform="translate(40 10) scale(1.34)">${ART.trolley.svg}</g></svg>`,

  /* The top half of the grandfather clock: the face, the winding hole and the glass case door. */
  clock: `<svg viewBox="0 0 300 330" aria-hidden="true">${wallBg(300, 330)}<g transform="translate(59 6) scale(1.4)">${ART.gclock.svg}</g></svg>`,

  /* The wall cupboard in the nurses' station. */
  cupboard: `<svg viewBox="0 0 320 300" aria-hidden="true">${wallBg(320, 300, true)}<g transform="translate(40 14) scale(1.6)">${ART.cupboard.svg}</g></svg>`,

  /* The bell board, close enough to read the numbers. */
  bells: `<svg viewBox="0 0 400 270" aria-hidden="true">${wallBg(400, 270, true)}<g transform="translate(24 14) scale(1.6)">${ART.bellboard.svg}</g></svg>`,

  /* Bed 3 from the side: the lump, then Biscuit and the chart he was lying on, and the slippers underneath. */
  catbed: `<svg viewBox="0 0 400 290" aria-hidden="true"><rect width="400" height="290" fill="var(--wall-b)"/><path d="M80 0V226M320 0V226" stroke="var(--wall-a)" stroke-width="2" opacity=".4"/><rect y="226" width="400" height="64" fill="var(--floor-a)"/><rect y="220" width="400" height="8" fill="var(--trim)"/>
<path d="M352 0v64" stroke="var(--prop-a)" stroke-width="7"/><g class="a-sway"><circle cx="352" cy="68" r="9" fill="var(--brass)"/><path d="M341 74h22l4 42q-15 8-30 0z" fill="var(--prop-a)"/><path d="M346 82v32M352 82v35M358 82v32" stroke="var(--prop-b)" stroke-width="1.6" opacity=".6"/></g>
<rect x="18" y="52" width="16" height="200" rx="7" fill="var(--metal-a)"/><circle cx="26" cy="52" r="11" fill="var(--brass)"/><rect x="366" y="112" width="16" height="140" rx="7" fill="var(--metal-a)"/><circle cx="374" cy="112" r="10" fill="var(--brass)"/>
<rect x="32" y="150" width="336" height="42" rx="9" fill="var(--sheet)"/><rect x="32" y="172" width="336" height="20" rx="9" fill="#000" opacity=".1"/><rect x="26" y="188" width="348" height="16" rx="5" fill="var(--metal-c)"/>
<rect x="42" y="118" width="100" height="42" rx="19" fill="var(--sheet)"/><rect x="42" y="140" width="100" height="20" rx="10" fill="#000" opacity=".08"/>
<path d="M130 152q8-32 54-32h184v70H130z" fill="var(--prop-c)"/><path d="M130 152q8-32 54-32h30q-44 8-54 40z" fill="var(--sheet)"/><path d="M236 120v70M298 120v70M352 120v70" stroke="#000" stroke-width="2" opacity=".1"/>
<g class="un-fed"><path class="a-tail" d="M318 116q30 2 28-32" fill="none" stroke="${CAT.fur}" stroke-width="10" stroke-linecap="round"/><path d="M186 124q4-56 60-58l10-18 14 20q44 6 52 56z" fill="var(--prop-c)"/><path d="M186 124q4-56 60-58l10-18 14 20q44 6 52 56z" fill="#000" opacity=".08"/><path class="a-breathe2" d="M214 108q42-30 84 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/></g>
<g class="if-fed"><g class="un-chart" transform="rotate(-5 236 110)"><rect x="176" y="94" width="120" height="30" rx="3" fill="var(--prop-a)"/><rect x="183" y="98" width="106" height="22" fill="var(--sheet)"/><rect x="222" y="90" width="28" height="9" rx="2" fill="var(--metal-a)"/><path d="M192 106h88M192 113h60" stroke="var(--metal-c)" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(322 82) scale(1.05)">${catArt}</g></g>
<rect x="40" y="204" width="10" height="42" fill="var(--metal-b)"/><rect x="350" y="204" width="10" height="42" fill="var(--metal-b)"/><g fill="var(--metal-d)"><circle cx="45" cy="250" r="9"/><circle cx="355" cy="250" r="9"/></g>
<rect x="56" y="204" width="288" height="50" fill="#070818" opacity=".75"/><g fill="var(--prop-a)"><path d="M132 252q0-16 22-16 14 0 14 16z"/><path d="M178 254q0-16 22-16 14 0 14 16z"/></g><circle cx="140" cy="238" r="6" fill="var(--sheet)"/><circle cx="186" cy="240" r="6" fill="var(--sheet)"/>
<rect x="360" y="146" width="30" height="26" rx="4" fill="var(--sheet)"/><text x="375" y="165" ${MONO} font-size="17" text-anchor="middle" fill="var(--sheet-ink)">3</text></svg>`,
};

/* A small picture of the corridor for the start and end screens. The lift stands open, on a sunrise, once the student is out. */
function coverArt(open, digits) {
  const at = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[n].svg}</g>`;
  let n = 0; const lift = at('lift', 350, 21, 0.86).replace(/>\?<\/text>/g, () => `>${(digits && digits[n++]) || '?'}</text>`);
  const sunrise = '<rect x="358" y="54" width="164" height="228" fill="var(--dawn)"/><circle cx="440" cy="250" r="64" fill="#FFF3D6"/><path d="M358 282l-70 48h304l-70-48z" fill="var(--dawn)" opacity=".4"/><rect x="346" y="50" width="12" height="234" fill="var(--wood-c)"/><rect x="522" y="50" width="12" height="234" fill="var(--wood-c)"/><rect x="346" y="40" width="188" height="14" fill="var(--wood-c)"/><path d="M358 54h22v228h-22zM500 54h22v228h-22z" fill="url(#pGate)"/><rect x="346" y="278" width="188" height="7" fill="var(--brass)"/>';
  return `<svg viewBox="0 0 900 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><defs><linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wall-b)"/><stop offset="1" stop-color="var(--wall-a)"/></linearGradient><radialGradient id="cDark" gradientUnits="userSpaceOnUse" cx="450" cy="170" r="620"><stop offset=".25" stop-color="#070818" stop-opacity="0"/><stop offset=".8" stop-color="#070818" stop-opacity=".78"/></radialGradient></defs>
<rect x="-2000" y="-600" width="4900" height="930" fill="url(#cWall)"/><rect x="-2000" y="208" width="4900" height="74" fill="var(--wood-c)"/><rect x="-2000" y="204" width="4900" height="8" fill="var(--wood-b)"/><rect x="-2000" y="282" width="4900" height="48" fill="var(--floor-a)"/><rect x="-2000" y="272" width="4900" height="10" fill="var(--trim)"/><rect x="-2000" y="296" width="4900" height="22" fill="var(--prop-a)" opacity=".5"/>
${open ? '<path d="M380 -40h120l150 370H230z" fill="url(#gBeam)" opacity=".6"/>' : ''}${at('frontdoor', -300, 40, 0.78)}${at('window', -30, 40, 0.66)}${at('sconce', 160, 80, 0.8)}${at('gclock', 232, 46, 0.565)}
${open ? sunrise : lift}${at('sconce', 566, 80, 0.8)}${at('ghost', 596, 132, 0.8)}${at('doorward', 668, 58, 0.78)}${at('trolley', 884, 122, 0.8)}${at('portrait', 1050, 60, 0.74)}${open ? '' : '<rect x="-2000" y="-600" width="4900" height="930" fill="url(#cDark)"/>'}</svg>`;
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
  /* Not a question: finding the chart that the ward cat is lying on gives the last number. */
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
async function checkExitCode(code) {                     // the lift code is checked on the server too
  await new Promise((r) => setTimeout(r, 250));
  return mockServer.door(code);
}
const mockServer = (() => {
  const KEY = {
    q2: { type: 'order', answer: ['gown', 'mask', 'goggles', 'gloves'], digit: '5', explanation: 'The sequence is gown, mask or respirator, goggles or face shield, then gloves.' },
    q3: { type: 'pairs', answer: { na: 'r1', k: 'r2', glu: 'r3' }, digit: '8', explanation: 'Sodium is 135 to 145 mEq/L, potassium is 3.5 to 5.0 mEq/L, and fasting glucose is 70 to 99 mg/dL.' },
    q1: { type: 'dose', answer: 10, digit: '1', explanation: '500 mg divided by 250 mg is 2. Then 2 times 5 mL is 10 mL.' },
    q4: { type: 'select', answer: ['cdiff', 'mrsa'], digit: '3', explanation: 'C. difficile infection and MRSA wound infection call for contact precautions. Pulmonary tuberculosis is airborne and influenza is droplet.' },
    q5: { type: 'find', answer: 'chart', digit: '6', explanation: 'You found the missing chart, and the last number was clipped to it.' },
  };
  let wrong = {}, done = {};
  return {
    reset() { wrong = {}; done = {}; },
    check(id, a) {
      const k = KEY[id]; let ok = false, message = '';
      if (k.type === 'dose') { ok = Math.abs(parseFloat(a) - k.answer) < 1e-9; message = `${a} ${k.unit ?? QUESTIONS.dose.unit} doesn\u2019t open this lock.`; }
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

const CREAK = (at, lo) => [0, 1, 2, 3, 4, 5, 6].map((i) => T(lo + i * 16 + (i % 2) * 22, at + i * 0.075 + (i % 3) * 0.012, 0.07, 'sawtooth', 0.075, lo + i * 16 - 20));
const SOUNDS = {
  // opening each puzzle place: old drawer, paper notes, chalk, a heavier drawer, bed springs, the lift gate
  dose: CREAK(0, 230).concat([N(260, 0.58, 0.08, 1, 0.8)]),
  order: [N(3800, 0, 0.09, 0.8, 0.22), N(5200, 0.1, 0.14, 0.8, 0.2), N(3200, 0.27, 0.1, 0.8, 0.14)],
  pairs: [N(2600, 0, 0.1, 6, 0.5, 3300), N(3100, 0.13, 0.12, 6, 0.5, 2300), T(1900, 0.27, 0.05, 'sine', 0.05, 2300)],
  select: CREAK(0, 150).concat([N(300, 0.55, 0.07, 1, 0.7)]),
  mc: [T(1250, 0, 0.13, 'sine', 0.1, 1650), T(1600, 0.17, 0.12, 'sine', 0.08, 1200)],
  door: [N(340, 0, 0.06, 2, 0.8), N(300, 0.11, 0.06, 2, 0.8), T(82, 0.2, 0.45, 'sine', 0.45, 48)],
  // right and wrong: a ghostly music box, and a gentle boo
  ok: [N(900, 0, 0.04, 2, 0.6), T(659, 0.06, 0.4, 'sine', 0.16), T(784, 0.2, 0.4, 'sine', 0.16), T(740, 0.34, 0.4, 'sine', 0.14), T(988, 0.48, 0.9, 'sine', 0.18), T(1976, 0.48, 0.6, 'sine', 0.04)],
  no: [T(330, 0, 0.18, 'sine', 0.2, 392), T(392, 0.18, 0.55, 'sine', 0.26, 208)],
  lose: [T(988, 0, 0.3, 'sine', 0.16), T(784, 0.32, 0.36, 'sine', 0.16), T(659, 0.74, 0.44, 'sine', 0.15), T(494, 1.28, 0.9, 'sine', 0.16, 440)],
  key: [T(880, 0, 0.04, 'square', 0.035), N(2500, 0, 0.02, 2, 0.2)],
  del: [T(420, 0, 0.05, 'square', 0.04)],
  tap: [N(1700, 0, 0.03, 2, 0.35)],
  move: [N(700, 0, 0.05, 1.5, 0.5), T(300, 0, 0.05, 'triangle', 0.08)],
  match: [T(740, 0, 0.07, 'triangle', 0.12), T(988, 0.07, 0.1, 'triangle', 0.12)],
  hint: [T(1175, 0, 0.18, 'sine', 0.12), T(1480, 0.1, 0.18, 'sine', 0.12), T(1760, 0.2, 0.35, 'sine', 0.1)],
  close: [N(1100, 0, 0.09, 1, 0.3, 500)],
  start: CREAK(0, 170).concat([N(260, 0.6, 0.09, 1, 1), T(95, 0.6, 0.35, 'sine', 0.45, 55)]),
  warn: [T(784, 0, 0.12, 'triangle', 0.14), T(784, 0.2, 0.12, 'triangle', 0.14)],
  tick: [N(2300, 0, 0.025, 4, 0.35)],
  ready: [T(784, 0.5, 0.15, 'triangle', 0.13), T(988, 0.65, 0.15, 'triangle', 0.13), T(1175, 0.8, 0.5, 'triangle', 0.15)],
  // moving about the building
  walk: [N(500, 0, 0.06, 1.5, 0.4), N(420, 0.24, 0.06, 1.5, 0.34)],
  creak: CREAK(0, 150).concat(CREAK(0.5, 190)),
  zoom: [N(900, 0, 0.16, 1, 0.2, 1700)],
  pickup: [N(5200, 0, 0.03, 6, 0.5), T(1760, 0.02, 0.07, 'triangle', 0.1), T(2217, 0.09, 0.07, 'triangle', 0.1), T(1976, 0.16, 0.14, 'triangle', 0.1)],
  switch: [N(1500, 0, 0.025, 3, 0.9), T(180, 0, 0.05, 'square', 0.06)],
  lights: [N(1500, 0, 0.025, 3, 0.9), T(120, 0.05, 0.6, 'sine', 0.07), N(6000, 0.05, 0.3, 2, 0.06)],
  unlock: [N(1900, 0, 0.03, 4, 0.8), N(900, 0.12, 0.05, 2, 0.9), T(150, 0.12, 0.12, 'triangle', 0.25, 90), N(600, 0.3, 0.3, 0.8, 0.25, 1400)],
  locked: [N(1200, 0, 0.04, 4, 0.6), N(1000, 0.09, 0.04, 4, 0.6)],
  drawer: [N(700, 0, 0.22, 1.2, 0.5, 1600), N(300, 0.22, 0.06, 1, 0.7)],
  click: [N(2200, 0, 0.02, 4, 0.7), T(1400, 0.02, 0.04, 'sine', 0.08)],
  // the building's own noises
  whoosh: [N(900, 0, 0.4, 0.7, 0.3, 2400)],
  rub: [N(1800, 0, 0.22, 1, 0.25, 2600), N(2600, 0.24, 0.22, 1, 0.25, 1700)],
  bell: [0, 0.32, 0.64].flatMap((a) => [T(1568, a, 0.28, 'sine', 0.16), T(3136, a, 0.2, 'sine', 0.05)]),
  wind: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => N(2400, i * 0.09, 0.03, 5, 0.5)),
  chime: [0, 0.7, 1.4, 2.1].flatMap((a) => [T(392, a, 0.9, 'sine', 0.16), T(196, a, 0.9, 'sine', 0.12)]),
  meow: [T(700, 0, 0.18, 'sawtooth', 0.05, 1100), T(1100, 0.18, 0.3, 'sawtooth', 0.05, 600)],
  purr: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => N(140, i * 0.11, 0.08, 2, 0.5)),
  squeak: [T(1400, 0, 0.09, 'sine', 0.14, 2100), T(2100, 0.1, 0.12, 'sine', 0.12, 1300)],
  wheel: [T(1250, 0, 0.13, 'sine', 0.1, 1650), T(1600, 0.17, 0.12, 'sine', 0.08, 1200), T(1250, 0.4, 0.13, 'sine', 0.08, 1650)],
  type: [0, 1, 2].map((i) => N(2800, i * 0.13, 0.03, 5, 0.7)).concat([T(2093, 0.5, 0.3, 'sine', 0.1)]),
  teeth: [0, 1, 2, 3, 4, 5].map((i) => N(3000, i * 0.07, 0.025, 6, 0.6)),
  ghost: [T(520, 0, 0.5, 'sine', 0.1, 640), T(640, 0.45, 0.6, 'sine', 0.1, 480)],
  waltz: [[392, 0], [494, 0.3], [494, 0.6], [440, 0.9], [523, 1.2], [523, 1.5], [494, 1.8], [587, 2.1], [587, 2.4], [784, 2.7]].map(([f, at]) => T(f, at, 0.26, 'triangle', 0.1)).concat([N(4000, 0, 0.12, 1, 0.1)]),
  // the lift keypad (vault) sounds
  vunlock: [0, 0.16, 0.32, 0.48, 0.64].map((a, i) => T(160 + i * 22, a, 0.06, 'square', 0.09)).concat([T(70, 0.98, 0.22, 'triangle', 0.5), T(95, 1.08, 0.16, 'triangle', 0.4)]),
  vopen: CREAK(0, 170).concat([T(440, 0.6, 0.4, 'sine', 0.16), T(554, 0.78, 0.4, 'sine', 0.16), T(659, 0.96, 0.4, 'sine', 0.16), T(880, 1.14, 1.1, 'sine', 0.2)]),
};
/* Wind in the old wing, with a far-off creak now and then. */
const AMBIENT = { f: 420, q: 2.2, v: 0.17, every: [6, 12], bits: [CREAK(0, 140).map((x) => ({ ...x, v: 0.02 })), [T(587, 0, 0.5, 'sine', 0.025), T(698, 0.4, 0.5, 'sine', 0.025), T(554, 0.8, 0.8, 'sine', 0.025)], [T(310, 0, 0.5, 'sine', 0.035, 380), T(380, 0.5, 0.8, 'sine', 0.035, 250)]] };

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
  windkey: { name: 'Winding key', text: 'A brass key with two little wings, made for winding a clock. It was in the top drawer of the medicine trolley.' },
  smallkey: { name: 'Small key', text: 'A small key that was hanging inside the grandfather clock. It is far too small for a door.' },
  sardines: { name: 'Tin of sardines', text: 'A tin of sardines from the wall cupboard. The label says: Property of Biscuit.' },
  wardkey: { name: 'Ward key', text: 'A heavy key with a round bow. The tag says: Old ward.' },
  reckey: { name: 'Records room key', text: 'A long key with a square bow. The tag says: Records.' },
};
const SURPRISES = { ghost: 'A polite hello', eyes: 'Watchful matron', chair: 'Wandering wheelchair', fog: 'Fog art', music: 'Midnight waltz', sheet: 'Not a ghost', boo: 'Typewriter says boo' };
/* Solving a room's puzzle puts the key to the next room on the ring, so the order of the rooms is part of the game. */
const REWARD = {
  order: { item: 'wardkey', text: 'The ward key was hanging behind the last note. It is on your key ring now.' },
  pairs: { item: 'reckey', text: 'A hook on the bed board swings round. The records room key was behind it, and it is on your key ring now.' },
};
/* What the building says when a puzzle turns its real lights on. */
const LIGHTS = {
  dose: 'A lamp in the front hall warms up and stays on.',
  order: 'The station lights hum and come on. It was only old wiring.',
  pairs: 'The ward lights come on. The tall shape behind the screen was a mop all along.',
  select: 'The records room lights come on. It is much less spooky now.',
};

let S;
function freshState(keep) {
  return {
    place: 'hall', stop: 0, mode: null, scale: 1, total: 1200, left: 1200, endsAt: 0, running: false, ended: false, moving: false,
    motion: keep ? keep.motion : true, lights: keep ? keep.lights : false, hintsLeft: HINTS, hintsUsed: 0,
    flags: new Set(), keyring: [], seen: new Set(), found: new Set(),
    P: quiz.fresh(),
    cu: null, catView: 'bed', says: {}, taps: {}, chair: 0, chairMoved: false, note: null,
  };
}
const has = (f) => S.flags.has(f), onRing = (i) => S.keyring.includes(i);
const isDone = (t) => S.P[t].done && !S.P[t].more;   // the spot's last question is answered
const solved = () => ORDER.filter(isDone).length;

/* ---------------------------------------------------------------------------
   ELEMENTS
   --------------------------------------------------------------------------- */
const el = {};
['app', 'intro', 'game', 'end', 'hud', 'clock', 'digits', 'stage', 'cam', 'where', 'go-left', 'go-right', 'toast', 'cu-wrap', 'dock', 'keyring', 'live', 'btn-sound', 'btn-menu', 'btn-list', 'btn-hint', 'btn-lamp', 'map', 'dlg-menu', 'dlg-list', 'dlg-item', 'dlg-look', 'room-h'].forEach((id) => { el[id.replace(/-(\w)/g, (m, c) => c.toUpperCase())] = document.getElementById(id); });

let sayT;
function say(text) { el.live.textContent = ''; clearTimeout(sayT); sayT = setTimeout(() => { el.live.textContent = text; }, 60); }
let toastT;
function toast(text, ms) { if (S.cu) return say(text); el.toast.innerHTML = `<p>${esc(text)}</p>`; clearTimeout(toastT); toastT = setTimeout(() => { el.toast.innerHTML = ''; }, ms || Math.max(4200, text.length * 70)); }
function flag(f, on) { if (on === false) S.flags.delete(f); else S.flags.add(f); paintFlags(); }
function paintFlags() { const keep = [...el.game.classList].filter((c) => !c.startsWith('s-')); el.game.className = keep.concat([...S.flags].map((f) => 's-' + f)).join(' '); }
function discover(id) { if (S.found.has(id)) return false; S.found.add(id); return true; }


/* ---------------------------------------------------------------------------
   THE BUILDING: draw one place, put the camera on it, walk the corridor and
   step through doors
   --------------------------------------------------------------------------- */
let appZoom = 1;   // how much larger the whole game is drawn on a big window
let drag = null, dragDx = 0, zoomOn = null, swallow = false;
const PAD = 900;   // how far the darkness reaches past the edges of a place
const camAt = { tx: 0, ty: 0, z: 1 };   // where the camera is, for turning a point on the screen into a point in the room
const inHall = () => S.place === 'hall';
const at = () => inHall() ? S.stop : 0;                                  // which frame of this place the camera is on
const stopCount = () => inHall() ? STOPS.length : 1;
const here = () => inHall() ? STOPS[S.stop] : ROOMS[S.place];
const spotsHere = () => SPOTS.filter((s) => s.place === S.place && s[S.mode]);
const lit = (place, view) => isDone(place === 'hall' ? STOPS[view].lit : ROOMS[place].q);   // are the real lights on there?
const hotOf = (id) => $(`.hot[data-id="${id}"]`, el.cam);

/* Put the wheelchair's tap spot where the chair stands now, and say where to draw it. */
function seatChair() {
  if (!CHAIR[S.chair][S.mode]) S.chair = 0;
  const c = CHAIR[S.chair], s = spotOf('chair'); s.view = c.view;
  ['L', 'P'].forEach((m) => { if (c[m]) { s[m][0] = c[m][0]; s[m][1] = c[m][1]; } });
  return ['wheelchair', 'hall', c.view, c.L, c.P];
}
function moveChair() { let i = S.chair; do { i = (i + 1) % CHAIR.length; } while (!CHAIR[i][S.mode]); if (i !== S.chair) { S.chair = i; S.chairMoved = true; } }

function buildWorld() {
  const F = FRAME[S.mode], n = stopCount(), W = F.w * n, k = S.mode === 'L' ? 3 : 4;
  el.cam.style.width = W + 'px'; el.cam.style.height = F.h + 'px';
  const sprite = (p) => { const a = p[k]; return a ? `<g class="sp sp-${p[0]}" transform="translate(${p[2] * F.w + a[0]} ${a[1]}) scale(${a[2]})">${ART[p[0]].svg}</g>` : ''; };
  const svg = (cls, inner) => `<svg class="ly ${cls}" viewBox="0 0 ${W} ${F.h}" aria-hidden="true" focusable="false">${inner}</svg>`;
  const parts = PLACE.filter((p) => p[1] === S.place); if (inHall()) parts.push(seatChair());
  const spot = (s) => { const b = s[S.mode]; return `<button type="button" class="hot" data-id="${s.id}" data-kind="${s.kind}" style="left:${s.view * F.w + b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px"><span class="tag"></span>${s.kind === 'key' ? '<i class="glint"></i>' : ''}</button>`; };
  const group = (v) => `<div class="hots" data-view="${v}" role="group" aria-label="${esc(inHall() ? STOPS[v].name : ROOMS[S.place].name)}">${spotsHere().filter((s) => s.view === v).sort((a, b) => a[S.mode][0] - b[S.mode][0]).map(spot).join('')}</div>`;
  el.cam.innerHTML = svg('ly-back', backdrop(S.place, S.mode)) + svg('ly-mid', parts.map(sprite).join(''))
    + `<div class="dark" style="left:${-PAD}px;top:${-PAD}px;width:${W + PAD * 2}px;height:${F.h + PAD * 2}px"></div>`
    + Array.from({ length: n }, (_, v) => group(v)).join('');
  paintRoom(); place(true); lampHome();
}
/* Names, tags and states of everything that can be tapped. */
function spotState(s) {
  const name = nameOf(s);
  if (s.kind === 'door') return has('ready') ? ['ready', 'Lift, ready to open'] : ['locked', `Lift, locked. ${solved()} of 5 numbers found`];
  if (s.kind === 'way') { const r = ROOMS[s.to]; return has('open-' + s.to) || !r.key ? ['open', `Door to ${r.the}${isDone(r.q) ? ', lights on' : ''}`] : ['locked', `Door to ${r.the}, locked${onRing(r.key) ? '. You have the key' : ''}`]; }
  if (s.kind === 'puzzle') { const find = QUESTIONS[s.q].find; return isDone(s.q) ? ['solved', `${name}, ${find ? 'found' : 'solved'}`] : ['locked', `${name}, ${find ? 'something is hidden here' : 'puzzle not solved yet'}`]; }
  return ['', name];
}
function paintRoom() {
  spotsHere().forEach((s) => {
    const b = hotOf(s.id); if (!b) return;
    const [st, label] = spotState(s);
    b.dataset.state = st; b.setAttribute('aria-label', label); b.dataset.seen = S.seen.has(s.id);
    $('.tag', b).innerHTML = (st === 'solved' ? ICON.check : st === 'ready' || st === 'open' ? ICON.doorIcon : st === 'locked' ? ICON.lock : '') + esc(nameOf(s));
  });
  $$('.wb-t', el.cam).forEach((t, i) => { t.textContent = S.P[ORDER[i]].digit || '?'; });
  $$('.hots', el.cam).forEach((h) => { h.inert = +h.dataset.view !== at(); });
  paintFlags(); paintDark(); paintMap();
}
function place(snap) {
  const F = FRAME[S.mode], vw = el.stage.clientWidth, vh = el.stage.clientHeight, top = el.hud.offsetHeight, bot = (S.mode === 'P' || vh < 560) ? el.dock.offsetHeight : 0;   // short landscape phones: keep the floor clear of the key ring bar
  const band = F.safe[1] - F.safe[0], s = Math.min(vw / F.w, (vh - top - bot) / band), cx = at() * F.w + F.w / 2;
  S.scale = s;
  let z = s, tx = vw / 2 - cx * s + dragDx, ty = top + (vh - top - bot - band * s) / 2 - F.safe[0] * s;
  if (zoomOn) { const b = zoomOn[S.mode], bx = zoomOn.view * F.w + b[0] + b[2] / 2, by = b[1] + b[3] / 2; z = s * 1.75; tx = vw / 2 - bx * z; ty = vh / 2 - by * z; }
  if (snap) { el.cam.style.transition = 'none'; }
  el.cam.classList.toggle('zoom', !!zoomOn); el.stage.dataset.zoom = !!zoomOn;
  el.stage.style.setProperty('--side', Math.max(0, (vw - F.w * s) / 2).toFixed(1) + 'px');
  el.cam.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z.toFixed(4)})`;
  el.cam.style.setProperty('--inv', (1 / z).toFixed(4));
  camAt.tx = tx; camAt.ty = ty; camAt.z = z;
  if (snap) { void el.cam.offsetWidth; el.cam.style.transition = ''; }
  document.documentElement.style.setProperty('--hud-h', top + 'px'); document.documentElement.style.setProperty('--dock-h', el.dock.offsetHeight + 'px');
}
function fit() {
  const vw = el.stage.clientWidth, vh = el.stage.clientHeight, mode = vw / vh < 0.95 ? 'P' : 'L';
  if (mode !== S.mode) { S.mode = mode; buildWorld(); } else { place(true); lampHome(); }
}
/* The place name, the walking arrows and the little map of the corridor and its rooms. */
function paintWhere() {
  const L = el.goLeft, R = el.goRight, last = STOPS.length - 1;
  $('b', el.where).textContent = here().name;
  el.game.dataset.in = inHall() ? 'hall' : 'room';
  L.disabled = inHall() && S.stop === 0; R.disabled = !inHall() || S.stop === last;
  L.setAttribute('aria-label', 'Walk back'); R.setAttribute('aria-label', 'Walk on'); $('span', L).textContent = $('span', R).textContent = '';
  if (!inHall()) { L.setAttribute('aria-label', 'Go back out to the corridor'); $('span', L).textContent = 'Corridor'; }
  else {
    if (S.stop > 0) { L.setAttribute('aria-label', `Walk back to the ${STOPS[S.stop - 1].name.toLowerCase()}`); $('span', L).textContent = STOPS[S.stop - 1].name; }
    if (S.stop < last) { R.setAttribute('aria-label', `Walk on to the ${STOPS[S.stop + 1].name.toLowerCase()}`); $('span', R).textContent = STOPS[S.stop + 1].name; }
  }
  paintMap();
}
function paintMap() {
  const x = (i) => 10 + i * 24;
  let s = '<path d="M6 21H88" stroke="var(--metal-c)" stroke-width="3" stroke-linecap="round"/>';
  Object.entries(ROOMS).forEach(([id, r]) => { const me = S.place === id, open = has('open-' + id) || !r.key; s += `<path d="M${x(r.stop)} 15v6" stroke="var(--metal-c)" stroke-width="2"/><rect x="${x(r.stop) - 7}" y="3" width="14" height="12" rx="2.5" fill="${isDone(r.q) ? 'var(--dawn)' : open ? 'var(--metal-c)' : 'none'}" stroke="${me ? 'var(--lamp)' : 'var(--metal-b)'}" stroke-width="${me ? 2.6 : 1.5}"${open ? '' : ' stroke-dasharray="3 2"'}/>`; });
  s += `<rect x="89" y="13" width="9" height="15" rx="2" fill="${has('ready') ? 'var(--lamp)' : 'none'}" stroke="var(--metal-b)" stroke-width="1.5"/>`;
  STOPS.forEach((p, i) => { const me = inHall() && S.stop === i; s += `<circle cx="${x(i)}" cy="21" r="${me ? 5 : 3}" fill="${me ? 'var(--lamp)' : isDone(p.lit) ? 'var(--dawn)' : 'var(--metal-b)'}"/>`; });
  el.map.innerHTML = s;
}
function go(v, quiet) {
  if (!inHall() || S.moving) return false;
  v = Math.max(0, Math.min(STOPS.length - 1, v)); if (v === S.stop) return false;
  const focusOn = document.activeElement;
  S.stop = v; paintRoom(); paintWhere(); place(); lampHome(); sound.play('walk');
  if (focusOn && focusOn.disabled) (v === 0 ? el.goRight : el.goLeft).focus();
  else if (focusOn && el.cam.contains(focusOn)) el.roomH.focus({ preventScroll: true });   // the thing that had focus is behind you now
  if (!quiet) { el.toast.innerHTML = ''; say(`${STOPS[v].name}. You can see ${STOPS[v].hint}.`); }   // what the last place said stays behind
  return true;
}
/* Step through a door: the picture fades, the place changes, and it fades back in. */
function travel(to, then) {
  if (S.moving) return;
  const swap = () => { S.moving = false; S.place = to; zoomOn = null; dragDx = 0; if (to === 'hall') moveChair(); buildWorld(); paintWhere(); el.stage.classList.remove('out'); if (then) then(); };
  if (still()) return swap();
  S.moving = true; el.stage.classList.add('out'); setTimeout(swap, 260);
}
const FIRST_LOOK = {
  station: 'A lamp is still lit on the night desk, and somewhere a little bell keeps ringing.',
  ward: 'The ward key turns and stays in the lock. Inside are iron beds in a row, and one of them has a lump in it.',
  records: 'The records room key turns and stays in the lock. Something tall and white is swaying by the window.',
};
function enter(id) {
  if (S.moving) return;
  const r = ROOMS[id], first = !has('open-' + id);
  if (first && r.key && !onRing(r.key)) { sound.play('locked'); return toast(`The door to ${r.the} is locked. ${id === 'ward' ? 'The ward key is not on your ring yet. The nurses\u2019 station would be the place to look.' : 'The records room key is not on your ring yet. Somebody in the old ward may have it.'}`); }
  if (first && r.key) { drop(r.key); sound.play('unlock'); } else sound.play('creak');
  if (first) flag('open-' + id);
  S.stop = r.stop;
  if (!still()) { zoomOn = spotOf(r.door); place(); }   // the camera pushes in toward the door
  travel(id, () => { el.roomH.focus({ preventScroll: true }); const line = `${r.name}. You can see ${r.hint}.`; if (first) { toast(FIRST_LOOK[id]); say(`${FIRST_LOOK[id]} ${line}`); } else say(line); });
}
function leave() {
  if (inHall() || S.cu || S.moving) return;
  const r = ROOMS[S.place]; sound.play('creak'); el.toast.innerHTML = '';
  travel('hall', () => { const b = hotOf(r.door); (b || el.roomH).focus({ preventScroll: true }); say(`Back in the corridor, at the ${STOPS[S.stop].name.toLowerCase()}.`); });
}
/* Point the student at one object: walk to it, or to the door of the room it is in, then pulse and focus it. */
function pointAt(id) {
  const s = spotOf(id); if (!s) return;
  const show = (x) => { if (x.place === 'hall') go(x.view, true); setTimeout(() => { const b = hotOf(x.id); if (!b) return; b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); b.focus({ preventScroll: true }); const q = x[S.mode]; lampTo(x.view * FRAME[S.mode].w + q[0] + q[2] / 2, q[1] + q[3] / 2); }, still() ? 0 : 500); };
  if (s.place === S.place) return show(s);
  const door = s.place === 'hall' ? s : spotOf(ROOMS[s.place].door);
  if (inHall()) show(door); else travel('hall', () => show(door));
}

/* Swipe or drag sideways to walk along the corridor. The arrow buttons and arrow keys do the same. */
function wireStage() {
  el.stage.addEventListener('pointerdown', (e) => { if (e.button > 0 || S.cu || S.moving) return; drag = { x: e.clientX / appZoom, y: e.clientY / appZoom, id: e.pointerId, on: false }; lampAt(e); });
  el.stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) { look(e); return; }
    const dx = e.clientX / appZoom - drag.x, dy = e.clientY / appZoom - drag.y;
    if (!drag.on) { lampAt(e); if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.2) return; drag.on = true; el.cam.dataset.drag = 'true'; try { el.stage.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } }
    const edge = !inHall() || (S.stop === 0 && dx > 0) || (S.stop === STOPS.length - 1 && dx < 0);
    dragDx = edge ? dx * 0.25 : dx; place();
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX / appZoom - drag.x, was = drag.on; drag = null;
    if (!was) return;
    delete el.cam.dataset.drag; dragDx = 0; swallow = true; setTimeout(() => { swallow = false; }, 80);
    if (e.type === 'pointerup' && Math.abs(dx) > 56) { if (!go(S.stop + (dx < 0 ? 1 : -1))) place(); } else place();
  };
  el.stage.addEventListener('pointerup', end); el.stage.addEventListener('pointercancel', end);
  el.stage.addEventListener('click', (e) => { if (swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
  el.cam.addEventListener('click', (e) => { const b = e.target.closest('.hot'); if (b) tapSpot(b.dataset.id, b); });
  el.cam.addEventListener('focusin', (e) => { const b = e.target.closest('.hot'), s = b && spotOf(b.dataset.id); if (s && !still() && b.matches(':focus-visible')) { const q = s[S.mode]; lampTo(s.view * FRAME[S.mode].w + q[0] + q[2] / 2, q[1] + q[3] / 2); } });
  el.goLeft.addEventListener('click', () => inHall() ? go(S.stop - 1) : leave()); el.goRight.addEventListener('click', () => go(S.stop + 1));
  el.stage.addEventListener('scroll', () => { el.stage.scrollTop = 0; el.stage.scrollLeft = 0; });   // the camera moves the picture; the stage itself never scrolls
}
/* With a mouse the lantern follows the pointer, and the layers drift apart a little for depth. */
function look(e) {
  if (e.pointerType !== 'mouse' || still() || S.cu) return;
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  el.cam.style.setProperty('--lx', x.toFixed(3)); el.cam.style.setProperty('--ly', y.toFixed(3));
  lampAt(e);
}

/* ---------------------------------------------------------------------------
   THE LANTERN
   A place whose real lights are not on yet is covered by a layer of darkness
   with a soft hole in it. The hole follows the mouse, a finger, or the object
   that has keyboard focus. The dark is only a mood, never a barrier: every
   object is still a button in the same order, locks and name tags are drawn
   above the dark, anything near the light shows its name, and "Lights on" in
   the menu takes the dark away altogether. With room animation off the light
   stays still in the middle of the view and is twice as wide. A finger cannot
   hover, so on touch screens the light is wider and stays where you last tapped.
   --------------------------------------------------------------------------- */
const lamp = { x: 0, y: 0, raf: 0 };
const COARSE = matchMedia('(hover: none)');   // a finger cannot hover, so its light is wider
function lampTo(x, y) { lamp.x = x; lamp.y = y; if (!lamp.raf) lamp.raf = requestAnimationFrame(lampPaint); }
function lampHome() { const F = FRAME[S.mode]; lampTo(at() * F.w + F.w / 2, (F.safe[0] + F.safe[1]) / 2 + 30); }
function lampAt(e) { if (still() || S.cu || S.moving) return; lampTo((e.clientX / appZoom - camAt.tx) / camAt.z, (e.clientY / appZoom - camAt.ty) / camAt.z); }
function lampPaint() {
  lamp.raf = 0; if (!S.mode) return;
  const F = FRAME[S.mode], wide = still(), r = (S.mode === 'L' ? 320 : 260) * (wide ? 2 : COARSE.matches ? 1.4 : 1), c = el.cam.style;
  if (wide) { lamp.x = at() * F.w + F.w / 2; lamp.y = (F.safe[0] + F.safe[1]) / 2 + 30; }
  c.setProperty('--px', (lamp.x + PAD).toFixed(0) + 'px'); c.setProperty('--py', (lamp.y + PAD).toFixed(0) + 'px'); c.setProperty('--lr', r + 'px');
  spotsHere().forEach((s) => {   // anything the light falls on shows its name
    const b = hotOf(s.id); if (!b) return;
    const q = s[S.mode], x0 = s.view * F.w + q[0], dx = Math.max(x0 - lamp.x, 0, lamp.x - x0 - q[2]), dy = Math.max(q[1] - lamp.y, 0, lamp.y - q[1] - q[3]);
    b.dataset.lit = !S.lights && !lit(S.place, s.view) && Math.hypot(dx, dy) < r * 0.45;
  });
  const eyes = $('.sp-portrait .eyes', el.cam);   // the matron's eyes follow the light
  if (eyes) { const p = spotOf('portrait')[S.mode], dx = lamp.x - (p[0] + p[2] / 2), dy = lamp.y - (p[1] + p[3] * 0.4), d = Math.hypot(dx, dy) || 1; eyes.setAttribute('transform', wide ? '' : `translate(${(dx / d * 3.2).toFixed(1)} ${(dy / d * 2).toFixed(1)})`); }
}
/* Take the dark off every stretch whose lights are on. In the corridor that is stop by stop, with a soft edge between. */
function paintDark() {
  const d = $('.dark', el.cam); if (!d) return;
  const F = FRAME[S.mode], n = stopCount(), a = Array.from({ length: n }, (_, v) => lit(S.place, v) ? 0 : 1);
  d.dataset.off = a.every((x) => !x);
  let g = `rgba(0,0,0,${a[0]}) 0`;
  for (let v = 1; v < n; v++) { const x = PAD + v * F.w; g += `, rgba(0,0,0,${a[v - 1]}) ${x - 150}px, rgba(0,0,0,${a[v]}) ${x + 150}px`; }
  const m = `linear-gradient(to right, ${g}, rgba(0,0,0,${a[n - 1]}) 100%)`;
  d.style.maskImage = m; d.style.webkitMaskImage = m;
  lampPaint();
}
function setLights(on) { S.lights = on; el.app.dataset.lights = on ? 'on' : 'off'; $$('[data-lights]').forEach((i) => { if (i.matches('input')) i.checked = on; }); if (S.mode) lampPaint(); }

/* ---------------------------------------------------------------------------
   HUD, KEY RING, CLOCK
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
function paintRing(newItem) {
  const slots = Math.max(3, S.keyring.length);
  $('ul', el.keyring).innerHTML = Array.from({ length: slots }, (_, i) => { const it = S.keyring[i]; return it ? `<li><button type="button" class="slot" data-item="${it}" aria-label="${esc(ITEMS[it].name)}"${it === newItem ? ' data-new="true"' : ''}>${ICON[it]}</button></li>` : '<li class="slot" aria-hidden="true"></li>'; }).join('');
  $('.sr', el.keyring).textContent = S.keyring.length ? `You are carrying ${S.keyring.length} ${S.keyring.length === 1 ? 'thing' : 'things'}.` : 'Your key ring is empty.';
}
function take(item, line) { S.keyring.push(item); paintRing(item); sound.play('pickup'); if (line) toast(line); say(`${ITEMS[item].name} added to your key ring.`); }
function drop(item) { S.keyring = S.keyring.filter((i) => i !== item); paintRing(); }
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
   Doors lead to side rooms, puzzle places and a few others open a close-up,
   and the rest answer with a line of their own.
   --------------------------------------------------------------------------- */
function tapSpot(id, btn) {
  if (S.moving) return;
  S.seen.add(id); btn.dataset.seen = 'true';
  const s = spotOf(id);
  if (s.kind === 'way') return enter(s.to);
  if (POKE[id]) return POKE[id]();
  sound.play({ board: 'order', bedboard: 'pairs', trolley: 'dose', files: 'select', catbed: 'mc', lift: 'door' }[id] || 'zoom');
  openCu(id, btn);
}
const turn = (id, n) => { const i = S.taps[id] || 0; S.taps[id] = i + 1; return i % n; };                 // which of its lines a thing says this time
const surprise = (id) => discover(id) ? `Surprise found: ${SURPRISES[id]}. ` : '';
function wiggle(name, cls) { const g = $('.sp-' + name, el.cam); if (!g) return; g.classList.remove(cls); void g.getBBox(); g.classList.add(cls); }
const POKE = {
  frontdoor() { sound.play('locked'); toast(['The front door creaked shut behind you, and it will not open again. The only way out is the lift at the far end.', 'Still shut. Somebody nailed boards across it a long time ago.'][turn('frontdoor', 2)]); },
  window() {
    if (!has('fog')) { flag('fog'); sound.play('rub'); return toast(surprise('fog') + 'You draw a smiley face in the mist on the glass. The fog outside does not smile back.'); }
    toast('Your smiley face is still on the glass. It looks a little smug.');
  },
  portrait() {
    wiggle('portrait', 'peer');
    toast([surprise('eyes') + 'The matron\u2019s eyes follow your lantern. She ran the night shift for forty years and never lost a chart.', 'Her eyes are still on you. It is only paint. Probably.', 'The matron looks toward the clock, as if somebody ought to wind it.'][turn('portrait', 3)]);
  },
  chair() {
    sound.play('wheel'); wiggle('wheelchair', 'roll');
    toast(S.chairMoved ? surprise('chair') + 'The wheelchair was not here a minute ago. One wheel is still turning. The floor must slope.' : 'An old wheelchair. One wheel squeaks, but only when nobody is looking.');
  },
  ghost() {
    sound.play('ghost'); wiggle('ghost', 'wave');
    const hello = surprise('ghost');
    if (S.P.mc.done) return toast(hello + '\u201CMy chart! Thank you so much,\u201D says the ghost nurse. \u201CDo mind the step when the lift comes.\u201D');
    toast(hello + ['The ghost nurse bobs a curtsy. \u201CGood evening. So sorry to bother you. I have lost my chart, and I cannot finish my round without it.\u201D', '\u201CBiscuit, the ward cat, had my chart last,\u201D says the ghost nurse. \u201CHe will do anything for a sardine.\u201D', '\u201CThe hall clock stopped years ago,\u201D sighs the ghost nurse. \u201CI never did find its winding key.\u201D'][turn('ghost', 3)]);
  },
  desk() { sound.play('order'); toast(['The night ledger lies open. The last line reads: \u201CQuiet night. Fed Biscuit. Lost my chart again.\u201D', 'The tea in the cup is still warm. Nobody has sat at this desk for years.', 'The green lamp hums to itself. The pen has run dry.'][turn('desk', 3)]); },
  gramophone() {
    const on = !has('music'); flag('music', on); sound.play(on ? 'waltz' : 'click');
    toast(on ? surprise('music') + 'You set the needle down. A wobbly waltz floats out of the horn.' : 'You lift the needle. The waltz stops in the middle of a twirl.');
  },
  pull() { sound.play('bell'); wiggle('bellpull', 'tug'); toast(has('fed') ? 'You tug the bell pull. A bell dings in the nurses\u2019 station. Biscuit does not look up. He is busy.' : 'You tug the bell pull. A bell dings far away. Then something under the blanket on bed 3 tugs it right back.'); },
  locker() { sound.play('teeth'); wiggle('locker', 'chatter'); toast('A water jug, and a glass with a set of wind-up teeth in it. They chatter twice and stop.'); },
  screen() { toast(isDone('pairs') ? 'With the lights on, the tall shape behind the screen is a mop in a bucket. It is wearing a hat.' : 'A tall shape stands behind the folding screen. It does not move. It may be wearing a hat.'); },
  typer() {
    if (!has('boo')) { flag('boo'); sound.play('type'); return toast(surprise('boo') + 'The typewriter clacks out three letters by itself: B, O, O. Then it rings its little bell.'); }
    sound.play('click'); toast('The page still says BOO. Underneath, in very small letters, it says sorry.');
  },
  sheet() {
    if (!has('sheet')) { flag('sheet'); sound.play('whoosh'); paintRoom(); return toast(surprise('sheet') + 'You pull the sheet away. It is a coat stand with a hat and a scarf. The window behind it is open a crack.'); }
    toast('A coat stand with a hat and a scarf. It was never a ghost. It does look a bit cold.');
  },
  boxes() { sound.play('order'); toast(['Boxes of very old paperwork. The top form asks for your name three times.', 'More forms. One of them is a form for asking for more forms.'][turn('boxes', 2)]); },
};

/* ---------------------------------------------------------------------------
   CLOSE-UPS
   Each one has: title, kicker (small label), body() that returns its HTML,
   act(name, arg, button) for the things in it, and use[item]() for things on
   the key ring that work here. body() is drawn again after every change.
   --------------------------------------------------------------------------- */
let cuOpener = null;
const cuTitle = (def) => typeof def.title === 'function' ? def.title() : def.title;
function openCu(id, opener) {
  const def = CU[id]; S.cu = id; cuOpener = opener || null;
  zoomOn = spotOf(id) || null; el.stage.inert = true; el.goLeft.parentElement.inert = true; place();
  el.toast.innerHTML = ''; el.cuWrap.hidden = false;
  el.cuWrap.innerHTML = `<section class="cu" role="dialog" aria-labelledby="cu-h" data-cu="${id}"><div class="cu-top"><div><p class="kicker"></p><h2 id="cu-h" tabindex="-1">${esc(cuTitle(def))}</h2></div><button type="button" class="btn btn-night btn-small" data-act="back">Back to the room</button></div><div class="cu-main"></div></section>`;
  drawCu(); $('#cu-h').focus({ preventScroll: true });
  if (def.open) def.open();
}
function drawCu(just) {
  const def = CU[S.cu]; if (!def) return;
  const box = $('.cu', el.cuWrap), main = $('.cu-main', box), keep = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.k : null;
  $('.kicker', box).textContent = typeof def.kicker === 'function' ? def.kicker() : def.kicker || 'Close-up';
  $('#cu-h', box).textContent = cuTitle(def);
  main.innerHTML = def.body(just || '');
  $$('.pic', main).forEach((pic) => { const v = $('svg', pic).viewBox.baseVal; pic.style.setProperty('--ar', (v.width / v.height).toFixed(3)); });   // see .pic in room.css
  if (keep) { const again = $(`[data-k="${keep}"]`, main); if (again && !again.disabled) { again.focus({ preventScroll: true }); if (again.matches('input')) again.setSelectionRange(99, 99); } else $('#cu-h').focus({ preventScroll: true }); }
}
function closeCu(silent) {
  if (!S.cu) return;
  if (vault) { vault.destroy(); vault = null; }
  S.cu = null; zoomOn = null; el.cuWrap.hidden = true; el.cuWrap.innerHTML = ''; el.stage.inert = false; el.goLeft.parentElement.inert = false; place(); paintRoom();
  if (S.note && !S.ended) { sound.play('lights'); toast(S.note); } S.note = null;   // a solved puzzle turned the real lights on
  if (!silent) sound.play('close');
  const back = cuOpener && cuOpener.isConnected ? cuOpener : el.roomH; cuOpener = null;
  back.focus({ preventScroll: true });
}
el.cuWrap.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
  if (b.dataset.act === 'back') return closeCu();
  if (b.dataset.act === 'done') { closeCu(); if (has('ready')) pointAt('lift'); return; }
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
    const title = { ok: q.find ? 'Chart found' : 'Correct', no: 'Not yet', out: 'Here\u2019s the answer', empty: 'Almost there' }[kind];
    h += `<div class="fb" data-kind="${kind}" id="fb" tabindex="-1"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="${icon}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>${title}</b><p>${esc(p.fb.text)}</p>${quiz.extra(p)}</div>${p.done && !p.more ? `<div class="piece"><span class="digit" data-on="true">${p.digit}</span>Code piece</div>` : ''}</div>`;
  }
  if (isDone(type) && REWARD[type]) h += `<p class="gift">${ICON[REWARD[type].item]}<span>${esc(REWARD[type].text)}</span></p>`;
  if (p.done && p.more) h += `<button type="button" class="btn btn-lamp" data-act="nextq" data-arg="${type}" data-k="nextq">Next question</button>`;
  else if (p.done) h += `<button type="button" class="btn btn-lamp" data-act="done" data-k="done">${has('ready') ? 'Go to the lift' : 'Take the number and keep looking'}</button>`;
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
    if (!p.more && REWARD[type]) { S.keyring.push(REWARD[type].item); paintRing(REWARD[type].item); sound.play('pickup'); }
    if (!p.more && LIGHTS[type]) S.note = LIGHTS[type];
    if (solved() === ORDER.length) { S.flags.add('ready'); sound.play('ready'); }
    paintHud(p.more ? null : type); paintRoom();
  }
  if (S.cu) { drawCu(); const fb = $('#fb'); if (fb) fb.focus({ preventScroll: true }); if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest' }); }
  const title = { ok: QUESTIONS[type].find ? 'Chart found.' : 'Correct.', no: 'Not yet.', out: 'Here\u2019s the answer.' }[p.fb.kind];
  say(`${title} ${p.fb.text} ${quiz.spoken(p)}${isDone(type) ? ` Code number ${p.digit} found. ${solved()} of 5.${REWARD[type] ? ' ' + REWARD[type].text : ''}${has('ready') ? ' You have every number. Go to the lift.' : ''}` : ''}`);
}


let vault = null;
/* The clock waits while the code is checked, and stops for good when it is right. */
async function tryExit(code) {
  S.running = false; let ok = false;
  try { ok = await checkExitCode(code); } finally { if (!ok && !S.ended) S.running = true; }
  return ok;
}
const CU = {
  /* --- Corridor --- */
  trolley: {
    title: () => has('uncovered') ? 'Medicine trolley' : 'Dust sheet', kicker: () => has('wiped') ? QUESTIONS.dose.kind : 'Look closer',
    body(just) {
      const p = S.P.dose, q = QUESTIONS.dose, open = has('drawer'), read = has('wiped');
      if (!has('uncovered')) return `<div class="cu-body"><div class="pic">${PIC.dust}${zone('sheet', 'Dust sheet', [14, 8, 72, 84], false)}</div>
<div class="cu-side">${sayBox('Something stands in the front hall under a dust sheet. It has two dark folds like eyes. It also has wheels.', '<button type="button" class="btn btn-lamp" data-act="sheet" data-k="sheet">Pull off the dust sheet</button>')}</div></div>`;
      const card = read ? '<div class="slip"><b>ORDER CARD</b><i></i><i></i><i></i><span>Wiped clean</span></div>' : '<button type="button" class="slip dusty" data-act="wipe" data-k="wipe"><b>ORDER CARD</b><span>Too dusty to read. Wipe it clean</span></button>';
      const things = open ? `<div class="drawer-in"><button type="button" class="thing" data-act="wkey" data-k="wkey"${has('wkey') ? ' disabled' : ''}>${ICON.windkey}<span>${has('wkey') ? 'Winding key, taken' : 'Winding key'}</span></button><button type="button" class="thing" data-act="duck" data-k="duck">${ICON.duck}<span>Rubber duck</span></button></div>` : '';
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button type="button" class="key" data-act="key" data-arg="${k}" data-k="key-${k}" aria-label="${k === 'del' ? 'Delete last number' : k === '.' ? 'Decimal point' : k}">${k === 'del' ? ICON.del : k}</button>`).join('');
      const counter = !read ? '<div class="counter"><p class="counter-sleep">BRASS COUNTER<br>Wipe the order card to wake it</p></div>'
        : `<form class="counter" novalidate><div class="counter-screen"><input id="dose-in" data-k="dose-in" inputmode="none" autocomplete="off" aria-label="Your answer in ${q.unit}" value="${esc(p.done ? String(p.key) : p.ans)}"${p.done ? ' disabled' : ''}><span>${q.unit}</span></div>${p.done ? '' : `<div class="keys">${keys}</div>`}</form>`;
      const side = read ? (quiz.plain('dose') ? quiz.side('dose') : `${counter}${puzzleFoot('dose')}`) : `${sayBox(S.says.trolley || 'A wooden medicine trolley with a brass counter on top. An order card is clipped beside it, under a lot of dust.')}${counter}`;
      return `<div class="cu-body${read ? ' q' : ''}">${read ? `<h3 class="cu-q">${esc(q.prompt).replace(/(\d) (\S)/g, '$1&nbsp;$2')}</h3>` : ''}<div class="trolleybox" data-just="${just}"><div class="trolley-top">${card}<svg class="jars" viewBox="0 -4 260 70" aria-hidden="true">${ART.shelfjars.svg}</svg></div><button type="button" class="drawer" data-act="drawer" data-k="drawer" aria-expanded="${open}">${open ? 'Close the top drawer' : 'Open the top drawer'}</button>${things}${read && S.says.trolley ? `<p class="aside">${esc(S.says.trolley)}</p>` : ''}</div><div class="cu-side">${side}</div></div>`;
    },
    act(a, arg, pointer) {
      const p = S.P.dose;
      if (a === 'sheet') { flag('uncovered'); sound.play('whoosh'); setSay('You pull the dust sheet away. The first ghost of the night is a medicine trolley. An order card is clipped to the top, under a lot of dust.'); paintRoom(); drawCu(); $('#cu-h').focus({ preventScroll: true }); return; }
      if (a === 'wipe') { flag('wiped'); flag('drawer', false); sound.play('rub'); S.says.trolley = ''; drawCu(); say('You wipe the dust off the order card, and the brass counter clicks awake. ' + QUESTIONS.dose.prompt); const i = $('#dose-in'); if (i) i.focus({ preventScroll: true }); return; }
      if (a === 'drawer') { const on = !has('drawer'); flag('drawer', on); sound.play('drawer'); setSay(on ? (has('wkey') ? 'The drawer slides open. Only the rubber duck is left.' : 'The drawer slides open. Inside are a brass winding key and a rubber duck.') : 'You slide the drawer shut.'); return drawCu(on ? 'drawer' : ''); }
      if (a === 'wkey') { if (!has('wkey')) { flag('wkey'); take('windkey'); setSay('You take the winding key. It looks made for a clock.'); } return drawCu(); }
      if (a === 'duck') { sound.play('squeak'); setSay('Squeak. The rubber duck is not haunted. It is only surprised.'); return drawCu(); }
      if (a === 'key') { if (p.done) return; if (arg === 'del') { p.ans = p.ans.slice(0, -1); sound.play('del'); } else if (!(arg === '.' && p.ans.includes('.')) && p.ans.length < 7) { p.ans += arg; sound.play('key'); } if (p.fb && p.fb.kind !== 'ok') p.fb = null; drawCu(); if (pointer) $('#dose-in').focus({ preventScroll: true }); return; }
      if (a === 'check') return this.submit();
    },
    input(t) { if (t.id === 'dose-in') { const p = S.P.dose; let v = t.value.replace(/[^0-9.]/g, '').slice(0, 7); const d = v.indexOf('.'); if (d >= 0) v = v.slice(0, d + 1) + v.slice(d + 1).replace(/\./g, ''); p.ans = v; if (t.value !== v) t.value = v; if (p.fb && p.fb.kind !== 'ok') { p.fb = null; drawCu(); } } },
    /* number keys work anywhere in this close-up, the same as on the lift */
    keydown(e) { const t = e.target; if (!has('wiped') || S.P.dose.done || (t.matches && t.matches('input'))) return; if (/^[0-9.]$/.test(e.key)) { e.preventDefault(); this.act('key', e.key); } else if (e.key === 'Backspace') { e.preventDefault(); this.act('key', 'del'); } else if (e.key === 'Enter' && !(t.matches && t.matches('button'))) { e.preventDefault(); this.submit(); } },
    submit() { const p = S.P.dose; if (!has('wiped') || p.done) return; if (p.ans.trim() === '' || isNaN(parseFloat(p.ans))) return notReady('dose', 'Type a number first.'); submit('dose', p.ans); },
  },
  clock: {
    title: 'Grandfather clock', kicker: 'Look closer',
    body() {
      const wound = has('wound'), taken = has('smalltaken');
      const extra = !wound && onRing('windkey') ? useBtn('windkey', 'Use the winding key') : wound && !taken ? '<button type="button" class="btn btn-lamp" data-act="case" data-k="case">Take the small key</button>' : '';
      return `<div class="cu-body"><div class="pic">${PIC.clock}${zone('face', wound ? 'Clock face. It says midnight' : 'Clock face. It has stopped at ten past three', [29, 27, 42, 40], true)}${zone('case', taken ? 'Glass case. The pendulum is swinging' : wound ? 'Glass case. It is open, and a small key hangs inside' : 'Glass case. It is shut', [33, 75, 34, 25], !wound || taken)}</div>
<div class="cu-side">${sayBox(S.says.clock || 'The tall clock stopped at ten past three, a long time ago. Under the hands is a small hole for a winding key.', extra)}</div></div>`;
    },
    act(a) {
      if (a === 'face') { if (!has('wound') && onRing('windkey')) return this.use.windkey(); sound.play('click'); setSay(has('wound') ? 'The clock says midnight and ticks along happily.' : 'The hands do not move. The hole under them needs a winding key.'); }
      if (a === 'case') {
        if (!has('wound')) { sound.play('locked'); setSay('The glass case is shut tight. Something small glints inside, behind the pendulum.'); }
        else if (!has('smalltaken')) { flag('smalltaken'); take('smallkey'); setSay('You unhook a small key from inside the clock case. It is far too small for a door.'); }
        else setSay('The pendulum swings. Tick, tock.');
      }
      drawCu();
    },
    use: { windkey() {
      if (has('wound')) return false;
      drop('windkey'); flag('wound'); sound.play('wind'); setTimeout(() => sound.play('chime'), 800);
      setSay('You wind the clock. It ticks, the hands sweep round to midnight, and it strikes: bong, bong, bong, bong. The glass case swings open. A small key is hanging inside.'); drawCu(); paintRoom(); return true;
    } },
  },
  lift: {
    title: 'Lift', kicker: 'The way out',
    body() { return '<div class="cu-body one"><div id="vault"></div></div>'; },
    open() {
      const top = $('.cu-top', el.cuWrap); top.hidden = true;           // the keypad has its own heading and Back button
      $('.cu', el.cuWrap).setAttribute('aria-label', 'Lift'); $('.cu', el.cuWrap).removeAttribute('aria-labelledby');
      vault = mountVault($('#vault'), {
        digits: ORDER.map((t) => S.P[t].digit), motion: S.motion, thing: 'lift', onBack: () => closeCu(),
        sound: (n) => sound.play({ key: 'key', del: 'del', no: 'no', unlock: 'vunlock', open: 'vopen' }[n]),
        onSubmit: tryExit, onOpen: () => finish(true),
      });
    },
    act() {},
  },
  /* --- Nurses' station --- */
  board: {
    title: 'Handover board', kicker: () => QUESTIONS.order.kind,
    body() {
      const p = S.P.order, q = QUESTIONS.order, chosen = p.done ? p.key : p.ans, name = (id) => q.items.find((i) => i[0] === id)[1];
      const notes = q.items.map(([id, t], i) => { const n = chosen.indexOf(id) + 1; return `<button type="button" class="note" data-tint="${i % 3}" data-act="pick" data-arg="${id}" data-k="note-${id}" aria-pressed="${n > 0}" aria-label="${esc(t)}${n ? `, number ${n} in your order` : ', not hung up yet'}"${p.done ? ' disabled' : ''}>${n ? `<i>${n}</i>` : ''}<span>${esc(t)}</span></button>`; }).join('');
      const seq = q.items.map((_, i) => { const id = chosen[i]; return `<li data-on="${!!id}"${p.done ? ' data-res="ok"' : ''}><span>${i + 1}</span><span>${id ? esc(name(id)) : 'Empty hook'}</span>${id && !p.done ? `<button type="button" class="mini" data-act="up" data-arg="${i}" data-k="up-${id}" aria-label="Move ${esc(name(id))} earlier"${i === 0 ? ' disabled' : ''}>${ICON.up}</button><button type="button" class="mini" data-act="down" data-arg="${i}" data-k="down-${id}" aria-label="Move ${esc(name(id))} later"${i >= chosen.length - 1 ? ' disabled' : ''}>${ICON.down}</button>` : ''}</li>`; }).join('');
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="board"><p class="board-h" aria-hidden="true">HANDOVER</p><ol class="seq" aria-label="Your order">${seq}</ol>${p.done ? '' : `<div class="notes" role="group" aria-label="Notes to hang up">${notes}</div>`}</div>
<div class="cu-side"><p class="tip">${p.done ? 'This is the right order.' : 'Tap each note in the order it should hang on the hooks. Tap a note again to take it down.'}</p>${puzzleFoot('order', 'Check my order')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.order, q = QUESTIONS.order, name = (id) => q.items.find((i) => i[0] === id)[1];
      if (a === 'pick') { const i = p.ans.indexOf(arg); if (i >= 0) { p.ans.splice(i, 1); say(`${name(arg)} taken down.`); } else { p.ans.push(arg); say(`${name(arg)} is number ${p.ans.length}.`); } sound.play('move'); }
      if (a === 'up' || a === 'down') { const i = +arg, j = a === 'up' ? i - 1 : i + 1; if (j < 0 || j >= p.ans.length) return; [p.ans[i], p.ans[j]] = [p.ans[j], p.ans[i]]; sound.play('move'); say(`${name(p.ans[j])} is now number ${j + 1}.`); }
      if (a === 'check') { if (p.ans.length < q.items.length) return notReady('order', 'Hang every note on a hook first.'); return submit('order', [...p.ans]); }
      if (p.fb && p.fb.kind !== 'ok') p.fb = null;
      drawCu();
    },
  },
  cupboard: {
    title: 'Wall cupboard', kicker: 'Look closer',
    body() {
      const open = has('cupopen');
      const zones = open ? zone('tea', 'Top shelf', [20, 24, 60, 22], true) + zone('tin', has('tin') ? 'Bottom shelf, empty now' : 'Bottom shelf. A tin of sardines', [33, 69, 36, 19], has('tin')) : zone('lock', 'Cupboard lock', [34, 34, 32, 28], false);
      return `<div class="cu-body"><div class="pic">${PIC.cupboard}${zones}</div>
<div class="cu-side">${sayBox(S.says.cupboard || 'A small wall cupboard with a very small lock. Something inside smells faintly of fish.', !open && onRing('smallkey') ? useBtn('smallkey', 'Use the small key') : '')}</div></div>`;
    },
    act(a) {
      if (a === 'lock') { if (onRing('smallkey')) return this.use.smallkey(); sound.play('locked'); setSay('The cupboard is locked. The keyhole is tiny, so no door key would fit it.'); }
      if (a === 'tin') { if (has('tin')) setSay('The bottom shelf is empty now.'); else { flag('tin'); take('sardines'); setSay('You take the tin of sardines. The label says: Property of Biscuit. Hands off.'); } }
      if (a === 'tea') { sound.play('click'); setSay('A tea caddy, a jar of sugar lumps and a biscuit tin. The biscuit tin is empty. It always is.'); }
      drawCu();
    },
    use: { smallkey() { if (has('cupopen')) return false; drop('smallkey'); flag('cupopen'); sound.play('unlock'); setSay('The small key turns, and the cupboard doors swing open. On the bottom shelf is a tin of sardines.'); drawCu(); paintRoom(); return true; } },
  },
  bells: {
    title: 'Bell board', kicker: 'Look closer',
    open() { if (!has('fed')) sound.play('bell'); },
    body() {
      const quiet = has('fed');
      return `<div class="cu-body"><div class="pic">${PIC.bells}${zone('three', quiet ? 'Bell for bed 3. It is quiet now' : 'Bell for bed 3. It is ringing', [64, 19, 26, 37], quiet)}${zone('rest', 'The other bells', [10, 56, 79, 34], true)}</div>
<div class="cu-side">${sayBox(S.says.bells || (quiet ? 'Every bell hangs still and every flag is up. The old ward is quiet at last.' : 'Every bed in the old ward has a bell here. The bell for bed 3 rings three times, stops, and rings again. Its red flag has dropped, and small waves shimmer beside it. Bed 3 should be empty.'), quiet ? '' : '<button type="button" class="btn btn-night" data-act="listen" data-k="listen">Listen again</button>')}</div></div>`;
    },
    act(a) {
      if (a === 'three' || a === 'listen') { if (has('fed')) setSay('The bell for bed 3 is quiet. Biscuit has better things to do now.'); else { sound.play('bell'); setSay('Ding, ding, ding. Three rings for bed 3, and its red flag is down. Somebody in the old ward keeps tugging the bell pull.'); } }
      if (a === 'rest') { sound.play('click'); setSay('The other five bells hang still, and their flags are up.'); }
      drawCu();
    },
  },
  /* --- Old ward --- */
  bedboard: {
    title: 'Bed board', kicker: () => QUESTIONS.pairs.kind,
    body() {
      const p = S.P.pairs, q = QUESTIONS.pairs, pair = p.done ? p.key : p.ans, rname = (id) => q.right.find((r) => r[0] === id)[1];
      const rows = q.left.map(([id, t]) => `<button type="button" class="slate-row" data-act="row" data-arg="${id}" data-k="row-${id}" aria-pressed="${p.sel === id}" data-set="${!!pair[id]}"${p.done ? ' disabled' : ''}><span>${esc(t)}</span><span>${pair[id] ? esc(rname(pair[id])) : 'No tag yet'}</span></button>`).join('');
      const chips = p.done ? '' : `<div class="chips" role="group" aria-label="Tags to hang up">${q.right.map(([id, t]) => { const used = Object.values(p.ans).includes(id); return `<button type="button" class="chip" data-act="tag" data-arg="${id}" data-k="r-${id}" data-used="${used}" aria-label="${esc(t)}${used ? ', already hung up' : ''}">${esc(t)}</button>`; }).join('')}</div>`;
      const tip = p.done ? '' : p.sel ? `Now tap the tag for ${q.left.find((l) => l[0] === p.sel)[1]}.` : 'Tap a row on the slate, then tap the brass tag that belongs on its hook.';
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="slate"><div class="slate-in"><p class="slate-h" aria-hidden="true">BED BOARD</p>${rows}</div>${chips}</div>
<div class="cu-side">${tip ? `<p class="tip">${esc(tip)}</p>` : ''}${puzzleFoot('pairs')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.pairs, q = QUESTIONS.pairs;
      if (a === 'row') { p.sel = p.sel === arg ? null : arg; sound.play('tap'); }
      if (a === 'tag') {
        const l = p.sel || (q.left.find(([id]) => !p.ans[id]) || [])[0]; if (!l) return;
        Object.keys(p.ans).forEach((k) => { if (p.ans[k] === arg) delete p.ans[k]; });
        p.ans[l] = arg; sound.play('match'); say(`${q.left.find((x) => x[0] === l)[1]} matched with ${q.right.find((x) => x[0] === arg)[1]}.`);
        p.sel = (q.left.find(([id]) => !p.ans[id]) || [null])[0];
      }
      if (a === 'check') { if (Object.keys(p.ans).length < q.left.length) return notReady('pairs', 'Hang a tag on every row first.'); p.sel = null; return submit('pairs', { ...p.ans }); }
      if (p.fb && p.fb.kind !== 'ok') p.fb = null;
      drawCu();
    },
  },
  catbed: {
    title: 'Bed 3', the: 'bed 3', kicker: () => S.catView === 'chart' ? QUESTIONS.mc.kind : 'Look closer',
    open() { if (has('chart')) { S.catView = 'chart'; drawCu(); } },
    body() {
      const p = S.P.mc, fed = has('fed');
      if (S.catView === 'chart') {
        const lines = [['Ward', 'Old ward'], ['Beds', 'All empty'], ['Cat', 'Fed. Twice, he says'], ['Haunting', 'Polite']].map(([a, b]) => `<li><span>${a}</span><strong>${b}</strong></li>`).join('');
        return `<div class="cu-body one"><div class="clip"><div class="paper"><p class="kicker">Night round chart \u00B7 Nobody is in the beds</p><h3>Night check</h3><ul class="lines">${lines}</ul></div></div>
<div class="cu-side">${p.done ? puzzleFoot('mc') : `<button type="button" class="btn btn-lamp" data-act="check" data-k="check"${p.busy ? ' aria-disabled="true"' : ''}>${p.busy ? 'Reading\u2026' : 'Read the back of the chart'}</button>`}<button type="button" class="btn btn-night btn-small" data-act="view" data-arg="bed" data-k="view">Look at the bed again</button></div></div>`;
      }
      let extra = '';
      if (has('chart')) extra = '<button type="button" class="btn btn-lamp" data-act="view" data-arg="chart" data-k="view">Read the chart</button>';
      else if (fed) extra = '<button type="button" class="btn btn-lamp" data-act="grab" data-k="grab">Pick up the chart</button>';
      else if (onRing('sardines')) extra = useBtn('sardines', 'Open the tin of sardines');
      return `<div class="cu-body"><div class="pic">${PIC.catbed}${zone('pillow', 'Pillow', [9, 38, 28, 18], true)}${fed ? zone('lump', 'Biscuit the cat', [71, 5, 20, 40], true) : zone('lump', 'The lump under the blanket', [45, 14, 43, 32], false)}${fed && !has('chart') ? zone('grab', 'A chart lying on the bed', [42, 29, 28, 16], false) : ''}${zone('under', 'Under the bed', [14, 70, 72, 19], true)}</div>
<div class="cu-side">${sayBox(S.says.catbed || 'Bed 3 should be empty. There is a lump under the blanket, and the lump is breathing. A stripy tail sticks out and bats at the bell pull.', extra)}</div></div>`;
    },
    act(a, arg) {
      if (a === 'view') { S.catView = arg; drawCu(); $('#cu-h').focus({ preventScroll: true }); return; }
      if (a === 'lump') {
        if (has('fed')) { sound.play('purr'); setSay('Biscuit purrs like a small engine and lets you scratch his ears.'); }
        else if (onRing('sardines')) return this.use.sardines();
        else { sound.play('meow'); setSay('You lift a corner of the blanket. Two green eyes look back at you. It is a ginger cat, and he is lying on something flat. He will not move. He looks hungry.'); }
      }
      if (a === 'pillow') setSay('A cold, flat pillow. Nobody has slept here for a very long time.');
      if (a === 'under') setSay('A pair of slippers with pom-poms. Size: ghost.');
      if (a === 'grab') { flag('chart'); sound.play('order'); S.says.catbed = 'The chart is back where it belongs. Biscuit is washing a paw.'; S.catView = 'chart'; drawCu(); $('#cu-h').focus({ preventScroll: true }); say('You pick up the chart.'); return submit('mc', 'chart'); }
      if (a === 'check') return submit('mc', 'chart');   // only needed if the first try could not reach the server
      drawCu();
    },
    use: { sardines() {
      if (has('fed') || S.catView !== 'bed') return false;
      drop('sardines'); flag('fed'); sound.play('meow'); setTimeout(() => sound.play('purr'), 600);
      setSay('You peel back the lid. The lump shoots out from under the blanket. It is Biscuit, the ward cat, and he was never a ghost. He was lying on the missing chart.'); drawCu(); paintRoom(); return true;
    } },
  },
  /* --- Records room --- */
  files: {
    title: 'Filing drawers', kicker: () => has('fileopen') ? QUESTIONS.select.kind : 'Look closer',
    body(just) {
      const p = S.P.select, q = QUESTIONS.select, chosen = p.done ? p.key : p.ans;
      if (!has('fileopen')) return `<div class="cu-body one"><div class="filebox shut"><button type="button" class="drawer big" data-act="pull" data-k="pull"><span class="plate" aria-hidden="true"></span>Pull the drawer open</button></div>
<div class="cu-side">${sayBox('A wall of wooden drawers with brass handles. One of them is open a crack, and the corner of a folder pokes out.')}</div></div>`;
      const cards = q.items.map(([id, t], i) => `<button type="button" class="card" role="checkbox" aria-checked="${chosen.includes(id)}" data-act="card" data-arg="${id}" data-k="card-${id}"${p.done ? ' disabled' : ''}${p.done && p.key.includes(id) ? ' data-res="ok"' : ''}><small>FILE ${i + 1}</small><span>${esc(t)}</span><span class="stick">PULLED</span></button>`).join('');
      return `<div class="cu-body q"><h3 class="cu-q">${esc(q.prompt)}</h3><div class="filebox" data-just="${just}"><div class="filebox-in">${cards}</div></div>
<div class="cu-side"><p class="tip">${p.done ? 'The folders marked as pulled are the right ones.' : 'The drawer is full of folders. Tap every folder that fits, to pull it out. Tap it again to put it back.'}</p>${puzzleFoot('select')}</div></div>`;
    },
    act(a, arg) {
      const p = S.P.select;
      if (a === 'pull') { flag('fileopen'); sound.play('drawer'); drawCu('open'); $('#cu-h').focus({ preventScroll: true }); say('The drawer rolls open. ' + QUESTIONS.select.prompt); paintRoom(); return; }
      if (a === 'card') { const i = p.ans.indexOf(arg), name = QUESTIONS.select.items.find((x) => x[0] === arg)[1]; if (i >= 0) p.ans.splice(i, 1); else p.ans.push(arg); sound.play('tap'); say(`${name}: ${i >= 0 ? 'put back' : 'pulled out'}.`); if (p.fb && p.fb.kind !== 'ok') p.fb = null; return drawCu(); }
      if (a === 'check') { if (!p.ans.length) return notReady('select', 'Pull out at least one folder first.'); return submit('select', [...p.ans]); }
    },
  },
};
/* The four puzzle spots, for quiz.js: which close-up, when its question shows, and what gets it there. */
quiz.adopt(CU, {
  order: { cu: 'board' },
  pairs: { cu: 'bedboard', flags: ['open-ward'] },
  dose: { cu: 'trolley', ready: () => has('wiped'), flags: ['uncovered', 'wiped'], inline: true },
  select: { cu: 'files', ready: () => has('fileopen'), flags: ['open-records', 'fileopen'] },
}, { state: () => S, foot: puzzleFoot, submit, notReady, say, draw: () => drawCu(), play: (n) => sound.play(n) });


/* ---------------------------------------------------------------------------
   THE KEY RING: look at a thing you are carrying, or use it on what is open
   --------------------------------------------------------------------------- */
let dlgItem = null;
function openItem(item, msg) {
  dlgItem = item; const it = ITEMS[item], d = el.dlgItem, def = S.cu && CU[S.cu];
  const doorKey = Object.values(ROOMS).some((r) => r.key === item);
  d.innerHTML = `<h2 tabindex="-1">${esc(it.name)}</h2><div class="itempic">${ICON[item]}</div><p>${esc(it.text)}</p><p role="status" class="tip" id="item-msg">${esc(msg || '')}</p>
${def && S.cu !== 'lift' ? `<button type="button" class="btn btn-lamp" data-do="use">Use it on ${esc(def.the || 'the ' + cuTitle(def).toLowerCase())}</button>` : `<p class="tip">${doorKey ? 'A door key works by itself. Walk to its door and tap the door.' : 'To use this on something, open that thing first, then come back to your key ring.'}</p>`}
<button type="button" class="btn btn-night" data-do="close">Back</button>`;
  if (!d.open) d.showModal(); $('h2', d).focus();
}
el.dlgItem.addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]'); if (!b) return;
  if (b.dataset.do === 'close') return el.dlgItem.close();
  if (b.dataset.do === 'use') { el.dlgItem.close(); if (!useItem(dlgItem)) { sound.play('locked'); openItem(dlgItem, 'That does not help here.'); } }
});
// The key ring is repainted when a thing is used up, so the button that opened the card may be gone.
el.dlgItem.addEventListener('close', () => {
  setTimeout(() => {
    const a = document.activeElement;
    if (a && a !== document.body && a.isConnected) return;
    const b = (S.cu && $('#cu-h')) || $(`button[data-item="${dlgItem}"]`, el.keyring) || $('button[data-item]', el.keyring) || el.btnList;
    if (b) b.focus({ preventScroll: true });
  }, 0);
});
function useItem(item) {
  const def = S.cu && CU[S.cu]; if (!def || !def.use || !def.use[item] || !onRing(item)) return false;
  return def.use[item]() !== false;
}
el.keyring.addEventListener('click', (e) => { const b = e.target.closest('button[data-item]'); if (b) { sound.play('tap'); openItem(b.dataset.item); } });

/* ---------------------------------------------------------------------------
   THE LIST AND THE HINT: nobody should be stuck on where to go
   --------------------------------------------------------------------------- */
function blockers() {   // for each puzzle: where it is, what is in the way, where to look next
  const wardOpen = has('open-ward'), recOpen = has('open-records');
  const toWard = wardOpen ? null : onRing('wardkey') ? ['d-ward', 'You have the ward key. Tap the doors of the old ward to go in.'] : ['board', 'The old ward is locked. Its key hangs behind the handover board in the nurses\u2019 station, so solve that board first.'];
  const pairs = toWard || ['bedboard', 'Hang the right tag on each row of the bed board in the old ward.'];
  const select = recOpen ? ['files', has('fileopen') ? 'Choose the right folders in the open drawer in the records room.' : 'One of the filing drawers in the records room is open a crack. Pull it open.']
    : onRing('reckey') ? ['d-records', 'You have the records room key. Tap the records room door, next to the lift, to go in.'] : [pairs[0], 'The records room is locked, and its key is behind the bed board in the old ward. ' + pairs[1]];
  const chart = has('chart') ? ['catbed', 'Read the back of the chart on bed 3 in the old ward.']   // the trail that ends with the missing chart
    : has('fed') ? ['catbed', 'Biscuit has moved over. Pick up the chart from bed 3 in the old ward.']
    : onRing('sardines') ? (toWard ? [toWard[0], 'The sardines are for whoever is hiding on bed 3 in the old ward. ' + toWard[1]] : ['catbed', 'Take the tin of sardines to the lump on bed 3 in the old ward.'])
    : has('cupopen') ? ['cupboard', 'Take the tin of sardines from the wall cupboard in the nurses\u2019 station.']
    : onRing('smallkey') ? ['cupboard', 'Try the small key on the wall cupboard in the nurses\u2019 station.']
    : has('wound') ? ['clock', 'The clock case is open now. Take the small key that hangs inside the grandfather clock.']
    : onRing('windkey') ? ['clock', 'Use the winding key on the grandfather clock in the corridor. Tap the clock first, then the key on your ring.']
    : has('uncovered') ? ['trolley', 'The ghost nurse has lost her chart, and the trail starts with the clock that stopped. A winding key is in the top drawer of the medicine trolley.']
    : ['trolley', 'Start in the front hall. Pull the dust sheet off whatever is standing there, then look in its top drawer.'];
  return {
    order: { spot: 'board', why: 'Not solved yet', next: ['board', 'Start with the handover board in the nurses\u2019 station. Its door is at the clock corner, and it is not locked.'] },
    pairs: { spot: 'bedboard', why: wardOpen ? 'Not solved yet' : onRing('wardkey') ? 'You have the key to the ward' : 'The ward is locked', next: pairs },
    dose: { spot: 'trolley', why: has('wiped') ? 'Not solved yet' : has('uncovered') ? 'The order card is dusty' : 'Under a dust sheet', next: ['trolley', has('wiped') ? 'The medicine trolley in the front hall is waiting for your answer.' : has('uncovered') ? 'Wipe the dust off the order card on the medicine trolley.' : 'Pull the dust sheet off the thing in the front hall.'] },
    select: { spot: 'files', why: recOpen ? 'Not solved yet' : onRing('reckey') ? 'You have the key to the records room' : 'The records room is locked', next: select },
    mc: { spot: 'catbed', why: has('chart') ? 'Chart found. Number not read yet' : has('fed') ? 'The chart is on the bed' : 'A chart is missing', next: chart },
  };
}
function nextStep() {
  if (has('ready')) return ['lift', 'You have every number. Go to the lift at the end of the corridor and punch in the code.'];
  const b = blockers(), open = ORDER.filter((t) => !isDone(t));
  const easy = open.find((t) => b[t].next[0] === b[t].spot) || open[0];
  return b[easy].next;
}
function openList() {
  const b = blockers(), d = el.dlgList;
  const rows = ORDER.map((t) => { const p = S.P[t], s = spotOf(b[t].spot), name = t === 'dose' ? 'Medicine trolley' : nameOf(s); return `<li data-done="${isDone(t)}"><span class="st">${isDone(t) ? ICON.check : ''}</span><span><b>${esc(name)}</b><small>${esc(s.place === 'hall' ? STOPS[s.view].name : ROOMS[s.place].name)}. ${isDone(t) ? `${QUESTIONS[t].find ? 'Found' : 'Solved'}. Number ${p.digit}.` : esc(b[t].why) + '.'}</small></span>${isDone(t) ? '' : `<button type="button" class="btn btn-line btn-small" data-go="${s.id}" aria-label="Go to the ${esc(name.toLowerCase())}">Go</button>`}</li>`; }).join('');
  const sur = Object.entries(SURPRISES).map(([k, n]) => `<li data-on="${S.found.has(k)}">${S.found.has(k) ? esc(n) : '?'}</li>`).join('');
  d.innerHTML = `<h2 tabindex="-1"><span>Tonight\u2019s list</span><span class="digits" role="img" aria-label="Exit code so far: ${ORDER.map((t) => S.P[t].digit ?? 'blank').join(', ')}">${ORDER.map((t) => `<span class="digit" data-on="${isDone(t)}">${S.P[t].digit ?? '?'}</span>`).join('')}</span></h2>
<p>${solved()} of 5 done. Each one gives you a number for the lift.</p><ul class="todo">${rows}</ul>
${has('ready') ? '<button type="button" class="btn btn-ink" data-go="lift">Go to the lift</button>' : ''}
<div class="found"><p>Surprises found: ${S.found.size} of ${Object.keys(SURPRISES).length}. They are just for fun.</p><ul aria-label="Surprises">${sur}</ul></div>
<button type="button" class="btn ${has('ready') ? 'btn-line' : 'btn-ink'}" data-close>Back to the room</button>`;
  d.showModal(); $('h2', d).focus();
}
function openHint() {
  const [spot, text] = nextStep(), d = el.dlgLook; sound.play('hint');
  d.setAttribute('aria-label', 'What to do next');
  d.innerHTML = `<h2 tabindex="-1">What to do next</h2><p>${esc(text)}</p>${spot ? '<button type="button" class="btn btn-lamp" data-go="' + spot + '">Show me where</button>' : ''}<button type="button" class="btn btn-night" data-close>Back</button><p class="tip">Tips about the building are free. Hints inside a puzzle are limited: ${S.hintsLeft} left.</p>`;
  d.showModal(); $('h2', d).focus();
}
/* The lantern card: what the lantern does, and the switch that takes the dark away. */
function openLamp() {
  const d = el.dlgLook; sound.play('click');
  d.setAttribute('aria-label', 'Your lantern');
  d.innerHTML = `<h2 tabindex="-1">Your lantern</h2><div class="itempic">${ICON.lantern}</div><p>The lantern lights a circle around your pointer, your finger, or the thing you have selected. Each part of the building gets its own lights back when you solve the puzzle there.</p>
<label class="switch"><input type="checkbox" role="switch" data-lights${S.lights ? ' checked' : ''}><span><strong>Lights on</strong><small>Shows every room fully lit, with no need for the lantern.</small></span></label>
<button type="button" class="btn btn-lamp" data-close>Back</button>`;
  d.showModal(); $('h2', d).focus();
}
el.dlgLook.addEventListener('change', (e) => { if (e.target.matches('[data-lights]')) { sound.play('switch'); setLights(e.target.checked); } });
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
<div><label class="switch"><input type="checkbox" role="switch" data-lights${S.lights ? ' checked' : ''}><span><strong>Lights on</strong><small>Shows every room fully lit, with no need for the lantern.</small></span></label>
<label class="switch"><input type="checkbox" role="switch" data-sound${sound.on ? ' checked' : ''}><span><strong>Sound effects</strong><small>Off until you turn it on.</small></span></label>
<label class="switch"><input type="checkbox" role="switch" data-amb${sound.amb ? ' checked' : ''}><span><strong>Background sound</strong><small>Plays only while sound is on.</small></span></label>
<label class="switch"><input type="checkbox" role="switch" data-motion${S.motion ? ' checked' : ''}><span><strong>Room animation</strong><small>Turn it off for a still room and a wide, still light.</small></span></label></div>
<button type="button" class="btn btn-lamp" data-close>Keep playing</button><button type="button" class="btn btn-night" data-do="leave">Leave the room</button>${quiz.cfg && quiz.cfg.preview ? `
<button type="button" class="btn btn-night" data-do="solve">Preview only: solve every puzzle</button><button type="button" class="btn btn-night" data-do="timeout">Preview only: run out the clock</button>` : ''}`;
  d.showModal(); $('h2', d).focus();
}
el.dlgMenu.addEventListener('change', (e) => {
  const t = e.target;
  if (t.matches('[data-lights]')) { sound.play('switch'); setLights(t.checked); }
  if (t.matches('[data-sound]')) setSound(t.checked);
  if (t.matches('[data-amb]')) { sound.amb = t.checked; sound.air(S.running); }
  if (t.matches('[data-motion]')) { S.motion = t.checked; el.app.dataset.motion = t.checked ? 'on' : 'off'; lampHome(); }
});
el.dlgMenu.addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]'); if (!b) return; el.dlgMenu.close();
  if (b.dataset.do === 'leave') { S.running = false; sound.air(false); if (S.cu) closeCu(true); showIntro(); }
  if (b.dataset.do === 'timeout') finish(false);
  if (b.dataset.do === 'solve') {
    if (S.cu) closeCu(true);
    quiz.solveAll(S, mockServer);
    ['uncovered', 'wiped', 'open-station', 'open-ward', 'open-records', 'fileopen', 'fed', 'chart', 'ready'].forEach((f) => S.flags.add(f)); S.keyring = []; S.note = null; paintRing(); paintHud(); paintRoom(); pointAt('lift');
  }
});

function showIntro() {
  el.game.hidden = true; el.end.hidden = true; el.intro.hidden = false; clearInterval(ticker);
  $('.cover', el.intro).innerHTML = coverArt(false); $('h1', el.intro).focus({ preventScroll: true });
}
function begin() {
  const keep = S; S = freshState(keep); mockServer.reset();
  S.total = S.left = ($('input[name=time]:checked', el.intro).value | 0) * 60;
  el.intro.hidden = true; el.end.hidden = true; el.game.hidden = false; el.cuWrap.hidden = true; el.stage.inert = false; el.goLeft.parentElement.inert = false; el.toast.innerHTML = ''; el.stage.classList.remove('out');
  el.app.dataset.motion = S.motion ? 'on' : 'off'; setLights(S.lights);
  S.mode = null; paintRing(); paintHud(); paintClock(); fit(); paintWhere();
  S.running = true; S.endsAt = Date.now() + S.total * 1000; startClock(); sound.play('start'); sound.air(true);
  el.roomH.focus({ preventScroll: true });
  toast('The front door creaked shut. Walk the corridor with the arrows, tap things to look closer, and let your lantern show the way.', 7500);
}
function finish(won) {
  if (S.ended) return; S.ended = true; S.running = false; clearInterval(ticker); sound.air(false);
  [el.dlgMenu, el.dlgList, el.dlgItem, el.dlgLook].forEach((d) => d.open && d.close());
  if (S.cu) closeCu(true);
  if (!won) sound.play('lose');
  const k = solved(), R = quiz.results(S), first = R.first, used = S.total - Math.max(0, S.left);
  const missed = R.missed;
  const stats = won ? [['Right first try', `${first} of ${R.asked}`], ['Time', mmss(used)], ...(HINTS ? [['Hints used', `${S.hintsUsed} of ${HINTS}`]] : []), ['Surprises found', `${S.found.size} of ${Object.keys(SURPRISES).length}`]] : [['Unlocked', `${k} of 5`], ['Time', mmss(used)]];
  el.end.innerHTML = `<div class="cover${won ? ' s-order s-pairs s-dose s-select s-uncovered s-wound s-smalltaken s-open-ward' : ''}">${coverArt(won, won ? null : ORDER.map((t) => S.P[t].digit || '?'))}</div><div class="page"><div><h1 tabindex="-1">${won ? 'You\u2019re out!' : 'Time ran out'}</h1><p class="soft" style="margin-top:8px">${won ? 'The lift doors creak open, and it\u2019s already sunrise.' : `${k === 5 ? 'You had every number and only the lift was left.' : `You were ${5 - k === 1 ? 'one number' : (5 - k) + ' numbers'} away.`} You know the old wing now, so the next run will be quicker.`}</p></div>
<dl class="stats">${stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
${!won ? '<button type="button" class="btn btn-lamp" data-again>Try the room again</button>' : ''}
${missed.length ? `<section style="display:grid;gap:12px"><div class="review-top"><h2 style="font:650 22px/1.2 var(--font-display)">${quiz.atEnd ? 'Review your answers' : won ? 'Review what you missed' : 'Look these over first'}</h2>${missed.length > 1 ? `<div class="pager"><button type="button" class="btn btn-night btn-icon" data-page="-1" aria-label="Previous question">${ICON.prev}</button><span role="status">1 of ${missed.length}</span><button type="button" class="btn btn-night btn-icon" data-page="1" aria-label="Next question">${ICON.next}</button></div>` : ''}</div><ul class="review">${missed.map((t, i) => `<li${i ? ' hidden' : ''}>${quiz.review(t)}</li>`).join('')}</ul></section>` : won ? '<p>You got every question right the first time. Nothing to review.</p>' : ''}
${won ? '<button type="button" class="btn btn-lamp" data-again>Play the room again</button>' : ''}</div>`;
  el.game.hidden = true; el.end.hidden = false; $('h1', el.end).focus({ preventScroll: true });
  if (won && !still()) confetti();
}
function confetti() {
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('i'); s.className = 'confetti'; s.style.background = ['var(--lamp)', 'var(--glow)', 'var(--dawn)', '#fff'][i % 4]; document.body.append(s);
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
$('#intro-lights').addEventListener('change', (e) => setLights(e.target.checked));
el.btnSound.addEventListener('click', () => setSound(!sound.on));
el.btnMenu.addEventListener('click', openMenu);
el.btnList.addEventListener('click', openList);
el.btnHint.addEventListener('click', openHint);
el.btnLamp.addEventListener('click', openLamp);
document.addEventListener('keydown', (e) => {
  if (el.game.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if ($('dialog[open]')) return;                                   // dialogs handle their own keys
  const t = e.target, typing = t.matches && t.matches('input,textarea,select');
  if (S.cu) { if (e.key === 'Escape' && S.cu !== 'lift') { e.preventDefault(); closeCu(); } else if (CU[S.cu].keydown) CU[S.cu].keydown(e); return; }
  if (typing) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); if (inHall()) go(S.stop - 1); else leave(); }
  if (e.key === 'ArrowRight') { e.preventDefault(); go(S.stop + 1); }
  if (e.key === 'Escape' && !inHall()) { e.preventDefault(); leave(); }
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
  const id = body === cu ? [S.cu, S.catView, has('uncovered'), has('wiped'), has('fileopen')].join() : '';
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
window.eroomsRoom = { state: () => S, go, enter, leave, pointAt };   // handy in the console; not used by the game
})();
