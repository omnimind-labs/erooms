# eRooms

Escape rooms built from course material. Professors check AI-written questions, set the rules and the look, and share a link. Students play on a phone or a laptop.

Vite + React, no backend yet: sign-in, uploads, question writing and results use sample data.

## Run

```
npm install
npm run dev
```

## Test

```
npm run build
npm test
npm run test:app
```

`npm test` plays every room in Chrome with 1 to 12 questions, wrong answers, the patient case and a last-second escape. `npm test -- simlab` plays one room. `npm run test:app` uses the professor's pages. Both need Chrome on the computer.

## Routes

| Route | What it shows |
| --- | --- |
| `#/` | Animated intro with the student and professor choices |
| `#/screens` | A link to every screen of the design. Not linked from the site; open it by its address |
| `#/professor` | Professor app, from sign-in |
| `#/play/simlab`, `#/play/pharmacy`, `#/play/haunted` | Student game, full window |
| `#/play/case` | The sample patient case. Add a theme to play it in another room, for example `#/play/case/haunted` |
| `#/play/mine` | The room last opened with "Open it as a student" on the share page, on the same computer only |
| `#/screens/<id>` | One design screen in the state the design shows, for example `#/screens/Z09` |
| `#/promo` | The promo video as a page, drawn for a 1280 × 720 window. Not linked from the site |

## Layout

- `src/components/ProfessorApp.jsx`: sign-in, my rooms, add material, generating, customize, approve, share, results.
- `src/components/StudentGame.jsx`: sign-up, story, the room, five puzzle types, exit door, endings, and the sound engine.
- `src/components/Scene.jsx`, `SceneDesk.jsx`: the room artwork for phone and desktop, three themes each.
- `src/components/StyleGuide.jsx`: tokens and components on one page.
- `src/styles/tokens.css`: every design token and shared class. Screens use these and inline styles only.
- `src/screens.js`: the design's 67 artboards as data (component, starting state, size).
- `src/App.jsx`, `src/Splash.jsx`, `src/styles/app.css`: routing and the landing page.
- `src/lib/intro.js`: the landing page's animated intro. WebGL particles, no video and no libraries. Plays once per tab; Reduce Motion skips it.
- `src/lib/vault.js`, `src/ExitDoor.jsx`, `src/styles/vault.css`: the exit door's vault keypad.
- `src/GameFit.jsx`: makes the student game fill the window. It draws the game larger on big windows, and tightens a screen that is too tall. On a phone a tall question then scrolls at full size; on a bigger screen it shrinks a little first.
- `public/rooms/simlab/`, `pharmacy/`, `haunted/`: the three rooms, each with several views, close-ups and things to find, in plain JS with no build step. `GameFit.jsx` opens the right one after sign-up.
- `public/rooms/quiz.js`: puts a professor's own questions (1 to 12, any mix of types), title, story, rules and color into any of the rooms. `src/rooms.js` hands them over, and `src/RoomPreview.jsx` shows the result in the professor's preview.
- `src/cases.js`: the sample patient case, one story in seven steps. It is a draft: a nursing professor must check it before students rely on it.
- `src/lib/syllabus.js` and `src/SplitRooms.jsx`: read a PDF or Word syllabus in the browser, find its weeks and main topics, and let the professor pick which rooms to make. The file is not sent anywhere. Writing questions from it still needs a server.
- `src/ReviewCards.jsx`: the missed questions at the end of a game, one card at a time.

## Question fields

A question has `id`, `type` (`mc`, `select`, `order`, `pairs`, `dose`), `prompt`, `items`, `expl` and `hint`. Two fields are optional:

- `items[].why`: why this answer is wrong, or why it belongs. Students see it after they answer. For a dose, the first item is the right number, and every item after it is a common wrong number with its own `why`.
- `chart`: what the patient's chart shows at this step. The first line is the heading. A line such as `Heart rate: 84` becomes one finding.

A dose is a plain decimal of up to 7 characters. Fractions, commas and words are refused.

A room with `patient: { name }` is a patient case. Its questions are asked in story order, whichever puzzle the student opens next.

## Updating from the design

The components, `screens.js` and `tokens.css` are written by `tools/dc-to-jsx.mjs` from the design's files. After the design changes, download its `project/` files to a folder and run:

```
npm run design:import -- <that folder>
```

This overwrites those files, so hand edits to them are lost. Put app-only code elsewhere. The exceptions are the vault keypad and the end-of-game review cards: `tools/game-parts.mjs` puts both into `StudentGame.jsx` on every import.

## Deploy

The live site is https://erooms.digital (GitHub Pages, served from the `gh-pages` branch). `public/CNAME` keeps the domain attached on every deploy.

```
npm run deploy
```

This builds the app and publishes `dist/` to `gh-pages`. Pushing to `main` alone does not update the site.

## Promo video

`public/promo.mp4` is not linked from the site; the animated intro took its place. The video is a recording of the `#/promo` page, whose shots and captions are the `SHOTS` list at the top of `src/Promo.jsx`. After changing them, record it again:

```
npm run promo
```

This needs Chrome and ffmpeg on the computer. It rewrites `public/promo.mp4` and `public/promo-poster.jpg`, so run `npm run deploy` afterwards to publish the new video.
