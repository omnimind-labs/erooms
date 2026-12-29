/* Imported from the eRooms design (Main.dc.html) by tools/dc-to-jsx.mjs, then changed by hand:
   the previews are the three-view rooms, a syllabus can be split into rooms, and there can be
   several drafts. The import tool leaves this file alone unless it is run with --professor. */
import React from 'react';
import Scene from './Scene.jsx';
import RoomPreview from '../RoomPreview.jsx';
import SplitRooms from '../SplitRooms.jsx';
import { readSyllabus, plan } from '../lib/syllabus.js';
import { CASE, CASE_QS } from '../cases.js';
import { roomSet } from '../rooms.js';

const TICK = 'M2 6.5l2.6 2.7L10 3',
  FLAG = 'M3 11V1.5h6.5L7.5 4l2 2.5H3',
  WARN = 'M6 1.5v5.5M6 10.2v.2';
const TYPES = {
  dose: 'Dose lock',
  order: 'Put it in order',
  pairs: 'Match the pairs',
  select: 'Select all that apply',
  mc: 'Multiple choice clue',
};
const QR =
  'M0 0h7v1h-7zM9 0h2v1h-2zM12 0h1v1h-1zM14 0h1v1h-1zM16 0h5v1h-5zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM13 1h1v1h-1zM15 1h1v1h-1zM18 1h3v1h-3zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM14 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h2v1h-2zM13 3h1v1h-1zM15 3h2v1h-2zM18 3h2v1h-2zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM13 4h3v1h-3zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h4v1h-4zM14 5h2v1h-2zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM9 7h2v1h-2zM16 7h2v1h-2zM19 7h2v1h-2zM0 8h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM16 8h5v1h-5zM24 8h1v1h-1zM27 8h1v1h-1zM2 9h1v1h-1zM4 9h2v1h-2zM7 9h1v1h-1zM10 9h1v1h-1zM12 9h2v1h-2zM16 9h1v1h-1zM20 9h3v1h-3zM25 9h1v1h-1zM28 9h1v1h-1zM0 10h1v1h-1zM2 10h6v1h-6zM9 10h2v1h-2zM14 10h1v1h-1zM17 10h1v1h-1zM20 10h2v1h-2zM23 10h1v1h-1zM26 10h3v1h-3zM4 11h1v1h-1zM8 11h2v1h-2zM13 11h3v1h-3zM17 11h3v1h-3zM24 11h1v1h-1zM27 11h1v1h-1zM0 12h1v1h-1zM2 12h1v1h-1zM6 12h2v1h-2zM12 12h1v1h-1zM14 12h4v1h-4zM21 12h2v1h-2zM25 12h1v1h-1zM27 12h2v1h-2zM3 13h3v1h-3zM9 13h1v1h-1zM11 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM20 13h1v1h-1zM22 13h1v1h-1zM25 13h1v1h-1zM28 13h1v1h-1zM1 14h3v1h-3zM5 14h2v1h-2zM8 14h1v1h-1zM11 14h3v1h-3zM16 14h2v1h-2zM22 14h2v1h-2zM25 14h1v1h-1zM27 14h2v1h-2zM3 15h3v1h-3zM7 15h1v1h-1zM9 15h1v1h-1zM12 15h1v1h-1zM15 15h1v1h-1zM17 15h1v1h-1zM19 15h2v1h-2zM22 15h1v1h-1zM24 15h2v1h-2zM27 15h1v1h-1zM0 16h2v1h-2zM3 16h1v1h-1zM6 16h4v1h-4zM11 16h1v1h-1zM15 16h3v1h-3zM19 16h2v1h-2zM22 16h1v1h-1zM25 16h1v1h-1zM27 16h2v1h-2zM2 17h1v1h-1zM4 17h1v1h-1zM9 17h2v1h-2zM12 17h2v1h-2zM16 17h1v1h-1zM20 17h3v1h-3zM25 17h2v1h-2zM28 17h1v1h-1zM0 18h1v1h-1zM3 18h1v1h-1zM5 18h2v1h-2zM9 18h1v1h-1zM14 18h1v1h-1zM18 18h1v1h-1zM21 18h1v1h-1zM27 18h2v1h-2zM1 19h1v1h-1zM3 19h3v1h-3zM7 19h3v1h-3zM12 19h3v1h-3zM17 19h3v1h-3zM21 19h3v1h-3zM25 19h1v1h-1zM27 19h1v1h-1zM0 20h1v1h-1zM3 20h4v1h-4zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM14 20h1v1h-1zM17 20h1v1h-1zM20 20h5v1h-5zM8 21h2v1h-2zM11 21h2v1h-2zM14 21h1v1h-1zM16 21h2v1h-2zM19 21h2v1h-2zM24 21h1v1h-1zM26 21h3v1h-3zM0 22h7v1h-7zM13 22h1v1h-1zM17 22h1v1h-1zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h2v1h-2zM27 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h2v1h-2zM15 23h4v1h-4zM20 23h1v1h-1zM24 23h2v1h-2zM27 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM15 24h3v1h-3zM20 24h5v1h-5zM27 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM11 25h3v1h-3zM19 25h1v1h-1zM24 25h1v1h-1zM26 25h3v1h-3zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h7v1h-7zM16 26h1v1h-1zM18 26h1v1h-1zM23 26h3v1h-3zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM12 27h6v1h-6zM20 27h1v1h-1zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM10 28h1v1h-1zM14 28h1v1h-1zM17 28h1v1h-1zM19 28h6v1h-6zM27 28h2v1h-2z';
const THEMES = {
  simlab: [
    'Simulation lab',
    'Night Shift: Locked in the Sim Lab',
    'It\u2019s 11 p.m. You stayed late to practice, and the sim lab door just locked behind you. Somewhere in this room are the pieces of tonight\u2019s exit code. Solve what you find, collect every number, and let yourself out.',
  ],
  pharmacy: [
    'Hospital pharmacy',
    'Night Shift: Locked in the Pharmacy',
    'It\u2019s 11 p.m. in the hospital pharmacy, and the security gate just rolled shut behind you. Somewhere on these shelves are the pieces of tonight\u2019s exit code. Solve what you find, collect every number, and let yourself out.',
  ],
  haunted: [
    'Haunted hospital',
    'Night Shift: Locked in the Haunted Ward',
    'It\u2019s midnight in the old wing, and the night staff never really left. The door creaked shut, the candles lit themselves, and a very polite ghost would like some help. Solve what you find, collect every number, and let yourself out before sunrise.',
  ],
};
const QS = () => [
  {
    id: 'q1',
    type: 'dose',
    status: 'ok',
    prompt: 'Ordered: amoxicillin 500 mg by mouth. Available: 250 mg per 5 mL. How many mL do you give?',
    items: [
      { a: '10', b: 'mL' },
      { a: '5', why: '5 mL holds 250 mg, which is only half of the order.' },
      { a: '2', why: '2 is how many times 250 mg goes into 500 mg. Each of those is 5 mL, so multiply by 5.' },
    ],
    expl: '500 mg divided by 250 mg is 2. Then 2 times 5 mL is 10 mL.',
    hint: 'First work out how many times 250 goes into 500.',
    topic: 'Dosage calculation',
    diff: 'Medium',
    file: 'Unit 3 quiz.pdf',
    page: 1,
    passage: 'Ordered: amoxicillin 500 mg by mouth. Available: 250 mg per 5 mL.',
  },
  {
    id: 'q2',
    type: 'order',
    status: 'ok',
    prompt: 'Put on PPE in the right sequence.',
    items: [
      { a: 'Gown', why: 'The gown goes on first, so the gloves can go over its cuffs later.' },
      { a: 'Mask or respirator', why: 'The mask goes on after the gown and before the eye protection, which sits over it.' },
      { a: 'Goggles or face shield', why: 'Eye protection goes on over the mask, while your hands are still free to adjust it.' },
      { a: 'Gloves', why: 'Gloves go on last, so they cover the cuffs of the gown.' },
    ],
    expl: 'The sequence is gown, mask or respirator, goggles or face shield, then gloves.',
    hint: 'The gown is the first step.',
    topic: 'PPE',
    diff: 'Easier',
    file: 'Fundamentals syllabus.docx',
    page: 4,
    passage: 'Gown, mask or respirator, goggles or face shield, gloves.',
  },
  {
    id: 'q3',
    type: 'pairs',
    status: 'check',
    prompt: 'Match each lab to its typical adult reference range.',
    items: [
      {
        a: 'Sodium',
        b: '135 to 145 mEq/L',
        why: 'Most of the body\u2019s sodium is outside the cells, so its blood level is the high one.',
      },
      { a: 'Potassium', b: '3.5 to 5.0 mEq/L', why: 'Most potassium stays inside the cells, so its blood level is a small number.' },
      {
        a: 'Fasting glucose',
        b: '70 to 99 mg/dL',
        why: 'Glucose is measured by weight, in mg/dL. The other two are electrolytes, in mEq/L.',
      },
    ],
    expl: 'Sodium is 135 to 145 mEq/L, potassium is 3.5 to 5.0 mEq/L, and fasting glucose is 70 to 99 mg/dL.',
    hint: 'Check the units. Only one of these labs uses mg/dL.',
    topic: 'Lab values',
    diff: 'Medium',
    file: 'Fundamentals syllabus.docx',
    page: 7,
    passage: 'Sodium: 135 to 145 mEq/L. Potassium: 3.5 to 5.0 mEq/L. Fasting glucose: 70 to 99 mg/dL.',
  },
  {
    id: 'q4',
    type: 'select',
    status: 'check',
    prompt: 'Which of these call for contact precautions?',
    items: [
      { a: 'C. difficile infection', ok: true },
      { a: 'MRSA wound infection', ok: true },
      {
        a: 'Pulmonary tuberculosis',
        why: 'Tuberculosis spreads in tiny particles that stay in the air. It calls for airborne precautions.',
      },
      { a: 'Influenza', why: 'Influenza spreads in droplets from coughs and sneezes. It calls for droplet precautions.' },
    ],
    expl: 'C. difficile infection and MRSA wound infection call for contact precautions. Pulmonary tuberculosis is airborne and influenza is droplet.',
    hint: 'Two of these four belong together.',
    topic: 'Infection control',
    diff: 'Harder',
    file: 'Unit 3 quiz.pdf',
    page: 2,
    passage: 'Contact precautions: C. difficile infection, MRSA wound infection.',
  },
  {
    id: 'q5',
    type: 'mc',
    status: 'check',
    prompt: 'Which PPE item goes on last?',
    items: [
      { a: 'Gown', why: 'The gown goes on first.' },
      { a: 'Mask', why: 'The mask goes on second, after the gown.' },
      { a: 'Goggles', why: 'Goggles go on after the mask, but the gloves still come after them.' },
      { a: 'Gloves', ok: true },
    ],
    expl: 'Gloves go on last, after the gown, mask, and goggles.',
    hint: 'Think back to putting on PPE in order. What was the final step?',
    topic: 'PPE',
    diff: 'Easier',
    file: 'Fundamentals syllabus.docx',
    page: 4,
    passage: 'Gown, mask or respirator, goggles or face shield, gloves.',
  },
  {
    id: 'q6',
    type: 'mc',
    status: 'flag',
    prompt: '[Placeholder question. Replace with your own.]',
    items: [{ a: '[Correct answer]', ok: true }, { a: '[Wrong answer]' }, { a: '[Wrong answer]' }],
    expl: '[Placeholder explanation]',
    hint: '[Placeholder hint]',
    topic: '[Topic]',
    diff: 'Medium',
  },
];
/* Stands in for a real syllabus when the prototype's sample files are used. */
const SAMPLE_PLAN = () =>
  plan(
    [
      ['Infection control', ['Hand hygiene', 'PPE', 'Isolation precautions']],
      ['Medication safety', ['Dosage calculation', 'Safe administration']],
      ['Lab values', ['Electrolytes', 'Blood glucose']],
      ['Midterm review', []],
    ].map(([title, topics], i) => ({ label: 'Week', n: i + 1, title, topics })),
  );
