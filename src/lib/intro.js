/* eRooms intro: course pages -> questions -> vault -> your room.
   No video, no libraries. WebGL particles, about 7.5 seconds.

   const intro = playIntro({ title: h1Element, onReveal, onDone });
   intro.skip();

   title     the real "eRooms" heading. Particles land exactly on it, then it takes over.
   onReveal  the vault has started to open and the page behind is becoming visible.
   onDone    the overlay has been removed. Always called once, also after skip.
   Reduce Motion, no WebGL, or a lost graphics context all go straight to the page. */

const VS = `
attribute vec3 aDust, aPage, aNet, aVault, aWord;
attribute vec4 aSeed;            // x,y random, z vault group, w digit index
attribute vec3 cPage, cVault;
uniform float uT, uAspect, uFit, uPx, uScan, uLit, uBolt, uRingA, uRingB, uZoom, uLand, uLift;
uniform vec4 uMix;               // dust->page, page->net, net->vault, vault->word
uniform vec3 uNetRot;
varying vec4 vC;
float ease(float x){ x = clamp(x, 0., 1.); return x*x*x*(x*(x*6.-15.)+10.); }
float stag(float m, float s){ return ease((m*1.45) - s*.45); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
void main(){
  float s = aSeed.x, r = aSeed.y;
  vec3 pg = aPage; pg.xz = rot(-.42 + .16*sin(uT*.7)) * pg.xz; pg.yz = rot(.16) * pg.yz;
  vec3 nt = aNet;  nt.xz = rot(uNetRot.x) * nt.xz; nt.yz = rot(uNetRot.y) * nt.yz;
  vec3 vt = aVault; float g = aSeed.z;
  if (g > .5 && g < 1.5) vt.xy = rot(uRingA) * vt.xy;
  if (g > 1.5 && g < 2.5) vt.xy = rot(uRingB) * vt.xy;
  if (g > 3.5) vt.xy *= 1. - .17*uBolt;
  vt *= uZoom;
  float a = stag(uMix.x, s), b = stag(uMix.y, s), c = stag(uMix.z, r), d = stag(uMix.w, s);
  vec3 p = mix(aDust, pg, a); p = mix(p, nt, b); p = mix(p, vt, c);
  // travel in arcs, not straight lines
  float mid = a*(1.-a) + b*(1.-b) + c*(1.-c);
  float th = 6.28*(r + .35*s) + uT*1.4;
  p += mid * 1.5 * vec3(cos(th), sin(th*1.3), sin(th)) * (.35 + .65*s);
  p.xy *= uFit; p.y += uLift;
  float z = 3.2 / (3.2 - p.z);
  vec2 q = vec2(p.x / uAspect, p.y) * z;
  // aWord is already in clip space
  float land = d;
  vec2 arc = vec2(cos(th), sin(th)) * d*(1.-d) * .5;
  q = mix(q, aWord.xy, land) + arc * step(0., aWord.z);
  gl_Position = vec4(q, 0., 1.);
  // light
  vec3 mint = vec3(.55,.94,.77), lamp = vec3(1.,.79,.30), ink = vec3(.93,.97,.95);
  float beam = exp(-pow((aPage.y - uScan)*9., 2.));
  float read = smoothstep(-.02, .06, aPage.y - uScan);
  vec3 col = mix(cPage*.62, mix(cPage, mint, .55), read) + beam*mint*.9;
  float pulse = pow(.5 + .5*sin(uT*4. - aNet.y*4. + aNet.x*2.), 10.); float depth = smoothstep(-.95, .85, nt.z);
  col = mix(col, (mix(mint*.8, lamp, step(.72, fract(aNet.x*37.))) + pulse*.4) * (.22 + .78*depth), b);
  vec3 cv = cVault;
  float on = 1.;
  if (g > 2.5 && g < 3.5) { on = smoothstep(aSeed.w, aSeed.w + .35, uLit); cv = mix(mint*.28, lamp, on); cv += lamp * .8 * on * (1.-smoothstep(aSeed.w+.35, aSeed.w+1.3, uLit)); }
  col = mix(col, cv, c);
  col = mix(col, ink, d);
  float alpha = (.25 + .75*a) * (.55 + .45*r);
  alpha *= mix(1., (aWord.z < 0.) ? 1. - smoothstep(1., 2.6, uZoom) : 1., c);
  alpha = mix(alpha, .95, d*step(0., aWord.z)) * (1. - uLand);
  vC = vec4(col, alpha);
  float size = mix(1.5, 3.1, r) + beam*2.*a*(1.-b) + pulse*1.4*b*(1.-c);
  gl_PointSize = max(1., mix(size * z, 1.75, d) * uPx);
}`;
const FS = `precision mediump float; varying vec4 vC;
void main(){ float r = length(gl_PointCoord - .5); float k = smoothstep(.5, .28, r); gl_FragColor = vec4(vC.rgb * vC.a * k, vC.a * k * .75); }`;
const BV = `attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0., 1.); }`;
// The backdrop: night green, a scanner glow, then a round opening that the page shows through.
const BF = `precision highp float; varying vec2 v;
uniform float uAspect, uFit, uOpen, uGlow, uT, uOut, uScanGlow, uScan, uLift, uWarm;
void main(){
  vec2 p = vec2(v.x*uAspect, v.y); p.y -= uLift; float r = length(p), an = atan(p.y, p.x);
  vec3 c = mix(vec3(.075,.205,.19), vec3(.022,.082,.08), smoothstep(0., 1.5, r));
  c += vec3(.20,.42,.34) * uScanGlow * exp(-pow((p.y - uScan*uFit)*5., 2.)) * exp(-r*r*1.3) * .55;
  vec3 lamp = vec3(1.,.79,.30);
  float rays = .62 + .38*sin(an*9. + uT*.5) * sin(an*5. - uT*.8);
  c += lamp * uGlow * exp(-r*2.1/uFit) * rays * .9;
  float R = uOpen;
  float hole = smoothstep(R, R - .012 - .05*R, r) * step(.0001, uOpen);
  c = mix(c, lamp*1.05, smoothstep(R + .05 + .12*R, R, r) * step(.0001, uOpen));
  float warm = smoothstep(R*.35, R, r) * uWarm;
  float a = mix(1., warm*.85, hole);
  vec3 o = mix(c, lamp, hole);
  gl_FragColor = vec4(o*a, a) * uOut;
}`;
const CSS = `.eri{position:fixed;inset:0;z-index:1000;overflow:hidden;color:#EEF8F2;font-family:var(--font-body,Verdana,sans-serif)}
.eri canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.eri p{position:absolute;left:24px;right:24px;bottom:max(11vh,84px);margin:0;text-align:center;font:650 clamp(21px,2.5vw,32px)/1.2 var(--font-display,sans-serif);letter-spacing:-.01em;opacity:0;transform:translateY(10px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.3,1)}
.eri p.on{opacity:1;transform:none}
.eri button{position:absolute;right:max(16px,env(safe-area-inset-right));top:max(16px,env(safe-area-inset-top));min-height:44px;padding:0 18px;border-radius:10px;border:1.5px solid #6A9A92;background:rgba(8,32,31,.72);color:#EEF8F2;font:650 15px/1 var(--font-body,Verdana,sans-serif);cursor:pointer}
.eri button:hover{background:#1A4440}.eri button:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(max-height:480px){.eri p{bottom:10px;font-size:18px}}`;
const CAP = [[.4, 2.35, 'It starts with your course material'], [2.55, 4.15, 'AI turns every page into questions'], [4.3, 5.9, 'Every answer turns the lock']];
const END = 7.6;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const io = (x) => { x = cl(x); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3)/2; };
const span = (t, a, b) => cl((t - a)/(b - a));

