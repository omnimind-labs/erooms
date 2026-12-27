import React, { useLayoutEffect, useRef, useState } from 'react';
import SceneDesk from './components/SceneDesk.jsx';
import { playIntro } from './lib/intro.js';

/* The landing page: the simulation lab with its door open, and the two ways in. The animated
   intro (src/lib/intro.js) plays over it once per browser tab, then hands over to the page. */
const CODE = [['order', '4'], ['pairs', '1'], ['dose', '7'], ['select', '2'], ['mc', '9']];
const STATES = Object.fromEntries(CODE.map(([object]) => [object, 'solved']));
const SEEN = 'erooms-intro-seen';

function seen() {
  try { return !!window.sessionStorage.getItem(SEEN); } catch (x) { return false; }
}

export default function Splash() {
  /* 0 means no intro. Each replay adds one, which starts the effect again. */
  const [run, setRun] = useState(() => (seen() ? 0 : 1));
  const [shown, setShown] = useState(() => run === 0);
  const title = useRef(null);

  /* Before the first paint, so the page never flashes ahead of its intro. */
  useLayoutEffect(() => {
    if (!run) return undefined;
    let live = true;
    setShown(false);
    const intro = playIntro({
      title: title.current,
      code: CODE.map(([, n]) => n).join(''),
      onReveal: () => { if (live) setShown(true); },
      onDone: () => { if (live) { try { window.sessionStorage.setItem(SEEN, '1'); } catch (x) {} } },
    });
    return () => { live = false; intro.destroy(); };
  }, [run]);

  return (
    <main className="er night splash" data-theme="simlab">
      <div className="splash-room" aria-hidden="true">
        <SceneDesk h="100%" theme="simlab" lit={CODE.length} states={STATES} open motion={shown ? undefined : 'off'} />
      </div>
      <div className="splash-scrim" aria-hidden="true" />

      <div className="splash-top">
        <button type="button" className="btn btn-night btn-small" onClick={() => setRun(run + 1)}>Replay intro</button>
      </div>

      <div className="splash-code" role="img" aria-label={'Exit code, all ' + CODE.length + ' numbers found'}>
        {CODE.map(([object, n]) => <span key={object} className="digit" data-on="true">{n}</span>)}
      </div>

      <div className="splash-in">
        <div className="splash-brand">
          <h1 ref={title}>eRooms</h1>
          <p className="splash-late splash-lede" data-shown={shown}>Escape rooms made from your course material. Every right answer is one number closer to the door.</p>
        </div>
        <nav className="splash-go splash-late" data-shown={shown} aria-label="Choose how you use eRooms">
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
    </main>
  );
}
