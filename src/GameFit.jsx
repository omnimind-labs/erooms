import React, { useLayoutEffect, useRef, useState } from 'react';
import StudentGame from './components/StudentGame.jsx';
import { ROOMS, roomSet } from './rooms.js';

/* The student game as a game screen: it fills the window and sizes itself.
   1. On a big window the whole game is drawn larger, so it looks the same on any monitor.
   2. When a screen or a puzzle is taller than the window, it first switches to a tighter
      layout (data-tight, in app.css), and then shrinks until everything fits.
   On a phone it scrolls at full size after that, so the text stays easy to read. On a bigger
   screen MIN is the smallest it gets before it scrolls. */
const MIN = 0.8;
const onPhone = () => Math.min(window.innerWidth, window.innerHeight) <= 600;

/* Every theme has its own three-view room (public/rooms/<theme>): once the student has signed up,
   the room takes over, with its own story, clock, puzzles and ending. */
export default function GameFit(props) {
  const host = useRef(null);
  const game = useRef(null);
  const [inRoom, setInRoom] = useState(false);
  const room = ROOMS[props.theme];

  useLayoutEffect(() => {
    if (inRoom) return undefined;
    const el = host.current;
    let last = null, size = '', tight = false, zoom = 1, frame = 0;

    const target = () => {
      const sheet = el.querySelector('.n-sheet');
      if (sheet) return { box: sheet, body: sheet };
      const body = el.querySelector('.n-page');
      return body ? { box: body.closest('.n-scroll') || body.closest('.n-land'), body } : null;
    };
    const apply = (body) => {
      if (el.hasAttribute('data-tight') !== tight) el.toggleAttribute('data-tight', tight);
      body.style.zoom = zoom === 1 ? '' : zoom;
    };

    const fit = () => {
      if (room && game.current && game.current.state.screen === 'story') { setInRoom(true); return; }
      const w = window.innerWidth, h = window.innerHeight;
      if (size !== w + 'x' + h) {
        size = w + 'x' + h;
        const wide = w >= h;
        const all = Math.min(2.6, Math.max(1, Math.min(w / (wide ? 1280 : 480), h / (wide ? 760 : 860))));
        el.style.setProperty('--game-zoom', all.toFixed(3));
        last = null;
      }
      const t = target();
      if (!t) { tight = false; el.removeAttribute('data-tight'); last = null; return; }
      /* A new screen or puzzle starts at full size. Within one, it only ever gets smaller,
         so the panel does not jump up and down as hints and feedback come and go. */
      if (last !== t.body) { last = t.body; tight = false; zoom = 1; }
      const over = () => { apply(t.body); return t.box.scrollHeight > t.box.clientHeight + 1 || t.box.scrollWidth > t.box.clientWidth + 1; };
      if (!over()) return;
      if (!tight) { tight = true; zoom = 1; if (!over()) return; }
      if (onPhone()) return;
      let lo = MIN, hi = zoom;
      for (let i = 0; i < 7; i++) { zoom = (lo + hi) / 2; if (over()) hi = zoom; else lo = zoom; }
      zoom = lo;
      apply(t.body);
    };
    const later = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };

    fit();
    const seen = new MutationObserver(fit);   // runs before the next paint, so nothing flashes
    seen.observe(el, { childList: true, subtree: true, characterData: true });
    window.addEventListener('resize', later);
    if (document.fonts) document.fonts.ready.then(later);
    return () => { seen.disconnect(); window.removeEventListener('resize', later); cancelAnimationFrame(frame); };
  }, [inRoom]);

  if (inRoom) {
    return <iframe className="game-room" name={props.questions ? roomSet(props) : undefined} src={room.src} title={room.title} onLoad={(e) => e.currentTarget.contentWindow.focus()} />;
  }

  return (
    <div className="game" ref={host}>
      <StudentGame ref={game} {...props} w="100%" h="100%" />
    </div>
  );
}