function rand(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; }; }

// Turn text into evenly spread points. Returns [x, y] pairs in the canvas's own pixels.
function sampleText(font, text, w, h, x, base, n, rnd, spacing, q = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const k = c.getContext('2d', { willReadFrequently: true }); k.scale(q, q); k.font = font; k.textBaseline = 'alphabetic';
  if (spacing && 'letterSpacing' in k) k.letterSpacing = spacing;
  k.fillText(text, x/q, base/q); // drawn at real size and scaled, so optical sizing matches the page
  const d = k.getImageData(0, 0, w, h).data, on = [];
  for (let i = 3; i < d.length; i += 4) if (d[i] > 110) on.push((i - 3)/4);
  const out = []; if (!on.length) return out;
  for (let i = 0; i < n; i++) { const p = on[Math.floor((i + rnd())/n*on.length) % on.length]; out.push([p % w + rnd(), Math.floor(p/w) + rnd()]); }
  return out;
}

const MINT = [.55, .94, .77], LAMP = [1, .79, .3], CORAL = [.95, .47, .34], INK = [.93, .97, .95], STEEL = [.6, .78, .73];

function build(n, code, title, W, H) {
  const rnd = rand(41729), F = () => new Float32Array(n*3);
  const o = { aDust: F(), aPage: F(), aNet: F(), aVault: F(), aWord: F(), cPage: F(), cVault: F(), aSeed: new Float32Array(n*4) };
  const put = (a, i, v) => { a[i*3] = v[0]; a[i*3 + 1] = v[1]; a[i*3 + 2] = v[2]; };
  // three sheets of notes: outline, heading, lines, tick boxes
  const lines = []; for (let j = 0; j < 13; j++) lines.push({ y: .42 - j*.088, w: j % 4 === 3 ? .42 : .72 + .22*rnd(), box: j % 4 === 0 });
  const page = () => { const s = rnd(), sheet = s < .66 ? 0 : s < .84 ? 1 : 2, e = rnd(); let x, y, c = INK;
    if (e < .2) { const q = rnd()*5.1; if (q < 1.1) { x = q - .55; y = .75; } else if (q < 2.2) { x = q - 1.65; y = -.75; } else if (q < 3.65) { x = -.55; y = q - 2.925; } else { x = .55; y = q - 4.375; } }
    else if (e < .34) { x = -.43 + rnd()*.6; y = .58 + rnd()*.055; c = LAMP; }
    else { const l = lines[Math.floor(rnd()*lines.length)]; if (l.box && rnd() < .16) { x = -.43 + rnd()*.045; y = l.y + rnd()*.045 - .012; c = CORAL; } else { x = -.43 + (l.box ? .09 : 0) + rnd()*l.w*(l.box ? .86 : .95); y = l.y + rnd()*.02; c = MINT; } }
    const a = [0, .2, -.17][sheet]; return [[x*Math.cos(a) - y*Math.sin(a) + [0, .34, -.36][sheet], x*Math.sin(a) + y*Math.cos(a), [0, -.42, -.6][sheet]], c.map((v) => v*(sheet ? .5 : 1))]; };
  // a globe of linked questions
  const K = 74, nodes = [], edges = [];
  for (let i = 0; i < K; i++) { const y = 1 - 2*(i + .5)/K, r = Math.sqrt(1 - y*y), a = i*2.39996, R = .74 + .14*rnd(); nodes.push([Math.cos(a)*r*R, y*R, Math.sin(a)*r*R]); }
  nodes.forEach((p, i) => nodes.map((q, j) => [Math.hypot(p[0]-q[0], p[1]-q[1], p[2]-q[2]), j]).sort((a, b) => a[0]-b[0]).slice(1, 4).forEach(([, j]) => { if (i < j) edges.push([i, j]); }));
  for (let i = 0; i < 16; i++) edges.push([Math.floor(rnd()*K), Math.floor(rnd()*K)]);
  const net = () => { if (rnd() < .4) { const p = nodes[Math.floor(rnd()*K)], a = rnd()*6.283, b = Math.acos(2*rnd()-1), r = .028*Math.cbrt(rnd()); return [p[0] + r*Math.sin(b)*Math.cos(a), p[1] + r*Math.sin(b)*Math.sin(a), p[2] + r*Math.cos(b)]; }
    const [i, j] = edges[Math.floor(rnd()*edges.length)], t = rnd(), p = nodes[i], q = nodes[j]; return [0, 1, 2].map((k) => p[k] + (q[k]-p[k])*t); };
  // the vault door
  const fs = 150, digits = [...code].map((d) => sampleText(`500 ${fs}px "DM Mono", monospace`, d, 110, 170, 10, 130, 260, rnd));
  const vault = () => { const s = rnd(), a = rnd()*6.283; const at = (r, g, c, th = a, z = 0) => [[Math.cos(th)*r, Math.sin(th)*r, z], g, 0, c];
    if (s < .13) return at(.84 + .035*rnd(), 0, STEEL);
    if (s < .22) { const k = Math.floor(rnd()*10)/10*6.283, r = .9 + rnd()*.13, w = (rnd()-.5)*.085, c = Math.cos(k), q = Math.sin(k); return [[c*r - q*w, q*r + c*w, 0], 4, 0, LAMP]; }
    if (s < .31) return at(.71 + .012*rnd(), 1, MINT);
    if (s < .41) { const k = Math.floor(rnd()*60); return at((k % 5 ? .735 : .7) + rnd()*(k % 5 ? .035 : .07), 1, k % 5 ? STEEL : INK, k/60*6.283 + (rnd()-.5)*.014, .04); }
    if (s < .48) { const k = Math.floor(rnd()*5); return at(.6 + rnd()*.02, 2, STEEL, k/5*6.283 + rnd()*.95, .08); }
    if (s < .54) { const k = Math.floor(rnd()*5), r = .036*Math.sqrt(rnd()), q = k/5*6.283 + 1.1; return [[Math.cos(q)*.61 + Math.cos(a)*r, Math.sin(q)*.61 + Math.sin(a)*r, .08], 2, 0, CORAL]; }
    const k = Math.floor(rnd()*code.length), g = digits[k], p = g.length ? g[Math.floor(rnd()*g.length)] : [55, 80];
    return [[(k - (code.length - 1)/2)*.212 + (p[0] - 55)/fs*.27, -(p[1] - 78)/fs*.27, .1], 3, k, LAMP]; };
  // the wordmark, in the exact place of the real heading
  let word = [];
  if (title) { const b = title.getBoundingClientRect(), cs = getComputedStyle(title), q = 2, r = document.createRange(); r.selectNodeContents(title); const tb = r.getBoundingClientRect();
    if (b.width && tb.width) { const m = document.createElement('canvas').getContext('2d'); m.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const mt = m.measureText('x'), asc = mt.fontBoundingBoxAscent, des = mt.fontBoundingBoxDescent, base = tb.top + (tb.height - (asc + des))/2 + asc;
      const sp = parseFloat(cs.letterSpacing) || 0, px = parseFloat(cs.fontSize);
      word = sampleText(`${cs.fontWeight} ${px}px ${cs.fontFamily}`, title.textContent.trim(), Math.ceil(tb.width*q + 40), Math.ceil(px*q*1.8), 10, Math.round(px*q*1.2), Math.floor(n*.62), rnd, sp ? sp + 'px' : '', q).map(([x, y]) => [((tb.left + (x - 10)/q)/W)*2 - 1, 1 - ((base + (y - Math.round(px*q*1.2))/q)/H)*2, 1]); } }
  for (let i = 0; i < n; i++) {
    const a = rnd()*6.283, r = .5 + rnd()*2.4; put(o.aDust, i, [Math.cos(a)*r*1.4, Math.sin(a)*r, -1.6 + rnd()*2.6]);
    const [p, c] = page(); put(o.aPage, i, p); put(o.cPage, i, c); put(o.aNet, i, net());
    const [v, g, k, cv] = vault(); put(o.aVault, i, v); put(o.cVault, i, cv);
    o.aSeed.set([rnd(), rnd(), g, k], i*4);
    put(o.aWord, i, i < word.length ? word[i] : [v[0]*3, v[1]*3, -1]);
  }
  return o;
}

