/* Imported from the eRooms design (Scene.dc.html) by tools/dc-to-jsx.mjs. */
import React from 'react';

export default class Scene extends React.Component {
  renderVals() {
    const p = this.props,
      theme = p.theme || 'simlab',
      open = !!p.open,
      sim = theme === 'simlab',
      phm = theme === 'pharmacy',
      hnt = theme === 'haunted';
    const N = hnt
      ? { dose: 'Med chest', order: 'Portraits', pairs: 'Old TV', select: 'Closet', mc: 'Wheelchair' }
      : sim
        ? { dose: 'Med cart', order: 'Whiteboard', pairs: 'Monitor', select: 'Supplies', mc: 'Chart' }
        : { dose: 'Dispenser', order: 'Packing board', pairs: 'Label printer', select: 'Shelves', mc: 'Script pad' };
    const slot = { dose: 'cart', order: 'board', pairs: 'monitor', select: 'cabinet', mc: 'chart' };
    const st = p.states || {};
    const spots = ['order', 'pairs', 'dose', 'select', 'mc'].map((t) => {
      const s = st[t] || 'locked';
      return {
        cls: 'hot slot-' + slot[t],
        state: s,
        solved: s === 'solved',
        locked: s === 'locked',
        name: N[t],
        aria: N[t] + (s === 'solved' ? ', solved' : ', locked. Open puzzle'),
        pick: () => p.onPick && p.onPick(t),
      };
    });
    const ready = !!p.ready;
    spots.push({
      cls: 'hot slot-door',
      state: open ? 'solved' : ready ? 'ready' : 'locked',
      solved: open,
      locked: !open,
      name: ready ? 'Enter the code' : 'Exit door',
      aria: ready ? 'Exit door. Enter the code' : 'Exit door, locked',
      pick: () => p.onPick && p.onPick('door'),
    });
    const c = p.cover || 'room';
    const zoom = c === 'door' ? 'scale(1.55)' : c === 'desk' ? 'scale(1.7)' : 'none';
    return {
      theme,
      accent: p.accent || '',
      w: p.w || '100%',
      h: p.h || '600px',
      open,
      shut: !open,
      isSim: sim,
      isPharm: phm,
      isHaunt: hnt,
      shutSim: !open && sim,
      shutPharm: !open && phm,
      shutHaunt: !open && hnt,
      openSim: open && sim,
      openPharm: open && phm,
      openHaunt: open && hnt,
      motion: p.motion || 'on',
      moving: (p.motion || 'on') === 'on',
      on: { board: st.order || '', monitor: st.pairs || '', cart: st.dose || '', cabinet: st.select || '', chart: st.mc || '' },
      dark: open ? 0.15 : Math.max(0.2, 0.92 - (p.lit ?? 2) * 0.13),
      hot: !!p.onPick,
      spots,
      zoom,
      origin: c === 'desk' ? '22% 70%' : '50% 36%',
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <div
          className="er scene"
          data-theme={vals.theme}
          data-motion={vals.motion}
          style={{ position: 'absolute', left: '0', top: '0', width: vals.w, height: vals.h }}
        >
          <div data-accent={vals.accent} style={{ position: 'absolute', inset: '0', transform: vals.zoom, transformOrigin: vals.origin }}>
            <div className="s-wall" />
            <div className="s-trim" />
            <div className="s-floor" />
            <div
              aria-hidden="true"
              style={{ position: 'absolute', left: '0', right: '0', top: '0', height: '2.5%', background: 'var(--trim)' }}
            />
            <div
              aria-hidden="true"
              className="flicker"
              style={{ position: 'absolute', left: '36%', right: '36%', top: '0', height: '1.6%', background: 'var(--lamp)' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                background: 'radial-gradient(ellipse 34% 62% at 50% 34%, color-mix(in srgb, var(--lamp) 34%, transparent), transparent)',
              }}
            />
            {vals.open ? (
              <>
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '20%',
                    right: '20%',
                    top: '74%',
                    bottom: '0',
                    background: 'var(--dawn, var(--lamp))',
                    opacity: '.5',
                    clipPath: 'polygon(32% 0, 68% 0, 100% 100%, 0 100%)',
                  }}
                />
              </>
            ) : null}
            {vals.isSim ? (
              <>
                <div aria-hidden="true" style={{ position: 'absolute', inset: '0' }}>
                  <div className="slot slot-board" data-on={vals.on?.board}>
                    <svg viewBox="0 0 180 120">
                      <rect x="4" y="6" width="172" height="100" rx="4" fill="var(--metal-c)" />
                      <rect x="9" y="11" width="162" height="88" rx="2" fill="var(--sheet)" />
                      <rect x="18" y="19" width="66" height="7" rx="3" fill="var(--sheet-ink)" />
                      <rect x="18" y="31" width="42" height="4" rx="2" fill="var(--metal-b)" />
                      <g fill="none" stroke="var(--metal-c)" strokeWidth="2" strokeDasharray="4 3">
                        <rect x="18" y="46" width="30" height="38" rx="3" />
                        <rect x="56" y="46" width="30" height="38" rx="3" />
                        <rect x="94" y="46" width="30" height="38" rx="3" />
                        <rect x="132" y="46" width="30" height="38" rx="3" />
                      </g>
                      <g fill="none" stroke="var(--prop-a)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path className="a-chase" d="M50 65h3m-2-2l2 2-2 2" />
                        <path className="a-chase d2" d="M88 65h3m-2-2l2 2-2 2" />
                        <path className="a-chase d3" d="M126 65h3m-2-2l2 2-2 2" />
                      </g>
                      <g fill="var(--sheet-ink)" fontFamily="DM Mono, monospace" fontSize="15" textAnchor="middle">
                        <text x="33" y="70">
                          {'1'}
                        </text>
                        <text x="71" y="70">
                          {'2'}
                        </text>
                        <text x="109" y="70">
                          {'3'}
                        </text>
                        <text x="147" y="70">
                          {'4'}
                        </text>
                      </g>
                      <circle cx="146" cy="24" r="5" fill="var(--prop-a)" />
                      <circle cx="160" cy="24" r="5" fill="var(--prop-c)" />
                      <rect x="46" y="103" width="88" height="7" rx="2" fill="var(--metal-a)" />
                      <rect x="56" y="99" width="22" height="5" rx="2" fill="var(--prop-a)" />
                      <rect x="84" y="99" width="22" height="5" rx="2" fill="var(--sheet-ink)" />
                    </svg>
                  </div>
                  <div className="slot slot-monitor" data-on={vals.on?.monitor}>
                    <svg viewBox="0 0 150 150">
                      <path d="M70 0h10v26h-10z" fill="var(--metal-c)" />
                      <rect x="58" y="0" width="34" height="8" rx="2" fill="var(--metal-b)" />
                      <rect x="8" y="22" width="134" height="96" rx="9" fill="var(--metal-a)" />
                      <rect x="16" y="30" width="118" height="80" rx="4" fill="#061716" />
                      <g fontFamily="DM Mono, monospace" fontSize="13" fill="var(--glow)">
                        <text x="24" y="51">
                          {'Na'}
                        </text>
                        <text x="24" y="75">
                          {'K'}
                        </text>
                        <text x="24" y="99">
                          {'Glu'}
                        </text>
                      </g>
                      <g fill="none" stroke="var(--glow)" strokeWidth="1.6" strokeDasharray="4 3">
                        <rect className="a-row" x="60" y="38" width="64" height="17" rx="3" />
                        <rect className="a-row d2" x="60" y="62" width="64" height="17" rx="3" />
                        <rect className="a-row d3" x="60" y="86" width="64" height="17" rx="3" />
                      </g>
                      <path d="M16 34a4 4 0 0 1 4-4h40L30 110H20a4 4 0 0 1-4-4z" fill="#fff" opacity=".07" />
                      <path d="M118 118c0 20-14 12-14 30" stroke="var(--metal-d)" strokeWidth="4" fill="none" />
                      <circle className="a-led" cx="130" cy="114" r="2.4" fill="var(--lamp)" />
                    </svg>
                  </div>
                  <div className="slot slot-cabinet" data-on={vals.on?.cabinet}>
                    <svg viewBox="0 0 120 220">
                      <rect x="4" y="4" width="112" height="210" rx="5" fill="var(--metal-b)" />
                      <rect x="11" y="12" width="98" height="142" rx="3" fill="var(--metal-d)" />
                      <g fill="var(--metal-c)">
                        <rect x="11" y="54" width="98" height="5" />
                        <rect x="11" y="101" width="98" height="5" />
                      </g>
                      <rect x="17" y="30" width="27" height="24" fill="var(--prop-b)" />
                      <rect x="22" y="37" width="17" height="5" fill="var(--prop-a)" />
                      <rect x="48" y="22" width="22" height="32" fill="var(--prop-c)" />
                      <rect x="52" y="30" width="14" height="8" fill="var(--sheet)" />
                      <rect x="74" y="36" width="29" height="18" fill="var(--sheet)" />
                      <rect x="79" y="42" width="19" height="4" fill="var(--metal-c)" />
                      <rect x="16" y="78" width="36" height="23" fill="var(--prop-a)" />
                      <rect x="22" y="85" width="24" height="7" fill="var(--sheet)" />
                      <path d="M60 101V80q0-6 6-6t6 6v21z" fill="var(--sheet)" />
                      <rect x="62" y="70" width="8" height="6" fill="var(--prop-a)" />
                      <path d="M80 101V84q0-6 6-6t6 6v17z" fill="var(--prop-b)" />
                      <path d="M18 154v-30h26v30z" fill="var(--prop-c)" />
                      <path d="M24 124q7-10 14 0" fill="var(--sheet)" />
                      <rect x="52" y="132" width="48" height="22" fill="var(--prop-b)" />
                      <rect x="58" y="139" width="24" height="6" fill="var(--metal-c)" />
                      <path d="M11 12h40L17 154h-6z" fill="#fff" opacity=".1" />
                      <path d="M60 12v142" stroke="var(--metal-b)" strokeWidth="5" />
                      <rect x="11" y="162" width="98" height="44" rx="3" fill="var(--metal-c)" />
                      <rect x="50" y="180" width="20" height="5" rx="2" fill="var(--metal-a)" />
                      <g className="a-jig">
                        <path d="M53 82v-6a7 7 0 0 1 14 0v6" fill="none" stroke="var(--metal-a)" strokeWidth="4" />
                        <rect x="48" y="81" width="24" height="20" rx="3" fill="var(--lamp)" />
                        <path d="M60 87v7" stroke="var(--lamp-ink)" strokeWidth="4" strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-cart" data-on={vals.on?.cart}>
                    <svg viewBox="0 0 140 200">
                      <ellipse cx="70" cy="192" rx="62" ry="6" fill="#000" opacity=".28" />
                      <path d="M118 40V14h12" stroke="var(--metal-a)" strokeWidth="5" fill="none" strokeLinecap="round" />
                      <rect x="26" y="16" width="17" height="25" rx="3" fill="var(--prop-a)" />
                      <rect x="28" y="10" width="13" height="7" rx="2" fill="var(--sheet)" />
                      <rect x="28" y="24" width="13" height="10" fill="var(--sheet)" />
                      <rect x="48" y="24" width="13" height="17" rx="3" fill="var(--prop-b)" />
                      <path d="M72 41l3-15h14l3 15z" fill="var(--sheet)" />
                      <rect x="10" y="40" width="116" height="10" rx="3" fill="var(--metal-a)" />
                      <rect x="15" y="50" width="106" height="126" rx="4" fill="var(--metal-b)" />
                      <g fill="var(--metal-c)">
                        <rect x="21" y="56" width="94" height="42" rx="3" />
                        <rect x="21" y="103" width="94" height="31" rx="3" />
                        <rect x="21" y="139" width="94" height="31" rx="3" />
                      </g>
                      <g fill="var(--metal-a)">
                        <rect x="52" y="116" width="32" height="5" rx="2" />
                        <rect x="52" y="152" width="32" height="5" rx="2" />
                      </g>
                      <rect x="28" y="61" width="80" height="32" rx="3" fill="#061716" />
                      <rect x="32" y="65" width="36" height="24" rx="2" fill="var(--glow)" />
                      <text x="50" y="82" fontFamily="DM Mono, monospace" fontSize="13" textAnchor="middle" fill="#0B2A22">
                        {'? mL'}
                      </text>
                      <g fill="var(--metal-a)">
                        <circle cx="77" cy="69" r="3" />
                        <circle cx="87" cy="69" r="3" />
                        <circle cx="97" cy="69" r="3" />
                        <circle cx="77" cy="77" r="3" />
                        <circle cx="87" cy="77" r="3" />
                        <circle cx="97" cy="77" r="3" />
                        <circle cx="77" cy="85" r="3" />
                        <circle cx="87" cy="85" r="3" />
                        <circle className="a-led" cx="97" cy="85" r="3" fill="var(--lamp)" />
                      </g>
                      <g fill="var(--metal-d)">
                        <circle cx="30" cy="185" r="9" />
                        <circle cx="106" cy="185" r="9" />
                      </g>
                      <g fill="var(--metal-a)">
                        <circle cx="30" cy="185" r="3" />
                        <circle cx="106" cy="185" r="3" />
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-chart" data-on={vals.on?.chart}>
                    <svg viewBox="0 0 140 110">
                      <ellipse cx="72" cy="104" rx="56" ry="5" fill="#000" opacity=".3" />
                      <path d="M108 66v34M64 101h62" stroke="var(--metal-b)" strokeWidth="6" strokeLinecap="round" />
                      <rect x="8" y="60" width="124" height="9" rx="4" fill="var(--metal-a)" />
                      <path
                        d="M112 60V30l-18-14"
                        stroke="var(--metal-a)"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M84 24L98 8l8 10-16 12z" fill="var(--prop-a)" />
                      <path className="a-pulse" d="M86 28L34 60h62z" fill="var(--lamp)" opacity=".35" />
                      <path d="M22 60l12-42h44L66 60z" fill="var(--prop-a)" />
                      <path d="M28 57l10-35h35L63 57z" fill="var(--sheet)" />
                      <path d="M49 14h16l-2 8H47z" fill="var(--metal-a)" />
                      <g stroke="var(--metal-c)" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M44 30h22M42 37h22M40 44h13" />
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-wall">
                    <svg viewBox="0 0 100 90">
                      <circle cx="50" cy="45" r="36" fill="var(--metal-a)" />
                      <circle cx="50" cy="45" r="30" fill="var(--sheet)" />
                      <path d="M50 18v5M50 67v5M23 45h5M72 45h5" stroke="var(--sheet-ink)" strokeWidth="3" strokeLinecap="round" />
                      <path d="M50 45L42 31M50 45V24" stroke="var(--sheet-ink)" strokeWidth="4" strokeLinecap="round" />
                      <path className="a-second" d="M50 52V22" stroke="var(--prop-a)" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="50" cy="45" r="3.500" fill="var(--prop-a)" />
                    </svg>
                  </div>
                  <div className="slot slot-side">
                    <svg viewBox="0 0 100 180">
                      <ellipse cx="50" cy="172" rx="34" ry="5" fill="#000" opacity=".25" />
                      <path
                        d="M50 16v148M26 170l24-14 24 14M30 22q0-8 10-8h20q10 0 10 8"
                        fill="none"
                        stroke="var(--metal-a)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g className="a-sway">
                        <path d="M18 28h26v40q-13 10-26 0z" fill="var(--sheet)" opacity=".9" />
                        <path d="M18 46h26v22q-13 10-26 0z" fill="var(--prop-c)" />
                        <path d="M24 34h14" stroke="var(--sheet-ink)" strokeWidth="3" strokeLinecap="round" />
                      </g>
                      <rect x="27" y="80" width="8" height="16" rx="3" fill="none" stroke="var(--metal-a)" strokeWidth="2" />
                      <circle className="a-drip" cx="31" cy="83" r="2.400" fill="var(--glow)" />
                      <path d="M31 96c0 30 34 14 30 44" fill="none" stroke="var(--metal-b)" strokeWidth="2.500" />
                    </svg>
                  </div>
                </div>
              </>
            ) : null}
            {vals.isPharm ? (
              <>
                <div aria-hidden="true" style={{ position: 'absolute', inset: '0' }}>
                  <div className="slot slot-board" data-on={vals.on?.board}>
                    <svg viewBox="0 0 180 120">
                      <rect x="4" y="6" width="172" height="100" rx="6" fill="var(--metal-c)" />
                      <rect x="10" y="12" width="160" height="88" rx="3" fill="var(--prop-b)" />
                      <g fill="var(--metal-b)">
                        <circle cx="22" cy="22" r="1.6" />
                        <circle cx="38" cy="22" r="1.6" />
                        <circle cx="54" cy="22" r="1.6" />
                        <circle cx="126" cy="22" r="1.6" />
                        <circle cx="142" cy="22" r="1.6" />
                        <circle cx="158" cy="22" r="1.6" />
                        <circle cx="22" cy="92" r="1.6" />
                        <circle cx="54" cy="92" r="1.6" />
                        <circle cx="126" cy="92" r="1.6" />
                        <circle cx="158" cy="92" r="1.6" />
                      </g>
                      <rect x="64" y="17" width="52" height="12" rx="2" fill="var(--sheet-ink)" />
                      <g fill="none" stroke="var(--metal-d)" strokeWidth="3" strokeLinecap="round">
                        <path d="M33 38v5a4 4 0 0 0 8 0M69 38v5a4 4 0 0 0 8 0M105 38v5a4 4 0 0 0 8 0M141 38v5a4 4 0 0 0 8 0" />
                      </g>
                      <g className="a-swing d1">
                        <path d="M24 54l6-6h16l0 38h-22z" fill="var(--sheet)" stroke="var(--metal-c)" strokeWidth="1.6" />
                        <text x="35" y="75" fill="var(--sheet-ink)" fontFamily="DM Mono, monospace" fontSize="16" textAnchor="middle">
                          {'1'}
                        </text>
                      </g>
                      <g className="a-swing d2">
                        <path d="M60 54l6-6h16l0 38h-22z" fill="var(--sheet)" stroke="var(--metal-c)" strokeWidth="1.6" />
                        <text x="71" y="75" fill="var(--sheet-ink)" fontFamily="DM Mono, monospace" fontSize="16" textAnchor="middle">
                          {'2'}
                        </text>
                      </g>
                      <g className="a-swing d3">
                        <path d="M96 54l6-6h16l0 38h-22z" fill="var(--sheet)" stroke="var(--metal-c)" strokeWidth="1.6" />
                        <text x="107" y="75" fill="var(--sheet-ink)" fontFamily="DM Mono, monospace" fontSize="16" textAnchor="middle">
                          {'3'}
                        </text>
                      </g>
                      <g className="a-swing d4">
                        <path d="M132 54l6-6h16l0 38h-22z" fill="var(--sheet)" stroke="var(--metal-c)" strokeWidth="1.6" />
                        <text x="143" y="75" fill="var(--sheet-ink)" fontFamily="DM Mono, monospace" fontSize="16" textAnchor="middle">
                          {'4'}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-monitor" data-on={vals.on?.monitor}>
                    <svg viewBox="0 0 150 150">
                      <rect x="4" y="128" width="142" height="10" rx="3" fill="var(--metal-b)" />
                      <path d="M16 138v12M134 138v12" stroke="var(--metal-c)" strokeWidth="6" />
                      <rect x="14" y="10" width="92" height="74" rx="8" fill="var(--metal-a)" />
                      <rect x="21" y="17" width="78" height="58" rx="3" fill="#1D0711" />
                      <g fontFamily="DM Mono, monospace" fontSize="11" fill="var(--glow)">
                        <text x="27" y="33">
                          {'Na'}
                        </text>
                        <text x="27" y="50">
                          {'K'}
                        </text>
                        <text x="27" y="67">
                          {'Glu'}
                        </text>
                      </g>
                      <g fill="none" stroke="var(--glow)" strokeWidth="1.5" strokeDasharray="4 3">
                        <rect x="54" y="23" width="38" height="12" rx="2" />
                        <rect x="54" y="40" width="38" height="12" rx="2" />
                        <rect x="54" y="57" width="38" height="12" rx="2" />
                      </g>
                      <path d="M52 84h16l4 44H48z" fill="var(--metal-c)" />
                      <rect x="88" y="94" width="50" height="34" rx="5" fill="var(--prop-c)" />
                      <rect x="96" y="106" width="34" height="5" fill="var(--metal-d)" />
                      <g className="a-feed">
                        <path d="M100 109h26v24q-13 6-26 0z" fill="var(--sheet)" />
                        <path d="M105 117h16M105 123h10" stroke="var(--sheet-ink)" strokeWidth="2" />
                      </g>
                      <rect x="96" y="104" width="34" height="6" fill="var(--metal-d)" />
                    </svg>
                  </div>
                  <div className="slot slot-cabinet" data-on={vals.on?.cabinet}>
                    <svg viewBox="0 0 120 220">
                      <rect x="4" y="4" width="112" height="210" rx="3" fill="var(--metal-c)" />
                      <rect x="11" y="12" width="98" height="194" fill="var(--metal-d)" />
                      <g fill="var(--metal-b)">
                        <rect x="8" y="56" width="104" height="6" />
                        <rect x="8" y="106" width="104" height="6" />
                        <rect x="8" y="156" width="104" height="6" />
                      </g>
                      <g fill="var(--prop-a)">
                        <rect x="17" y="30" width="18" height="26" rx="3" />
                        <rect x="40" y="24" width="20" height="32" rx="3" />
                        <rect x="86" y="30" width="18" height="26" rx="3" />
                        <rect x="17" y="74" width="22" height="32" rx="3" />
                        <rect x="82" y="80" width="20" height="26" rx="3" />
                        <rect x="44" y="132" width="16" height="24" rx="3" />
                        <rect x="84" y="126" width="20" height="30" rx="3" />
                      </g>
                      <g fill="var(--sheet)">
                        <rect x="19" y="24" width="14" height="7" rx="2" />
                        <rect x="42" y="18" width="16" height="7" rx="2" />
                        <rect x="88" y="24" width="14" height="7" rx="2" />
                        <rect x="19" y="68" width="18" height="7" rx="2" />
                        <rect x="84" y="74" width="16" height="7" rx="2" />
                        <rect x="46" y="126" width="12" height="7" rx="2" />
                        <rect x="86" y="120" width="16" height="7" rx="2" />
                        <rect x="17" y="39" width="18" height="9" />
                        <rect x="40" y="35" width="20" height="11" />
                        <rect x="86" y="39" width="18" height="9" />
                        <rect x="17" y="85" width="22" height="11" />
                        <rect x="82" y="89" width="20" height="9" />
                        <rect x="44" y="140" width="16" height="8" />
                        <rect x="84" y="136" width="20" height="10" />
                      </g>
                      <rect x="65" y="34" width="16" height="22" fill="var(--prop-b)" />
                      <rect x="16" y="128" width="24" height="28" fill="var(--prop-c)" />
                      <rect x="20" y="135" width="16" height="6" fill="var(--sheet)" />
                      <rect x="64" y="134" width="16" height="22" fill="var(--prop-b)" />
                      <g fill="var(--metal-c)">
                        <rect x="16" y="167" width="42" height="34" rx="2" />
                        <rect x="62" y="167" width="42" height="34" rx="2" />
                      </g>
                      <g fill="var(--metal-a)">
                        <rect x="29" y="181" width="16" height="4" />
                        <rect x="75" y="181" width="16" height="4" />
                      </g>
                      <g className="a-jig">
                        <path d="M53 84v-6a7 7 0 0 1 14 0v6" fill="none" stroke="var(--metal-a)" strokeWidth="4" />
                        <rect x="48" y="83" width="24" height="20" rx="3" fill="var(--lamp)" />
                        <path d="M60 89v7" stroke="var(--lamp-ink)" strokeWidth="4" strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-cart" data-on={vals.on?.cart}>
                    <svg viewBox="0 0 140 200">
                      <ellipse cx="70" cy="193" rx="62" ry="6" fill="#000" opacity=".28" />
                      <rect x="12" y="10" width="116" height="182" rx="8" fill="var(--metal-b)" />
                      <rect className="a-pulse" x="12" y="10" width="116" height="20" rx="8" fill="var(--lamp)" />
                      <rect x="21" y="38" width="98" height="70" rx="4" fill="var(--metal-d)" />
                      <g fill="var(--metal-c)">
                        <rect x="21" y="68" width="98" height="4" />
                      </g>
                      <g fill="var(--prop-a)">
                        <rect className="a-vend" x="28" y="50" width="13" height="18" rx="2" />
                        <rect x="47" y="50" width="13" height="18" rx="2" />
                        <rect x="85" y="50" width="13" height="18" rx="2" />
                        <rect x="38" y="86" width="15" height="22" rx="2" />
                        <rect x="92" y="88" width="13" height="20" rx="2" />
                      </g>
                      <g fill="var(--sheet)">
                        <rect x="29" y="45" width="11" height="5" />
                        <rect x="48" y="45" width="11" height="5" />
                        <rect x="86" y="45" width="11" height="5" />
                        <rect x="39" y="80" width="13" height="6" />
                        <rect x="93" y="82" width="11" height="6" />
                        <rect x="62" y="84" width="20" height="24" />
                      </g>
                      <path d="M21 38h34L33 108H21z" fill="#fff" opacity=".12" />
                      <rect x="21" y="116" width="98" height="34" rx="3" fill="#1D0711" />
                      <rect x="26" y="121" width="44" height="24" rx="2" fill="var(--glow)" />
                      <text x="48" y="138" fontFamily="DM Mono, monospace" fontSize="14" textAnchor="middle" fill="#2E1500">
                        {'? mL'}
                      </text>
                      <g fill="var(--metal-a)">
                        <circle cx="82" cy="125" r="3" />
                        <circle cx="94" cy="125" r="3" />
                        <circle cx="106" cy="125" r="3" />
                        <circle cx="82" cy="133" r="3" />
                        <circle cx="94" cy="133" r="3" />
                        <circle cx="106" cy="133" r="3" />
                        <circle cx="82" cy="141" r="3" />
                        <circle cx="94" cy="141" r="3" />
                        <circle className="a-led" cx="106" cy="141" r="3" fill="var(--lamp)" />
                      </g>
                      <rect x="28" y="160" width="84" height="22" rx="4" fill="var(--metal-d)" />
                      <rect x="36" y="164" width="68" height="5" rx="2" fill="var(--metal-c)" />
                    </svg>
                  </div>
                  <div className="slot slot-chart" data-on={vals.on?.chart}>
                    <svg viewBox="0 0 140 110">
                      <rect x="4" y="60" width="132" height="10" rx="3" fill="var(--metal-a)" />
                      <rect x="12" y="70" width="116" height="38" fill="var(--metal-c)" />
                      <path d="M50 70v38M90 70v38" stroke="var(--metal-d)" strokeWidth="2.5" />
                      <path d="M86 34h40q0 26-14 26H100q-14 0-14-26z" fill="var(--sheet)" />
                      <rect x="83" y="30" width="46" height="7" rx="3" fill="var(--prop-c)" />
                      <path className="a-grind" d="M108 32l14-24" stroke="var(--prop-b)" strokeWidth="7" strokeLinecap="round" />
                      <path d="M18 60l10-44h40L58 60z" fill="var(--prop-a)" />
                      <path d="M24 57l8-36h31l-8 36z" fill="var(--sheet)" />
                      <path d="M42 12h16l-2 8H40z" fill="var(--metal-a)" />
                      <path d="M38 30h18M36 37h18M35 44h10" stroke="var(--metal-c)" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="slot slot-wall">
                    <svg viewBox="0 0 100 90">
                      <path d="M30 4v12M70 4v12" stroke="var(--metal-b)" strokeWidth="3" />
                      <rect x="14" y="16" width="72" height="54" rx="10" fill="var(--metal-d)" />
                      <g className="a-neon">
                        <rect x="20" y="22" width="60" height="42" rx="7" fill="none" stroke="var(--glow)" strokeWidth="2.500" />
                        <text
                          x="50"
                          y="54"
                          textAnchor="middle"
                          fontFamily="Bricolage Grotesque, sans-serif"
                          fontWeight="750"
                          fontSize="30"
                          fill="var(--lamp)"
                        >
                          {'Rx'}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-side">
                    <svg viewBox="0 0 100 180">
                      <ellipse cx="50" cy="173" rx="38" ry="5" fill="#000" opacity=".25" />
                      <rect x="36" y="4" width="28" height="112" rx="6" fill="var(--metal-d)" />
                      <g className="a-capsule">
                        <rect x="40" y="84" width="20" height="28" rx="8" fill="var(--prop-a)" />
                        <rect x="40" y="93" width="20" height="9" fill="var(--sheet)" />
                      </g>
                      <rect x="36" y="4" width="28" height="112" rx="6" fill="none" stroke="var(--metal-a)" strokeWidth="3" />
                      <path d="M42 10v98" stroke="#fff" strokeWidth="3" opacity=".25" />
                      <rect x="22" y="112" width="56" height="60" rx="6" fill="var(--metal-b)" />
                      <rect x="32" y="124" width="36" height="22" rx="4" fill="var(--metal-d)" />
                      <circle className="a-led" cx="50" cy="159" r="4" fill="var(--lamp)" />
                    </svg>
                  </div>
                </div>
              </>
            ) : null}
            {vals.isHaunt ? (
              <>
                <div aria-hidden="true" style={{ position: 'absolute', inset: '0' }}>
                  <svg className="web web-l" viewBox="0 0 100 100">
                    <path
                      d="M0 0l96 30M0 0l72 70M0 0l28 96M30 9q-2 13-9 20-7 6-12 1M56 17q-3 24-16 37-13 10-24 5M82 26q-6 34-25 53-18 12-35 6"
                      fill="none"
                      stroke="var(--metal-a)"
                      strokeWidth="1.400"
                      opacity=".6"
                    />
                  </svg>
                  <svg className="web web-r" viewBox="0 0 100 100">
                    <path
                      d="M100 0L4 30M100 0L28 70M100 0L72 96M70 9q2 13 9 20 7 6 12 1M44 17q3 24 16 37 13 10 24 5M18 26q6 34 25 53 18 12 35 6"
                      fill="none"
                      stroke="var(--metal-a)"
                      strokeWidth="1.400"
                      opacity=".6"
                    />
                    <g className="a-spider">
                      <path d="M60 0v44" stroke="var(--metal-a)" strokeWidth="1" />
                      <circle cx="60" cy="49" r="5" fill="#0C0E22" />
                      <path
                        d="M55 47l-6-4M55 50h-7M55 52l-6 4M65 47l6-4M65 50h7M65 52l6 4"
                        stroke="#0C0E22"
                        strokeWidth="1.600"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>
                  <div className="slot slot-board" data-on={vals.on?.board}>
                    <svg viewBox="0 0 180 120">
                      <rect x="46" y="4" width="88" height="15" rx="3" fill="var(--prop-b)" />
                      <text x="90" y="15" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fill="var(--sheet-ink)">
                        {'NIGHT STAFF'}
                      </text>
                      <g transform="rotate(3 30 30)">
                        <g className="a-portrait d1">
                          <path d="M30 20l-9 9M30 20l9 9" stroke="var(--metal-b)" strokeWidth="1.500" />
                          <rect x="12" y="29" width="36" height="48" rx="3" fill="var(--wood-a)" />
                          <rect x="16" y="33" width="28" height="40" fill="var(--metal-d)" />
                          <path d="M21 58q-3-18 9-18t9 18z" fill="var(--wood-c)" />
                          <ellipse cx="30" cy="50" rx="7" ry="9" fill="var(--prop-c)" />
                          <path d="M18 73q0-13 12-13t12 13z" fill="var(--metal-b)" />
                          <path d="M21 41q9-11 18 0z" fill="var(--sheet)" />
                          <g className="a-eyes d1" fill="#0C0E22">
                            <circle cx="27" cy="50" r="1.700" />
                            <circle cx="33" cy="50" r="1.700" />
                          </g>
                          <rect x="20" y="79" width="20" height="17" rx="2" fill="var(--prop-b)" />
                          <text x="30" y="92" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13" fill="var(--sheet-ink)">
                            {'1'}
                          </text>
                        </g>
                      </g>
                      <g transform="rotate(1.5 70 30)">
                        <g className="a-portrait d2">
                          <path d="M70 20l-9 9M70 20l9 9" stroke="var(--metal-b)" strokeWidth="1.500" />
                          <rect x="52" y="29" width="36" height="48" rx="3" fill="var(--wood-a)" />
                          <rect x="56" y="33" width="28" height="40" fill="var(--metal-d)" />
                          <path d="M61 62q-4-22 9-22t9 22z" fill="var(--wood-c)" />
                          <ellipse cx="70" cy="50" rx="7" ry="9" fill="var(--prop-c)" />
                          <path d="M58 73q0-13 12-13t12 13z" fill="var(--metal-b)" />
                          <path d="M61 41q9-11 18 0z" fill="var(--sheet)" />
                          <g className="a-eyes d2" fill="#0C0E22">
                            <circle cx="67" cy="50" r="1.700" />
                            <circle cx="73" cy="50" r="1.700" />
                          </g>
                          <rect x="60" y="79" width="20" height="17" rx="2" fill="var(--prop-b)" />
                          <text x="70" y="92" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13" fill="var(--sheet-ink)">
                            {'2'}
                          </text>
                        </g>
                      </g>
                      <g transform="rotate(-2 110 30)">
                        <g className="a-portrait d3">
                          <path d="M110 20l-9 9M110 20l9 9" stroke="var(--metal-b)" strokeWidth="1.500" />
                          <rect x="92" y="29" width="36" height="48" rx="3" fill="var(--wood-a)" />
                          <rect x="96" y="33" width="28" height="40" fill="var(--metal-d)" />
                          <path d="M101 52q-1-12 9-12t9 12z" fill="var(--wood-c)" />
                          <ellipse cx="110" cy="50" rx="7" ry="9" fill="var(--prop-c)" />
                          <path d="M98 73q0-13 12-13t12 13z" fill="var(--metal-b)" />
                          <path d="M101 41q9-11 18 0z" fill="var(--sheet)" />
                          <g className="a-eyes d3" fill="#0C0E22">
                            <circle cx="107" cy="50" r="1.700" />
                            <circle cx="113" cy="50" r="1.700" />
                          </g>
                          <rect x="100" y="79" width="20" height="17" rx="2" fill="var(--prop-b)" />
                          <text x="110" y="92" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13" fill="var(--sheet-ink)">
                            {'3'}
                          </text>
                        </g>
                      </g>
                      <g transform="rotate(-4 150 30)">
                        <g className="a-portrait d4">
                          <path d="M150 20l-9 9M150 20l9 9" stroke="var(--metal-b)" strokeWidth="1.500" />
                          <rect x="132" y="29" width="36" height="48" rx="3" fill="var(--wood-a)" />
                          <rect x="136" y="33" width="28" height="40" fill="var(--metal-d)" />
                          <path d="M141 64q-5-24 9-24t9 24z" fill="var(--wood-c)" />
                          <ellipse cx="150" cy="50" rx="7" ry="9" fill="var(--prop-c)" />
                          <path d="M138 73q0-13 12-13t12 13z" fill="var(--metal-b)" />
                          <path d="M141 41q9-11 18 0z" fill="var(--sheet)" />
                          <g className="a-eyes d4" fill="#0C0E22">
                            <circle cx="147" cy="50" r="1.700" />
                            <circle cx="153" cy="50" r="1.700" />
                          </g>
                          <rect x="140" y="79" width="20" height="17" rx="2" fill="var(--prop-b)" />
                          <text x="150" y="92" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13" fill="var(--sheet-ink)">
                            {'4'}
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-monitor" data-on={vals.on?.monitor}>
                    <svg viewBox="0 0 150 150">
                      <path d="M66 26L44 4M84 26l24-20" stroke="var(--metal-b)" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="44" cy="4" r="3" fill="var(--metal-a)" />
                      <circle cx="108" cy="6" r="3" fill="var(--metal-a)" />
                      <rect x="8" y="26" width="134" height="98" rx="14" fill="var(--wood-a)" />
                      <rect x="17" y="35" width="92" height="80" rx="14" fill="#07130F" />
                      <g className="a-static">
                        <g fontFamily="DM Mono, monospace" fontSize="12" fill="var(--glow)">
                          <text x="25" y="57">
                            {'Na'}
                          </text>
                          <text x="25" y="80">
                            {'K'}
                          </text>
                          <text x="25" y="103">
                            {'Glu'}
                          </text>
                        </g>
                        <g fill="none" stroke="var(--glow)" strokeWidth="1.500" strokeDasharray="4 3">
                          <rect x="55" y="45" width="46" height="16" rx="3" />
                          <rect x="55" y="68" width="46" height="16" rx="3" />
                          <rect x="55" y="91" width="46" height="16" rx="3" />
                        </g>
                      </g>
                      <rect className="a-scan" x="17" y="40" width="92" height="9" fill="var(--glow)" opacity=".16" />
                      <circle cx="126" cy="50" r="8" fill="var(--prop-b)" />
                      <path d="M126 50l4-5" stroke="var(--sheet-ink)" strokeWidth="2" />
                      <circle cx="126" cy="74" r="8" fill="var(--prop-b)" />
                      <path d="M118 92h16M118 99h16M118 106h16" stroke="var(--wood-c)" strokeWidth="3" strokeLinecap="round" />
                      <rect x="2" y="124" width="146" height="8" rx="3" fill="var(--wood-b)" />
                      <path d="M24 132v14l-14-14M126 132v14l14-14" fill="var(--wood-b)" />
                    </svg>
                  </div>
                  <div className="slot slot-cabinet" data-on={vals.on?.cabinet}>
                    <svg viewBox="0 0 120 220">
                      <path d="M2 16Q60-10 118 16v8H2z" fill="var(--wood-b)" />
                      <rect x="6" y="22" width="108" height="186" fill="var(--wood-a)" />
                      <rect x="12" y="28" width="96" height="172" fill="#070818" />
                      <g className="a-eyes d2" fill="var(--lamp)">
                        <circle cx="66" cy="78" r="4" />
                        <circle cx="79" cy="78" r="4" />
                      </g>
                      <g className="a-eyes d4" fill="var(--glow)">
                        <circle cx="68" cy="146" r="2.800" />
                        <circle cx="77" cy="146" r="2.800" />
                      </g>
                      <path d="M12 28h46v172H12z" fill="var(--wood-b)" />
                      <path d="M18 36h34v64H18zM18 110h34v80H18z" fill="var(--wood-a)" />
                      <g className="a-ajar">
                        <path d="M108 28L88 34v172l20-6z" fill="var(--wood-b)" />
                        <path d="M104 40l-12 3v58l12-2zM104 112l-12 2v78l12-4z" fill="var(--wood-a)" />
                      </g>
                      <path d="M52 106q16 16 40 2" fill="none" stroke="var(--metal-b)" strokeWidth="4" strokeDasharray="7 3" />
                      <g className="a-jig">
                        <path d="M65 116v-6a7 7 0 0 1 14 0v6" fill="none" stroke="var(--metal-a)" strokeWidth="4" />
                        <rect x="60" y="115" width="24" height="20" rx="3" fill="var(--lamp)" />
                        <path d="M72 121v7" stroke="var(--lamp-ink)" strokeWidth="4" strokeLinecap="round" />
                      </g>
                      <path d="M12 208h14v8H12zM94 208h14v8H94z" fill="var(--wood-c)" />
                    </svg>
                  </div>
                  <div className="slot slot-cart" data-on={vals.on?.cart}>
                    <svg viewBox="0 0 140 200">
                      <ellipse cx="70" cy="193" rx="64" ry="6" fill="#000" opacity=".35" />
                      <circle className="a-pulse" cx="36" cy="16" r="20" fill="var(--lamp)" opacity=".22" />
                      <path className="a-flame" d="M36 4q8 9 0 17-8-8 0-17z" fill="#FFB54A" />
                      <path d="M30 22h12v20H30z" fill="var(--prop-b)" />
                      <path d="M30 27q3 8 5 0" fill="var(--sheet)" />
                      <rect x="24" y="40" width="24" height="5" rx="2" fill="var(--metal-b)" />
                      <path d="M70 45V27q0-5 4-6v-7h12v7q4 1 4 6v18z" fill="var(--glow)" opacity=".75" />
                      <rect x="72" y="8" width="16" height="7" rx="2" fill="var(--wood-c)" />
                      <path d="M98 45V32h16v13z" fill="var(--prop-a)" />
                      <rect x="100" y="26" width="12" height="7" fill="var(--sheet)" />
                      <rect x="8" y="45" width="124" height="9" rx="3" fill="var(--wood-a)" />
                      <path d="M14 54h112v124H14z" fill="var(--wood-b)" />
                      <rect x="21" y="60" width="98" height="38" rx="3" fill="#070818" />
                      <rect x="27" y="66" width="42" height="26" rx="2" fill="var(--glow)" />
                      <text x="48" y="84" fontFamily="DM Mono, monospace" fontSize="14" textAnchor="middle" fill="#0B2A22">
                        {'? mL'}
                      </text>
                      <g fill="var(--metal-a)">
                        <circle cx="82" cy="70" r="3.200" />
                        <circle cx="94" cy="70" r="3.200" />
                        <circle cx="106" cy="70" r="3.200" />
                        <circle cx="82" cy="79" r="3.200" />
                        <circle cx="94" cy="79" r="3.200" />
                        <circle cx="106" cy="79" r="3.200" />
                        <circle cx="82" cy="88" r="3.200" />
                        <circle cx="94" cy="88" r="3.200" />
                        <circle className="a-led" cx="106" cy="88" r="3.200" fill="var(--lamp)" />
                      </g>
                      <g fill="var(--wood-a)">
                        <rect x="21" y="104" width="46" height="30" rx="2" />
                        <rect x="21" y="140" width="46" height="30" rx="2" />
                        <rect x="73" y="140" width="46" height="30" rx="2" />
                      </g>
                      <g className="a-drawer">
                        <rect x="73" y="104" width="46" height="30" rx="2" fill="var(--wood-a)" />
                        <circle cx="96" cy="119" r="4" fill="var(--metal-a)" />
                      </g>
                      <g fill="var(--metal-a)">
                        <circle cx="44" cy="119" r="4" />
                        <circle cx="44" cy="155" r="4" />
                        <circle cx="96" cy="155" r="4" />
                      </g>
                      <path d="M16 178h14l-4 14h-8zM110 178h14l-2 14h-8z" fill="var(--wood-c)" />
                    </svg>
                  </div>
                  <div className="slot slot-chart" data-on={vals.on?.chart}>
                    <svg viewBox="0 0 140 110">
                      <ellipse cx="68" cy="105" rx="52" ry="4" fill="#000" opacity=".35" />
                      <g className="a-rock">
                        <path
                          d="M36 10h14M42 10l8 56h46l10 30h14"
                          fill="none"
                          stroke="var(--metal-a)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path d="M46 18h9l6 42H51z" fill="var(--prop-a)" />
                        <rect x="50" y="58" width="48" height="9" rx="4" fill="var(--prop-a)" />
                        <path d="M54 42h36" stroke="var(--metal-b)" strokeWidth="4" strokeLinecap="round" />
                        <path d="M64 57l12-38h34L98 57z" fill="var(--wood-a)" />
                        <path d="M69 54l10-31h25l-10 31z" fill="var(--sheet)" />
                        <path d="M85 16h14l-2 7H83z" fill="var(--metal-a)" />
                        <path d="M83 30h14M81 37h14M79 44h9" stroke="var(--metal-c)" strokeWidth="2.400" strokeLinecap="round" />
                        <g className="a-wheel">
                          <circle cx="54" cy="76" r="27" fill="none" stroke="var(--metal-b)" strokeWidth="4" />
                          <path d="M54 49v54M27 76h54M35 57l38 38M73 57L35 95" stroke="var(--metal-b)" strokeWidth="1.600" />
                        </g>
                        <circle cx="54" cy="76" r="5" fill="var(--metal-a)" />
                        <circle cx="106" cy="96" r="7" fill="none" stroke="var(--metal-b)" strokeWidth="4" />
                      </g>
                    </svg>
                  </div>
                  <div className="slot slot-wall">
                    <svg viewBox="0 0 100 90">
                      <path d="M22 86V38a28 28 0 0 1 56 0v48z" fill="var(--wood-b)" />
                      <path d="M28 82V39a22 22 0 0 1 44 0v43z" fill="#161C46" />
                      <circle className="a-pulse" cx="57" cy="36" r="11" fill="var(--prop-b)" />
                      <circle cx="53" cy="33" r="2.400" fill="var(--metal-b)" opacity=".5" />
                      <circle cx="60" cy="40" r="1.800" fill="var(--metal-b)" opacity=".5" />
                      <path className="a-bat" d="M36 58q4-6 7-1 2-3 4 0 3-5 7 1-5-1-6 3-2-2-3 0-1-2-3 0-1-4-6-3z" fill="#05060F" />
                      <path d="M50 17v65M28 56h44" stroke="var(--wood-b)" strokeWidth="4" />
                      <rect x="16" y="82" width="68" height="7" rx="2" fill="var(--wood-a)" />
                    </svg>
                  </div>
                  <div className="slot slot-side">
                    <svg viewBox="0 0 100 180">
                      <ellipse className="a-shadow" cx="50" cy="172" rx="26" ry="5" fill="#000" opacity=".3" />
                      <g className="a-ghost">
                        <path
                          d="M16 140V74a34 34 0 0 1 68 0v66q-6 12-12 0-5-9-11 0-5 11-11 0-6-9-11 0-6 11-12 0-5-10-11 0z"
                          fill="#F2F6FF"
                        />
                        <path d="M70 46a34 34 0 0 1 14 28v66q-6 12-12 0V74q0-16-10-31z" fill="#BFCDEE" />
                        <path
                          d="M28 46q22-20 44 0l-4 9q-18-11-36 0z"
                          fill="#fff"
                          stroke="var(--metal-b)"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path d="M31 50q19-13 38 0" fill="none" stroke="var(--prop-a)" strokeWidth="4" />
                        <g className="a-eyes" fill="#1B1E3C">
                          <ellipse cx="40" cy="78" rx="4.500" ry="6.500" />
                          <ellipse cx="60" cy="78" rx="4.500" ry="6.500" />
                        </g>
                        <path d="M43 92q7 8 14 0" fill="none" stroke="#1B1E3C" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="32" cy="90" r="4" fill="#F3B3B0" />
                        <circle cx="68" cy="90" r="4" fill="#F3B3B0" />
                        <path className="a-wave" d="M18 104q-14-4-12-18 10 0 16 8z" fill="#F2F6FF" />
                      </g>
                    </svg>
                  </div>
                </div>
              </>
            ) : null}
            <div className="slot slot-door" aria-hidden="true">
              <svg viewBox="0 0 140 270">
                <rect x="44" y="2" width="52" height="17" rx="3" fill="var(--lamp)" />
                <text x="70" y="15" fontFamily="DM Mono, monospace" fontSize="13" textAnchor="middle" fill="var(--lamp-ink)">
                  {'EXIT'}
                </text>
                <rect x="8" y="26" width="124" height="244" rx="3" fill="var(--trim)" />
                {vals.open ? (
                  <>
                    <g>
                      <rect x="16" y="34" width="108" height="236" fill="var(--dawn, var(--lamp))" />
                      <path className="a-beam" d="M50 270l10-120h20l10 120z" fill="#fff" opacity=".45" />
                    </g>
                  </>
                ) : null}
                {vals.openSim ? (
                  <>
                    <g className="a-leaf">
                      <path d="M16 34l28 16v204l-28 16z" fill="var(--metal-c)" />
                      <circle cx="38" cy="156" r="3.500" fill="var(--metal-a)" />
                    </g>
                  </>
                ) : null}
                {vals.openPharm ? (
                  <>
                    <g className="a-roll">
                      <rect x="16" y="34" width="108" height="34" fill="var(--metal-c)" />
                      <path d="M16 42h108M16 50h108M16 58h108" stroke="var(--metal-d)" strokeWidth="2.500" />
                      <rect x="16" y="62" width="108" height="9" fill="var(--metal-a)" />
                    </g>
                  </>
                ) : null}
                {vals.openHaunt ? (
                  <>
                    <g className="a-leaf">
                      <path d="M16 34l30 16v204l-30 16z" fill="var(--wood-b)" />
                      <path d="M22 60l18 8v60l-18 4zM22 148l18-3v80l-18 10z" fill="var(--wood-a)" />
                    </g>
                  </>
                ) : null}
                {vals.shutSim ? (
                  <>
                    <g>
                      <rect x="16" y="34" width="108" height="236" fill="var(--prop-c)" />
                      <rect x="16" y="34" width="108" height="236" fill="#000" opacity=".22" />
                      <rect x="34" y="52" width="46" height="84" rx="4" fill="var(--metal-d)" />
                      <rect x="38" y="56" width="38" height="76" rx="2" fill="var(--night-bg)" />
                      <path d="M38 56h20L38 108z" fill="#fff" opacity=".14" />
                      <rect x="16" y="226" width="108" height="30" fill="var(--metal-b)" />
                      <rect x="28" y="178" width="60" height="7" rx="3" fill="var(--metal-a)" />
                    </g>
                  </>
                ) : null}
                {vals.shutPharm ? (
                  <>
                    <g>
                      <rect x="16" y="34" width="108" height="236" fill="var(--metal-c)" />
                      <path
                        d="M16 50h108M16 66h108M16 82h108M16 98h108M16 114h108M16 130h108M16 146h108M16 162h108M16 178h108M16 194h108M16 210h108M16 226h108M16 242h108"
                        stroke="var(--metal-d)"
                        strokeWidth="3"
                      />
                      <rect x="16" y="252" width="108" height="14" fill="var(--metal-a)" />
                      <rect x="30" y="196" width="46" height="9" rx="4" fill="var(--metal-a)" />
                    </g>
                  </>
                ) : null}
                {vals.shutHaunt ? (
                  <>
                    <g>
                      <rect x="16" y="34" width="108" height="236" fill="var(--wood-b)" />
                      <path d="M43 34v236M70 34v236M97 34v236" stroke="var(--wood-c)" strokeWidth="3" />
                      <path d="M42 98V72a28 28 0 0 1 56 0v26z" fill="var(--wood-c)" />
                      <path d="M47 94V72a23 23 0 0 1 46 0v22z" fill="#070818" />
                      <g className="a-eyes d3" fill="var(--glow)">
                        <circle cx="62" cy="78" r="3.500" />
                        <circle cx="77" cy="78" r="3.500" />
                      </g>
                      <path d="M8 118l122-14 2 16-122 14z" fill="var(--wood-a)" />
                      <path d="M8 204l122 16-2 16L6 220z" fill="var(--wood-a)" />
                      <g fill="var(--metal-a)">
                        <circle cx="19" cy="125" r="2.500" />
                        <circle cx="121" cy="113" r="2.500" />
                        <circle cx="18" cy="213" r="2.500" />
                        <circle cx="120" cy="227" r="2.500" />
                      </g>
                    </g>
                  </>
                ) : null}
                {vals.shut ? (
                  <>
                    <g>
                      <rect x="90" y="142" width="28" height="46" rx="4" fill="#0A1514" />
                      <rect x="94" y="147" width="20" height="9" fill="var(--lamp)" />
                      <g fill="var(--metal-a)">
                        <circle cx="98" cy="163" r="2.4" />
                        <circle cx="104" cy="163" r="2.4" />
                        <circle cx="110" cy="163" r="2.4" />
                        <circle cx="98" cy="171" r="2.4" />
                        <circle cx="104" cy="171" r="2.4" />
                        <circle cx="110" cy="171" r="2.4" />
                        <circle cx="98" cy="179" r="2.4" />
                        <circle cx="104" cy="179" r="2.4" />
                        <circle cx="110" cy="179" r="2.4" />
                      </g>
                    </g>
                  </>
                ) : null}
              </svg>
            </div>
            {vals.moving ? (
              <>
                <div className="air" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </>
            ) : null}
            {vals.isHaunt ? (
              <>
                <div className="fog" aria-hidden="true">
                  <i />
                  <i />
                </div>
              </>
            ) : null}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                background: 'radial-gradient(ellipse 78% 74% at 50% 46%, transparent 12%, var(--night-bg))',
                opacity: vals.dark,
                pointerEvents: 'none',
                transition: 'opacity .8s',
              }}
            />
          </div>
          {vals.hot ? (
            <>
              <div data-accent={vals.accent}>
                {(vals.spots ?? []).map((s, i1) => (
                  <React.Fragment key={i1}>
                    <button type="button" className={s?.cls} data-state={s?.state} aria-label={s?.aria} onClick={s?.pick}>
                      <span className="tape">
                        {s?.solved ? (
                          <>
                            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                              <path d="M2 7.5l3.4 3.5L12 3.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                            </svg>
                          </>
                        ) : null}
                        {s?.locked ? (
                          <>
                            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
                              <path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                              <rect x="1" y="6" width="10" height="7.5" rx="1.5" fill="currentColor" />
                            </svg>
                          </>
                        ) : null}
                        {'\n'}
                        {s?.name}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </>
    );
  }
}
