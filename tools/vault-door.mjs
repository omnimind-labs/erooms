/* The design's exit door is a plain form. The app uses the vault keypad instead (src/ExitDoor.jsx),
   so dc-to-jsx.mjs runs this on StudentGame.jsx after each import. */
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

export function useVaultDoor(code) {
  const from = code.indexOf('{vals.sheetDoor ? ('), to = code.indexOf('{vals.sheetMenu ? (');
  if (from < 0 || to < from) throw new Error('StudentGame: the exit door was not found, so the vault keypad could not be put in');
  return code.slice(0, from) + DOOR + code.slice(to);
}
export const VAULT_IMPORT = "import ExitDoor from '../ExitDoor.jsx';";
