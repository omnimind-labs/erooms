/* Imported from the eRooms design (Student.dc.html) by tools/dc-to-jsx.mjs. */
import React from 'react';
import Scene from './Scene.jsx';
import SceneDesk from './SceneDesk.jsx';

const TN = {
  dose: 'Dose lock',
  order: 'Put it in order',
  pairs: 'Match the pairs',
  select: 'Select all that apply',
  mc: 'Multiple choice clue',
};
const CODE = { order: '4', pairs: '1', dose: '7', select: '2', mc: '9' },
  ORDER = ['order', 'pairs', 'dose', 'select', 'mc'];
const DEF = [
  {
    id: 'q1',
    type: 'dose',
    prompt: 'Ordered: amoxicillin 500 mg by mouth. Available: 250 mg per 5 mL. How many mL do you give?',
    items: [{ a: '10', b: 'mL' }],
    expl: '500 mg divided by 250 mg is 2. Then 2 times 5 mL is 10 mL.',
    hint: 'First work out how many times 250 goes into 500.',
  },
  {
    id: 'q2',
    type: 'order',
    prompt: 'Put on PPE in the right sequence.',
    items: [{ a: 'Gown' }, { a: 'Mask or respirator' }, { a: 'Goggles or face shield' }, { a: 'Gloves' }],
    expl: 'The sequence is gown, mask or respirator, goggles or face shield, then gloves.',
    hint: 'The gown is the first step.',
  },
  {
    id: 'q3',
    type: 'pairs',
    prompt: 'Match each lab to its typical adult reference range.',
    items: [
      { a: 'Sodium', b: '135 to 145 mEq/L' },
      { a: 'Potassium', b: '3.5 to 5.0 mEq/L' },
      { a: 'Fasting glucose', b: '70 to 99 mg/dL' },
    ],
    expl: 'Sodium is 135 to 145 mEq/L, potassium is 3.5 to 5.0 mEq/L, and fasting glucose is 70 to 99 mg/dL.',
    hint: 'Check the units. Only one of these labs uses mg/dL.',
  },
  {
    id: 'q4',
    type: 'select',
    prompt: 'Which of these call for contact precautions?',
    items: [
      { a: 'C. difficile infection', ok: true },
      { a: 'MRSA wound infection', ok: true },
      { a: 'Pulmonary tuberculosis', b: 'airborne' },
      { a: 'Influenza', b: 'droplet' },
    ],
    expl: 'C. difficile infection and MRSA wound infection call for contact precautions. Pulmonary tuberculosis is airborne and influenza is droplet.',
    hint: 'Two of these four belong together.',
  },
  {
    id: 'q5',
    type: 'mc',
    prompt: 'Which PPE item goes on last?',
    items: [{ a: 'Gown' }, { a: 'Mask' }, { a: 'Goggles' }, { a: 'Gloves', ok: true }],
    expl: 'Gloves go on last, after the gown, mask, and goggles.',
    hint: 'Think back to putting on PPE in order. What was the final step?',
  },
];
const STORY =
  'It\u2019s 11 p.m. You stayed late to practice, and the sim lab door just locked behind you. Somewhere in this room are the pieces of tonight\u2019s exit code. Solve what you find, collect every number, and let yourself out.';
const STORY2 =
  'It\u2019s 11 p.m. in the hospital pharmacy, and the security gate just rolled shut behind you. Somewhere on these shelves are the pieces of tonight\u2019s exit code. Solve what you find, collect every number, and let yourself out.';
const STORY3 =
  'It\u2019s midnight in the old wing, and the night staff never really left. The door creaked shut, the candles lit themselves, and a very polite ghost would like some help. Solve what you find, collect every number, and let yourself out before sunrise.';
const THEMES = {
  simlab: ['Simulation lab', 'Night Shift: Locked in the Sim Lab', STORY],
  pharmacy: ['Hospital pharmacy', 'Night Shift: Locked in the Pharmacy', STORY2],
  haunted: ['Haunted hospital', 'Night Shift: Locked in the Haunted Ward', STORY3],
};
/* Sound engine: every sound is made in code, so there are no audio files to load.
   T = tone [frequency, start, length, wave, volume, slide-to]. N = noise [filter, start, length, sharpness, volume, slide-to]. */
const T = (f, at, d, w, v, to) => ({ k: 't', f, at, d, w: w || 'sine', v: v || 0.2, to });
const N = (f, at, d, q, v, to) => ({ k: 'n', f, at, d, q: q || 1, v: v || 0.2, to });
const PAPER = [N(3800, 0, 0.09, 0.8, 0.22), N(5200, 0.1, 0.14, 0.8, 0.2), N(3200, 0.27, 0.1, 0.8, 0.14)];
const CREAK = (at, lo) =>
  [0, 1, 2, 3, 4, 5, 6].map((i) =>
    T(lo + i * 16 + (i % 2) * 22, at + i * 0.075 + (i % 3) * 0.012, 0.07, 'sawtooth', 0.075, lo + i * 16 - 20),
  );
