import React, { useEffect, useRef, useState } from 'react';
import SceneDesk from './components/SceneDesk.jsx';

/* The intro plays the product in miniature: five objects in the room light up, each gives one
   number of the exit code, the door opens, and the two ways in appear.
   Steps: 0 dark room, 1 to 5 one object each, 6 door open, 7 choices shown. */
const CODE = [['order', '4'], ['pairs', '1'], ['dose', '7'], ['select', '2'], ['mc', '9']];
const DOOR = CODE.length + 1;
const END = DOOR + 1;
/* How long each step waits before the next one, in milliseconds. */
const BEAT = { dark: 800, object: 430, door: 560, choices: 950 };
const SEEN = 'erooms-intro-seen';

/* The intro plays once per browser tab on every device. Where the device asks for reduced
   motion, tokens.css removes all animation, so the same steps appear without movement. */
function startStep() {
  try {
    if (window.sessionStorage.getItem(SEEN)) return END;
  } catch (x) {}
  return 0;
}

export default function Splash() {
  const [step, setStep] = useState(startStep);
  const playing = step < END;
  /* The promo video opens in a dialog and is only loaded once someone asks for it. */
  const [watching, setWatching] = useState(false);
  const dialog = useRef(null);
  useEffect(() => { if (watching && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [watching]);

  useEffect(() => {
    if (!playing) {
      try { window.sessionStorage.setItem(SEEN, '1'); } catch (x) {}
      return undefined;
    }
    const wait = step === 0 ? BEAT.dark : step < CODE.length ? BEAT.object : step === CODE.length ? BEAT.door : BEAT.choices;
    const t = setTimeout(() => setStep((s) => s + 1), wait);
    return () => clearTimeout(t);
  }, [step, playing]);

  /* Any key skips the intro, so nobody has to sit through it. */
  useEffect(() => {
    if (!playing) return undefined;
    const skip = () => setStep(END);
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, [playing]);

  const found = Math.min(step, CODE.length);
  const states = Object.fromEntries(CODE.slice(0, found).map(([object]) => [object, 'solved']));

  return (
    <main className="er night splash" data-theme="simlab" data-playing={playing} onPointerDown={playing ? () => setStep(END) : undefined}>
      <div className="splash-room" aria-hidden="true">
        <SceneDesk h="100%" theme="simlab" lit={found} states={states} open={step >= DOOR} motion={playing ? 'on' : undefined} />
      </div>
      <div className="splash-scrim" aria-hidden="true" />

      <div className="splash-top">
        {playing ? (
          <button type="button" className="btn btn-night btn-small" onClick={() => setStep(END)}>Skip intro</button>
        ) : (
          <button type="button" className="btn btn-night btn-small" onClick={() => setStep(0)}>Replay intro</button>
        )}
      </div>

      <div className="splash-code" role="img" aria-label={'Exit code, ' + found + ' of ' + CODE.length + ' numbers found'}>
        {CODE.map(([object, n], i) => (
          <span key={object} className="digit" data-on={i < found}>{i < found ? n : '?'}</span>
        ))}
      </div>

      <div className="splash-in">
        <div className="splash-brand">
          <h1 className="splash-late" data-shown={!playing}>eRooms</h1>
          <p className="splash-late splash-lede" data-shown={!playing}>Escape rooms made from your course material. Every right answer is one number closer to the door.</p>
          <div className="splash-late splash-watch" data-shown={!playing}>
            <button type="button" className="btn btn-night" onClick={() => setWatching(true)}>
              <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
              Watch the video
            </button>
          </div>
        </div>
        <nav className="splash-go splash-late" data-shown={!playing} aria-label="Choose how you use eRooms">
          <a className="splash-way splash-student" href="#/play/simlab">
            <strong>I’m a student</strong>
            <span>Play the room your professor sent</span>
          </a>
          <a className="splash-way splash-professor" href="#/professor">
            <strong>I’m a professor</strong>
            <span>Build a room from your material</span>
          </a>
        </nav>
      </div>

      {watching ? (
        <dialog ref={dialog} className="splash-video" aria-label="eRooms video" onClose={() => setWatching(false)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
          <form method="dialog"><button className="btn btn-night btn-small">Close</button></form>
          <video src="./promo.mp4" poster="./promo-poster.jpg" controls autoPlay playsInline />
        </dialog>
      ) : null}
    </main>
  );
}