const ALT = {
  q1: 'An order reads: amoxicillin 500 mg by mouth. The bottle is labeled 250 mg per 5 mL. How many mL will you give?',
  q2: 'Arrange these PPE items in the order you put them on.',
  q3: 'Pair each lab with its typical adult reference range.',
  q4: 'Choose every condition below that calls for contact precautions.',
  q5: 'You are putting on PPE. Which item is the final one?',
  q6: '[Placeholder question, second AI version. Replace with your own.]',
};
/* A number a student can type on every room's keypad. Fractions, commas, minus signs and words are not. */
const isDose = (v) => /^(\d+\.?\d*|\.\d+)$/.test(String(v || '').trim()) && String(v).trim().length <= 7;
/* A question nobody has written yet. It never goes into a room. */
const HOLE = /^\s*\[(placeholder|correct answer|wrong answer|topic)/i;
const unwritten = (q) => HOLE.test(q.prompt) || q.items.some((x) => HOLE.test(x.a)) || HOLE.test(q.expl || '') || HOLE.test(q.hint || '');
const copy = (x) => JSON.parse(JSON.stringify(x));
const FRESH = () => ({
  title: 'Night Shift: Locked in the Sim Lab',
  story:
    'It\u2019s 11 p.m. You stayed late to practice, and the sim lab door just locked behind you. Somewhere in this room are the pieces of tonight\u2019s exit code. Solve what you find, collect every number, and let yourself out.',
  theme: 'simlab',
  accent: '',
  cover: 'room',
  coverImg: '',
  count: 5,
  mins: 20,
  hints: 3,
  tries: 3,
  level: 'Mixed',
  explain: 'each',
  extra: true,
  types: { dose: true, order: true, pairs: true, select: true, mc: true },
});
export default class ProfessorApp extends React.Component {
  constructor(props) {
    super(props);
    const start = (props && props.start) || 'signin',
      [scr, tab] = start.split(':');
    this.state = {
      scr,
      tab: tab && tab !== 'edit' ? tab : 'questions',
      qs: QS(),
      sel: 'q3',
      flt: 'all',
      draft: null,
      editErr: '',
      pv: null,
      room: FRESH(),
      files:
        scr === 'add'
          ? [
              { name: 'Fundamentals syllabus.docx', pct: 100, kind: 'overview' },
              { name: 'Unit 3 quiz.pdf', pct: 64, kind: 'quiz' },
              { name: 'Week 3 slides.pptx', bad: 'type' },
              { name: 'Old handout scan.pdf', bad: 'read' },
            ]
          : [],
      noPatient: false,
      stage: 2,
      live: scr === 'results' ? 'live' : scr === 'share' ? 'live' : 'draft',
      dlg: null,
      ack: false,
      toast: '',
      undoTo: null,
      copied: false,
      opens: '2027-01-11T08:00',
      closes: '2027-01-18T23:59',
    };
    this.state.mine = []; // the other rooms: { id, room, qs, live }
    this.state.active = 'first'; // the one open in qs, room and live
    this.draftWas = '';
    this.state.split = scr === 'split' ? { ...SAMPLE_PLAN(), by: 'week', file: 'Fundamentals syllabus.docx' } : null;
    if (tab === 'edit') this.state.draft = copy(this.state.qs[2]);
    this.root = null;
    this.rootRef = (el) => {
      this.root = el;
    };
  }
  componentWillUnmount() {
    clearInterval(this.t);
    clearInterval(this.u);
    window.removeEventListener('beforeunload', this.warn);
  }
  componentDidMount() {
    this.was = this.state;
    /* Nothing is saved yet, so ask before a refresh throws the work away. */
    this.warn = (e) => {
      if (this.touched || (this.state.draft && JSON.stringify(this.state.draft) !== this.draftWas)) e.preventDefault();
    };
    window.addEventListener('beforeunload', this.warn);
  }
  componentDidUpdate() {
    const ps = this.was || this.state;
    this.was = this.state;
    if (!this.root) return;
    if (ps.scr !== this.state.scr) {
      const h = this.root.querySelector('[data-focus]');
      if (h) {
        h.focus({ preventScroll: true });
        try {
          window.scrollTo(0, 0);
        } catch (e) {}
      }
    }
    if (!ps.dlg && this.state.dlg) {
      this.back = document.activeElement;
      const d = this.root.querySelector('[data-dlg]');
      if (d) d.focus();
    }
    if (ps.dlg && !this.state.dlg && this.back && this.back.isConnected) this.back.focus();
  }
  go(scr) {
    if (!this.canLeave()) return;
    this.setState({ scr, dlg: null, toast: '', res: null, draft: null, editErr: '' });
  }
  patch(p) {
    this.touched = true;
    this.setState((s) => ({ room: { ...s.room, ...p } }));
  }
  say(toast, undoTo) {
    this.setState({ toast, undoTo: undoTo || null });
  }
  /* list holds File objects, or only names for the prototype's sample files. */
  addFiles(list) {
    const f = list.map((x) => {
      const name = x.name || x,
        real = typeof x !== 'string';
      const ok = /\.(pdf|docx?)$/i.test(name) && !(real && /\.doc$/i.test(name));
      const key = 'f' + (this.fileNo = (this.fileNo || 0) + 1);
      const kind = /quiz|test|exam/i.test(name) ? 'quiz' : 'overview';
      if (real && ok) this.read(key, x);
      return {
        key,
        name,
        pct: 0,
        kind,
        bad: ok ? '' : 'type',
        reading: real && ok,
        plan: !real && kind === 'overview' ? SAMPLE_PLAN() : null,
      };
    });
    this.setState((s) => ({ files: [...s.files, ...f] }));
    clearInterval(this.u);
    this.u = setInterval(
      () =>
        this.setState((s) => {
          const files = s.files.map((x) => (x.bad || x.pct >= 100 ? x : { ...x, pct: Math.min(x.reading ? 86 : 100, x.pct + 14) }));
          if (files.every((x) => x.bad || x.pct >= 100)) clearInterval(this.u);
          return { files };
        }),
      260,
    );
  }
  read(key, file) {
    const done = (p) => this.setState((s) => ({ files: s.files.map((x) => (x.key === key ? { ...x, reading: false, ...p } : x)) }));
    readSyllabus(file).then(
      (found) => done({ plan: found }),
      () => done({ bad: 'read' }),
    );
  }
  /* A syllabus with weeks in it goes to the split screen first. */
  build() {
    const f = this.state.files.find((x) => !x.bad && x.kind === 'overview' && x.plan);
    if (!f) return this.startGen();
    this.setState({ scr: 'split', split: { ...f.plan, by: 'week', file: f.name } });
  }
  allRooms(s) {
    const open = { id: s.active, room: s.room, qs: s.qs, live: s.live };
    return s.mine.some((m) => m.id === s.active) ? s.mine.map((m) => (m.id === s.active ? open : m)) : [...s.mine, open];
  }
  openRoom(id, scr) {
    this.setState((s) => {
      const all = this.allRooms(s),
        m = all.find((x) => x.id === id),
        first = m.qs.find((x) => x.status !== 'ok') || m.qs[0] || {};
      return {
        mine: all,
        active: id,
        room: m.room,
        qs: m.qs,
        live: m.live,
        sel: first.id,
        draft: null,
        pv: null,
        tab: 'questions',
        scr,
        dlg: null,
        toast: '',
        undoTo: null,
        res: null,
      };
    });
  }
  makeRooms() {
    this.setState((s) => {
      const list = (s.split.by === 'week' ? s.split.weeks : s.split.topics).filter((x) => x.on),
        ids = Object.keys(THEMES),
        stamp = Date.now();
      const made = list.map((x, i) => {
        const theme = ids[i % ids.length];
        return {
          id: 'r' + stamp + i,
          live: 'draft',
          qs: this.samples(),
          room: { ...FRESH(), title: x.name, theme, story: THEMES[theme][2], sample: true },
        };
      });
      return {
        mine: [...made, ...this.allRooms(s)],
        scr: 'rooms',
        split: null,
        files: [],
        toast: made.length + (made.length === 1 ? ' room is' : ' rooms are') + ' ready for you to work on.',
        undoTo: null,
      };
    });
  }
  startGen() {
    clearInterval(this.t);
    const id = 'r' + Date.now();
    this.setState((s) => ({
      ...this.addRoom(s, { id, live: 'building', qs: this.samples(), room: { ...FRESH(), sample: true } }),
      scr: 'generating',
      stage: 0,
      split: null,
      files: [],
    }));
    this.t = setInterval(
      () =>
        this.setState((s) => {
          if (s.stage < 3) return { stage: s.stage + 1 };
          clearInterval(this.t);
          const mine = s.mine.map((m) => (m.id === id ? { ...m, live: 'draft' } : m));
          return { stage: s.stage + 1, mine, live: s.active === id ? 'draft' : s.live };
        }),
      1500,
    );
  }
  /* The sample questions for a new room. They were not written from a file, so they carry no source. */
  samples() {
    return QS().map((q) => ({ ...q, passage: '', status: q.status === 'ok' ? 'check' : q.status }));
  }
  /* Puts a new room first in the list and opens it. The room that was open is kept. */
  addRoom(s, made) {
    const rest = this.allRooms(s).map((m) => (m.live === 'building' ? { ...m, live: 'draft' } : m));
    return {
      mine: [made, ...rest],
      active: made.id,
      room: made.room,
      qs: made.qs,
      live: made.live,
      sel: (made.qs[0] || {}).id,
      draft: null,
      pv: null,
      tab: 'questions',
      flt: 'all',
      toast: '',
      undoTo: null,
      copied: false,
      res: null,
    };
  }
  makeCase() {
    this.setState((s) => {
      const qs = CASE_QS();
      return {
        ...this.addRoom(s, { id: 'r' + Date.now(), live: 'draft', qs, room: { ...FRESH(), ...CASE, count: qs.length } }),
        scr: 'customize',
      };
    });
  }
  /* True when it is fine to leave the question that is being edited. */
  canLeave() {
    const d = this.state.draft;
    return (
      !d ||
      JSON.stringify(d) === this.draftWas ||
      window.confirm('You have changes to this question that are not saved. Leave without saving them?')
    );
  }
  edit(draft) {
    this.draftWas = JSON.stringify(draft);
    this.setState({ draft, editErr: '' });
  }
  setQ(id, p) {
    this.setState((s) => ({ qs: s.qs.map((q) => (q.id === id ? { ...q, ...p } : q)) }));
  }
  move(id, d) {
    this.setState((s) => {
      const a = [...s.qs],
        i = a.findIndex((q) => q.id === id),
        j = i + d;
      if (j < 0 || j >= a.length) return null;
      [a[i], a[j]] = [a[j], a[i]];
      return { qs: a, toast: 'Moved to number ' + (j + 1) + '.', undoTo: null };
    });
  }
  save(status) {
    const d = this.state.draft;
    const tick = d.type === 'mc' || d.type === 'select';
    /* Keep only what this type uses, so nothing the professor cannot see stays behind. */
    const its = d.items
      .filter((x) => String(x.a || '').trim())
      .map((x, i) => ({
        a: String(x.a).trim(),
        ...(d.type === 'pairs' || (d.type === 'dose' && !i) ? { b: String(x.b || '').trim() } : {}),
        ...(tick && x.ok ? { ok: true } : {}),
        ...(String(x.why || '').trim() && !(d.type === 'mc' && x.ok) && !(d.type === 'dose' && !i) ? { why: x.why.trim() } : {}),
      }));
    let err = '';
    if (!d.prompt.trim()) err = 'Write the question before you save.';
    else if (unwritten({ ...d, items: its })) err = 'Replace the text in [brackets] with your own before you save.';
    else if (d.type === 'dose' && !String(d.items[0].a || '').trim()) err = 'Write the correct number.';
    else if (!its.length || (d.type !== 'dose' && its.length < 2)) err = 'Add at least two answers before you save.';
    else if (d.type === 'mc' && its.filter((x) => x.ok).length !== 1) err = 'Tick exactly one correct answer.';
    else if (d.type === 'select' && !its.some((x) => x.ok)) err = 'Tick at least one correct answer.';
    else if (d.type === 'pairs' && its.some((x) => !String(x.b || '').trim())) err = 'Give every item a match.';
    else if (d.type === 'dose' && !isDose(its[0].a))
      err =
        'Write the correct number with digits only, such as 0.5. Fractions, commas and words do not work on the keypad, and it holds 7 characters.';
    else if (d.type === 'dose' && !its[0].b) err = 'Add the unit, such as mL.';
    else if (d.type === 'dose' && its.slice(1).some((x) => !isDose(x.a) || Number(x.a) === Number(its[0].a)))
      err = 'Each common wrong number has to be a different number, written with digits only.';
    else if (d.type === 'dose' && its.slice(1).some((x) => !x.why)) err = 'Say why each common wrong number is wrong, or remove it.';
    else if (d.type !== 'dose' && new Set(its.map((x) => x.a.toLowerCase())).size < its.length)
      err = 'Two answers are the same. Change one of them.';
    else if (d.type === 'pairs' && new Set(its.map((x) => x.b.toLowerCase())).size < its.length)
      err = 'Two items have the same match. Give each one its own.';
    if (err) {
      this.setState({ editErr: err });
      return;
    }
    const q = { ...d, items: its, status, own: true, isNew: undefined };
    this.touched = true;
    this.setState((s) => {
      const was = s.qs.find((x) => x.id === q.id);
      let qs = s.qs.map((x) => (x.id === q.id ? q : x)),
        room = s.room,
        toast = 'Changes saved.';
      /* A question that was not in the list, or was only a placeholder, joins the room right after the last one in it. */
      if (!was || unwritten(was)) {
        const inside = this.inRoom(s),
          rest = s.qs.filter((x) => x.id !== q.id),
          at = inside.length ? rest.findIndex((x) => x.id === inside[inside.length - 1].id) + 1 : 0;
        qs = [...rest.slice(0, at), q, ...rest.slice(at)];
        const on = s.room.types[q.type],
          full = inside.length >= 12;
        if (on && !full) room = { ...s.room, count: inside.length + 1 };
        toast = !on
          ? 'Saved. ' + TYPES[q.type] + ' is turned off under Rules, so this question is not in the room yet.'
          : full
            ? 'Saved. A room holds 12 questions, so this one is not in it yet.'
            : 'Your question is in the room.';
      }
      return { qs, room, sel: q.id, draft: null, editErr: '', toast, undoTo: null };
    });
  }
  /* The questions students get: written, of a type that is turned on, and within the number chosen. */
  inRoom(s) {
    return s.qs.filter((q) => s.room.types[q.type] && !unwritten(q)).slice(0, s.room.count);
  }
  renderVals() {
    const s = this.state,
      r = { ...s.room, sample: !!s.room.sample && s.qs.some((x) => !x.own) },
      set = (p) => () => this.setState(p);
    const is = {};
    ['signin', 'rooms', 'empty', 'add', 'split', 'generating', 'customize', 'approve', 'share', 'results'].forEach((k) => {
      is[k] = s.scr === k;
    });
    const go = {};
    Object.keys(is).forEach((k) => {
      go[k] = () => this.go(k);
    });
    const inIds = new Set(this.inRoom(s).map((q) => q.id)),
      usable = s.qs.filter((q) => r.types[q.type] && !unwritten(q)).length;
    const S = {
      ok: ['Checked', 'chip chip-ok', TICK],
      check: ['Needs your check', 'chip chip-warn', FLAG],
      flag: ['Look closely', 'chip chip-bad', WARN],
    };
    const qs = s.qs.map((q, i) => ({
      ...q,
      n: i + 1,
      typeName: TYPES[q.type],
      statusName: S[q.status][0],
      chip: S[q.status][1],
      icon: S[q.status][2],
      out: !inIds.has(q.id),
      meter: q.status === 'ok' ? '#0E5A4C' : '#fff',
      current: q.id === s.sel ? 'true' : 'false',
      select: () => this.canLeave() && this.setState({ sel: q.id, draft: null, editErr: '', pv: null }),
      dragStart: () => {
        this.drag = q.id;
      },
      drop: (e) => {
        e.preventDefault();
        this.setState((st) => {
          const a = [...st.qs],
            f = a.findIndex((x) => x.id === this.drag);
          if (f < 0) return null;
          const [m] = a.splice(f, 1);
          a.splice(i, 0, m);
          return { qs: a };
        });
      },
      goLabel: 'Check question ' + (i + 1),
      goCheck: () => this.setState({ scr: 'customize', tab: 'questions', sel: q.id }),
    }));
    const included = s.qs.filter((q) => inIds.has(q.id));
    const unc = qs.filter((q) => !q.out && q.status !== 'ok'),
      done = qs.filter((q) => q.status === 'ok').length,
      need = qs.length - done;
    const q =
      s.draft && s.draft.isNew
        ? { ...s.draft, n: qs.length + 1, statusName: 'New', chip: 'chip chip-off', first: true, last: true }
        : qs.find((x) => x.id === s.sel) || qs[0];
    let cur = {};
    if (q) {
      const T = q.type;
      cur = {
        ...q,
        first: q.n === 1,
        last: q.n >= qs.length,
        flagged: q.status === 'flag' && !s.draft,
        unchecked: q.status !== 'ok' && !unwritten(q),
        canReplace: !!ALT[q.id] && !q.own,
        checked: q.status === 'ok',
        hasSource: !!q.passage,
        ansHead: T === 'order' ? 'Correct order' : T === 'pairs' ? 'Correct matches' : 'Answer',
        answers: q.items.map((x, i) => {
          const good = T === 'mc' || T === 'select' ? !!x.ok : T !== 'dose' || !i;
          return {
            mark: T === 'order' ? String(i + 1) : good ? '\u2713' : '\u2717',
            bg: good ? '#DCF1E4' : 'transparent',
            text: T === 'dose' ? x.a + ' ' + (q.items[0].b || '') : x.a,
            why: x.why || '',
            side:
              T === 'pairs' ? x.b : T === 'mc' || T === 'select' ? (good ? 'Correct' : 'Not correct') : good ? '' : 'Common wrong number',
          };
        }),
      };
    }
    const nextNeed = (id) => {
      const i = qs.findIndex((x) => x.id === id);
      return [...qs.slice(i + 1), ...qs.slice(0, i)].find((x) => x.status !== 'ok');
    };
    const nx = q && nextNeed(q.id),
      d = s.draft || {},
      dt = d.type;
    const setRow = (i, p) =>
      this.setState((st) => ({
        draft: {
          ...st.draft,
          items: st.draft.items.map((x, j) => (j === i ? { ...x, ...p } : p.ok && st.draft.type === 'mc' ? { ...x, ok: false } : x)),
        },
      }));
    const dRows = (d.items || []).map((x, i) => ({
      a: x.a || '',
      b: x.b || '',
      ok: !!x.ok,
      n: i + 1,
      tick: dt === 'mc' || dt === 'select',
      num: dt === 'order',
      why: x.why || '',
      hasWhy: dt === 'dose' ? i > 0 : !(dt === 'mc' && x.ok),
      whyLabel:
        dt === 'dose'
          ? 'Why this number is wrong'
          : dt === 'order'
            ? 'Why it goes here'
            : dt === 'pairs'
              ? 'Why these go together'
              : x.ok
                ? 'Why this belongs'
                : 'Why this is wrong',
      setWhy: (e) => setRow(i, { why: e.target.value }),
      two: dt === 'pairs' || (dt === 'dose' && !i),
      can: dt === 'dose' ? i > 0 : d.items.length > 2,
      aLabel: dt === 'dose' ? (i ? 'Common wrong number ' + i : 'Correct number') : 'Answer ' + (i + 1),
      bLabel: dt === 'dose' ? 'Unit' : 'Match for answer ' + (i + 1),
      okLabel: 'Answer ' + (i + 1) + ' is correct',
      rmLabel: 'Remove answer ' + (i + 1),
      setA: (e) => setRow(i, { a: e.target.value }),
      setB: (e) => setRow(i, { b: e.target.value }),
      toggle: (e) => setRow(i, { ok: e.target.checked }),
      remove: () => this.setState((st) => ({ draft: { ...st.draft, items: st.draft.items.filter((_, j) => j !== i) } })),
    }));
    const setD = {};
    ['prompt', 'expl', 'hint', 'topic', 'diff', 'chart'].forEach((k) => {
      setD[k] = (e) => {
        const v = e.target.value;
        this.setState((st) => ({ draft: { ...st.draft, [k]: v } }));
      };
    });
    const step = (name, note, key, min, max, by, fmt) => ({
      name,
      note,
      value: fmt ? fmt(r[key]) : String(r[key]),
      min: r[key] <= min,
      max: r[key] >= max,
      less: 'Less: ' + name,
      more: 'More: ' + name,
      dec: () => this.patch({ [key]: Math.max(min, r[key] - by) }),
      inc: () => this.patch({ [key]: Math.min(max, r[key] + by) }),
    });
    const pv = s.pv || (s.tab === 'questions' ? 'puzzle' : s.tab === 'rules' ? 'room' : 'cover');
    const pq = included.find((x) => x.id === s.sel) || included[0];
    const G = [
      ['Reading the material', '2 files, 11 pages'],
      ['Finding topics', 'PPE, lab values, infection control, dosage calculation'],
      ['Writing questions', '6 questions, each linked to your files where possible'],
      ['Building puzzles', '5 puzzle types matched to objects in the room'],
    ];
    const okFiles = s.files.filter((f) => !f.bad),
      cant = !okFiles.length || okFiles.some((f) => f.pct < 100) || !s.noPatient;
    const rooms = [
      ...this.allRooms(s).map((m) => {
        const left = m.qs.filter((x) => x.status !== 'ok').length,
          up = m.live === 'live' || m.live === 'closed';
        return {
          title: m.room.title,
          course: 'Fundamentals of Nursing',
          theme: m.room.theme,
          accent: m.room.accent,
          lit: 3,
          played: up ? '24' : '0',
          playedNote: up ? 'of 31 played' : 'played yet',
          status: { draft: 'Draft', building: 'Being written', live: 'Live', closed: 'Closed' }[m.live],
          chip: 'chip ' + { draft: 'chip-warn', building: 'chip-off', live: 'chip-ok', closed: 'chip-off' }[m.live],
          icon: m.live === 'live' ? TICK : FLAG,
          note:
            m.live === 'draft'
              ? m.room.sample && m.qs.some((x) => !x.own)
                ? 'Sample questions. Replace them with your own.'
                : left
                  ? left + (left === 1 ? ' question still needs' : ' questions still need') + ' your check'
                  : 'Every question checked'
              : m.live === 'building'
                ? 'We\u2019ll email you when it\u2019s ready'
                : 'Closes January 18 at 11:59 p.m.',
          action: m.live === 'draft' ? 'Keep working' : m.live === 'building' ? 'See progress' : 'See results',
          open: () => this.openRoom(m.id, m.live === 'draft' ? 'customize' : m.live === 'building' ? 'generating' : 'results'),
        };
      }),
      {
        title: 'After Hours in the Pharmacy',
        course: 'Fundamentals of Nursing',
        theme: 'pharmacy',
        accent: '',
        lit: 4,
        played: '18',
        playedNote: 'of 31 played',
        status: 'Live',
        chip: 'chip chip-ok',
        icon: TICK,
        note: 'Closes January 15 at 5:00 p.m.',
        action: 'See results',
        open: () => this.setState({ scr: 'results', res: 'pharm' }),
      },
      {
        title: 'Orientation Night',
        course: 'Fundamentals of Nursing',
        theme: 'simlab',
        accent: 'coral',
        lit: 0,
        played: '29',
        playedNote: 'of 30 played',
        status: 'Closed',
        chip: 'chip chip-off',
        icon: 'M3 3l6 6M9 3l-6 6',
        note: 'Closed December 4',
        action: 'See results',
        open: () => this.setState({ scr: 'results', res: 'orient' }),
      },
    ];
    const res = {
      pharm: [
        '18 of 31 students have played',
        'After Hours in the Pharmacy. 15 escaped, 3 ran out of time. Typical time: 13 minutes. (Sample results.)',
        18,
      ],
      orient: [
        '29 of 30 students have played',
        'Orientation Night. 25 escaped, 4 ran out of time. Typical time: 12 minutes. (Sample results.)',
        29,
      ],
    }[s.res] || [
      '24 of 31 students have played',
      r.title + '. 19 escaped, 5 ran out of time. Typical time: 14 minutes. (Sample results.)',
      24,
    ];
    const badDate = !!(s.opens && s.closes && s.closes <= s.opens);
    const ns = included.length,
      plural = (k, w) => k + ' ' + w + (k === 1 ? '' : 's');
    return {
      apv: {
        phone: !s.apDesk,
        desk: !!s.apDesk,
        toPhone: set({ apDesk: false }),
        toDesk: set({ apDesk: true }),
        w: s.apDesk ? '100%' : '402px',
        h: s.apDesk ? '672px' : '792px',
        ih: s.apDesk ? '660px' : '780px',
      },
      rootRef: this.rootRef,
      is,
      go,
      inApp: !is.signin,
      inRoom: !is.signin && !is.rooms && !is.empty && !(is.results && s.res),
      resHead: res[0],
      resNote: res[1],
      resOf: res[2],
      room: r,
      qr: QR,
      signIn: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.go('rooms');
      },
      newRoom: () => this.canLeave() && this.setState({ draft: null, scr: 'add', files: [], noPatient: false }),
      steps: [
        ['add', 'Material'],
        ['customize', 'Customize'],
        ['approve', 'Approve'],
        ['share', 'Share'],
        ['results', 'Results'],
      ].map(([k, label]) => ({
        label,
        cur: s.scr === k || (k === 'add' && (is.generating || is.split)) ? 'step' : 'false',
        off: (k === 'share' || k === 'results') && s.live !== 'live' && s.live !== 'closed',
        go: go[k],
      })),
      rooms,
      dragOver: (e) => e.preventDefault(),
      dropFiles: (e) => {
        e.preventDefault();
        this.addFiles([...e.dataTransfer.files]);
      },
      chooseFiles: (e) => {
        this.addFiles([...e.target.files]);
        e.target.value = '';
      },
      sampleFiles: () => this.addFiles(['Fundamentals syllabus.docx', 'Unit 3 quiz.pdf', 'Week 3 slides.pptx']),
      noFiles: !s.files.length,
      files: s.files.map((f, i) => ({
        ...f,
        id: 'fk' + i,
        good: !f.bad,
        bad: !!f.bad,
        busy: !f.bad && f.pct < 100,
        width: (f.pct || 0) + '%',
        line: f.bad
          ? 'Not added'
          : f.pct < 100
            ? (f.reading ? 'Reading, ' : 'Uploading, ') + f.pct + '%'
            : f.plan
              ? 'Ready. ' + f.plan.weeks.length + ' ' + f.plan.label.toLowerCase() + 's found'
              : 'Ready',
        error:
          f.bad === 'read'
            ? 'We couldn\u2019t read any text in this file. It may be a photo or scan. Try the original document.'
            : 'We can\u2019t use this file type. Save it as a PDF or a .docx Word file and add it again.',
        rmLabel: 'Remove ' + f.name,
        setKind: (e) => {
          const v = e.target.value;
          this.setState((st) => ({ files: st.files.map((x, j) => (j === i ? { ...x, kind: v } : x)) }));
        },
        remove: () => this.setState((st) => ({ files: st.files.filter((_, j) => j !== i) })),
      })),
      noPatient: s.noPatient,
      togglePatient: () => this.setState({ noPatient: !s.noPatient }),
      cantBuild: cant,
      buildWhy: !okFiles.length
        ? 'Add at least one PDF or Word file to continue.'
        : okFiles.some((f) => f.pct < 100)
          ? 'Wait until your files are read.'
          : 'Tick the box above to continue.',
      startGen: () => this.build(),
      buildLabel: s.files.some((f) => !f.bad && f.kind === 'overview' && f.plan) ? 'Next: choose your rooms' : 'Write my questions',
      split: s.split,
      setSplit: (p) => this.setState((st) => ({ split: { ...st.split, ...p } })),
      makeRooms: () => this.makeRooms(),
      oneRoom: () => this.startGen(),
      clearSamples: () => {
        if (!this.canLeave()) return;
        const old = s.qs,
          own = old.filter((x) => x.own);
        this.setState({ qs: own, sel: own.length ? own[0].id : null, draft: null });
        this.say(
          own.length
            ? 'Sample questions removed. The ones you wrote or changed are still here.'
            : 'Sample questions removed. Add your own.',
          old,
        );
      },
      genTitle: s.stage > 3 ? 'Your room is ready, with sample questions for now' : 'Building your room',
      genDone: s.stage > 3,
      genBusy: s.stage <= 3,
      genLit: Math.min(5, s.stage + 1),
      stages: G.map(([name, note], i) => ({
        name,
        note: i < s.stage ? note : i === s.stage ? 'Usually takes less than a minute' : ' ',
        state: i < s.stage ? 'Done' : i === s.stage ? 'Working on it' : 'Up next',
        chip: 'chip ' + (i < s.stage ? 'chip-ok' : i === s.stage ? 'chip-warn' : 'chip-off'),
        bg: i < s.stage ? '#0E5A4C' : '#fff',
        fg: i < s.stage ? '#fff' : '#0E5A4C',
        icon: i < s.stage ? 'M3 9.5l4 4L15 5' : i === s.stage ? 'M4 9h.1M9 9h.1M14 9h.1' : 'M9 9h.1',
      })),
      openCustomize: () => {
        const f = s.qs.find((x) => x.status !== 'ok');
        this.setState({ scr: 'customize', tab: 'questions', sel: f ? f.id : s.sel });
      },
      qs,
      qTotal: qs.length,
      shownQs: s.flt === 'need' ? qs.filter((x) => x.status !== 'ok') : qs,
      noneShown: s.flt === 'need' && !need,
      showDetail: !!q,
      checkedLine: done + ' of ' + qs.length + ' questions checked',
      needLine: need ? need + ' to check' : 'All checked',
      tab: {
        questions: s.tab === 'questions',
        rules: s.tab === 'rules',
        look: s.tab === 'look',
        toQuestions: set({ tab: 'questions', pv: null }),
        toRules: () => this.canLeave() && this.setState({ tab: 'rules', pv: null, draft: null }),
        toLook: () => this.canLeave() && this.setState({ tab: 'look', pv: null, draft: null }),
      },
      flt: { all: s.flt === 'all', need: s.flt === 'need', toAll: set({ flt: 'all' }), toNeed: set({ flt: 'need' }) },
      cur,
      reading: !s.draft,
      editing: !!s.draft,
      moveUp: () => this.move(q.id, -1),
      moveDown: () => this.move(q.id, 1),
      markLabel: nx ? 'Mark as checked, go to next' : 'Mark as checked',
      markChecked: () => {
        this.setQ(q.id, { status: 'ok' });
        if (nx) this.setState({ sel: nx.id });
        this.say(nx ? 'Question ' + q.n + ' checked.' : 'That was the last one. Every question is checked.', s.qs);
      },
      uncheck: () => this.setQ(q.id, { status: 'check' }),
      startEdit: () => this.edit(copy(s.qs.find((x) => x.id === q.id))),
      replaceAI: () => {
        const old = s.qs,
          base = QS().find((x) => x.id === q.id);
        const alt = ALT[q.id] && q.prompt !== ALT[q.id] ? ALT[q.id] : base ? base.prompt : q.prompt;
        this.setQ(q.id, { prompt: alt, status: q.status === 'flag' ? 'flag' : 'check' });
        this.say('New version written. It needs your check.', old);
      },
      removeQ: () => {
        const old = s.qs,
          i = q.n - 1,
          rest = old.filter((x) => x.id !== q.id);
        this.setState({ qs: rest, sel: (rest[i] || rest[i - 1] || {}).id });
        this.say('Question deleted.', old);
      },
      addOwn: () =>
        this.canLeave() &&
        this.edit({
          id: 'own' + Date.now(),
          isNew: true,
          type: 'mc',
          prompt: '',
          items: [{ a: '', ok: true }, { a: '' }, { a: '' }],
          expl: '',
          hint: '',
          topic: '',
          diff: 'Medium',
        }),
      d,
      dRows,
      setD,
      dHead:
        {
          dose: 'Correct number and unit',
          order: 'Items in the correct order',
          pairs: 'Items and their matches',
          select: 'Answers (tick every correct one)',
          mc: 'Answers (tick the correct one)',
        }[dt] || '',
      dMore: true,
      dMoreLabel: dt === 'dose' ? 'Add a common wrong number' : 'Add another answer',
      isCase: !!r.patient,
      makeCase: () => this.makeCase(),
      setDType: (e) => {
        const type = e.target.value;
        this.setState((st) => ({
          draft: {
            ...st.draft,
            type,
            items: type === 'dose' ? [{ a: '', b: 'mL' }] : [{ a: '', ok: type === 'mc' }, { a: '' }, { a: '' }],
          },
        }));
      },
      addRow: () => this.setState((st) => ({ draft: { ...st.draft, items: [...st.draft.items, { a: '' }] } })),
      editErr: s.editErr,
      saveChecked: (e) => {
        e.preventDefault();
        this.save('ok');
      },
      saveLater: () => this.save('check'),
      cancelEdit: set({ draft: null, editErr: '' }),
      typeRows: Object.keys(TYPES).map((t) => {
        const c = s.qs.filter((x) => x.type === t).length;
        return {
          name: TYPES[t],
          on: r.types[t],
          count: plural(c, 'question'),
          note: {
            dose: 'Type a number to open a keypad',
            order: 'Drag, or use up and down buttons',
            pairs: 'Tap an item, then its match',
            select: 'Tick every right answer',
            mc: 'Pick one answer',
          }[t],
          toggle: () => this.patch({ types: { ...r.types, [t]: !r.types[t] } }),
        };
      }),
      steppers: [
        step(
          'Number of questions',
          plural(qs.length, 'question') + ' in your list',
          'count',
          1,
          Math.min(12, Math.max(1, usable)),
          1,
          (v) => String(Math.min(v, usable)),
        ),
        step('Time limit', 'Minutes on the clock', 'mins', 5, 60, 5, (v) => v + ' min'),
        step('Hints', 'For the whole room', 'hints', 0, 10, 1),
        step('Attempts per question', 'After the last try, students see the answer', 'tries', 1, 5, 1),
      ],
      levels: ['Easier', 'Mixed', 'Harder'].map((name) => ({ name, on: r.level === name, pick: () => this.patch({ level: name }) })),
      ex: {
        each: r.explain === 'each',
        end: r.explain === 'end',
        toEach: () => this.patch({ explain: 'each' }),
        toEnd: () => this.patch({ explain: 'end' }),
      },
      toggleExtra: () => this.patch({ extra: !r.extra }),
      themes: Object.keys(THEMES).map((id) => ({
        id,
        name: THEMES[id][0],
        on: r.theme === id,
        pick: () => {
          const was = THEMES[r.theme];
          this.patch({
            theme: id,
            title: r.title === was[1] ? THEMES[id][1] : r.title,
            story: r.story === was[2] ? THEMES[id][2] : r.story,
          });
        },
      })),
      accents: [
        ['', 'Match the theme'],
        ['marigold', 'Marigold'],
        ['mint', 'Mint'],
        ['coral', 'Coral'],
        ['sky', 'Sky'],
      ].map(([id, name]) => ({ id, name, on: r.accent === id, pick: () => this.patch({ accent: id }) })),
      covers: [
        ['room', 'Whole room'],
        ['door', 'Locked door'],
        ['desk', 'Medication corner'],
      ].map(([id, name]) => ({ id, name, on: r.cover === id && !r.coverImg, pick: () => this.patch({ cover: id, coverImg: '' }) })),
      uploadCover: (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => this.patch({ coverImg: rd.result });
        rd.readAsDataURL(f);
      },
      setTitle: (e) => this.patch({ title: e.target.value }),
      setStory: (e) => this.patch({ story: e.target.value }),
      included,
      pvStart: pv === 'puzzle' ? (pq ? 'q:' + pq.id : 'room') : pv === 'cover' ? 'landing' : pv,
      pvTabs: [
        ['cover', 'Cover'],
        ['story', 'Story'],
        ['room', 'Room'],
        ['puzzle', 'Puzzle'],
      ].map(([id, name]) => ({ name, on: pv === id, pick: set({ pv: id }) })),
      inclLine: plural(ns, 'question') + ' in this room',
      hasUnchecked: unc.length > 0,
      allChecked: !unc.length && ns > 0,
      uncheckedQs: unc,
      uncheckedLine: unc.length === 1 ? '1 of them still needs your check.' : unc.length + ' of them still need your check.',
      noneIn: !ns,
      summary: [
        { k: 'Time limit', v: r.mins + ' minutes' + (r.extra ? ', extra time offered' : '') },
        { k: 'Hints', v: String(r.hints) },
        { k: 'Attempts', v: r.tries + ' per question' },
        { k: 'Explanations', v: r.explain === 'each' ? 'After each puzzle' : 'At the end' },
      ],
      approveLabel: 'Approve ' + plural(ns, 'question'),
      /* The student view opens in a new tab, so the rooms here stay as they are. */
      keepForPlay: () => {
        const { coverImg, ...rest } = r;
        try {
          window.localStorage.setItem(
            'erooms-mine',
            JSON.stringify({ theme: r.theme, cover: r.cover, set: JSON.parse(roomSet({ ...rest, questions: included })) }),
          );
        } catch (e) {}
      },
      askApprove: set({ dlg: 'approve', ack: false }),
      dlg: !!s.dlg,
      dlgApprove: s.dlg === 'approve',
      dlgClose: s.dlg === 'close',
      dlgQR: s.dlg === 'qr',
      dlgTitle: 'Approve this room with ' + plural(ns, 'question') + '?',
      ack: s.ack,
      toggleAck: set({ ack: !s.ack }),
      needAck: unc.length > 0 && !s.ack,
      approve: () => this.setState({ scr: 'share', live: 'live', dlg: null, toast: '' }),
      closeDlg: set({ dlg: null }),
      escDlg: (e) => {
        if (e.key === 'Escape') this.setState({ dlg: null });
      },
      shareTitle: s.live === 'closed' ? 'Your room is closed' : 'Your room is ready to share',
      isLive: s.live !== 'closed',
      isClosed: s.live === 'closed',
      liveChip: s.live === 'closed' ? 'chip chip-off' : 'chip chip-ok',
      liveWord: s.live === 'closed' ? 'Closed' : 'Live',
      askClose: set({ dlg: 'close' }),
      closeRoom: set({ live: 'closed', dlg: null }),
      reopen: set({ live: 'live' }),
      showQR: set({ dlg: 'qr' }),
      copyLabel: s.copied ? 'Copied' : 'Copy link',
      copyLink: () => {
        try {
          navigator.clipboard.writeText('https://erooms.example/r/night-shift').then(
            () => {
              this.setState({ copied: true });
              this.say('Sample link copied. Real links are not working yet, so do not send it to your class.');
            },
            () => this.say('Your browser did not allow copying. Select the link and copy it by hand.'),
          );
        } catch (e) {
          this.say('Your browser did not allow copying. Select the link and copy it by hand.');
        }
      },
      opens: s.opens,
      closes: s.closes,
      setOpens: (e) => this.setState({ opens: e.target.value }),
      setCloses: (e) => this.setState({ closes: e.target.value }),
      dateBad: badDate,
      missed: [
        ['Which of these call for contact precautions?', 14, 'Infection control. Most common slip: choosing influenza.'],
        ['Match each lab to its reference range', 11, 'Lab values'],
        ['How many mL of amoxicillin do you give?', 8, 'Dosage calculation'],
        ['Put on PPE in the right sequence', 5, 'PPE'],
        ['Which PPE item goes on last?', 2, 'PPE'],
      ].map(([qq, k, note], i) => ({
        q: qq,
        n: String(k),
        note,
        w: ((k / res[2]) * 100).toFixed(1) + '%',
        color: i < 2 ? '#0E5A4C' : '#7FA49B',
      })),
      toast: s.toast,
      canUndo: !!s.undoTo,
      undo: () => this.setState({ qs: s.undoTo, undoTo: null, toast: '' }),
      hideToast: set({ toast: '' }),
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <div className="er day" ref={vals.rootRef}>
          {vals.is?.signin ? (
            <>
              <main style={{ flex: '1', display: 'flex', flexWrap: 'wrap', minHeight: '100vh' }}>
                <div
                  style={{
                    flex: '1 1 440px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '48px clamp(24px, 7vw, 104px)',
                    gap: '32px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <svg width="28" height="34" viewBox="0 0 28 34" aria-hidden="true">
                      <rect width="28" height="34" rx="4" fill="#10302C" />
                      <circle cx="14" cy="14" r="5" fill="#FFC94D" />
                      <path d="M14 14l4 12h-8z" fill="#FFC94D" />
                    </svg>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: '750', fontSize: '24px' }}>{'eRooms'}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h1 data-focus="" tabIndex="-1" style={{ fontSize: 'clamp(36px, 4.4vw, 54px)', fontWeight: '750' }}>
                      {'Turn your course material into an escape room'}
                    </h1>
                    <p style={{ fontSize: '19px', color: 'var(--day-ink-soft)', maxWidth: '44ch' }}>
                      {'You check every question before a student sees it.'}
                    </p>
                  </div>
                  <form onSubmit={vals.signIn} style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
                    <div className="field">
                      <label htmlFor="si-email">{'School email'}</label>
                      <input className="input" id="si-email" type="email" autoComplete="username" value="r.adeyemi@example.edu" readOnly />
                    </div>
                    <div className="field">
                      <label htmlFor="si-pass">{'Password'}</label>
                      <input
                        className="input"
                        id="si-pass"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Not needed in this prototype"
                      />
                    </div>
                    <button className="btn btn-primary" type="submit">
                      {'Sign in'}
                    </button>
                    <button className="btn btn-line" type="button" onClick={vals.signIn}>
                      {'Sign in with your school account'}
                    </button>
                  </form>
                  <a
                    href="#/play/simlab"
                    style={{ color: 'var(--day-primary)', fontWeight: '650', alignSelf: 'flex-start', padding: '10px 0' }}
                  >
                    {"I'm a student with a room link"}
                  </a>
                </div>
                <div style={{ flex: '1 1 460px', minHeight: '420px', position: 'relative' }} className="hide-s">
                  <Scene motion={'off'} h={'100%'} lit={3} theme={'simlab'} />
                </div>
              </main>
            </>
          ) : null}
          {vals.inApp ? (
            <>
              <header
                style={{
                  background: 'var(--day-surface)',
                  borderBottom: '1.5px solid var(--day-line)',
                  padding: '10px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px 24px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  onClick={vals.go?.rooms}
                  aria-label="eRooms, go to My rooms"
                  style={{
                    border: '0',
                    background: 'none',
                    padding: '0',
                    minHeight: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                  }}
                >
                  <svg width="23" height="28" viewBox="0 0 28 34" aria-hidden="true">
                    <rect width="28" height="34" rx="4" fill="#10302C" />
                    <circle cx="14" cy="14" r="5" fill="#FFC94D" />
                    <path d="M14 14l4 12h-8z" fill="#FFC94D" />
                  </svg>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '750', fontSize: '20px' }}>{'eRooms'}</span>
                </button>
                {vals.inRoom ? (
                  <>
                    <nav aria-label="Room steps" className="steps">
                      {(vals.steps ?? []).map((s, i1) => (
                        <React.Fragment key={i1}>
                          <button type="button" aria-current={s?.cur} disabled={s?.off} onClick={s?.go}>
                            {s?.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </nav>
                  </>
                ) : null}
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }} className="hide-s">
                    {'Prof. Ruth Adeyemi'}
                  </span>
                  <button type="button" className="btn btn-text btn-small" onClick={vals.go?.signin}>
                    {'Sign out'}
                  </button>
                </div>
              </header>
            </>
          ) : null}
          {vals.is?.rooms ? (
            <>
              <main className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                  <h1 data-focus="" tabIndex="-1" style={{ fontSize: '40px', fontWeight: '750' }}>
                    {'My rooms'}
                  </h1>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-line" onClick={vals.makeCase}>
                      {'Start a patient case'}
                    </button>
                    <button type="button" className="btn btn-primary" onClick={vals.newRoom}>
                      {'Create a new room'}
                    </button>
                  </div>
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {(vals.rooms ?? []).map((r, i1) => (
                    <React.Fragment key={i1}>
                      <li className="card" style={{ display: 'flex', flexWrap: 'wrap', overflow: 'hidden' }}>
                        <div style={{ flex: '0 1 230px', minWidth: '180px', minHeight: '148px', position: 'relative' }}>
                          <Scene motion={'off'} h={'100%'} theme={r?.theme} accent={r?.accent} lit={r?.lit} />
                        </div>
                        <div
                          style={{
                            flex: '1 1 300px',
                            padding: '20px 24px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            justifyContent: 'center',
                          }}
                        >
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span className={r?.chip}>
                              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                                <path
                                  d={r?.icon}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              {r?.status}
                            </span>
                            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{r?.course}</span>
                          </div>
                          <h2 style={{ fontSize: '23px', fontWeight: '650' }}>{r?.title}</h2>
                          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{r?.note}</p>
                        </div>
                        <div
                          style={{
                            flex: '0 1 auto',
                            padding: '20px 24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '28px',
                            marginLeft: 'auto',
                          }}
                        >
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontFamily: 'var(--font-display)', fontWeight: '750', fontSize: '30px', lineHeight: '1' }}>
                              {r?.played}
                            </div>
                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{r?.playedNote}</div>
                          </div>
                          <button type="button" className="btn btn-line" style={{ minWidth: '172px' }} onClick={r?.open}>
                            {r?.action}
                          </button>
                        </div>
                      </li>
                    </React.Fragment>
                  ))}
                </ul>
                <button type="button" className="btn btn-text btn-small" style={{ alignSelf: 'flex-start' }} onClick={vals.go?.empty}>
                  {'Prototype only: see this page on a first visit'}
                </button>
              </main>
            </>
          ) : null}
          {vals.is?.empty ? (
            <>
              <main className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <h1 data-focus="" tabIndex="-1" style={{ fontSize: '40px', fontWeight: '750' }}>
                  {'My rooms'}
                </h1>
                <section className="card" style={{ display: 'flex', flexWrap: 'wrap', overflow: 'hidden', minHeight: '460px' }}>
                  <div
                    style={{
                      flex: '1 1 400px',
                      padding: '48px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      justifyContent: 'center',
                    }}
                  >
                    <h2 style={{ fontSize: '32px', fontWeight: '750' }}>{'Your first room starts with a file you already have'}</h2>
                    <ol className="numbered" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <li>
                        <span>
                          <strong>{'Add a syllabus or a quiz.'}</strong>
                          {' PDF and Word files both work.'}
                        </span>
                      </li>
                      <li>
                        <span>
                          <strong>{'Check the questions.'}</strong>
                          {' AI writes a first version. You have the final say.'}
                        </span>
                      </li>
                      <li>
                        <span>
                          <strong>{'Share one link.'}</strong>
                          {' Students play on their phones.'}
                        </span>
                      </li>
                    </ol>
                    <button type="button" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={vals.newRoom}>
                      {'Create your first room'}
                    </button>
                  </div>
                  <div style={{ flex: '1 1 340px', minHeight: '300px', position: 'relative' }}>
                    <Scene motion={'off'} h={'100%'} lit={1} theme={'simlab'} />
                  </div>
                </section>
              </main>
            </>
          ) : null}
          {vals.is?.add ? (
            <>
              <main className="wrap" style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h1 data-focus="" tabIndex="-1" style={{ fontSize: '36px', fontWeight: '750' }}>
                    {'Add your course material'}
                  </h1>
                  <p style={{ color: 'var(--day-ink-soft)' }}>{'Add a syllabus or class overview, an existing quiz, or both.'}</p>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    background: 'var(--warn-bg)',
                    color: 'var(--tape-ink)',
                    borderRadius: '12px',
                    padding: '16px 18px',
                    alignItems: 'flex-start',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3L2 21h20z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M12 10v5M12 18v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                  <div>
                    <strong>{"Don't upload anything with patient information."}</strong>
                    {' Remove names, record numbers, dates of birth, and photos first.'}
                  </div>
                </div>
                <label
                  onDragOver={vals.dragOver}
                  onDrop={vals.dropFiles}
                  htmlFor="file-in"
                  style={{
                    border: '2.5px dashed var(--day-line-strong)',
                    borderRadius: '18px',
                    background: 'var(--day-surface)',
                    padding: '36px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <svg width="48" height="52" viewBox="0 0 48 52" aria-hidden="true">
                    <path d="M8 2h22l12 12v36H8z" fill="#D5EBE1" stroke="#10302C" strokeWidth="2.5" strokeLinejoin="round" />
                    <path
                      d="M30 2v12h12M25 42V25m-7 6l7-7 7 7"
                      fill="none"
                      stroke="#10302C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '650', fontSize: '22px' }}>
                    {'Drag files here, or choose files'}
                  </span>
                  <span style={{ color: 'var(--day-ink-soft)' }}>{'PDF or Word (.pdf, .docx)'}</span>
                  <input
                    id="file-in"
                    type="file"
                    multiple
                    accept=".pdf,.docx"
                    onChange={vals.chooseFiles}
                    style={{ maxWidth: '260px', minHeight: '44px', paddingTop: '8px' }}
                  />
                </label>
                {vals.noFiles ? (
                  <>
                    <button type="button" className="btn btn-line" style={{ alignSelf: 'center' }} onClick={vals.sampleFiles}>
                      {'Prototype only: use sample files'}
                    </button>
                  </>
                ) : null}
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {(vals.files ?? []).map((f, i1) => (
                    <React.Fragment key={i1}>
                      <li className="card" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                          <div style={{ flex: '1 1 240px', minWidth: '0' }}>
                            <div style={{ fontWeight: '650', overflowWrap: 'anywhere' }}>{f?.name}</div>
                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{f?.line}</div>
                          </div>
                          {f?.good ? (
                            <>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <label htmlFor={f?.id} style={{ fontSize: 'var(--text-sm)', fontWeight: '650' }}>
                                  {'This is a'}
                                </label>
                                <select className="input" id={f?.id} style={{ width: '272px' }} value={f?.kind} onChange={f?.setKind}>
                                  <option value="overview">{'Syllabus or class overview'}</option>
                                  <option value="quiz">{'Existing quiz'}</option>
                                </select>
                              </div>
                            </>
                          ) : null}
                          <button type="button" className="btn btn-text btn-small" aria-label={f?.rmLabel} onClick={f?.remove}>
                            {'Remove'}
                          </button>
                        </div>
                        {f?.busy ? (
                          <>
                            <div
                              role="progressbar"
                              aria-label={f?.name}
                              aria-valuenow={f?.pct}
                              aria-valuemin="0"
                              aria-valuemax="100"
                              style={{ height: '10px', borderRadius: '9px', background: 'var(--day-sunk)', overflow: 'hidden' }}
                            >
                              <div style={{ height: '100%', background: 'var(--day-primary)', width: f?.width }} />
                            </div>
                          </>
                        ) : null}
                        {f?.bad ? (
                          <>
                            <p className="err" role="alert">
                              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ marginTop: '2px' }}>
                                <circle cx="9" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                                <path d="M9 4.5v5M9 12.7v.3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                              </svg>
                              {f?.error}
                            </p>
                          </>
                        ) : null}
                      </li>
                    </React.Fragment>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                  <label className="pick" htmlFor="nopt">
                    <input id="nopt" type="checkbox" checked={vals.noPatient} onChange={vals.togglePatient} />
                    <span>{"My files don't contain patient information"}</span>
                  </label>
                  <button type="button" className="btn btn-primary" disabled={vals.cantBuild} onClick={vals.startGen}>
                    {vals.buildLabel}
                  </button>
                  {vals.cantBuild ? (
                    <>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{vals.buildWhy}</p>
                    </>
                  ) : null}
                </div>
              </main>
            </>
          ) : null}
          {vals.is?.split && vals.split ? (
            <SplitRooms split={vals.split} onChange={vals.setSplit} onMake={vals.makeRooms} onOne={vals.oneRoom} onBack={vals.go.add} />
          ) : null}
          {vals.is?.generating ? (
            <>
              <main className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', flex: '1' }}>
                <div style={{ flex: '1 1 440px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <h1 data-focus="" tabIndex="-1" style={{ fontSize: '36px', fontWeight: '750' }}>
                    {vals.genTitle}
                  </h1>
                  <ol style={{ display: 'flex', flexDirection: 'column' }}>
                    {(vals.stages ?? []).map((g, i1) => (
                      <React.Fragment key={i1}>
                        <li
                          style={{
                            display: 'flex',
                            gap: '16px',
                            padding: '14px 0',
                            borderBottom: '1.5px solid var(--day-line)',
                            alignItems: 'center',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              display: 'grid',
                              placeItems: 'center',
                              flex: 'none',
                              background: g?.bg,
                              color: g?.fg,
                              border: '2px solid var(--day-primary)',
                            }}
                          >
                            <svg width="18" height="18" viewBox="0 0 18 18">
                              <path
                                d={g?.icon}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <div style={{ flex: '1' }}>
                            <div style={{ fontWeight: '650', fontSize: '19px' }}>{g?.name}</div>
                            <div style={{ color: 'var(--day-ink-soft)', fontSize: 'var(--text-sm)' }}>{g?.note}</div>
                          </div>
                          <span className={g?.chip}>{g?.state}</span>
                        </li>
                      </React.Fragment>
                    ))}
                  </ol>
                  {vals.genDone ? (
                    <>
                      <button type="button" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={vals.openCustomize}>
                        {'Check your questions'}
                      </button>
                    </>
                  ) : null}
                  {vals.genBusy ? (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                        <p>{"You can leave this page. We'll keep working and email you when your room is ready to check."}</p>
                        <button type="button" className="btn btn-line" onClick={vals.go?.rooms}>
                          {'Go to My rooms'}
                        </button>
                      </div>
                    </>
                  ) : null}
                </div>
                <div style={{ flex: '1 1 380px', height: '480px', position: 'relative', borderRadius: '18px', overflow: 'hidden' }}>
                  <Scene motion={'off'} h={'100%'} lit={vals.genLit} theme={'simlab'} />
                </div>
              </main>
            </>
          ) : null}
          {vals.is?.customize ? (
            <>
              <main
                className="wrap"
                style={{ maxWidth: '1360px', paddingTop: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px 24px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1 1 380px' }}>
                    <h1 data-focus="" tabIndex="-1" style={{ fontSize: '30px', fontWeight: '750' }}>
                      {vals.room?.title}
                    </h1>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)', marginTop: '4px' }}>
                      {'Fundamentals of Nursing. Draft. Rooms are not saved yet, so refreshing or closing this page clears them.'}
                    </p>
                  </div>
                  <div style={{ width: '210px' }}>
                    <div style={{ fontWeight: '650', fontSize: 'var(--text-sm)' }}>{vals.checkedLine}</div>
                    <div aria-hidden="true" style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                      {(vals.qs ?? []).map((q, i1) => (
                        <React.Fragment key={i1}>
                          <span
                            style={{
                              flex: '1',
                              height: '10px',
                              borderRadius: '3px',
                              border: '1.5px solid var(--day-primary)',
                              background: q?.meter,
                            }}
                          />
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="btn btn-primary" onClick={vals.go?.approve}>
                    {'Preview the room'}
                  </button>
                </div>
                {vals.room?.sample ? (
                  <div className="split-note" style={{ display: 'flex', gap: '12px 20px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ flex: '1 1 360px' }}>
                      <strong>{'These are sample questions.'}</strong>
                      {' They were not written from your file. Edit them, or clear them and add your own.'}
                    </span>
                    <button type="button" className="btn btn-line btn-small" onClick={vals.clearSamples}>
                      {'Clear the samples'}
                    </button>
                  </div>
                ) : null}
                {vals.isCase ? (
                  <div className="split-note">
                    <strong>{'This room is a patient case.'}</strong>
                    {
                      ' Its questions are the steps of one story, asked in this order, and the patient\u2019s chart changes at each step. The case is a draft. Check every step, number and reason before students use it.'
                    }
                  </div>
                ) : null}
                <div className="tabs" role="group" aria-label="What to customize">
                  <button type="button" aria-pressed={vals.tab?.questions} onClick={vals.tab?.toQuestions}>
                    {'Questions'}
                    <span className="chip chip-warn">{vals.needLine}</span>
                  </button>
                  <button type="button" aria-pressed={vals.tab?.rules} onClick={vals.tab?.toRules}>
                    {'Game rules'}
                  </button>
                  <button type="button" aria-pressed={vals.tab?.look} onClick={vals.tab?.toLook}>
                    {'Look and story'}
                  </button>
                </div>
                <div className="studio">
                  <div style={{ minWidth: '0' }}>
                    {vals.tab?.questions ? (
                      <>
                        <div className="qsplit">
                          <section
                            aria-label="Question list"
                            className="card"
                            style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}
                          >
                            <div className="seg" role="group" aria-label="Filter questions">
                              <button type="button" style={{ flex: '1' }} aria-pressed={vals.flt?.all} onClick={vals.flt?.toAll}>
                                {'All'}
                              </button>
                              <button type="button" style={{ flex: '1' }} aria-pressed={vals.flt?.need} onClick={vals.flt?.toNeed}>
                                {'Still to check'}
                              </button>
                            </div>
                            <ol style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                              {(vals.shownQs ?? []).map((q, i1) => (
                                <React.Fragment key={i1}>
                                  <li draggable="true" onDragStart={q?.dragStart} onDragOver={vals.dragOver} onDrop={q?.drop}>
                                    <button type="button" className="qrow" aria-current={q?.current} onClick={q?.select}>
                                      <span className="label" style={{ paddingTop: '2px' }}>
                                        {q?.n}
                                      </span>
                                      <span>
                                        <span
                                          className="clamp"
                                          style={{ fontWeight: '600', fontSize: 'var(--text-sm)', lineHeight: '1.35' }}
                                        >
                                          {q?.prompt}
                                        </span>
                                      </span>
                                      <span />
                                      <span style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--day-ink-soft)' }}>{q?.typeName}</span>
                                        <span className={q?.chip}>
                                          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                                            <path
                                              d={q?.icon}
                                              fill="none"
                                              stroke="currentColor"
                                              strokeWidth="2"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                          {q?.statusName}
                                        </span>
                                        {q?.out ? (
                                          <>
                                            <span className="chip chip-off">{'Not in room'}</span>
                                          </>
                                        ) : null}
                                      </span>
                                    </button>
                                  </li>
                                </React.Fragment>
                              ))}
                            </ol>
                            {vals.noneShown ? (
                              <>
                                <p style={{ padding: '16px 12px', color: 'var(--day-ink-soft)' }}>
                                  {"You've checked every question. Nice work."}
                                </p>
                              </>
                            ) : null}
                            <button type="button" className="btn btn-line btn-small" onClick={vals.addOwn}>
                              {'Write your own question'}
                            </button>
                          </section>
                          {vals.showDetail ? (
                            <>
                              <section
                                aria-label="Selected question"
                                className="card"
                                style={{ padding: '20px 24px 22px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '0' }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                  <span className="label" style={{ color: 'var(--day-ink-soft)' }}>
                                    {vals.d?.isNew ? 'Your new question' : 'Question ' + vals.cur?.n + ' of ' + vals.qTotal}
                                  </span>
                                  <span className={vals.cur?.chip}>{vals.cur?.statusName}</span>
                                  <span style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
                                    <button
                                      type="button"
                                      className="btn btn-line btn-icon"
                                      aria-label="Move this question up"
                                      disabled={vals.cur?.first}
                                      onClick={vals.moveUp}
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
                                      className="btn btn-line btn-icon"
                                      aria-label="Move this question down"
                                      disabled={vals.cur?.last}
                                      onClick={vals.moveDown}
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
                                  </span>
                                </div>
                                {vals.cur?.flagged ? (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        background: 'var(--bad-bg)',
                                        color: '#6E1A0F',
                                        borderRadius: '10px',
                                        padding: '12px 14px',
                                        fontSize: 'var(--text-sm)',
                                      }}
                                    >
                                      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                                        <path
                                          d="M12 3L2 21h20z"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2.2"
                                          strokeLinejoin="round"
                                        />
                                        <path d="M12 10v5M12 18v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                                      </svg>
                                      <span>
                                        <strong>{'Look closely at this one.'}</strong>
                                        {" We couldn't find a passage in your files that supports it."}
                                      </span>
                                    </div>
                                  </>
                                ) : null}
                                {vals.reading ? (
                                  <>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                      <div>
                                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)', marginBottom: '4px' }}>
                                          {vals.cur?.typeName}
                                        </div>
                                        <h2 style={{ fontSize: '22px', fontWeight: '650', lineHeight: '1.3' }}>{vals.cur?.prompt}</h2>
                                      </div>
                                      {vals.isCase && vals.cur?.chart ? (
                                        <div>
                                          <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>{'Patient chart at this step'}</h3>
                                          <p
                                            style={{
                                              whiteSpace: 'pre-line',
                                              background: 'var(--day-paper)',
                                              borderRadius: '12px',
                                              padding: '14px 16px',
                                            }}
                                          >
                                            {vals.cur.chart}
                                          </p>
                                        </div>
                                      ) : null}
                                      <div>
                                        <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{vals.cur?.ansHead}</h3>
                                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                          {(vals.cur?.answers ?? []).map((a, i1) => (
                                            <React.Fragment key={i1}>
                                              <li
                                                style={{
                                                  display: 'flex',
                                                  gap: '10px',
                                                  alignItems: 'center',
                                                  padding: '8px 12px',
                                                  borderRadius: '8px',
                                                  background: a?.bg,
                                                }}
                                              >
                                                <span className="label" style={{ minWidth: '22px', fontSize: '15px' }}>
                                                  {a?.mark}
                                                </span>
                                                <span style={{ flex: '1' }}>
                                                  {a?.text}
                                                  {a?.why ? (
                                                    <span
                                                      style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}
                                                    >
                                                      {a.why}
                                                    </span>
                                                  ) : null}
                                                </span>
                                                <span style={{ fontSize: 'var(--text-xs)', fontWeight: '650', textAlign: 'right' }}>
                                                  {a?.side}
                                                </span>
                                              </li>
                                            </React.Fragment>
                                          ))}
                                        </ul>
                                      </div>
                                      <div>
                                        <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>{'Explanation'}</h3>
                                        <p>{vals.cur?.expl}</p>
                                      </div>
                                      <div style={{ display: 'flex', gap: '10px 32px', flexWrap: 'wrap' }}>
                                        <div>
                                          <h3 style={{ fontSize: '16px', marginBottom: '2px' }}>{'Topic'}</h3>
                                          <p>{vals.cur?.topic}</p>
                                        </div>
                                        <div>
                                          <h3 style={{ fontSize: '16px', marginBottom: '2px' }}>{'Difficulty'}</h3>
                                          <p>{vals.cur?.diff}</p>
                                        </div>
                                        <div style={{ flex: '1 1 180px' }}>
                                          <h3 style={{ fontSize: '16px', marginBottom: '2px' }}>{'Hint'}</h3>
                                          <p>{vals.cur?.hint}</p>
                                        </div>
                                      </div>
                                      {vals.cur?.hasSource ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              background: 'var(--day-paper)',
                                              borderRadius: '12px',
                                              padding: '14px 16px',
                                            }}
                                          >
                                            <figcaption
                                              style={{
                                                fontSize: 'var(--text-sm)',
                                                display: 'flex',
                                                gap: '4px 10px',
                                                flexWrap: 'wrap',
                                                marginBottom: '8px',
                                              }}
                                            >
                                              <strong>{'Where this came from'}</strong>
                                              <span style={{ color: 'var(--day-ink-soft)' }}>
                                                {vals.cur?.file}
                                                {', page '}
                                                {vals.cur?.page}
                                              </span>
                                            </figcaption>
                                            <p>
                                              <mark
                                                style={{
                                                  background: '#FFE7A6',
                                                  color: 'var(--day-ink)',
                                                  padding: '2px 3px',
                                                  boxDecorationBreak: 'clone',
                                                  WebkitBoxDecorationBreak: 'clone',
                                                }}
                                              >
                                                {vals.cur?.passage}
                                              </mark>
                                            </p>
                                          </figure>
                                        </>
                                      ) : null}
                                      <div
                                        style={{
                                          borderTop: '1.5px solid var(--day-line)',
                                          paddingTop: '16px',
                                          display: 'flex',
                                          gap: '10px',
                                          flexWrap: 'wrap',
                                          alignItems: 'center',
                                        }}
                                      >
                                        {vals.cur?.unchecked ? (
                                          <>
                                            <button type="button" className="btn btn-primary" onClick={vals.markChecked}>
                                              {vals.markLabel}
                                            </button>
                                          </>
                                        ) : null}
                                        {vals.cur?.checked ? (
                                          <>
                                            <button type="button" className="btn btn-line" onClick={vals.uncheck}>
                                              {'Mark as not checked'}
                                            </button>
                                          </>
                                        ) : null}
                                        <button type="button" className="btn btn-line" onClick={vals.startEdit}>
                                          {'Edit question'}
                                        </button>
                                        {vals.cur?.canReplace ? (
                                          <button type="button" className="btn btn-line" onClick={vals.replaceAI}>
                                            {'Replace with a new AI version'}
                                          </button>
                                        ) : null}
                                        <button type="button" className="btn btn-danger" onClick={vals.removeQ}>
                                          {'Delete question'}
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                                {vals.editing ? (
                                  <>
                                    <form onSubmit={vals.saveChecked} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                      {vals.d?.isNew ? (
                                        <>
                                          <div className="field">
                                            <label htmlFor="ed-type">{'Puzzle type'}</label>
                                            <select className="input" id="ed-type" value={vals.d?.type} onChange={vals.setDType}>
                                              <option value="mc">{'Multiple choice clue'}</option>
                                              <option value="dose">{'Dose lock'}</option>
                                              <option value="order">{'Put it in order'}</option>
                                              <option value="pairs">{'Match the pairs'}</option>
                                              <option value="select">{'Select all that apply'}</option>
                                            </select>
                                          </div>
                                        </>
                                      ) : null}
                                      <div className="field">
                                        <label htmlFor="ed-q">{'Question'}</label>
                                        <textarea
                                          className="input"
                                          id="ed-q"
                                          rows="3"
                                          value={vals.d?.prompt}
                                          onChange={vals.setD?.prompt}
                                        />
                                      </div>
                                      {vals.isCase ? (
                                        <div className="field">
                                          <label htmlFor="ed-c">{'What the patient\u2019s chart shows at this step'}</label>
                                          <textarea
                                            className="input"
                                            id="ed-c"
                                            rows="6"
                                            value={vals.d?.chart || ''}
                                            onChange={vals.setD?.chart}
                                          />
                                          <span className="help">
                                            {'The first line is the heading. Then put one finding on each line, such as Heart rate: 84.'}
                                          </span>
                                        </div>
                                      ) : null}
                                      <fieldset
                                        style={{
                                          border: '0',
                                          padding: '0',
                                          margin: '0',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '8px',
                                        }}
                                      >
                                        <legend
                                          style={{ fontWeight: '650', fontSize: 'var(--text-sm)', padding: '0', marginBottom: '6px' }}
                                        >
                                          {vals.dHead}
                                        </legend>
                                        {(vals.dRows ?? []).map((r, i1) => (
                                          <React.Fragment key={i1}>
                                            <div className="ans-row">
                                              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                                {r?.tick ? (
                                                  <>
                                                    <input
                                                      type="checkbox"
                                                      checked={r?.ok}
                                                      onChange={r?.toggle}
                                                      aria-label={r?.okLabel}
                                                      style={{ width: '26px', height: '26px', accentColor: '#0E5A4C', flex: 'none' }}
                                                    />
                                                  </>
                                                ) : null}
                                                {r?.num ? (
                                                  <>
                                                    <span className="label">{r?.n}</span>
                                                  </>
                                                ) : null}
                                                <input className="input" aria-label={r?.aLabel} value={r?.a} onChange={r?.setA} />
                                                {r?.two ? (
                                                  <>
                                                    <input className="input" aria-label={r?.bLabel} value={r?.b} onChange={r?.setB} />
                                                  </>
                                                ) : null}
                                                {r?.can ? (
                                                  <>
                                                    <button
                                                      type="button"
                                                      className="btn btn-line btn-icon"
                                                      aria-label={r?.rmLabel}
                                                      onClick={r?.remove}
                                                    >
                                                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                                        <path
                                                          d="M2 2l10 10M12 2L2 12"
                                                          stroke="currentColor"
                                                          strokeWidth="2.2"
                                                          strokeLinecap="round"
                                                        />
                                                      </svg>
                                                    </button>
                                                  </>
                                                ) : null}
                                              </div>
                                              {r?.hasWhy ? (
                                                <input
                                                  className="input ans-why"
                                                  aria-label={r?.whyLabel + ' (answer ' + r?.n + ')'}
                                                  placeholder={r?.whyLabel}
                                                  value={r?.why}
                                                  onChange={r?.setWhy}
                                                />
                                              ) : null}
                                            </div>
                                          </React.Fragment>
                                        ))}
                                        {vals.dMore ? (
                                          <>
                                            <button
                                              type="button"
                                              className="btn btn-text btn-small"
                                              style={{ alignSelf: 'flex-start' }}
                                              onClick={vals.addRow}
                                            >
                                              {vals.dMoreLabel}
                                            </button>
                                          </>
                                        ) : null}
                                      </fieldset>
                                      <div className="field">
                                        <label htmlFor="ed-x">{'Explanation'}</label>
                                        <textarea className="input" id="ed-x" rows="2" value={vals.d?.expl} onChange={vals.setD?.expl} />
                                      </div>
                                      <div className="field">
                                        <label htmlFor="ed-h">{'Hint'}</label>
                                        <input className="input" id="ed-h" value={vals.d?.hint} onChange={vals.setD?.hint} />
                                      </div>
                                      <div className="two" style={{ gap: '16px' }}>
                                        <div className="field">
                                          <label htmlFor="ed-t">{'Topic'}</label>
                                          <input className="input" id="ed-t" value={vals.d?.topic} onChange={vals.setD?.topic} />
                                        </div>
                                        <div className="field">
                                          <label htmlFor="ed-d">{'Difficulty'}</label>
                                          <select className="input" id="ed-d" value={vals.d?.diff} onChange={vals.setD?.diff}>
                                            <option>{'Easier'}</option>
                                            <option>{'Medium'}</option>
                                            <option>{'Harder'}</option>
                                          </select>
                                        </div>
                                      </div>
                                      {vals.editErr ? (
                                        <>
                                          <p className="err" role="alert">
                                            {vals.editErr}
                                          </p>
                                        </>
                                      ) : null}
                                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                        <button type="submit" className="btn btn-primary">
                                          {'Save and mark as checked'}
                                        </button>
                                        <button type="button" className="btn btn-line" onClick={vals.saveLater}>
                                          {'Save, check later'}
                                        </button>
                                        <button type="button" className="btn btn-text" onClick={vals.cancelEdit}>
                                          {'Cancel'}
                                        </button>
                                      </div>
                                    </form>
                                  </>
                                ) : null}
                              </section>
                            </>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                    {vals.tab?.rules ? (
                      <>
                        <div className="two">
                          <section className="card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <h2 style={{ fontSize: '21px' }}>{'Puzzle types'}</h2>
                            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>
                              {'Turn one off and its questions stay in your list but leave the room.'}
                            </p>
                            {(vals.typeRows ?? []).map((t, i1) => (
                              <React.Fragment key={i1}>
                                <label className="switch" style={{ borderBottom: '1.5px solid var(--day-line)' }}>
                                  <input type="checkbox" role="switch" checked={t?.on} onChange={t?.toggle} />
                                  <span style={{ flex: '1', padding: '8px 0' }}>
                                    <strong>{t?.name}</strong>
                                    <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>
                                      {t?.note}
                                    </span>
                                  </span>
                                  <span style={{ fontSize: 'var(--text-sm)' }}>{t?.count}</span>
                                </label>
                              </React.Fragment>
                            ))}
                          </section>
                          <section className="card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                            <h2 style={{ fontSize: '21px' }}>{'Game settings'}</h2>
                            {(vals.steppers ?? []).map((s, i1) => (
                              <React.Fragment key={i1}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} role="group" aria-label={s?.name}>
                                  <div style={{ flex: '1' }}>
                                    <strong>{s?.name}</strong>
                                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{s?.note}</div>
                                  </div>
                                  <button
                                    type="button"
                                    className="btn btn-line btn-icon"
                                    aria-label={s?.less}
                                    disabled={s?.min}
                                    onClick={s?.dec}
                                  >
                                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                      <path d="M2 7h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                                    </svg>
                                  </button>
                                  <output className="label" style={{ fontSize: '17px', minWidth: '62px', textAlign: 'center' }}>
                                    {s?.value}
                                  </output>
                                  <button
                                    type="button"
                                    className="btn btn-line btn-icon"
                                    aria-label={s?.more}
                                    disabled={s?.max}
                                    onClick={s?.inc}
                                  >
                                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                      <path d="M2 7h10M7 2v10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                                    </svg>
                                  </button>
                                </div>
                              </React.Fragment>
                            ))}
                            <div className="field">
                              <span className="lab">{'Difficulty of new AI versions'}</span>
                              <div
                                className="seg"
                                role="group"
                                aria-label="Difficulty of new AI versions"
                                style={{ alignSelf: 'flex-start' }}
                              >
                                {(vals.levels ?? []).map((l, i1) => (
                                  <React.Fragment key={i1}>
                                    <button type="button" aria-pressed={l?.on} onClick={l?.pick}>
                                      {l?.name}
                                    </button>
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>
                            <div className="field">
                              <span className="lab">{'Show explanations'}</span>
                              <div className="seg" role="group" aria-label="Show explanations" style={{ alignSelf: 'flex-start' }}>
                                <button type="button" aria-pressed={vals.ex?.each} onClick={vals.ex?.toEach}>
                                  {'After each puzzle'}
                                </button>
                                <button type="button" aria-pressed={vals.ex?.end} onClick={vals.ex?.toEnd}>
                                  {'At the end'}
                                </button>
                              </div>
                            </div>
                            <label className="switch">
                              <input type="checkbox" role="switch" checked={vals.room?.extra} onChange={vals.toggleExtra} />
                              <span>
                                <strong>{'Offer extra time'}</strong>
                                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>
                                  {'Students can choose 1.5 times the limit before they start.'}
                                </span>
                              </span>
                            </label>
                          </section>
                        </div>
                      </>
                    ) : null}
                    {vals.tab?.look ? (
                      <>
                        <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '26px' }}>
                          <div className="field">
                            <span className="lab">{'Theme'}</span>
                            <span className="help">
                              {'Each theme has its own artwork, animation, and sounds. Students choose whether to turn sound on.'}
                            </span>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '16px' }}>
                              {(vals.themes ?? []).map((t, i1) => (
                                <React.Fragment key={i1}>
                                  <label className="pick" style={{ flexDirection: 'column', alignItems: 'stretch', padding: '10px' }}>
                                    <span
                                      style={{
                                        display: 'block',
                                        height: '168px',
                                        position: 'relative',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <Scene motion={'off'} h={'100%'} theme={t?.id} lit={4} />
                                    </span>
                                    <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                      <input type="radio" name="theme" checked={t?.on} onChange={t?.pick} />
                                      <strong>{t?.name}</strong>
                                    </span>
                                  </label>
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                          <div className="field">
                            <span className="lab">{'Light and button color'}</span>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                              {(vals.accents ?? []).map((a, i1) => (
                                <React.Fragment key={i1}>
                                  <label className="pick">
                                    <input type="radio" name="accent" checked={a?.on} onChange={a?.pick} />
                                    <span data-theme={vals.room?.theme}>
                                      <span data-accent={a?.id}>
                                        <span
                                          style={{
                                            display: 'block',
                                            width: '26px',
                                            height: '26px',
                                            borderRadius: '6px',
                                            background: 'var(--lamp)',
                                            border: '1.5px solid var(--day-ink)',
                                          }}
                                        />
                                      </span>
                                    </span>
                                    {a?.name}
                                  </label>
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                          <div className="field">
                            <span className="lab">{'Cover image'}</span>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                              {(vals.covers ?? []).map((c, i1) => (
                                <React.Fragment key={i1}>
                                  <label className="pick" style={{ flexDirection: 'column', alignItems: 'stretch', padding: '8px' }}>
                                    <span
                                      style={{
                                        display: 'block',
                                        height: '92px',
                                        position: 'relative',
                                        borderRadius: '6px',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <Scene
                                        motion={'off'}
                                        h={'100%'}
                                        theme={vals.room?.theme}
                                        accent={vals.room?.accent}
                                        cover={c?.id}
                                        lit={4}
                                      />
                                    </span>
                                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: 'var(--text-sm)' }}>
                                      <input type="radio" name="cover" checked={c?.on} onChange={c?.pick} />
                                      {c?.name}
                                    </span>
                                  </label>
                                </React.Fragment>
                              ))}
                            </div>
                            <label htmlFor="cov-up" style={{ marginTop: '8px' }}>
                              {'Or upload your own image'}
                            </label>
                            <input
                              id="cov-up"
                              type="file"
                              accept="image/*"
                              onChange={vals.uploadCover}
                              style={{ minHeight: '44px', paddingTop: '8px' }}
                            />
                          </div>
                          <div className="field">
                            <label htmlFor="rm-title">{'Room title'}</label>
                            <input className="input" id="rm-title" value={vals.room?.title} onChange={vals.setTitle} maxLength="60" />
                          </div>
                          <div className="field">
                            <label htmlFor="rm-story">{'Opening story'}</label>
                            <textarea className="input" id="rm-story" rows="4" value={vals.room?.story} onChange={vals.setStory} />
                            <span className="help">{'Students read this before the clock starts. Two or three sentences work best.'}</span>
                          </div>
                        </div>
                      </>
                    ) : null}
                  </div>
                  <aside
                    className="pv"
                    aria-label="Live preview"
                    style={{ position: 'sticky', top: '16px', display: 'flex', flexDirection: 'column', gap: '10px', width: '312px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <h2 style={{ fontSize: '18px' }}>{'What students see'}</h2>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--day-ink-soft)' }}>{'Updates live'}</span>
                    </div>
                    <div className="seg" role="group" aria-label="Preview screen">
                      {(vals.pvTabs ?? []).map((t, i1) => (
                        <React.Fragment key={i1}>
                          <button type="button" style={{ flex: '1', padding: '0 6px' }} aria-pressed={t?.on} onClick={t?.pick}>
                            {t?.name}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <div
                      style={{
                        width: '312px',
                        height: '624px',
                        borderRadius: '26px',
                        overflow: 'hidden',
                        position: 'relative',
                        border: '6px solid var(--day-ink)',
                        background: 'var(--day-ink)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          top: '0',
                          width: '390px',
                          height: '796px',
                          transform: 'scale(.7692)',
                          transformOrigin: '0 0',
                        }}
                      >
                        <RoomPreview
                          uid={'pv'}
                          start={vals.pvStart}
                          theme={vals.room?.theme}
                          accent={vals.room?.accent}
                          cover={vals.room?.cover}
                          coverImg={vals.room?.coverImg}
                          title={vals.room?.title}
                          story={vals.room?.story}
                          questions={vals.included}
                          mins={vals.room?.mins}
                          hints={vals.room?.hints}
                          tries={vals.room?.tries}
                          explain={vals.room?.explain}
                          extra={vals.room?.extra}
                          patient={vals.room?.patient}
                          w={'390px'}
                          h={'796px'}
                        />
                      </div>
                    </div>
                  </aside>
                </div>
              </main>
            </>
          ) : null}
          {vals.is?.approve ? (
            <>
              <main
                className="wrap"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'flex-start', justifyContent: 'center' }}
              >
                <div style={{ width: vals.apv?.w, maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="seg" role="group" aria-label="Preview size" style={{ alignSelf: 'center' }}>
                    <button type="button" aria-pressed={vals.apv?.phone} onClick={vals.apv?.toPhone}>
                      {'Phone'}
                    </button>
                    <button type="button" aria-pressed={vals.apv?.desk} onClick={vals.apv?.toDesk}>
                      {'Computer'}
                    </button>
                  </div>
                  <div
                    style={{
                      height: vals.apv?.h,
                      borderRadius: '30px',
                      overflow: 'hidden',
                      position: 'relative',
                      border: '6px solid var(--day-ink)',
                    }}
                  >
                    <RoomPreview
                      uid={'ap'}
                      start={'landing'}
                      theme={vals.room?.theme}
                      accent={vals.room?.accent}
                      cover={vals.room?.cover}
                      coverImg={vals.room?.coverImg}
                      title={vals.room?.title}
                      story={vals.room?.story}
                      questions={vals.included}
                      mins={vals.room?.mins}
                      hints={vals.room?.hints}
                      tries={vals.room?.tries}
                      explain={vals.room?.explain}
                      extra={vals.room?.extra}
                      patient={vals.room?.patient}
                      w={'100%'}
                      h={vals.apv?.ih}
                    />
                  </div>
                </div>
                <div style={{ flex: '1 1 420px', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div>
                    <h1 data-focus="" tabIndex="-1" style={{ fontSize: '36px', fontWeight: '750' }}>
                      {'Play it, then approve it'}
                    </h1>
                    <p style={{ color: 'var(--day-ink-soft)', marginTop: '8px' }}>
                      {'This is the room exactly as students get it. Nothing you do here is recorded.'}
                    </p>
                  </div>
                  <section className="card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <h2 style={{ fontSize: '21px' }}>{vals.inclLine}</h2>
                    {vals.hasUnchecked ? (
                      <>
                        <div style={{ background: 'var(--warn-bg)', color: 'var(--tape-ink)', borderRadius: '12px', padding: '14px 16px' }}>
                          <strong style={{ display: 'block', marginBottom: '6px' }}>{vals.uncheckedLine}</strong>
                          <ul style={{ display: 'flex', flexDirection: 'column' }}>
                            {(vals.uncheckedQs ?? []).map((u, i1) => (
                              <React.Fragment key={i1}>
                                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                  <span className="clamp" style={{ flex: '1', WebkitLineClamp: '1', fontSize: 'var(--text-sm)' }}>
                                    {u?.n}
                                    {'. '}
                                    {u?.prompt}
                                  </span>
                                  <button
                                    type="button"
                                    className="btn btn-text btn-small"
                                    ref={(el) => {
                                      if (el) {
                                        el.style.setProperty('color', 'var(--tape-ink)', 'important');
                                      }
                                    }}
                                    aria-label={u?.goLabel}
                                    onClick={u?.goCheck}
                                  >
                                    {'Check it'}
                                  </button>
                                </li>
                              </React.Fragment>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : null}
                    {vals.allChecked ? (
                      <>
                        <p style={{ color: 'var(--ok)', fontWeight: '650', display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                            <path
                              d="M3 10.5l4.5 4.5L17 5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {"You've checked every one."}
                        </p>
                      </>
                    ) : null}
                    <dl
                      style={{ margin: '0', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '6px 20px', fontSize: 'var(--text-sm)' }}
                    >
                      {(vals.summary ?? []).map((s, i1) => (
                        <React.Fragment key={i1}>
                          <div style={{ display: 'contents' }}>
                            <dt style={{ color: 'var(--day-ink-soft)' }}>{s?.k}</dt>
                            <dd style={{ margin: '0', fontWeight: '600' }}>{s?.v}</dd>
                          </div>
                        </React.Fragment>
                      ))}
                    </dl>
                  </section>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-primary" disabled={vals.noneIn} onClick={vals.askApprove}>
                      {vals.approveLabel}
                    </button>
                    <button type="button" className="btn btn-line" onClick={vals.go?.customize}>
                      {'Go back and change something'}
                    </button>
                  </div>
                </div>
              </main>
            </>
          ) : null}
          {vals.is?.share ? (
            <>
              <main className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <h1 data-focus="" tabIndex="-1" style={{ fontSize: '36px', fontWeight: '750' }}>
                    {vals.shareTitle}
                  </h1>
                  <span className={vals.liveChip}>{vals.liveWord}</span>
                </div>
                <div className="two">
                  <section className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="field">
                      <label htmlFor="lnk">{'Student link'}</label>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <input
                          id="lnk"
                          className="input label"
                          style={{ flex: '1 1 240px', width: 'auto', fontSize: '15px' }}
                          readOnly
                          value="erooms.example/r/night-shift"
                        />
                        <button type="button" className="btn btn-primary" onClick={vals.copyLink}>
                          {vals.copyLabel}
                        </button>
                      </div>
                      <span className="help">{'This is a sample. Real links are not working yet, so do not send it to your class.'}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
                      <div className="field">
                        <label htmlFor="op">{'Opens'}</label>
                        <input className="input" type="datetime-local" id="op" value={vals.opens} onChange={vals.setOpens} />
                      </div>
                      <div className="field">
                        <label htmlFor="cl">{'Closes'}</label>
                        <input
                          className="input"
                          type="datetime-local"
                          id="cl"
                          value={vals.closes}
                          onChange={vals.setCloses}
                          aria-invalid={vals.dateBad}
                        />
                      </div>
                    </div>
                    {vals.dateBad ? (
                      <>
                        <p className="err" role="alert">
                          {'The closing time is before the opening time. Pick a later one.'}
                        </p>
                      </>
                    ) : null}
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <a className="btn btn-line" href="#/play/mine" target="_blank" rel="noreferrer" onClick={vals.keepForPlay}>
                        {'Open it as a student'}
                      </a>
                      <button type="button" className="btn btn-line" onClick={vals.go?.results}>
                        {'See results'}
                      </button>
                      {vals.isLive ? (
                        <>
                          <button type="button" className="btn btn-danger" onClick={vals.askClose}>
                            {'Close this room'}
                          </button>
                        </>
                      ) : null}
                      {vals.isClosed ? (
                        <>
                          <button type="button" className="btn btn-primary" onClick={vals.reopen}>
                            {'Open the room again'}
                          </button>
                        </>
                      ) : null}
                    </div>
                  </section>
                  <section
                    className="card"
                    style={{
                      padding: '28px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '18px',
                      textAlign: 'center',
                    }}
                  >
                    <h2 style={{ fontSize: '21px' }}>{'For the classroom screen'}</h2>
                    <svg
                      role="img"
                      aria-label="QR code for erooms.example/r/night-shift"
                      width="240"
                      height="240"
                      viewBox="-3 -3 35 35"
                      shapeRendering="crispEdges"
                    >
                      <rect x="-3" y="-3" width="35" height="35" fill="#fff" />
                      <path d={vals.qr} fill="#10302C" />
                    </svg>
                    <button type="button" className="btn btn-line" onClick={vals.showQR}>
                      {'Show it full screen'}
                    </button>
                  </section>
                </div>
              </main>
            </>
          ) : null}
          {vals.is?.results ? (
            <>
              <main className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <h1 data-focus="" tabIndex="-1" style={{ fontSize: '36px', fontWeight: '750' }}>
                    {vals.resHead}
                  </h1>
                  <p style={{ color: 'var(--day-ink-soft)', marginTop: '6px' }}>{vals.resNote}</p>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))',
                    gap: '24px',
                    alignItems: 'start',
                  }}
                >
                  <section className="card" style={{ padding: '24px' }}>
                    <h2 style={{ fontSize: '23px' }}>{'What to teach again'}</h2>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)', margin: '4px 0 18px' }}>
                      {'Students who missed each question on their first try, out of '}
                      {vals.resOf}
                    </p>
                    <ol style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                      {(vals.missed ?? []).map((m, i1) => (
                        <React.Fragment key={i1}>
                          <li>
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between', alignItems: 'baseline' }}>
                              <strong>{m?.q}</strong>
                              <span className="label" style={{ fontSize: '16px' }}>
                                {m?.n}
                              </span>
                            </div>
                            <div
                              aria-hidden="true"
                              style={{ height: '14px', borderRadius: '0 4px 4px 0', background: 'var(--day-sunk)', margin: '6px 0' }}
                            >
                              <div style={{ height: '100%', borderRadius: '0 4px 4px 0', background: m?.color, width: m?.w }} />
                            </div>
                            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>{m?.note}</p>
                          </li>
                        </React.Fragment>
                      ))}
                    </ol>
                  </section>
                  <section className="card" style={{ padding: '24px 8px 8px' }}>
                    <h2 style={{ fontSize: '23px', padding: '0 16px 10px' }}>{'Who has played'}</h2>
                    <div style={{ overflowX: 'auto' }} tabIndex="0" role="region" aria-label="Student results table">
                      <table className="data" style={{ minWidth: '440px' }}>
                        <thead>
                          <tr>
                            <th scope="col" style={{ width: '32%' }}>
                              {'Student'}
                            </th>
                            <th scope="col" style={{ width: '30%' }}>
                              {'Result'}
                            </th>
                            <th scope="col" style={{ width: '22%', textAlign: 'right' }}>
                              {'Right first try'}
                            </th>
                            <th scope="col" style={{ width: '16%', textAlign: 'right' }}>
                              {'Time'}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">{'Maya Okafor'}</th>
                            <td>{'Escaped'}</td>
                            <td style={{ textAlign: 'right' }}>{'5 of 5'}</td>
                            <td style={{ textAlign: 'right' }}>{'11:42'}</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Theo Lindqvist'}</th>
                            <td>{'Escaped'}</td>
                            <td style={{ textAlign: 'right' }}>{'4 of 5'}</td>
                            <td style={{ textAlign: 'right' }}>{'12:58'}</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Priya Raman'}</th>
                            <td>{'Escaped'}</td>
                            <td style={{ textAlign: 'right' }}>{'4 of 5'}</td>
                            <td style={{ textAlign: 'right' }}>{'13:20'}</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Marcus Bell'}</th>
                            <td>{'Escaped'}</td>
                            <td style={{ textAlign: 'right' }}>{'3 of 5'}</td>
                            <td style={{ textAlign: 'right' }}>{'16:05'}</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Ana Duarte'}</th>
                            <td>{'Ran out of time'}</td>
                            <td style={{ textAlign: 'right' }}>{'2 of 5'}</td>
                            <td style={{ textAlign: 'right' }}>{'20:00'}</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Joon Park'}</th>
                            <td>{'Ran out of time'}</td>
                            <td style={{ textAlign: 'right' }}>{'2 of 5'}</td>
                            <td style={{ textAlign: 'right' }}>{'20:00'}</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Grace Whitfield'}</th>
                            <td>{'Not played yet'}</td>
                            <td style={{ textAlign: 'right' }}>{'None'}</td>
                            <td style={{ textAlign: 'right' }}>{'None'}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p style={{ padding: '12px 16px', fontSize: 'var(--text-sm)', color: 'var(--day-ink-soft)' }}>
                      {'Showing the first 7 students.'}
                    </p>
                  </section>
                </div>
              </main>
            </>
          ) : null}
          {vals.dlg ? (
            <>
              <div className="scrim" onKeyDown={vals.escDlg}>
                {vals.dlgApprove ? (
                  <>
                    <div
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="d1"
                      className="card"
                      style={{ maxWidth: '520px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '18px' }}
                    >
                      <h2 id="d1" data-dlg="" tabIndex="-1" style={{ fontSize: '26px' }}>
                        {vals.dlgTitle}
                      </h2>
                      {vals.hasUnchecked ? (
                        <>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <p
                              style={{ display: 'flex', gap: '10px', background: 'var(--warn-bg)', padding: '14px', borderRadius: '10px' }}
                            >
                              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 3L2 21h20z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                <path d="M12 10v5M12 18v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                              </svg>
                              <span>
                                <strong>{vals.uncheckedLine}</strong>
                                {" Students would see AI wording you haven't confirmed."}
                              </span>
                            </p>
                            <label className="pick" htmlFor="ack">
                              <input id="ack" type="checkbox" checked={vals.ack} onChange={vals.toggleAck} />
                              <span>{'Approve anyway, including unchecked questions'}</span>
                            </label>
                          </div>
                        </>
                      ) : null}
                      <p>{'Students can join as soon as the room opens. You can still close it at any time.'}</p>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <button type="button" className="btn btn-primary" disabled={vals.needAck} onClick={vals.approve}>
                          {'Approve and get the link'}
                        </button>
                        <button type="button" className="btn btn-line" onClick={vals.closeDlg}>
                          {'Not yet'}
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {vals.dlgClose ? (
                  <>
                    <div
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="d2"
                      className="card"
                      style={{ maxWidth: '480px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '18px' }}
                    >
                      <h2 id="d2" data-dlg="" tabIndex="-1" style={{ fontSize: '26px' }}>
                        {'Close this room?'}
                      </h2>
                      <p>{'The link will stop working for new players. Results stay here, and you can open the room again.'}</p>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <button type="button" className="btn btn-danger" onClick={vals.closeRoom}>
                          {'Close the room'}
                        </button>
                        <button type="button" className="btn btn-line" onClick={vals.closeDlg}>
                          {'Keep it open'}
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {vals.dlgQR ? (
                  <>
                    <div
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="d3"
                      className="card"
                      style={{
                        padding: '32px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '18px',
                        textAlign: 'center',
                      }}
                    >
                      <h2 id="d3" data-dlg="" tabIndex="-1" style={{ fontSize: 'clamp(26px, 4vw, 44px)' }}>
                        {'Scan to join the room'}
                      </h2>
                      <svg
                        role="img"
                        aria-label="QR code"
                        style={{ width: 'min(56vh, 76vw)', height: 'auto' }}
                        viewBox="-3 -3 35 35"
                        shapeRendering="crispEdges"
                      >
                        <path d={vals.qr} fill="#10302C" />
                      </svg>
                      <p className="label" style={{ fontSize: 'clamp(17px, 2.4vw, 28px)' }}>
                        {'erooms.example/r/night-shift'}
                      </p>
                      <button type="button" className="btn btn-line" onClick={vals.closeDlg}>
                        {'Close full screen'}
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
          <div
            role="status"
            aria-live="polite"
            style={{
              position: 'fixed',
              left: '0',
              right: '0',
              bottom: '20px',
              display: 'flex',
              justifyContent: 'center',
              zIndex: '50',
              pointerEvents: 'none',
            }}
          >
            {vals.toast ? (
              <>
                <div
                  style={{
                    pointerEvents: 'auto',
                    background: 'var(--day-ink)',
                    color: '#fff',
                    borderRadius: '12px',
                    padding: '8px 10px 8px 20px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    minHeight: '52px',
                  }}
                >
                  {vals.toast}
                  {vals.canUndo ? (
                    <>
                      <button
                        type="button"
                        className="btn btn-small"
                        style={{ background: 'var(--tape)', color: 'var(--tape-ink)' }}
                        onClick={vals.undo}
                      >
                        {'Undo'}
                      </button>
                    </>
                  ) : null}
                  <button
                    type="button"
                    className="btn btn-small"
                    style={{ background: 'transparent', color: '#fff' }}
                    onClick={vals.hideToast}
                  >
                    {'Dismiss'}
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </>
    );
  }
}
