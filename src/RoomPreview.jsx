import React, { useEffect, useRef, useState } from 'react';
import StudentGame from './components/StudentGame.jsx';
import { ROOMS, roomSet } from './rooms.js';

/* The professor's preview. The cover is the student app's own page. Everything after it (the story,
   the room and its puzzles) is the real three-view room, with this professor's questions in it. */
export default function RoomPreview({ start, w, h, uid, ...p }) {
  const game = useRef(null), host = useRef(null);
  const [joined, setJoined] = useState(false);
  const cover = start === 'landing' && !joined;
  useEffect(() => { setJoined(false); }, [start]);
  useEffect(() => {
    if (!cover) return undefined;
    const look = () => { if (game.current && game.current.state.screen === 'story') setJoined(true); };
    const seen = new MutationObserver(look);
    seen.observe(host.current, { childList: true, subtree: true, characterData: true });
    return () => seen.disconnect();
  }, [cover]);

  /* Typing in the form beside it should not restart the room on every letter. */
  const now = roomSet(p, start === 'landing' || start === 'story' ? '' : start, true);
  const [name, setName] = useState(now);
  useEffect(() => { const t = setTimeout(() => setName(now), 500); return () => clearTimeout(t); }, [now]);

  if (cover) return <div ref={host} style={{ width: w, height: h }}><StudentGame ref={game} preview uid={uid} start="landing" {...p} w={w} h={h} /></div>;
  const room = ROOMS[p.theme] || ROOMS.simlab;
  return <iframe key={p.theme + name} name={name} src={room.src} title={'Preview of ' + p.title} style={{ display: 'block', width: w, height: h, border: 0 }} />;
}
