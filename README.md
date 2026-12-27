# eRooms

Escape rooms built from course material. Professors check AI-written questions, set the rules and the look, and share a link. Students play on a phone or a laptop.

Vite + React, no backend yet: sign-in, uploads, question writing and results use sample data.

## Run

```
npm install
npm run dev
```

## Routes

| Route | What it shows |
| --- | --- |
| `#/` | Animated intro with the student and professor choices |
| `#/screens` | A link to every screen of the design. Not linked from the site; open it by its address |
| `#/professor` | Professor app, from sign-in |
| `#/play/simlab`, `#/play/pharmacy`, `#/play/haunted` | Student game, full window |
| `#/screens/<id>` | One design screen in the state the design shows, for example `#/screens/Z09` |

## Layout

- `src/components/ProfessorApp.jsx`: sign-in, my rooms, add material, generating, customize, approve, share, results.
- `src/components/StudentGame.jsx`: sign-up, story, the room, five puzzle types, exit door, endings, and the sound engine.
- `src/components/Scene.jsx`, `SceneDesk.jsx`: the room artwork for phone and desktop, three themes each.
- `src/components/StyleGuide.jsx`: tokens and components on one page.
- `src/styles/tokens.css`: every design token and shared class. Screens use these and inline styles only.
- `src/screens.js`: the design's 67 artboards as data (component, starting state, size).
- `src/App.jsx`, `src/styles/app.css`: routing and the start page.

## Updating from the design

The components, `screens.js` and `tokens.css` are written by `tools/dc-to-jsx.mjs` from the design's files. After the design changes, download its `project/` files to a folder and run:

```
npm run design:import -- <that folder>
```

This overwrites those files, so hand edits to them are lost. Put app-only code elsewhere.

## Deploy

The live site is https://erooms.digital (GitHub Pages, served from the `gh-pages` branch). `public/CNAME` keeps the domain attached on every deploy.

```
npm run deploy
```

This builds the app and publishes `dist/` to `gh-pages`. Pushing to `main` alone does not update the site.
