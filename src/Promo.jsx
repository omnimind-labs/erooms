import React, { useEffect, useMemo, useState } from 'react';
import ProfessorApp from './components/ProfessorApp.jsx';
import StudentGame from './components/StudentGame.jsx';
import SceneDesk from './components/SceneDesk.jsx';
import { SCREENS } from './screens.js';

/* The promo video, as a page. Everything on screen is worked out from one number, the time in
   milliseconds, so it can play live or be stepped frame by frame by tools/record-promo.mjs.
   It is drawn for a 1280 x 720 window, the size of the video. */
const W = 1280;
const H = 720;
const BAND = 150; /* height of the caption band under each screen */
const VIEW = H - BAND;
const FADE = 380;
const COMPONENTS = { ProfessorApp, StudentGame };
const CODE = [['order', '4'], ['pairs', '1'], ['dose', '7'], ['select', '2'], ['mc', '9']];

/* The shots, in order. `id` is a screen of the design; `from` and `pan` are how far down the
   screen the shot starts and how far it travels, in screen pixels; `fit` shows the whole screen. Durations are milliseconds. */
export const SHOTS = [
  { kind: 'open', dur: 5200 },
  { kind: 'screen', who: 'For professors', id: 'P04', pan: 150, dur: 3800, text: 'Add your syllabus or a quiz.' },
  { kind: 'screen', who: 'For professors', id: 'P06', pan: 120, dur: 4200, text: 'eRooms writes the questions. You check every one.' },
  { kind: 'screen', who: 'For professors', id: 'P09', from: 90, pan: 200, dur: 3800, text: 'Choose the room, the story and the rules.' },
  { kind: 'screen', who: 'For professors', id: 'P11', pan: 90, dur: 3600, text: 'Share one link with your class.' },
  { kind: 'screen', who: 'For students', id: 'L01', fit: true, dur: 3800, text: 'Open the link. The door locks behind you.' },
  { kind: 'screen', who: 'For students', id: 'D12', fit: true, dur: 4200, text: 'Every right answer is one number closer to the door.' },
  { kind: 'screen', who: 'For students', id: 'D33', fit: true, dur: 3600, text: 'Beat the clock and escape.' },
  { kind: 'screen', who: 'For professors', id: 'P12', pan: 170, dur: 4000, text: 'See what to teach again.' },
  { kind: 'end', dur: 4800 },
];
export const TOTAL = SHOTS.reduce((sum, s) => sum + s.dur, 0);

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = (x) => { const p = clamp(x, 0, 1); return p * p * (3 - 2 * p); };
/* Fades a shot in at its start and out at its end. The first shot starts lit and the last stays. */
const fade = (local, dur, first, last) => Math.min(first ? 1 : ease(local / FADE), last ? 1 : ease((dur - local) / FADE));

function Room({ found, open }) {
  const states = Object.fromEntries(CODE.slice(0, found).map(([object]) => [object, 'solved']));
  return <SceneDesk h="100%" theme="simlab" lit={found} states={states} open={open} motion="off" />;
}

function Code({ found }) {
  return (
    <div className="promo-code">
      {CODE.map(([object, n], i) => <span key={object} className="digit" data-on={i < found}>{i < found ? n : '?'}</span>)}
    </div>
  );
}

function Open({ local }) {
  const found = clamp(Math.floor((local - 500) / 430), 0, CODE.length);
  const open = local > 500 + 430 * CODE.length + 250;
  const title = ease((local - 3200) / 600);
  return (
    <>
      <div className="promo-room"><Room found={found} open={open} /></div>
      <div className="promo-scrim" style={{ opacity: 0.35 + 0.65 * title }} />
      <div style={{ opacity: 1 - title }}><Code found={found} /></div>
      <div className="promo-title" style={{ opacity: title, transform: 'translateY(' + (1 - title) * 18 + 'px)' }}>
        <h1>eRooms</h1>
        <p>Escape rooms made from your course material.</p>
      </div>
    </>
  );
}

function End({ local }) {
  const a = ease((local - 300) / 600);
  const b = ease((local - 1100) / 600);
  return (
    <>
      <div className="promo-room"><Room found={CODE.length} open /></div>
      <div className="promo-scrim" />
      <div className="promo-title">
        <h1 style={{ opacity: a }}>eRooms</h1>
        <p style={{ opacity: a }}>Build a room from your material. Play it from a link.</p>
        <p className="promo-url" style={{ opacity: b }}>erooms.digital</p>
      </div>
    </>
  );
}

function ScreenShot({ shot, local }) {
  const screen = SCREENS.find((x) => x.id === shot.id);
  const C = COMPONENTS[screen.component];
  /* The screen itself is built once per shot; only its position changes from frame to frame. */
  const body = useMemo(() => {
    const props = { ...screen.props };
    if (props.h === '100vh') props.h = screen.h + 'px';
    return <C {...props} />;
  }, [shot.id]);
  let scale = W / screen.w;
  let x = 0;
  let y;
  if (shot.fit) {
    /* The whole screen, centred, drifting slightly closer. */
    scale = Math.min(W / screen.w, VIEW / screen.h) * (1 + 0.04 * ease(local / shot.dur));
    x = (W - screen.w * scale) / 2;
    y = (VIEW - screen.h * scale) / 2;
  } else {
    const room = Math.max(0, screen.h * scale - VIEW);
    const from = Math.min(shot.from || 0, room);
    y = -(from + Math.min(shot.pan || 0, room - from) * ease(local / shot.dur));
  }
  const inn = ease(local / 520);
  return (
    <>
      <div className="promo-view" data-fit={!!shot.fit} style={{ height: VIEW }}>
        <div style={{ width: screen.w, height: screen.h, transformOrigin: '0 0', transform: 'translate(' + x + 'px, ' + y + 'px) scale(' + scale + ')' }}>{body}</div>
      </div>
      <div className="promo-band" style={{ height: BAND }}>
        <span className="tape">{shot.who}</span>
        <p style={{ opacity: inn, transform: 'translateY(' + (1 - inn) * 10 + 'px)' }}>{shot.text}</p>
      </div>
    </>
  );
}

export default function Promo() {
  const [t, setT] = useState(0);
  const [live, setLive] = useState(true);

  /* Live playback follows the clock and stops on the last frame. */
  useEffect(() => {
    if (!live) return undefined;
    let raf;
    const t0 = performance.now();
    const tick = (now) => { const next = Math.min(now - t0, TOTAL - 1); setT(next); if (next < TOTAL - 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live]);

  /* The recorder calls this to show one exact moment. */
  useEffect(() => {
    window.__promo = { total: TOTAL, seek: (ms) => { setLive(false); setT(clamp(ms, 0, TOTAL - 1)); } };
    return () => { delete window.__promo; };
  }, []);

  let i = 0;
  let start = 0;
  while (i < SHOTS.length - 1 && t >= start + SHOTS[i].dur) { start += SHOTS[i].dur; i += 1; }
  const shot = SHOTS[i];
  const local = t - start;

  return (
    <main className="er night promo" data-theme="simlab" style={{ width: W, height: H }}>
      <div className="promo-shot" key={i} style={{ opacity: fade(local, shot.dur, i === 0, i === SHOTS.length - 1) }}>
        {shot.kind === 'open' ? <Open local={local} /> : shot.kind === 'end' ? <End local={local} /> : <ScreenShot shot={shot} local={local} />}
      </div>
    </main>
  );
}