export function playIntro(opt = {}) {
  const title = opt.title || null, code = opt.code || '41729';
  let over = false, shown = false, raf = 0, t = 0, last = 0, slow = 0, el, seeking = false;
  const reveal = () => { if (!shown) { shown = true; opt.onReveal && opt.onReveal(); } };
  const finish = () => { if (over) return; over = true; cancelAnimationFrame(raf); removeEventListener('keydown', key); removeEventListener('resize', size); reveal(); if (title) title.style.opacity = ''; const had = el && el.contains(document.activeElement); held.forEach((c) => { c.inert = false; }); if (el) el.remove(); if (had && title) { title.tabIndex = -1; title.style.outline = 'none'; title.focus({ preventScroll: true }); } opt.onDone && opt.onDone(); };
  const skip = () => { if (over || !el) return finish(); reveal(); if (title) title.style.opacity = ''; cancelAnimationFrame(raf); el.style.pointerEvents = 'none'; const an = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }); an.onfinish = finish; setTimeout(finish, 500); };
  const key = (e) => { if (e.key === 'Escape') skip(); };
  let size = () => {};
  const api = { skip, destroy: () => finish(), seek: (x) => { seeking = true; cancelAnimationFrame(raf); draw(x); }, get time() { return t; }, duration: END };
  let draw = () => {}, held = [];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches && !opt.force) { queueMicrotask(finish); return api; }

  el = document.createElement('div'); el.className = 'eri';
  el.innerHTML = `<style>${CSS}</style><canvas aria-hidden="true"></canvas><p aria-hidden="true"></p><button type="button">Skip intro</button>`;
  const cv = el.querySelector('canvas'), cap = el.querySelector('p'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) { el = null; queueMicrotask(finish); return api; }
  el.style.background = '#08201F'; held = [...document.body.children].filter((c) => !c.inert && !/^(SCRIPT|STYLE)$/.test(c.tagName)); held.forEach((c) => { c.inert = true; }); document.body.append(el);
  el.querySelector('button').onclick = skip; addEventListener('keydown', key);
  cv.addEventListener('webglcontextlost', finish);
  if (title) title.style.opacity = '0';

  const prog = (v, f) => { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
  let P, B, quad, bufs = {}, n = 0, W = 1, H = 1, px = 1;
  try { P = prog(VS, FS); B = prog(BV, BF); } catch (e) { console.warn('eRooms intro:', e.message); queueMicrotask(finish); return api; }
  quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const fill = () => { const d = build(n, code, title, W, H); for (const k in d) { bufs[k] = bufs[k] || gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bufs[k]); gl.bufferData(gl.ARRAY_BUFFER, d[k], gl.STATIC_DRAW); } };
  size = () => { W = innerWidth; H = innerHeight; px = Math.min(devicePixelRatio || 1, 2); cv.width = W*px; cv.height = H*px; gl.viewport(0, 0, cv.width, cv.height); n = W < 700 ? 9000 : 16000; fill(); if (seeking) draw(t); };
  addEventListener('resize', size);

  draw = (time) => {
    t = time; const asp = W/H, fit = Math.min(.7, asp*.86), lift = asp > 1 ? .13*(1 - io(span(t, 5.95, 7))) : .06;
    const open = span(t, 5.95, 7.05), zoom = 1 + 5*Math.pow(open, 2.2), hole = open > 0 ? .02 + (Math.hypot(asp, 1) + .5)*Math.pow(open, 2.1) : 0;
    const lit = span(t, 4.65, 5.6)*5, step = Math.floor(lit) + io(lit % 1), left = 5 - Math.min(5, step);
    if (t >= 5.95) reveal();
    const c = CAP.find(([a, b]) => t >= a && t < b); if (c) cap.textContent = c[2]; cap.classList.toggle('on', !!c);
    el.style.background = t > .05 ? 'none' : '#08201F';
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const scan = 1 - 2.1*io(span(t, .95, 2.15));
    gl.useProgram(B.p); gl.bindBuffer(gl.ARRAY_BUFFER, quad); const q = gl.getAttribLocation(B.p, 'p'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    const U = (o, k, v) => o.u[k] && gl.uniform1f(o.u[k], v);
    U(B, 'uAspect', asp); U(B, 'uLift', lift); { const w = span(t, 6.58, 6.98); U(B, 'uWarm', 1 - w*w*(3 - 2*w)); } U(B, 'uFit', fit); U(B, 'uOpen', hole); U(B, 'uGlow', Math.pow(lit/5, 2)*.35 + io(span(t, 5.6, 5.95))*.9); U(B, 'uT', t); U(B, 'uOut', 1); U(B, 'uScan', scan); U(B, 'uScanGlow', span(t, .8, 1.1)*(1 - span(t, 2, 2.3)));
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(q);
    gl.useProgram(P.p); const used = [];
    for (const k in bufs) { const a = gl.getAttribLocation(P.p, k); if (a < 0) continue; gl.bindBuffer(gl.ARRAY_BUFFER, bufs[k]); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, k === 'aSeed' ? 4 : 3, gl.FLOAT, false, 0, 0); used.push(a); }
    U(P, 'uT', t); U(P, 'uLift', lift); U(P, 'uAspect', asp); U(P, 'uFit', fit); U(P, 'uPx', px*(W < 700 ? .8 : 1)); U(P, 'uScan', scan); U(P, 'uLit', lit); U(P, 'uBolt', io(span(t, 5.62, 5.95))); U(P, 'uRingA', left*.55); U(P, 'uRingB', -left*.9); U(P, 'uZoom', zoom); U(P, 'uLand', span(t, 7.2, END));
    gl.uniform4f(P.u.uMix, span(t, 0, 1), span(t, 2.15, 3.2), span(t, 3.75, 4.75), span(t, 6.0, 7.15)); gl.uniform3f(P.u.uNetRot, t*.8, .35 + .15*Math.sin(t), 0);
    gl.drawArrays(gl.POINTS, 0, n); used.forEach((a) => gl.disableVertexAttribArray(a));
    if (title) title.style.opacity = String(span(t, 7.05, 7.35));
  };
  // Real time, so a slow phone sees the same length.
  const loop = (now) => { if (over || seeking) return; let dt = last ? (now - last)/1000 : 0; last = now;
    if (dt > .25) dt = 0; // the tab was hidden: hold, don't jump
    slow = dt > .04 ? slow + 1 : 0; // a slow phone: draw half the pixels, keep the pace
    if (slow === 12 && px > 1) { px = 1; cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
    const x = t + dt; if (x >= END) return finish(); draw(x); raf = requestAnimationFrame(loop); };
  const fonts = document.fonts ? Promise.race([Promise.all([document.fonts.load('500 100px "DM Mono"', code), title ? document.fonts.load(getComputedStyle(title).fontWeight + ' 80px "Bricolage Grotesque"', 'eRooms') : 0]).catch(() => 0), new Promise((r) => setTimeout(r, 900))]) : Promise.resolve();
  fonts.then(() => { if (over) return; size(); document.fonts && document.fonts.addEventListener('loadingdone', () => { if (!over && t < 5.9) fill(); }); if (!seeking) raf = requestAnimationFrame(loop); api.ready = true; });
  return api;
}