const SOUNDS = {
  simlab: {
    dose: [
      'Drawer slides, two beeps',
      [
        N(700, 0, 0.22, 1.2, 0.5, 1600),
        N(300, 0.22, 0.06, 1, 0.7),
        T(1180, 0.34, 0.08, 'square', 0.06),
        T(1180, 0.46, 0.08, 'square', 0.06),
      ],
    ],
    order: [
      'Marker on whiteboard',
      [N(2600, 0, 0.1, 6, 0.5, 3300), N(3100, 0.13, 0.12, 6, 0.5, 2300), T(1900, 0.27, 0.05, 'sine', 0.05, 2300)],
    ],
    pairs: ['Monitor wakes up', [T(660, 0, 0.09, 'sine', 0.2), T(990, 0.12, 0.16, 'sine', 0.2)]],
    select: [
      'Cabinet glass rattles',
      [N(2400, 0, 0.04, 5, 0.6), N(2900, 0.07, 0.04, 5, 0.5), N(2200, 0.15, 0.06, 5, 0.5), T(2100, 0.02, 0.2, 'triangle', 0.05)],
    ],
    mc: ['Chart pages turn', PAPER],
    door: ['Locked door handle', [N(420, 0, 0.05, 2, 0.8), N(380, 0.12, 0.05, 2, 0.8), T(120, 0.12, 0.1, 'triangle', 0.25, 80)]],
    ok: [
      'Click, then a bright chime',
      [
        N(1800, 0, 0.03, 2, 0.6),
        T(523, 0.06, 0.2, 'triangle', 0.2),
        T(659, 0.16, 0.2, 'triangle', 0.2),
        T(784, 0.26, 0.45, 'triangle', 0.22),
      ],
    ],
    no: ['Soft double buzz', [T(196, 0, 0.13, 'triangle', 0.3), T(165, 0.17, 0.22, 'triangle', 0.3)]],
    escape: [
      'Door releases, lights rise',
      [
        N(260, 0, 0.12, 1, 0.9),
        N(500, 0.15, 0.7, 0.7, 0.35, 1800),
        T(392, 0.35, 0.3, 'triangle', 0.18),
        T(523, 0.55, 0.3, 'triangle', 0.18),
        T(659, 0.75, 0.3, 'triangle', 0.18),
        T(784, 0.95, 0.9, 'triangle', 0.2),
        T(1047, 0.97, 0.9, 'sine', 0.1),
      ],
    ],
    lose: ['Machines power down', [T(440, 0, 1.1, 'triangle', 0.22, 70), N(500, 0, 1.1, 0.7, 0.2, 100)]],
    amb: [
      'Air vent, quiet monitor blip',
      {
        f: 210,
        q: 0.6,
        v: 0.16,
        lfo: 0,
        every: [5, 9],
        bits: [[T(880, 0, 0.07, 'sine', 0.035)], [T(660, 0, 0.06, 'sine', 0.03), T(660, 0.18, 0.06, 'sine', 0.03)]],
      },
    ],
  },
  pharmacy: {
    dose: [
      'Dispenser whirs and drops',
      [
        T(90, 0, 0.42, 'sawtooth', 0.09, 210),
        N(900, 0, 0.42, 3, 0.3, 1500),
        N(420, 0.46, 0.06, 2, 0.9),
        T(180, 0.46, 0.1, 'triangle', 0.25, 110),
      ],
    ],
    order: [
      'Tags clink on hooks',
      [T(2350, 0, 0.18, 'triangle', 0.1), T(2790, 0.08, 0.18, 'triangle', 0.09), T(2100, 0.18, 0.22, 'triangle', 0.08)],
    ],
    pairs: [
      'Label prints',
      [0, 1, 2, 3, 4, 5].map((i) => N(2100 + (i % 2) * 500, i * 0.055, 0.04, 5, 0.6)).concat([N(4200, 0.37, 0.09, 1, 0.3)]),
    ],
    select: [
      'Pill bottles knock',
      [T(1650, 0, 0.1, 'triangle', 0.13), N(5200, 0.05, 0.1, 3, 0.18), T(1430, 0.12, 0.12, 'triangle', 0.13), N(5600, 0.18, 0.12, 3, 0.18)],
    ],
    mc: ['Prescription pad flips', PAPER],
    door: ['Metal shutter rattles', [0, 1, 2, 3, 4].map((i) => N(900 + (i % 2) * 400, i * 0.06, 0.05, 3, 0.7))],
    ok: [
      'Latch, then glass bells',
      [N(1500, 0, 0.03, 2, 0.6), T(1047, 0.06, 0.4, 'sine', 0.16), T(1319, 0.16, 0.4, 'sine', 0.16), T(1568, 0.26, 0.7, 'sine', 0.18)],
    ],
    no: ['Counter bell, muted', [T(311, 0, 0.16, 'triangle', 0.28), T(233, 0.16, 0.26, 'triangle', 0.28)]],
    escape: [
      'Shutter rolls up',
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => N(700 + i * 130, i * 0.08, 0.06, 3, 0.55))
        .concat([
          T(523, 0.55, 0.4, 'sine', 0.16),
          T(659, 0.72, 0.4, 'sine', 0.16),
          T(1047, 0.89, 1, 'sine', 0.18),
          T(1319, 0.92, 1, 'sine', 0.1),
        ]),
    ],
    lose: ['Shop lights switch off', [N(1200, 0, 0.04, 2, 0.8), N(900, 0.35, 0.04, 2, 0.8), T(262, 0.42, 0.9, 'triangle', 0.22, 98)]],
    amb: [
      'Fridge hum, clinking glass',
      {
        f: 120,
        q: 1.4,
        v: 0.26,
        lfo: 0,
        every: [6, 11],
        bits: [[T(2350, 0, 0.12, 'triangle', 0.02)], [N(2200, 0, 0.04, 5, 0.08), N(2600, 0.06, 0.04, 5, 0.08)]],
      },
    ],
  },
  haunted: {
    dose: ['Old wooden drawer creaks', CREAK(0, 230).concat([N(260, 0.58, 0.08, 1, 0.8)])],
    order: ['Portraits whisper', [N(1500, 0, 0.3, 4, 0.35, 2400), N(2300, 0.26, 0.34, 4, 0.35, 1300), T(740, 0.1, 0.4, 'sine', 0.05, 698)]],
    pairs: ['TV static, wobbling tone', [N(3500, 0, 0.32, 0.5, 0.3), T(520, 0.16, 0.45, 'sine', 0.14, 390)]],
    select: ['Closet door groans', CREAK(0, 150).concat(CREAK(0.55, 190))],
    mc: [
      'Squeaky wheel',
      [T(1250, 0, 0.13, 'sine', 0.1, 1650), T(1600, 0.17, 0.12, 'sine', 0.08, 1200), T(1250, 0.4, 0.13, 'sine', 0.08, 1650)],
    ],
    door: ['Boards rattle, low thud', [N(340, 0, 0.06, 2, 0.8), N(300, 0.11, 0.06, 2, 0.8), T(82, 0.2, 0.45, 'sine', 0.45, 48)]],
    ok: [
      'Ghostly music box',
      [
        N(900, 0, 0.04, 2, 0.6),
        T(659, 0.06, 0.4, 'sine', 0.16),
        T(784, 0.2, 0.4, 'sine', 0.16),
        T(740, 0.34, 0.4, 'sine', 0.14),
        T(988, 0.48, 0.9, 'sine', 0.18),
        T(1976, 0.48, 0.6, 'sine', 0.04),
      ],
    ],
    no: ['A gentle boo', [T(330, 0, 0.18, 'sine', 0.2, 392), T(392, 0.18, 0.55, 'sine', 0.26, 208)]],
    escape: [
      'Door creaks open to sunrise',
      CREAK(0, 170).concat([
        N(400, 0.45, 0.9, 0.7, 0.3, 2000),
        T(440, 0.6, 0.4, 'sine', 0.16),
        T(554, 0.78, 0.4, 'sine', 0.16),
        T(659, 0.96, 0.4, 'sine', 0.16),
        T(880, 1.14, 1.1, 'sine', 0.2),
        T(1109, 1.16, 1.1, 'sine', 0.09),
      ]),
    ],
    lose: [
      'Music box winds down',
      [
        T(988, 0, 0.3, 'sine', 0.16),
        T(784, 0.32, 0.36, 'sine', 0.16),
        T(659, 0.74, 0.44, 'sine', 0.15),
        T(494, 1.28, 0.9, 'sine', 0.16, 440),
      ],
    ],
    amb: [
      'Wind, far-off creaks',
      {
        f: 420,
        q: 2.2,
        v: 0.17,
        lfo: 260,
        every: [6, 12],
        bits: [
          CREAK(0, 140).map((x) => ({ ...x, v: 0.02 })),
          [T(587, 0, 0.5, 'sine', 0.025), T(698, 0.4, 0.5, 'sine', 0.025), T(554, 0.8, 0.8, 'sine', 0.025)],
          [T(310, 0, 0.5, 'sine', 0.035, 380), T(380, 0.5, 0.8, 'sine', 0.035, 250)],
        ],
      },
    ],
  },
};
const COMMON = {
  key: [T(880, 0, 0.04, 'square', 0.035), N(2500, 0, 0.02, 2, 0.2)],
  tap: [N(1700, 0, 0.03, 2, 0.35)],
  move: [N(700, 0, 0.05, 1.5, 0.5), T(300, 0, 0.05, 'triangle', 0.08)],
  match: [T(740, 0, 0.07, 'triangle', 0.12), T(988, 0.07, 0.1, 'triangle', 0.12)],
  hint: [T(1175, 0, 0.18, 'sine', 0.12), T(1480, 0.1, 0.18, 'sine', 0.12), T(1760, 0.2, 0.35, 'sine', 0.1)],
  close: [N(1100, 0, 0.09, 1, 0.3, 500)],
  start: [N(260, 0, 0.09, 1, 1), T(95, 0, 0.35, 'sine', 0.45, 55), N(1700, 0.2, 0.04, 3, 0.6)],
  warn: [T(784, 0, 0.12, 'triangle', 0.14), T(784, 0.2, 0.12, 'triangle', 0.14)],
  tick: [N(2300, 0, 0.025, 4, 0.35)],
  ready: [T(784, 0.5, 0.15, 'triangle', 0.13), T(988, 0.65, 0.15, 'triangle', 0.13), T(1175, 0.8, 0.5, 'triangle', 0.15)],
};
class Sound {
  open() {
    if (!this.c) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      this.use(new C());
    }
    if (this.c.state === 'suspended' && this.c.resume) this.c.resume();
    return this.c;
  }
  use(c) {
    this.c = c;
    const lim = c.createDynamicsCompressor();
    this.out = c.createGain();
    this.out.gain.value = 1.25;
    this.out.connect(lim);
    lim.connect(c.destination);
    const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.buf = b;
  }
  run(list) {
    const c = this.c,
      t0 = c.currentTime + 0.01;
    list.forEach((s) => {
      const t = t0 + s.at,
        g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(s.k === 'n' ? s.v * 2 : s.v, t + Math.min(0.012, s.d / 4));
      g.gain.exponentialRampToValueAtTime(0.0001, t + s.d);
      let src;
      if (s.k === 't') {
        src = c.createOscillator();
        src.type = s.w;
        src.frequency.setValueAtTime(s.f, t);
        if (s.to) src.frequency.exponentialRampToValueAtTime(s.to, t + s.d);
        src.connect(g);
      } else {
        src = c.createBufferSource();
        src.buffer = this.buf;
        src.loop = true;
        const f = c.createBiquadFilter();
        f.type = 'bandpass';
        f.Q.value = s.q;
        f.frequency.setValueAtTime(s.f, t);
        if (s.to) f.frequency.exponentialRampToValueAtTime(s.to, t + s.d);
        src.connect(f);
        f.connect(g);
      }
      g.connect(this.out);
      src.start(t);
      src.stop(t + s.d + 0.03);
    });
  }
  play(name, theme) {
    try {
      if (!this.open()) return;
      const x = COMMON[name] || (SOUNDS[theme] || SOUNDS.simlab)[name][1];
      if (Array.isArray(x)) this.run(x);
    } catch (e) {}
  }
  hum(theme) {
    if (this.now === theme) return;
    this.hush();
    try {
      if (!theme || !this.open()) return;
      this.now = theme;
      const a = SOUNDS[theme].amb[1],
        c = this.c,
        src = c.createBufferSource(),
        f = c.createBiquadFilter(),
        g = c.createGain();
      src.buffer = this.buf;
      src.loop = true;
      f.type = 'bandpass';
      f.frequency.value = a.f;
      f.Q.value = a.q;
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.linearRampToValueAtTime(a.v * 0.45, c.currentTime + 1.5);
      src.connect(f);
      f.connect(g);
      g.connect(this.out);
      src.start();
      this.live = [src];
      this.bed = g;
      if (a.lfo) {
        const l = c.createOscillator(),
          lg = c.createGain();
        l.frequency.value = 0.13;
        lg.gain.value = a.lfo;
        l.connect(lg);
        lg.connect(f.frequency);
        l.start();
        this.live.push(l);
      }
      const again = () => {
        this.next = setTimeout(
          () => {
            if (this.now !== theme) return;
            this.run(a.bits[Math.floor(Math.random() * a.bits.length)]);
            again();
          },
          (a.every[0] + Math.random() * (a.every[1] - a.every[0])) * 1000,
        );
      };
      again();
    } catch (e) {}
  }
  hush() {
    clearTimeout(this.next);
    this.now = null;
    const c = this.c;
    if (this.live) {
      const l = this.live,
        b = this.bed;
      this.live = null;
      try {
        b.gain.cancelScheduledValues(c.currentTime);
        b.gain.setTargetAtTime(0.0001, c.currentTime, 0.12);
        l.forEach((x) => x.stop(c.currentTime + 0.6));
      } catch (e) {}
    }
  }
  end() {
    this.hush();
    if (this.c && this.c.close) this.c.close().catch(() => {});
    this.c = null;
  }
}
const mix = (n) => {
  const o = [];
  let a = 0,
    b = n - 1;
  while (a <= b) {
    o.push(b--);
    if (a <= b) o.push(a++);
  }
  return o;
};
const mmss = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
export default class StudentGame extends React.Component {
  constructor(props) {
    super(props);
    this.root = null;
    this.snd = new Sound();
    this.hide = () => this.air();
    this.live = false;
    this.rootRef = (el) => {
      this.root = el;
    };
    this.touch = () => {
      this.live = true;
    };
    this.state = this.init((props && props.start) || 'landing', props || {});
    let w = 0,
      h = 0;
    try {
      w = window.innerWidth;
      h = window.innerHeight;
    } catch (e) {}
    const pw = props && props.w;
    this.state.big = !!pw && !/px$/.test(pw) && w >= 900 && w / h >= 1.2;
  }
  fit() {
    const r = this.root;
    if (!r || !r.clientWidth) return;
    const big = r.clientWidth >= 900 && r.clientWidth / r.clientHeight >= 1.2;
    if (big !== !!this.state.big) this.setState({ big });
  }
  qs(p) {
    p = p || this.props || {};
    return p.questions || DEF;
  }
  init(start, p) {
    const [a, b, c] = start.split(':'),
      qs = this.qs(p),
      some = ['q2', 'q5'];
    const s = {
      screen: a,
      sheet: null,
      email: '',
      sid: '',
      code: '',
      name: '',
      from: 'google',
      bad: '',
      resent: false,
      ext: false,
      amb: true,
      still: false,
      board: null,
      ans: {},
      res: {},
      hintsUsed: 0,
      left: null,
      sound: false,
      doorCode: '',
      doorBad: false,
      sel: null,
      announce: '',
    };
    const done = (ids, w) =>
      ids.forEach((id) => {
        s.res[id] = { done: true, wrong: (w && w[id]) || 0 };
      });
    if (a === 'name') {
      s.from = b;
      s.name = b === 'blank' ? '' : 'Maya Okafor';
    }
    if (a === 'room' || a === 'q' || a === 'door') s.screen = 'play';
    if (a === 'room' && b === 'some') {
      done(some);
      s.left = 872;
    }
    if ((a === 'room' && b === 'ready') || a === 'door') {
      done(
        qs.map((q) => q.id),
        { q4: 1 },
      );
      s.left = 498;
      if (a === 'door') s.sheet = 'door';
    }
    if (a === 'escaped') {
      done(
        qs.map((q) => q.id),
        { q4: 1 },
      );
      s.left = 498;
    }
    if (a === 'timeout') {
      done(some.concat('q1'), {});
      s.left = 0;
    }
    if (a === 'q') {
      s.sheet = b;
      const q = qs.find((x) => x.id === b);
      if (q && c) {
        s.left = 1041;
        if (c === 'hint') {
          s.res[b] = { wrong: 0, hint: true };
          s.hintsUsed = 1;
        }
        if (c === 'no') {
          s.res[b] = { wrong: 1, fb: 'no' };
          s.ans[b] = { num: '20', order: [0, 2, 1, 3], pair: { 0: 1, 1: 0, 2: 2 }, sel: { 0: true, 3: true }, mc: 0 };
        }
        if (c === 'ok') {
          done([b]);
          s.res[b].fb = 'ok';
          s.ans[b] = {
            num: q.items[0].a,
            order: q.items.map((_, i) => i),
            pair: Object.fromEntries(q.items.map((_, i) => [i, i])),
            sel: Object.fromEntries(q.items.map((x, i) => [i, !!x.ok])),
            mc: q.items.findIndex((x) => x.ok),
          };
        }
        if (c === 'part') {
          s.ans[b] = { pair: { 0: 0 } };
          s.sel = 1;
        }
      }
    }
    return s;
  }
  total() {
    return Math.round((this.props.mins ?? 20) * 60 * (this.state.ext ? 1.5 : 1));
  }
  componentDidMount() {
    this.fit();
    try {
      this.ro = new ResizeObserver(() => this.fit());
      this.ro.observe(this.root);
    } catch (e) {}
    try {
      document.addEventListener('visibilitychange', this.hide);
    } catch (e) {}
    this.was = this.state;
    this.wasStart = this.props.start;
    this.t = setInterval(() => {
      if (!this.live || this.state.screen !== 'play') return;
      const left = (this.state.left ?? this.total()) - 1;
      if (left <= 0) {
        this.fx('lose');
        this.setState({ left: 0, screen: 'timeout', sheet: null });
      } else {
        if (left === 300 || left === 60) this.fx('warn');
        else if (left <= 10) this.fx('tick');
        this.setState({ left, announce: left === 300 ? '5 minutes left' : left === 60 ? '1 minute left' : this.state.announce });
      }
    }, 1000);
  }
  componentWillUnmount() {
    if (this.ro) this.ro.disconnect();
    clearInterval(this.t);
    this.snd.end();
    try {
      document.removeEventListener('visibilitychange', this.hide);
    } catch (e) {}
  }
  componentDidUpdate() {
    const ps = this.was || {},
      st0 = this.wasStart;
    this.was = this.state;
    this.wasStart = this.props.start;
    this.air();
    if (this.wasStart !== st0) {
      this.live = false;
      this.setState({
        ...this.init(this.props.start || 'landing', this.props),
        sound: !!this.state.sound,
        amb: this.state.amb,
        still: this.state.still,
        big: this.state.big,
      });
      return;
    }
    if (!this.live || !this.root) return;
    if (ps.sheet !== this.state.sheet && this.state.sheet) {
      const e = this.root.querySelector('[data-sheet]');
      if (e) e.focus({ preventScroll: true });
    } else if (ps.screen !== this.state.screen || (ps.sheet && !this.state.sheet)) {
      const e = this.root.querySelector('[data-focus]');
      if (e) e.focus({ preventScroll: true });
    }
  }
  A(q) {
    const a = this.state.ans[q.id] || {};
    return { num: a.num || '', order: a.order || mix(q.items.length), pair: a.pair || {}, sel: a.sel || {}, mc: a.mc ?? null };
  }
  setA(q, p) {
    this.setState((s) => {
      const cur = s.ans[q.id] || {};
      const r = s.res[q.id];
      return { ans: { ...s.ans, [q.id]: { ...cur, ...p } }, res: r && r.fb === 'no' ? { ...s.res, [q.id]: { ...r, fb: null } } : s.res };
    });
  }
  fx(name) {
    if (this.state.sound) this.snd.play(name, this.props.theme || 'simlab');
  }
  air() {
    const s = this.state,
      want = s.board ? s.board : s.sound && s.amb && (s.screen === 'play' || s.screen === 'story') ? this.props.theme || 'simlab' : null;
    let away = false;
    try {
      away = document.hidden;
    } catch (e) {}
    if (want && !away) this.snd.hum(want);
    else this.snd.hush();
  }
  swap(q, i, j) {
    const o = [...this.A(q).order];
    if (j < 0 || j >= o.length) return;
    [o[i], o[j]] = [o[j], o[i]];
    this.fx('move');
    this.setA(q, { order: o });
    this.setState({ announce: q.items[o[j]].a + ' is now number ' + (j + 1) });
  }
  judge(q) {
    const a = this.A(q),
      n = q.items.length;
    if (q.type === 'dose') {
      if (a.num.trim() === '') return ['empty', 'Type a number first.'];
      return [
        Math.abs(parseFloat(a.num) - parseFloat(q.items[0].a)) < 1e-9 ? 'ok' : 'no',
        a.num + ' ' + (q.items[0].b || '') + ' doesn\u2019t open this lock.',
      ];
    }
    if (q.type === 'order') {
      const k = a.order.filter((v, i) => q.items[v].a === q.items[i].a).length;
      return [k === n ? 'ok' : 'no', k + ' of ' + n + ' are in the right place.'];
    }
    if (q.type === 'pairs') {
      if (Object.keys(a.pair).length < n) return ['empty', 'Match every item first.'];
      const k = q.items.filter((x, i) => q.items[a.pair[i]].b === x.b).length;
      return [k === n ? 'ok' : 'no', k + ' of ' + n + ' matches are right.'];
    }
    if (q.type === 'select') {
      if (!q.items.some((_, i) => a.sel[i])) return ['empty', 'Choose at least one answer first.'];
      return [q.items.every((x, i) => !!x.ok === !!a.sel[i]) ? 'ok' : 'no', 'That isn\u2019t the full set of right answers.'];
    }
    if (a.mc === null) return ['empty', 'Choose an answer first.'];
    return [q.items[a.mc].ok ? 'ok' : 'no', q.items[a.mc].a + ' isn\u2019t the answer.'];
  }
  check(q) {
    const [v, msg] = this.judge(q),
      tries = this.props.tries ?? 3;
    if (v === 'empty') {
      this.setState((s) => ({ res: { ...s.res, [q.id]: { wrong: 0, ...s.res[q.id], fb: 'empty', msg } } }));
      return;
    }
    this.fx(v === 'ok' ? 'ok' : 'no');
    if (v === 'ok' && this.qs().every((x) => x.id === q.id || (this.state.res[x.id] || {}).done)) this.fx('ready');
    this.setState((s) => {
      const r = { wrong: 0, ...s.res[q.id] };
      if (v === 'ok') Object.assign(r, { done: true, fb: 'ok' });
      else {
        r.wrong++;
        r.msg = msg;
        if (r.wrong >= tries) Object.assign(r, { done: true, out: true, fb: 'out' });
        else r.fb = 'no';
      }
      return { res: { ...s.res, [q.id]: r } };
    });
  }
  answer(q) {
    return q.type === 'dose'
      ? q.items[0].a + ' ' + (q.items[0].b || '')
      : q.type === 'order'
        ? q.items.map((x) => x.a).join(', ')
        : q.type === 'pairs'
          ? q.items.map((x) => x.a + ': ' + x.b).join('. ')
          : q.items
              .filter((x) => x.ok)
              .map((x) => x.a)
              .join(', ');
  }
  renderVals() {
    const s = this.state,
      p = this.props,
      qs = this.qs(),
      theme = p.theme || 'simlab',
      uid = (p.uid || 'st') + '-';
    const go = (screen, more) => () => this.setState({ screen, sheet: null, bad: '', ...more });
    const types = ORDER.filter((t) => qs.some((q) => q.type === t)),
      R = (id) => s.res[id] || {};
    const states = {},
      solvedT = {};
    ORDER.forEach((t) => {
      const g = qs.filter((q) => q.type === t);
      solvedT[t] = g.length > 0 && g.every((q) => R(q.id).done);
      states[t] = !g.length ? 'off' : solvedT[t] ? 'solved' : 'locked';
    });
    const k = types.filter((t) => solvedT[t]).length,
      ready = types.length > 0 && k === types.length,
      code = types.map((t) => CODE[t]).join('');
    const left = s.left ?? this.total(),
      hints = Math.max(0, (p.hints ?? 3) - s.hintsUsed),
      tries = p.tries ?? 3;
    const q = s.sheet && s.sheet !== 'door' && s.sheet !== 'menu' ? qs.find((x) => x.id === s.sheet) : null;
    let P = {};
    if (q) {
      const a = this.A(q),
        r = R(q.id),
        over = !!r.done,
        n = q.items.length,
        T = q.type,
        nextQ = qs.find((x) => x.type === T && !R(x.id).done);
      const press = (t) => () => {
        this.fx('key');
        if (t === 'del') this.setA(q, { num: a.num.slice(0, -1) });
        else if (t === '.' && a.num.includes('.')) return;
        else if (a.num.length < 7) this.setA(q, { num: a.num + t });
      };
      const fbC = r.fb === 'ok' ? 'var(--p-ok)' : r.fb === 'empty' ? 'var(--p-ink)' : 'var(--p-bad)',
        each = (p.explain || 'each') === 'each';
      const fb = r.fb || (over ? (r.out ? 'out' : 'ok') : null);
      P = {
        typeName: TN[T],
        prompt: q.prompt.replace(/(\d) (mL|mg)/g, '$1\u00a0$2'),
        cls: 'n-sheet ' + (T === 'order' || T === 'mc' ? 'skin-paper' : 'skin-device'),
        over,
        playing: !over,
        dose: T === 'dose',
        order: T === 'order',
        pairs: T === 'pairs',
        choice: T === 'select' || T === 'mc',
        input: T === 'mc' ? 'radio' : 'checkbox',
        choiceTip: T === 'mc' ? 'Choose one.' : 'Choose every answer that fits.',
        unit: q.items[0].b || '',
        num: over && r.out ? q.items[0].a : a.num,
        setNum: (e) => this.setA(q, { num: e.target.value.replace(/[^0-9.]/g, '').slice(0, 7) }),
        enter: (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            this.check(q);
          }
        },
        keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((t) => ({
          t: t === 'del' ? '\u232B' : t,
          aria: t === 'del' ? 'Delete last number' : t === '.' ? 'Decimal point' : t,
          press: press(t),
        })),
        rows: (over && r.out ? q.items.map((_, i) => i) : a.order)
          .filter((v) => v < n)
          .map((v, i) => ({
            n: i + 1,
            t: q.items[v].a,
            noUp: over || i === 0,
            noDown: over || i === n - 1,
            upLabel: 'Move ' + q.items[v].a + ' up',
            downLabel: 'Move ' + q.items[v].a + ' down',
            up: () => this.swap(q, i, i - 1),
            down: () => this.swap(q, i, i + 1),
            edge: s.held === v ? 'dashed' : 'solid',
            grab: (e) => {
              if (over) return;
              e.preventDefault();
              this.dr = { i, y: e.clientY };
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch (x) {}
              this.setState({ held: v });
            },
            drag: (e) => {
              const d = this.dr;
              if (!d) return;
              const dy = e.clientY - d.y;
              if (Math.abs(dy) > 36) {
                const j = d.i + Math.sign(dy);
                if (j >= 0 && j < n) {
                  this.swap(q, d.i, j);
                  this.dr = { i: j, y: d.y + Math.sign(dy) * 64 };
                }
              }
            },
            release: () => {
              this.dr = null;
              this.setState({ held: null });
            },
          })),
        pairTip: over ? '' : s.sel === null ? 'Tap a lab, then tap its range.' : 'Now tap the range for ' + (q.items[s.sel] || {}).a + '.',
        lefts: q.items.map((x, i) => {
          const m = over && r.out ? i : a.pair[i];
          return {
            t: x.a,
            on: s.sel === i,
            m: m === undefined || !q.items[m] ? 'No match yet' : q.items[m].b,
            color: m === undefined ? 'var(--p-soft)' : 'var(--glow)',
            pick: () => {
              this.fx('tap');
              this.setState({ sel: s.sel === i ? null : i });
            },
          };
        }),
        rights: q.items
          .map((_, i) => (i + 1) % n)
          .map((j) => {
            const used = Object.values(a.pair).includes(j);
            return {
              t: q.items[j].b,
              op: used ? 0.6 : 1,
              aria: q.items[j].b + (used ? ', already placed' : ''),
              pick: () => {
                let i = s.sel;
                if (i === null) i = q.items.findIndex((_, z) => a.pair[z] === undefined);
                if (i < 0) return;
                this.fx('match');
                const pair = { ...a.pair };
                Object.keys(pair).forEach((z) => {
                  if (pair[z] === j) delete pair[z];
                });
                pair[i] = j;
                this.setA(q, { pair });
                const nx = q.items.findIndex((_, z) => pair[z] === undefined);
                this.setState({ sel: nx < 0 ? null : nx, announce: q.items[i].a + ' matched with ' + q.items[j].b });
              },
            };
          }),
        opts: q.items.map((x, i) => ({
          t: x.a,
          on: T === 'mc' ? (over && r.out ? !!x.ok : a.mc === i) : over && r.out ? !!x.ok : !!a.sel[i],
          side: over ? (x.ok ? 'Correct' : x.b ? 'Not contact, ' + x.b : '') : '',
          pick: () => {
            this.fx('tap');
            this.setA(q, T === 'mc' ? { mc: i } : { sel: { ...a.sel, [i]: !a.sel[i] } });
          },
        })),
        showHint: !!r.hint && !over,
        hint: q.hint || 'No hint for this one.',
        noHint: !!r.hint || hints === 0,
        hintLabel: r.hint ? 'Hint shown' : hints === 0 ? 'No hints left' : 'Use a hint',
        useHint: () => {
          this.fx('hint');
          this.setState((st) => ({ hintsUsed: st.hintsUsed + 1, res: { ...st.res, [q.id]: { wrong: 0, ...st.res[q.id], hint: true } } }));
        },
        fbCls: fb === 'ok' ? 'fb-ok' : 'fb-no',
        fb: !!fb,
        fbColor: fb === 'ok' ? 'var(--p-ok)' : fbC,
        fbIcon:
          fb === 'ok' ? 'M8 14.5l4.5 4.500L20.500 10' : fb === 'empty' ? 'M14 8v7M14 19.500v.1' : 'M9.500 9.500l9 9M18.500 9.500l-9 9',
        fbTitle: { ok: 'Correct, it\u2019s open', no: 'Not yet', out: 'Here\u2019s the answer', empty: 'Almost there' }[fb] || '',
        fbText:
          fb === 'ok'
            ? each
              ? q.expl
              : 'You\u2019ll see the explanation at the end.'
            : fb === 'out'
              ? (each ? q.expl : this.answer(q)) + ' You can review this one at the end.'
              : fb === 'empty'
                ? r.msg
                : (r.msg || this.judge(q)[1]) + ' ' + (tries - r.wrong) + (tries - r.wrong === 1 ? ' try' : ' tries') + ' left.',
        gotDigit: over && solvedT[T] ? CODE[T] : '',
        check: () => this.check(q),
        nextLabel: nextQ ? 'Next question here' : ready ? 'Go to the exit door' : 'Take the number and keep looking',
      };
      P.next = nextQ ? nextQ.id : ready ? 'door' : null;
    }
    const digits = types.map((t) => ({ on: solvedT[t] ? 'true' : 'false', v: solvedT[t] ? CODE[t] : '?' }));
    const won = s.screen === 'escaped',
      lost = s.screen === 'timeout';
    const missed = qs.filter((x) => R(x.id).wrong > 0 || (lost && !R(x.id).done)),
      first = qs.filter((x) => R(x.id).done && !R(x.id).wrong).length;
    const okMail = /^\S+@\S+\.\S+$/.test(s.email);
    const ids = {};
    ['em', 'emx', 'sid', 'sidx', 'code', 'codex', 'nm', 'nmx', 'num', 'opt', 'door', 'time', 'snd0', 'snd1', 'snd2', 'mov'].forEach((x) => {
      ids[x] = uid + x;
    });
    const is = {
      landing: s.screen === 'landing',
      signup: s.screen === 'signup',
      google: s.screen === 'google',
      code: s.screen === 'code',
      name: s.screen === 'name',
      story: s.screen === 'story',
      sounds: s.screen === 'sounds',
      play: s.screen === 'play',
      end: won || lost,
    };
    const tryDoor = () => {
      if (s.doorCode === code) {
        this.fx('escape');
        this.setState({ screen: 'escaped', sheet: null });
      } else {
        this.fx('no');
        this.setState({ doorBad: true });
      }
    };
    const mins = p.mins ?? 20;
    return {
      is,
      ids,
      p: P,
      theme,
      accent: p.accent || '',
      w: p.w || '390px',
      h: p.h || '844px',
      rootRef: this.rootRef,
      touch: this.touch,
      title: p.title || THEMES[theme][1],
      story: p.story || THEMES[theme][2],
      cover: p.cover || 'room',
      coverImg: p.coverImg || '',
      coverArt: !p.coverImg,
      themeName: THEMES[theme][0],
      motion: s.still ? 'off' : 'on',
      roomMotion: s.still || s.sheet ? 'off' : 'on',
      motionOn: !s.still,
      toggleMotion: () => this.setState({ still: !s.still }),
      ambOn: s.amb,
      toggleAmb: () => this.setState({ amb: !s.amb }),
      low: left <= 60 && left > 0 ? 'true' : 'false',
      board:
        s.screen !== 'sounds'
          ? []
          : [
              ['dose', 'Dose lock object'],
              ['order', 'Put in order object'],
              ['pairs', 'Match pairs object'],
              ['select', 'Select all object'],
              ['mc', 'Multiple choice object'],
              ['door', 'Locked exit door'],
              ['ok', 'Correct'],
              ['no', 'Not yet'],
              ['escape', 'Escaped'],
              ['lose', 'Time ran out'],
              ['amb', 'Background loop'],
            ].map(([k2, name]) => ({
              name,
              cells: ['simlab', 'pharmacy', 'haunted'].map((t) => ({
                label: SOUNDS[t][k2][0],
                on: k2 === 'amb' ? s.board === t : undefined,
                icon: k2 === 'amb' && s.board === t ? 'M1 1h4v12H1zM7 1h4v12H7z' : 'M1 1l10 6-10 6z',
                play: () => {
                  if (k2 === 'amb') this.setState({ board: s.board === t ? null : t });
                  else this.snd.play(k2, t);
                },
              })),
            })),
      shared: [
        ['start', 'Clock starts'],
        ['key', 'Keypad press'],
        ['tap', 'Choose an answer'],
        ['move', 'Move an item'],
        ['match', 'Make a match'],
        ['hint', 'Hint'],
        ['ready', 'Last piece found'],
        ['warn', 'Time warning'],
        ['tick', 'Last 10 seconds'],
        ['close', 'Close a puzzle'],
      ].map(([k2, label]) => ({ label, play: () => this.snd.play(k2) })),
      puzzleLine: qs.length + (qs.length === 1 ? ' puzzle' : ' puzzles'),
      mins,
      extra: p.extra ?? true,
      to: { landing: () => this.setState(this.init('landing', p)), signup: go('signup'), google: go('google') },
      join: go(p.preview ? 'story' : 'signup'),
      email: s.email,
      setEmail: (e) => this.setState({ email: e.target.value, bad: '' }),
      emailBad: s.bad.includes('email'),
      sid: s.sid,
      setSid: (e) => this.setState({ sid: e.target.value, bad: '' }),
      sidBad: s.bad.includes('sid'),
      sendCode: (e) => {
        e.preventDefault();
        const bad = (okMail ? '' : 'email ') + (s.sid.trim() ? '' : 'sid');
        this.setState(bad ? { bad } : { screen: 'code', bad: '' });
      },
      googleNext: (e) => {
        e.preventDefault();
        this.setState(s.sid.trim() ? { screen: 'name', from: 'google', name: 'Maya Okafor', bad: '' } : { bad: 'sid' });
      },
      emailShown: s.email || 'maya.okafor@example.edu',
      code: s.code,
      setCode: (e) => this.setState({ code: e.target.value.replace(/\D/g, ''), bad: '' }),
      codeBad: s.bad === 'code',
      checkCode: (e) => {
        e.preventDefault();
        const known = /^s?10482$/i.test(s.sid.trim());
        this.setState(
          s.code.length === 6
            ? { screen: 'name', from: known ? 'roster' : 'blank', name: known ? 'Maya Okafor' : '', bad: '' }
            : { bad: 'code' },
        );
      },
      resend: () => this.setState({ resent: true }),
      resendLabel: s.resent ? 'New code sent' : 'Send a new code',
      name: s.name,
      setName: (e) => this.setState({ name: e.target.value, bad: '' }),
      nameBad: s.bad === 'name',
      nameTitle: s.from === 'blank' ? 'What\u2019s your name?' : 'Is this your name?',
      nameNote:
        s.from === 'blank'
          ? 'We couldn\u2019t find your ID on the class list, so please add your name.'
          : s.from === 'roster'
            ? 'We found it on your class list. Change it if it\u2019s not right.'
            : 'It came from your Google account. Change it if it\u2019s not right.',
      nameButton: s.from === 'blank' ? 'Save my name' : 'Yes, that\u2019s me',
      saveName: (e) => {
        e.preventDefault();
        this.setState(s.name.trim() ? { screen: 'story', bad: '' } : { bad: 'name' });
      },
      timeStd: !s.ext,
      timeExt: s.ext,
      setStd: () => this.setState({ ext: false }),
      setExt: () => this.setState({ ext: true }),
      stdLabel: mins + ' minutes',
      extLabel: Math.round(mins * 1.5) + ' minutes',
      begin: () => {
        this.live = true;
        this.fx('start');
        this.setState({ screen: 'play', left: this.total() });
      },
      clock: mmss(left),
      timeAria: Math.ceil(left / 60) + ' minutes left',
      solvedLine: k + ' of ' + types.length + ' unlocked',
      hintLine: hints + (hints === 1 ? ' hint left' : ' hints left'),
      sound: s.sound,
      toggleSound: () => {
        const on = !s.sound;
        if (on) this.snd.play('hint');
        this.setState({ sound: on });
      },
      soundIcon: s.sound ? 'M14.500 6.500a5 5 0 0 1 0 7M17.500 3.500a9 9 0 0 1 0 13' : 'M14.500 7l6 6M20.500 7l-6 6',
      announce: s.announce,
      openMenu: () => this.setState({ sheet: 'menu' }),
      wide: !!s.big,
      narrow: !s.big,
      sheetAttr: s.sheet ? 'true' : 'false',
      wideAttr: s.big ? 'true' : 'false',
      focus: s.sheet === 'door' ? 'door' : q ? q.type : '',
      lit: k,
      states,
      ready,
      digits,
      codeAria: 'Exit code: ' + digits.map((d) => (d.on === 'true' ? d.v : 'blank')).join(', '),
      openDoor: () => this.setState({ sheet: 'door' }),
      scenePick: s.sheet
        ? undefined
        : (t) => {
            this.fx(t);
            if (t === 'door') {
              this.setState({ sheet: 'door', doorBad: false });
              return;
            }
            const g = qs.filter((x) => x.type === t),
              n = g.find((x) => !R(x.id).done) || g[0];
            if (n) this.setState({ sheet: n.id, sel: null });
          },
      sheetQ: !!q,
      sheetDoor: s.sheet === 'door',
      sheetMenu: s.sheet === 'menu',
      escSheet: (e) => {
        if (e.key === 'Escape') this.setState({ sheet: null });
      },
      closeSheet: () => {
        this.fx('close');
        this.setState({ sheet: q && R(q.id).done && P.next ? P.next : null, sel: null });
      },
      doorTitle: ready ? 'You have every piece' : 'The door is locked',
      doorNote: ready
        ? 'Enter the numbers from left to right.'
        : 'You have ' + k + ' of ' + types.length + ' numbers. Solve the other puzzles to fill in the rest.',
      doorCode: s.doorCode,
      setDoor: (e) => this.setState({ doorCode: e.target.value.replace(/\D/g, '').slice(0, 5), doorBad: false }),
      doorBad: s.doorBad,
      tryDoor: (e) => {
        e.preventDefault();
        tryDoor();
      },
      doorKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((t) => ({
        t: t === 'del' ? '\u232B' : t,
        aria: t === 'del' ? 'Delete last number' : t,
        vis: t ? 'visible' : 'hidden',
        press: () => {
          this.fx('key');
          this.setState((st) => ({ doorBad: false, doorCode: t === 'del' ? st.doorCode.slice(0, -1) : (st.doorCode + t).slice(0, 5) }));
        },
      })),
      solveAll: () =>
        this.setState((st) => ({ sheet: null, res: Object.fromEntries(qs.map((x) => [x.id, { wrong: 0, ...st.res[x.id], done: true }])) })),
      runOut: () => {
        this.fx('lose');
        this.setState({ screen: 'timeout', sheet: null, left: 0 });
      },
      won,
      lost,
      endLit: won ? 5 : 3,
      endTitle: won ? 'You\u2019re out!' : 'Time ran out',
      endNote: won
        ? theme === 'haunted'
          ? 'The door creaks open, and it\u2019s already sunrise.'
          : theme === 'pharmacy'
            ? 'The gate rolls up and the hallway lights come on.'
            : 'The door swings open and the hallway lights come on.'
        : 'You were ' +
          (types.length - k === 1 ? 'one number' : types.length - k + ' numbers') +
          ' away. You know the room now, so the next run will be quicker.',
      scoreLabel: won ? 'Right first try' : 'Unlocked',
      scoreText: won ? first + ' of ' + qs.length : k + ' of ' + types.length,
      timeUsed: mmss(this.total() - left),
      missed: missed.map((x) => ({ prompt: x.prompt, answer: this.answer(x), expl: x.expl })),
      hasMissed: missed.length > 0,
      noMissed: !missed.length,
      reviewTitle: won ? 'Review what you missed' : 'Look these over first',
      again: () => {
        this.live = true;
        this.fx('start');
        this.setState({ ...this.init('room', p), ext: s.ext, sound: s.sound, amb: s.amb, still: s.still });
      },
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <div data-theme={vals.theme} style={{ width: vals.w }}>
          <div data-accent={vals.accent}>
            <div
              className="er night"
              ref={vals.rootRef}
              onPointerDown={vals.touch}
              onKeyDown={vals.touch}
              data-motion={vals.motion}
              data-wide={vals.wideAttr}
              style={{ height: vals.h }}
            >
              {vals.is?.landing ? (
                <>
                  <main className="n-land">
                    <div className="n-cover">
                      {vals.coverImg ? (
                        <>
                          <img
                            src={vals.coverImg}
                            alt=""
                            style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </>
                      ) : null}
                      {vals.coverArt ? (
                        <>
                          {vals.narrow ? (
                            <>
                              <Scene h={'100%'} theme={vals.theme} accent={vals.accent} cover={vals.cover} lit={3} motion={vals.motion} />
                            </>
                          ) : null}
                          {vals.wide ? (
                            <>
                              <SceneDesk
                                h={'100%'}
                                theme={vals.theme}
                                accent={vals.accent}
                                cover={vals.cover}
                                lit={3}
                                motion={vals.motion}
                              />
                            </>
                          ) : null}
                        </>
                      ) : null}
                    </div>
                    <div className="n-page" style={{ justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <span
                          className="tape"
                          style={{
                            background: 'var(--lamp)',
                            color: 'var(--lamp-ink)',
                            alignSelf: 'flex-start',
                            transform: 'rotate(-1.5deg)',
                          }}
                        >
                          {'Fundamentals of Nursing'}
                        </span>
                        <h1 data-focus="" tabIndex="-1" style={{ fontSize: '37px', fontWeight: '750', overflowWrap: 'anywhere' }}>
                          {vals.title}
                        </h1>
                        <p style={{ color: 'var(--night-ink-soft)' }}>
                          {vals.themeName}
                          {', after hours. '}
                          {vals.puzzleLine}
                          {', about '}
                          {vals.mins}
                          {' minutes. From Prof. Ruth Adeyemi.'}
                        </p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button type="button" className="btn btn-lamp" onClick={vals.join}>
                          {'Join this room'}
                        </button>
                      </div>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.signup ? (
                <>
                  <main className="n-scroll">
                    <div className="n-page">
                      <button
                        type="button"
                        className="btn btn-night btn-small"
                        style={{ alignSelf: 'flex-start' }}
                        onClick={vals.to?.landing}
                      >
                        {'Back'}
                      </button>
                      <h1 data-focus="" tabIndex="-1" style={{ fontSize: '32px', fontWeight: '750' }}>
                        {'Sign up to play'}
                      </h1>
                      <button
                        type="button"
                        className="btn"
                        style={{ background: '#fff', color: '#1F2A28', minHeight: '54px' }}
                        onClick={vals.to?.google}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '50%',
                            border: '2px solid #1F2A28',
                            display: 'grid',
                            placeItems: 'center',
                            fontFamily: 'var(--font-display)',
                            fontWeight: '750',
                            fontSize: '15px',
                          }}
                        >
                          {'G'}
                        </span>
                        {'Continue with Google'}
                      </button>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', color: 'var(--night-ink-soft)' }}>
                        <span style={{ flex: '1', height: '1.5px', background: 'var(--night-line)' }} />
                        {'or use your email'}
                        <span style={{ flex: '1', height: '1.5px', background: 'var(--night-line)' }} />
                      </div>
                      <form noValidate onSubmit={vals.sendCode} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div className="field">
                          <label htmlFor={vals.ids?.em}>{'Email'}</label>
                          <input
                            className="input"
                            id={vals.ids?.em}
                            type="email"
                            autoComplete="email"
                            value={vals.email}
                            onChange={vals.setEmail}
                            aria-invalid={vals.emailBad}
                            aria-describedby={vals.ids?.emx}
                          />
                          <span id={vals.ids?.emx}>
                            {vals.emailBad ? (
                              <>
                                <span className="err">{'Enter your full email, like name@school.edu.'}</span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <div className="field">
                          <label htmlFor={vals.ids?.sid}>{'Student ID'}</label>
                          <input
                            className="input"
                            id={vals.ids?.sid}
                            autoComplete="off"
                            autoCapitalize="characters"
                            value={vals.sid}
                            onChange={vals.setSid}
                            aria-invalid={vals.sidBad}
                            aria-describedby={vals.ids?.sidx}
                          />
                          <span id={vals.ids?.sidx}>
                            {vals.sidBad ? (
                              <>
                                <span className="err">{"Enter your student ID. It's on your school ID card."}</span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <button type="submit" className="btn btn-lamp">
                          {'Email me a code'}
                        </button>
                      </form>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.google ? (
                <>
                  <main className="n-scroll">
                    <div className="n-page">
                      <button
                        type="button"
                        className="btn btn-night btn-small"
                        style={{ alignSelf: 'flex-start' }}
                        onClick={vals.to?.signup}
                      >
                        {'Back'}
                      </button>
                      <h1 data-focus="" tabIndex="-1" style={{ fontSize: '32px', fontWeight: '750' }}>
                        {'Add your student ID'}
                      </h1>
                      <p style={{ color: 'var(--night-ink-soft)' }}>
                        {"You're signed in with Google as "}
                        <strong style={{ color: 'var(--night-ink)' }}>{'maya.okafor@example.edu'}</strong>
                        {'.'}
                      </p>
                      <form noValidate onSubmit={vals.googleNext} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div className="field">
                          <label htmlFor={vals.ids?.sid}>{'Student ID'}</label>
                          <input
                            className="input"
                            id={vals.ids?.sid}
                            autoComplete="off"
                            autoCapitalize="characters"
                            value={vals.sid}
                            onChange={vals.setSid}
                            aria-invalid={vals.sidBad}
                            aria-describedby={vals.ids?.sidx}
                          />
                          <span id={vals.ids?.sidx}>
                            {vals.sidBad ? (
                              <>
                                <span className="err">{"Enter your student ID. It's on your school ID card."}</span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <button type="submit" className="btn btn-lamp">
                          {'Continue'}
                        </button>
                      </form>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.code ? (
                <>
                  <main className="n-scroll">
                    <div className="n-page">
                      <button
                        type="button"
                        className="btn btn-night btn-small"
                        style={{ alignSelf: 'flex-start' }}
                        onClick={vals.to?.signup}
                      >
                        {'Back'}
                      </button>
                      <h1 data-focus="" tabIndex="-1" style={{ fontSize: '32px', fontWeight: '750' }}>
                        {'Check your email'}
                      </h1>
                      <p style={{ color: 'var(--night-ink-soft)' }}>
                        {'We sent a 6-digit code to '}
                        <strong style={{ color: 'var(--night-ink)', overflowWrap: 'anywhere' }}>{vals.emailShown}</strong>
                        {'.'}
                      </p>
                      <form noValidate onSubmit={vals.checkCode} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div className="field">
                          <label htmlFor={vals.ids?.code}>{'6-digit code'}</label>
                          <input
                            className="input"
                            id={vals.ids?.code}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength="6"
                            value={vals.code}
                            onChange={vals.setCode}
                            aria-invalid={vals.codeBad}
                            aria-describedby={vals.ids?.codex}
                            style={{
                              fontFamily: 'var(--font-label)',
                              fontSize: '30px',
                              letterSpacing: '.32em',
                              minHeight: '68px',
                              textAlign: 'center',
                            }}
                          />
                          <span id={vals.ids?.codex}>
                            {vals.codeBad ? (
                              <>
                                <span className="err">{'The code has 6 numbers. Check the email and try again.'}</span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <button type="submit" className="btn btn-lamp">
                          {'Confirm code'}
                        </button>
                        <button type="button" className="btn btn-night" onClick={vals.resend}>
                          {vals.resendLabel}
                        </button>
                      </form>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.name ? (
                <>
                  <main className="n-scroll">
                    <div className="n-page">
                      <h1 data-focus="" tabIndex="-1" style={{ fontSize: '32px', fontWeight: '750' }}>
                        {vals.nameTitle}
                      </h1>
                      <p style={{ color: 'var(--night-ink-soft)' }}>{vals.nameNote}</p>
                      <form noValidate onSubmit={vals.saveName} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div className="field">
                          <label htmlFor={vals.ids?.nm}>{'Full name'}</label>
                          <input
                            className="input"
                            id={vals.ids?.nm}
                            autoComplete="name"
                            value={vals.name}
                            onChange={vals.setName}
                            aria-invalid={vals.nameBad}
                            aria-describedby={vals.ids?.nmx}
                            style={{ fontSize: '20px', minHeight: '58px' }}
                          />
                          <span id={vals.ids?.nmx}>
                            <span className="help">{'Your professor sees this name with your results.'}</span>
                            {vals.nameBad ? (
                              <>
                                <span className="err" style={{ marginTop: '4px' }}>
                                  {'Enter your name to continue.'}
                                </span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <button type="submit" className="btn btn-lamp">
                          {vals.nameButton}
                        </button>
                      </form>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.story ? (
                <>
                  <main className="n-land">
                    <div className="n-cover" style={{ height: '22%', minHeight: '150px' }}>
                      {vals.narrow ? (
                        <>
                          <Scene h={'100%'} theme={vals.theme} accent={vals.accent} cover={'door'} lit={1} motion={vals.motion} />
                        </>
                      ) : null}
                      {vals.wide ? (
                        <>
                          <SceneDesk h={'100%'} theme={vals.theme} accent={vals.accent} cover={'door'} lit={1} motion={vals.motion} />
                        </>
                      ) : null}
                    </div>
                    <div className="n-scroll">
                      <div className="n-page" style={{ gap: '13px', paddingTop: '18px', paddingBottom: '20px' }}>
                        <h1 data-focus="" tabIndex="-1" style={{ fontSize: '29px', fontWeight: '750' }}>
                          {'The door just locked'}
                        </h1>
                        <p style={{ fontSize: '18px', whiteSpace: 'pre-line' }}>{vals.story}</p>
                        <ol
                          className="numbered"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            borderTop: '1.5px solid var(--night-line)',
                            paddingTop: '16px',
                          }}
                        >
                          <li>{'Tap an object to open its puzzle.'}</li>
                          <li>{'Each one you solve gives you a number.'}</li>
                          <li>{'Use every number to open the exit door.'}</li>
                        </ol>
                        {vals.extra ? (
                          <>
                            <fieldset style={{ border: '0', margin: '0', padding: '0' }}>
                              <legend style={{ fontWeight: '650', padding: '0', marginBottom: '8px' }}>{'Time on the clock'}</legend>
                              <div className="skin-device" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <label className="opt">
                                  <input type="radio" name={vals.ids?.time} checked={vals.timeStd} onChange={vals.setStd} />
                                  {vals.stdLabel}
                                </label>
                                <label className="opt">
                                  <input type="radio" name={vals.ids?.time} checked={vals.timeExt} onChange={vals.setExt} />
                                  {vals.extLabel}
                                </label>
                              </div>
                            </fieldset>
                          </>
                        ) : null}
                        <label className="switch" htmlFor={vals.ids?.snd0}>
                          <input id={vals.ids?.snd0} type="checkbox" role="switch" checked={vals.sound} onChange={vals.toggleSound} />
                          <span>
                            <strong>{'Play with sound'}</strong>
                            <span className="help" style={{ display: 'block' }}>
                              {'It stays off unless you turn it on.'}
                            </span>
                          </span>
                        </label>
                        <button type="button" className="btn btn-lamp" style={{ marginTop: 'auto' }} onClick={vals.begin}>
                          {'Start the clock'}
                        </button>
                      </div>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.play ? (
                <>
                  <main style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                    <h1 className="sr" data-focus="" tabIndex="-1">
                      {vals.title}
                    </h1>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '9px 14px',
                        background: 'var(--night-panel)',
                        zIndex: '6',
                      }}
                    >
                      <div
                        role="timer"
                        className="clock"
                        data-low={vals.low}
                        aria-label={vals.timeAria}
                        style={{
                          fontFamily: 'var(--font-label)',
                          fontSize: '25px',
                          fontWeight: '500',
                          color: 'var(--lamp)',
                          minWidth: '82px',
                        }}
                      >
                        {vals.clock}
                      </div>
                      <div style={{ flex: '1', lineHeight: '1.25', fontSize: 'var(--text-sm)' }}>
                        <div style={{ fontWeight: '650' }}>{vals.solvedLine}</div>
                        <div style={{ color: 'var(--night-ink-soft)' }}>{vals.hintLine}</div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-night btn-icon"
                        aria-label="Sound"
                        aria-pressed={vals.sound}
                        onClick={vals.toggleSound}
                      >
                        <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true">
                          <path d="M2 7h4l5-5v16l-5-5H2z" fill="currentColor" />
                          <path d={vals.soundIcon} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                      </button>
                      <button type="button" className="btn btn-night btn-icon" aria-label="Game menu" onClick={vals.openMenu}>
                        <svg width="20" height="16" viewBox="0 0 20 16" aria-hidden="true">
                          <path d="M1 2h18M1 8h18M1 14h18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    <div role="status" className="sr">
                      {vals.announce}
                    </div>
                    <div style={{ flex: '1', minHeight: '0', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ flex: '1', minHeight: '0', position: 'relative' }}>
                        {vals.narrow ? (
                          <>
                            <Scene
                              h={'100%'}
                              theme={vals.theme}
                              accent={vals.accent}
                              lit={vals.lit}
                              states={vals.states}
                              ready={vals.ready}
                              motion={vals.roomMotion}
                              onPick={vals.scenePick}
                            />
                          </>
                        ) : null}
                        {vals.wide ? (
                          <>
                            <SceneDesk
                              h={'100%'}
                              theme={vals.theme}
                              accent={vals.accent}
                              lit={vals.lit}
                              states={vals.states}
                              ready={vals.ready}
                              motion={vals.motion}
                              focus={vals.focus}
                              onPick={vals.scenePick}
                            />
                          </>
                        ) : null}
                      </div>
                      <div
                        className="codebar"
                        data-open={vals.sheetAttr}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px 16px',
                          padding: '12px 14px 16px',
                          background: 'var(--night-panel)',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span style={{ fontWeight: '650', fontSize: 'var(--text-sm)' }}>{'Exit code'}</span>
                        <div role="img" aria-label={vals.codeAria} style={{ display: 'flex', gap: '7px' }}>
                          {(vals.digits ?? []).map((d, i1) => (
                            <React.Fragment key={i1}>
                              <span className="digit" data-on={d?.on}>
                                {d?.v}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                        {vals.ready ? (
                          <>
                            <button type="button" className="btn btn-lamp" style={{ minHeight: '48px' }} onClick={vals.openDoor}>
                              {'Open the exit door'}
                            </button>
                          </>
                        ) : null}
                      </div>
                      {vals.sheetQ ? (
                        <>
                          <div className="n-sheetwrap" onKeyDown={vals.escSheet}>
                            <section role="dialog" aria-label={vals.p?.typeName} className={vals.p?.cls}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ flex: '1' }}>
                                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--p-soft)' }}>{vals.p?.typeName}</div>
                                </div>
                                <button type="button" className="btn btn-night btn-small" onClick={vals.closeSheet}>
                                  {'Back to the room'}
                                </button>
                              </div>
                              <h2 data-sheet="" tabIndex="-1" style={{ fontSize: '23px', fontWeight: '650', lineHeight: '1.28' }}>
                                {vals.p?.prompt}
                              </h2>
                              {vals.p?.dose ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        background: '#061110',
                                        border: '2px solid var(--p-line)',
                                        borderRadius: '12px',
                                        padding: '4px 18px',
                                      }}
                                    >
                                      <label className="sr" htmlFor={vals.ids?.num}>
                                        {'Your answer in '}
                                        {vals.p?.unit}
                                      </label>
                                      <input
                                        id={vals.ids?.num}
                                        inputMode="decimal"
                                        autoComplete="off"
                                        disabled={vals.p?.over}
                                        value={vals.p?.num}
                                        onChange={vals.p?.setNum}
                                        onKeyDown={vals.p?.enter}
                                        style={{
                                          flex: '1',
                                          minWidth: '0',
                                          background: 'none',
                                          border: '0',
                                          color: 'var(--glow)',
                                          fontFamily: 'var(--font-label)',
                                          fontSize: '38px',
                                          minHeight: '62px',
                                          textAlign: 'right',
                                        }}
                                      />
                                      <span style={{ fontFamily: 'var(--font-label)', fontSize: '24px', color: 'var(--glow)' }}>
                                        {vals.p?.unit}
                                      </span>
                                    </div>
                                    {vals.p?.playing ? (
                                      <>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
                                          {(vals.p?.keys ?? []).map((k, i1) => (
                                            <React.Fragment key={i1}>
                                              <button type="button" className="key" aria-label={k?.aria} onClick={k?.press}>
                                                {k?.t}
                                              </button>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}
                                  </div>
                                </>
                              ) : null}
                              {vals.p?.order ? (
                                <>
                                  <div>
                                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--p-soft)', marginBottom: '10px' }}>
                                      {'Drag by the dots, or use the arrows.'}
                                    </p>
                                    <ol style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                      {(vals.p?.rows ?? []).map((r, i1) => (
                                        <React.Fragment key={i1}>
                                          <li
                                            className="opt"
                                            style={{ cursor: 'default', padding: '6px 8px 6px 14px', gap: '8px', borderStyle: r?.edge }}
                                          >
                                            <span className="label" style={{ fontSize: '18px', width: '20px' }}>
                                              {r?.n}
                                            </span>
                                            <span style={{ flex: '1', fontWeight: '650' }}>{r?.t}</span>
                                            <button
                                              type="button"
                                              className="mini"
                                              aria-label={r?.upLabel}
                                              disabled={r?.noUp}
                                              onClick={r?.up}
                                            >
                                              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                                                <path
                                                  d="M8 14V3M3 8l5-5 5 5"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  strokeWidth="2.2"
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                />
                                              </svg>
                                            </button>
                                            <button
                                              type="button"
                                              className="mini"
                                              aria-label={r?.downLabel}
                                              disabled={r?.noDown}
                                              onClick={r?.down}
                                            >
                                              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                                                <path
                                                  d="M8 2v11M3 8l5 5 5-5"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  strokeWidth="2.2"
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                />
                                              </svg>
                                            </button>
                                            <span
                                              aria-hidden="true"
                                              onPointerDown={r?.grab}
                                              onPointerMove={r?.drag}
                                              onPointerUp={r?.release}
                                              onPointerCancel={r?.release}
                                              style={{
                                                width: '36px',
                                                height: '44px',
                                                display: 'grid',
                                                placeItems: 'center',
                                                cursor: 'grab',
                                                touchAction: 'none',
                                              }}
                                            >
                                              <svg width="14" height="22" viewBox="0 0 14 22">
                                                <g fill="currentColor">
                                                  <circle cx="3" cy="3" r="2" />
                                                  <circle cx="11" cy="3" r="2" />
                                                  <circle cx="3" cy="11" r="2" />
                                                  <circle cx="11" cy="11" r="2" />
                                                  <circle cx="3" cy="19" r="2" />
                                                  <circle cx="11" cy="19" r="2" />
                                                </g>
                                              </svg>
                                            </span>
                                          </li>
                                        </React.Fragment>
                                      ))}
                                    </ol>
                                  </div>
                                </>
                              ) : null}
                              {vals.p?.pairs ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--p-soft)' }}>{vals.p?.pairTip}</p>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                      {(vals.p?.lefts ?? []).map((l, i1) => (
                                        <React.Fragment key={i1}>
                                          <button
                                            type="button"
                                            className="opt"
                                            aria-pressed={l?.on}
                                            disabled={vals.p?.over}
                                            onClick={l?.pick}
                                          >
                                            <span style={{ flex: '1', fontWeight: '650' }}>{l?.t}</span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-label)',
                                                fontSize: '15px',
                                                color: l?.color,
                                                textAlign: 'right',
                                              }}
                                            >
                                              {l?.m}
                                            </span>
                                          </button>
                                        </React.Fragment>
                                      ))}
                                    </div>
                                    {vals.p?.playing ? (
                                      <>
                                        <div
                                          role="group"
                                          aria-label="Ranges to place"
                                          style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                                        >
                                          {(vals.p?.rights ?? []).map((g, i1) => (
                                            <React.Fragment key={i1}>
                                              <button
                                                type="button"
                                                className="btn btn-night"
                                                style={{
                                                  fontFamily: 'var(--font-label)',
                                                  fontSize: '15px',
                                                  fontWeight: '500',
                                                  borderStyle: 'dashed',
                                                  opacity: g?.op,
                                                }}
                                                aria-label={g?.aria}
                                                onClick={g?.pick}
                                              >
                                                {g?.t}
                                              </button>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}
                                  </div>
                                </>
                              ) : null}
                              {vals.p?.choice ? (
                                <>
                                  <fieldset
                                    style={{ border: '0', margin: '0', padding: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}
                                  >
                                    <legend
                                      style={{ padding: '0', marginBottom: '10px', fontSize: 'var(--text-sm)', color: 'var(--p-soft)' }}
                                    >
                                      {vals.p?.choiceTip}
                                    </legend>
                                    {(vals.p?.opts ?? []).map((o, i1) => (
                                      <React.Fragment key={i1}>
                                        <label className="opt">
                                          <input
                                            type={vals.p?.input}
                                            name={vals.ids?.opt}
                                            checked={o?.on}
                                            disabled={vals.p?.over}
                                            onChange={o?.pick}
                                          />
                                          <span style={{ flex: '1', fontWeight: '650' }}>{o?.t}</span>
                                          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--p-soft)' }}>{o?.side}</span>
                                        </label>
                                      </React.Fragment>
                                    ))}
                                  </fieldset>
                                </>
                              ) : null}
                              {vals.p?.showHint ? (
                                <>
                                  <p
                                    style={{
                                      background: 'var(--p-fb)',
                                      border: '1.5px dashed var(--p-line)',
                                      borderRadius: '12px',
                                      padding: '12px 14px',
                                      display: 'flex',
                                      gap: '10px',
                                    }}
                                  >
                                    <svg width="20" height="26" viewBox="0 0 20 26" aria-hidden="true">
                                      <path
                                        d="M10 2a7 7 0 0 1 4 12.7V18H6v-3.300A7 7 0 0 1 10 2zM7 22h6"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.200"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                    <span>
                                      <strong>{'Hint.'}</strong> {vals.p?.hint}
                                    </span>
                                  </p>
                                </>
                              ) : null}
                              <div role="status">
                                {vals.p?.fb ? (
                                  <>
                                    <div
                                      className={vals.p?.fbCls}
                                      style={{
                                        background: 'var(--p-fb)',
                                        border: `2.5px solid ${vals.p?.fbColor}`,
                                        borderRadius: '14px',
                                        padding: '14px 16px',
                                        display: 'flex',
                                        gap: '12px',
                                      }}
                                    >
                                      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" style={{ color: vals.p?.fbColor }}>
                                        <circle cx="14" cy="14" r="12.500" fill="none" stroke="currentColor" strokeWidth="2.500" />
                                        <path
                                          d={vals.p?.fbIcon}
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="3"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                      <div style={{ flex: '1' }}>
                                        <div
                                          style={{
                                            fontFamily: 'var(--font-display)',
                                            fontWeight: '750',
                                            fontSize: '20px',
                                            color: vals.p?.fbColor,
                                          }}
                                        >
                                          {vals.p?.fbTitle}
                                        </div>
                                        <p>{vals.p?.fbText}</p>
                                      </div>
                                      {vals.p?.gotDigit ? (
                                        <>
                                          <div style={{ textAlign: 'center', fontSize: 'var(--text-xs)' }}>
                                            <span className="digit" data-on="true" style={{ margin: '0 auto 4px' }}>
                                              {vals.p?.gotDigit}
                                            </span>
                                            {'Code piece'}
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}
                              </div>
                              {vals.p?.playing ? (
                                <>
                                  <div style={{ display: 'flex', gap: '10px' }}>
                                    <button
                                      type="button"
                                      className="btn btn-night"
                                      style={{ minHeight: '54px' }}
                                      disabled={vals.p?.noHint}
                                      onClick={vals.p?.useHint}
                                    >
                                      {vals.p?.hintLabel}
                                    </button>
                                    <button type="button" className="btn btn-lamp" style={{ flex: '1' }} onClick={vals.p?.check}>
                                      {'Check my answer'}
                                    </button>
                                  </div>
                                </>
                              ) : null}
                              {vals.p?.over ? (
                                <>
                                  <button type="button" className="btn btn-lamp" onClick={vals.closeSheet}>
                                    {vals.p?.nextLabel}
                                  </button>
                                </>
                              ) : null}
                            </section>
                          </div>
                        </>
                      ) : null}
                      {vals.sheetDoor ? (
                        <>
                          <div className="n-sheetwrap" onKeyDown={vals.escSheet}>
                            <section role="dialog" aria-label="Exit door" className="n-sheet skin-device">
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                                <h2 data-sheet="" tabIndex="-1" style={{ fontSize: '24px' }}>
                                  {vals.doorTitle}
                                </h2>
                                <button type="button" className="btn btn-night btn-small" onClick={vals.closeSheet}>
                                  {'Back to the room'}
                                </button>
                              </div>
                              <p style={{ color: 'var(--p-soft)' }}>{vals.doorNote}</p>
                              <div role="img" aria-label={vals.codeAria} style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                {(vals.digits ?? []).map((d, i1) => (
                                  <React.Fragment key={i1}>
                                    <span className="digit" data-on={d?.on}>
                                      {d?.v}
                                    </span>
                                  </React.Fragment>
                                ))}
                              </div>
                              {vals.ready ? (
                                <>
                                  <form onSubmit={vals.tryDoor} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <label htmlFor={vals.ids?.door} style={{ fontWeight: '650' }}>
                                      {'Type the exit code'}
                                    </label>
                                    <input
                                      className="input"
                                      id={vals.ids?.door}
                                      inputMode="numeric"
                                      autoComplete="off"
                                      value={vals.doorCode}
                                      onChange={vals.setDoor}
                                      aria-invalid={vals.doorBad}
                                      style={{
                                        fontFamily: 'var(--font-label)',
                                        fontSize: '34px',
                                        letterSpacing: '.3em',
                                        minHeight: '68px',
                                        textAlign: 'center',
                                        color: 'var(--glow)',
                                      }}
                                    />
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
                                      {(vals.doorKeys ?? []).map((k, i1) => (
                                        <React.Fragment key={i1}>
                                          <button
                                            type="button"
                                            className="key"
                                            aria-label={k?.aria}
                                            style={{ visibility: k?.vis }}
                                            onClick={k?.press}
                                          >
                                            {k?.t}
                                          </button>
                                        </React.Fragment>
                                      ))}
                                    </div>
                                    <div role="status">
                                      {vals.doorBad ? (
                                        <>
                                          <p className="err">
                                            {"That code didn't open the door. Copy the numbers above from left to right."}
                                          </p>
                                        </>
                                      ) : null}
                                    </div>
                                    <button type="submit" className="btn btn-lamp">
                                      {'Unlock the door'}
                                    </button>
                                  </form>
                                </>
                              ) : null}
                            </section>
                          </div>
                        </>
                      ) : null}
                      {vals.sheetMenu ? (
                        <>
                          <div className="n-sheetwrap" onKeyDown={vals.escSheet}>
                            <section role="dialog" aria-label="Game menu" className="n-sheet skin-device">
                              <h2 data-sheet="" tabIndex="-1" style={{ fontSize: '26px' }}>
                                {'Game menu'}
                              </h2>
                              <p style={{ color: 'var(--p-soft)' }}>{'The clock keeps running while this is open.'}</p>
                              <div>
                                <label className="switch" htmlFor={vals.ids?.snd1}>
                                  <input
                                    id={vals.ids?.snd1}
                                    type="checkbox"
                                    role="switch"
                                    checked={vals.sound}
                                    onChange={vals.toggleSound}
                                  />
                                  <span>
                                    <strong>{'Sound effects'}</strong>
                                    <span className="help" style={{ display: 'block' }}>
                                      {'Off until you turn it on.'}
                                    </span>
                                  </span>
                                </label>
                                <label className="switch" htmlFor={vals.ids?.snd2}>
                                  <input id={vals.ids?.snd2} type="checkbox" role="switch" checked={vals.ambOn} onChange={vals.toggleAmb} />
                                  <span>
                                    <strong>{'Background sound'}</strong>
                                    <span className="help" style={{ display: 'block' }}>
                                      {'Plays only while sound is on.'}
                                    </span>
                                  </span>
                                </label>
                                <label className="switch" htmlFor={vals.ids?.mov}>
                                  <input
                                    id={vals.ids?.mov}
                                    type="checkbox"
                                    role="switch"
                                    checked={vals.motionOn}
                                    onChange={vals.toggleMotion}
                                  />
                                  <span>
                                    <strong>{'Room animation'}</strong>
                                    <span className="help" style={{ display: 'block' }}>
                                      {'Turn it off for a still room.'}
                                    </span>
                                  </span>
                                </label>
                              </div>
                              <button type="button" className="btn btn-lamp" onClick={vals.closeSheet}>
                                {'Keep playing'}
                              </button>
                              <button type="button" className="btn btn-night" onClick={vals.to?.landing}>
                                {'Leave the room'}
                              </button>
                              <button type="button" className="btn btn-night" onClick={vals.solveAll}>
                                {'Prototype only: solve every puzzle'}
                              </button>
                              <button type="button" className="btn btn-night" onClick={vals.runOut}>
                                {'Prototype only: run out the clock'}
                              </button>
                            </section>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.end ? (
                <>
                  <main className="n-land">
                    <div className="n-cover" style={{ height: '31%', minHeight: '190px' }}>
                      {vals.narrow ? (
                        <>
                          <Scene
                            h={'100%'}
                            theme={vals.theme}
                            accent={vals.accent}
                            cover={'door'}
                            open={vals.won}
                            lit={vals.endLit}
                            motion={vals.motion}
                          />
                        </>
                      ) : null}
                      {vals.wide ? (
                        <>
                          <SceneDesk
                            h={'100%'}
                            theme={vals.theme}
                            accent={vals.accent}
                            cover={'door'}
                            open={vals.won}
                            lit={vals.endLit}
                            motion={vals.motion}
                          />
                        </>
                      ) : null}
                    </div>
                    <div className="n-scroll">
                      <div className="n-page" style={{ justifyContent: 'flex-start' }}>
                        <div>
                          <h1 data-focus="" tabIndex="-1" style={{ fontSize: '38px', fontWeight: '750' }}>
                            {vals.endTitle}
                          </h1>
                          <p style={{ color: 'var(--night-ink-soft)', marginTop: '8px' }}>{vals.endNote}</p>
                        </div>
                        <dl style={{ margin: '0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                          <div style={{ background: 'var(--night-panel)', borderRadius: '14px', padding: '14px 16px' }}>
                            <dt style={{ fontSize: 'var(--text-sm)', color: 'var(--night-ink-soft)' }}>{vals.scoreLabel}</dt>
                            <dd style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontWeight: '750', fontSize: '27px' }}>
                              {vals.scoreText}
                            </dd>
                          </div>
                          <div style={{ background: 'var(--night-panel)', borderRadius: '14px', padding: '14px 16px' }}>
                            <dt style={{ fontSize: 'var(--text-sm)', color: 'var(--night-ink-soft)' }}>{'Time'}</dt>
                            <dd style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontWeight: '750', fontSize: '27px' }}>
                              {vals.timeUsed}
                            </dd>
                          </div>
                        </dl>
                        {vals.lost ? (
                          <>
                            <button type="button" className="btn btn-lamp" onClick={vals.again}>
                              {'Try the room again'}
                            </button>
                          </>
                        ) : null}
                        {vals.hasMissed ? (
                          <>
                            <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                              <h2 style={{ fontSize: '22px' }}>{vals.reviewTitle}</h2>
                              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {(vals.missed ?? []).map((m, i1) => (
                                  <React.Fragment key={i1}>
                                    <li
                                      className="skin-paper"
                                      style={{
                                        background: 'var(--sheet)',
                                        color: 'var(--sheet-ink)',
                                        borderRadius: '12px',
                                        padding: '16px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px',
                                      }}
                                    >
                                      <strong>{m?.prompt}</strong>
                                      <p>
                                        <span style={{ fontWeight: '650', color: 'var(--ok)' }}>{'Answer: '}</span>
                                        {m?.answer}
                                      </p>
                                      <p>{m?.expl}</p>
                                    </li>
                                  </React.Fragment>
                                ))}
                              </ul>
                            </section>
                          </>
                        ) : null}
                        {vals.noMissed ? (
                          <>
                            <p>{'You got every question right the first time. Nothing to review.'}</p>
                          </>
                        ) : null}
                        {vals.won ? (
                          <>
                            <button type="button" className="btn btn-lamp" onClick={vals.again}>
                              {'Play the room again'}
                            </button>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </main>
                </>
              ) : null}
              {vals.is?.sounds ? (
                <>
                  <main className="n-scroll" style={{ padding: '36px 40px', gap: '22px' }}>
                    <div>
                      <h1 data-focus="" tabIndex="-1" style={{ fontSize: '34px', fontWeight: '750' }}>
                        {'Hear every room'}
                      </h1>
                      <p style={{ color: 'var(--night-ink-soft)', marginTop: '6px' }}>{'Press a button to play its sound.'}</p>
                    </div>
                    <div className="sounds">
                      <span />
                      <h2 style={{ fontSize: '20px' }}>{'Simulation lab'}</h2>
                      <h2 style={{ fontSize: '20px' }}>{'Hospital pharmacy'}</h2>
                      <h2 style={{ fontSize: '20px' }}>{'Haunted hospital'}</h2>
                    </div>
                    {(vals.board ?? []).map((r, i1) => (
                      <React.Fragment key={i1}>
                        <div className="sounds" role="group" aria-label={r?.name}>
                          <strong>{r?.name}</strong>
                          {(r?.cells ?? []).map((c, i2) => (
                            <React.Fragment key={i2}>
                              <button type="button" className="btn btn-night btn-small" aria-pressed={c?.on} onClick={c?.play}>
                                <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
                                  <path d={c?.icon} fill="currentColor" />
                                </svg>
                                {c?.label}
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                      </React.Fragment>
                    ))}
                    <div className="sounds">
                      <strong>{'In every room'}</strong>
                      <div style={{ gridColumn: '2 / 5', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {(vals.shared ?? []).map((c, i1) => (
                          <React.Fragment key={i1}>
                            <button type="button" className="btn btn-night btn-small" style={{ width: 'auto' }} onClick={c?.play}>
                              {c?.label}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </main>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </>
    );
  }
}
