import React, { useEffect, useState } from 'react';
import ProfessorApp from './components/ProfessorApp.jsx';
import StudentGame from './components/StudentGame.jsx';
import GameFit from './GameFit.jsx';
import Scene from './components/Scene.jsx';
import SceneDesk from './components/SceneDesk.jsx';
import StyleGuide from './components/StyleGuide.jsx';
import Splash from './Splash.jsx';
import Promo from './Promo.jsx';
import { CASE, CASE_QS } from './cases.js';
import { SCREENS, SECTIONS } from './screens.js';

const COMPONENTS = { ProfessorApp, StudentGame, Scene, SceneDesk, StyleGuide };
const THEMES = ['simlab', 'pharmacy', 'haunted'];

/* Routes live in the hash, so the app works from any static host:
   #/                 animated intro with the student and professor choices
   #/screens          list of every screen of the design
   #/professor        the professor app, from sign-in
   #/play/<theme>     the student game, full window
   #/play/case        the sample patient case; add a theme to play it in another room
   #/play/mine        the room a professor just approved on this computer
   #/promo            the promo video as a page, recorded by tools/record-promo.mjs
   #/screens/<id>     one screen of the design, in the state the design shows */
function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

function ScreenIndex() {
  return (
    <main className="er home">
      <div className="home-in">
        <header style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
          <span className="tape">eRooms</span>
          <h1>Escape rooms from your course material</h1>
          <p className="home-lede">Professors turn a syllabus or quiz into a timed escape room. Students play it from a link, on a phone or a laptop.</p>
        </header>
        <section className="home-start">
          <div className="home-card">
            <h2>Professor</h2>
            <p>Add material, check every question, set the rules and the look, then approve and share.</p>
            <a className="btn btn-primary" href="#/professor">Open the professor app</a>
          </div>
          <div className="home-card">
            <h2>Student</h2>
            <p>Sign up from the link, read the story, solve five kinds of puzzle and enter the exit code.</p>
            <div className="home-row">
              <a className="btn btn-primary" href="#/play/simlab">Simulation lab</a>
              <a className="btn btn-line" href="#/play/pharmacy">Pharmacy</a>
              <a className="btn btn-line" href="#/play/haunted">Haunted hospital</a>
            </div>
          </div>
        </section>
        {SECTIONS.map((s) => (
          <section className="home-section" key={s.id}>
            <h2>{s.title}</h2>
            <div className="home-list">
              {SCREENS.filter((x) => x.section === s.id).map((x) => (
                <a key={x.id} href={'#/screens/' + x.id}>
                  {x.title}
                  <span className="label">{x.fill ? 'Full page' : x.w + ' × ' + x.h}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

function Screen({ id }) {
  const screen = SCREENS.find((x) => x.id === id);
  if (!screen) return <Missing />;
  const C = COMPONENTS[screen.component];
  if (screen.fill) return <div style={{ minHeight: '100vh' }}><C key={id} {...screen.props} /></div>;
  return (
    <div className="stage">
      <div className="stage-bar"><a href="#/screens">All screens</a><span>{screen.title}</span></div>
      <div className="stage-frame" style={{ width: screen.w, height: screen.h }}><C key={id} {...screen.props} /></div>
    </div>
  );
}

function Missing() {
  return (
    <main className="er home">
      <div className="home-in">
        <h1>We couldn’t find that page</h1>
        <div><a className="btn btn-primary" href="#/">Go to the start</a></div>
      </div>
    </main>
  );
}

/* The room kept by "Open it as a student" on the share page. */
function mine() {
  try { const m = JSON.parse(window.localStorage.getItem('erooms-mine')); return m && THEMES.includes(m.theme) && m.set ? m : null; } catch (x) { return null; }
}

export default function App() {
  const [page, arg, more] = useRoute();
  if (!page) return <Splash />;
  if (page === 'professor') return <ProfessorApp />;
  if (page === 'play' && arg === 'case') {
    const theme = THEMES.includes(more) ? more : 'simlab';
    return <GameFit key={'case' + theme} theme={theme} {...CASE} questions={CASE_QS()} />;
  }
  if (page === 'play' && arg === 'mine') { const m = mine(); return m ? <GameFit key="mine" theme={m.theme} cover={m.cover} {...m.set} /> : <Missing />; }
  if (page === 'play') { const theme = THEMES.includes(arg) ? arg : 'simlab'; return <GameFit key={theme} theme={theme} />; }
  if (page === 'promo') return <Promo />;
  if (page === 'screens') return arg ? <Screen id={arg} /> : <ScreenIndex />;
  return <Missing />;
}
