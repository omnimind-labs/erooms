/* Two parts of the design are swapped for the app's own, so dc-to-jsx.mjs runs this on
   StudentGame.jsx after each import: the exit door becomes the vault keypad (src/ExitDoor.jsx),
   and the review list becomes one card at a time (src/ReviewCards.jsx). */
const DOOR = `{vals.sheetDoor ? (
  <div className="n-sheetwrap">
    <section role="dialog" aria-label="Exit door" className="n-sheet skin-device">
      <ExitDoor
        digits={vals.digits}
        motion={vals.motion}
        onBack={vals.closeSheet}
        onSound={(name) => this.fx({ key: 'key', del: 'key', no: 'no', unlock: 'door', open: 'escape' }[name])}
        onSubmit={async (code) => {
          const ok = code === vals.digits.map((d) => d.v).join('');
          /* The clock must not run out while the door swings open. */
          if (ok) this.setState((st) => ({ left: Math.max(st.left ?? this.total(), 6) }));
          return ok;
        }}
        onOpen={() => this.setState({ screen: 'escaped', sheet: null })}
      />
    </section>
  </div>
) : null}
`;

const REVIEW = `{vals.hasMissed ? <ReviewCards items={vals.missed} title={vals.reviewTitle} /> : null}
`;

export function useGameParts(code) {
  const from = code.indexOf('{vals.sheetDoor ? ('), to = code.indexOf('{vals.sheetMenu ? (');
  if (from < 0 || to < from) throw new Error('StudentGame: the exit door was not found, so the vault keypad could not be put in');
  code = code.slice(0, from) + DOOR + code.slice(to);
  const a = code.indexOf('{vals.hasMissed ? ('), b = code.indexOf('{vals.noMissed ? (');
  if (a < 0 || b < a) throw new Error('StudentGame: the review list was not found, so the review cards could not be put in');
  code = code.slice(0, a) + REVIEW + code.slice(b);
  /* Dragging counts in design pixels, and src/GameFit.jsx draws the game larger or smaller. */
  return code.replaceAll('e.clientY', 'e.clientY / (e.currentTarget.currentCSSZoom || 1)');
}
export const PARTS_IMPORT = "import ExitDoor from '../ExitDoor.jsx';\nimport ReviewCards from '../ReviewCards.jsx';";
