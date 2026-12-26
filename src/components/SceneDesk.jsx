/* Imported from the eRooms design (SceneDesk.dc.html) by tools/dc-to-jsx.mjs. */
import React from 'react';

export default class SceneDesk extends React.Component {
  constructor(p) {
    super(p);
    this.el = null;
    this.rootRef = (e) => {
      this.el = e;
    };
    /* depth and lamplight follow the pointer; set straight on the element so nothing re-renders */
    this.look = (e) => {
      const el = this.el;
      if (!el || e.pointerType === 'touch' || (this.props.motion || 'on') !== 'on') return;
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      } catch (x) {}
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--px', (x - 0.5).toFixed(3));
      el.style.setProperty('--py', (y - 0.5).toFixed(3));
    };
  }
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
    const B = {
      board: [11.8, 15.5, 21.4, 27],
      monitor: sim ? [60.8, 12, 13.4, 24] : phm ? [58.4, 35.5, 12.6, 24.5] : [62, 26.5, 12.5, 22.5],
      cart: [27.8, 50, 11.6, 32],
      cabinet: [77.5, 22, 15.5, 57.5],
      chart: [61.5, 68, 13, 20.5],
      door: [38.6, 18, 14.5, 58],
    };
    const spots = ['order', 'pairs', 'dose', 'select', 'mc'].map((t) => {
      const s = st[t] || 'locked';
      const z = B[slot[t]];
      return {
        l: z[0] + '%',
        t: z[1] + '%',
        w: z[2] + '%',
        h: z[3] + '%',
        cls: 'hot h-' + slot[t],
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
      l: B.door[0] + '%',
      t: B.door[1] + '%',
      w: B.door[2] + '%',
      h: B.door[3] + '%',
      cls: 'hot h-door',
      state: open ? 'solved' : ready ? 'ready' : 'locked',
      solved: open,
      locked: !open,
      name: ready ? 'Enter the code' : 'Exit door',
      aria: ready ? 'Exit door. Enter the code' : 'Exit door, locked',
      pick: () => p.onPick && p.onPick('door'),
    });
    const f = p.focus && (B[slot[p.focus]] || B[p.focus]);
    let cam = 'none';
    if (f) {
      const s = 1.6,
        ox = f[0] + f[2] / 2,
        oy = f[1] + f[3] / 2,
        tx = Math.min(29, ox * s - 1),
        ty = Math.max(100 - (100 - oy) * s + 1, Math.min(48, oy * s - 1));
      cam = 'translate(' + (tx - ox * s).toFixed(2) + '%, ' + (ty - oy * s).toFixed(2) + '%) scale(' + s + ')';
    }
    const c = 'room';
    const zoom = c === 'door' ? 'scale(1.55)' : c === 'desk' ? 'scale(1.7)' : 'none';
    return {
      rootRef: this.rootRef,
      look: this.look,
      cam,
      zoomed: f ? 'true' : 'false',
      theme,
      accent: p.accent || '',
      w: p.w || '100%',
      h: p.h || '800px',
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
      dark: open ? 0.15 : Math.max(0.2, 0.92 - (p.lit ?? 2) * 0.12 - (f ? 0.2 : 0)),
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
          className="er scene desk"
          ref={vals.rootRef}
          data-theme={vals.theme}
          data-motion={vals.motion}
          onPointerMove={vals.look}
          style={{ position: 'absolute', left: '0', top: '0', width: vals.w, height: vals.h }}
        >
          <div data-accent={vals.accent} style={{ position: 'absolute', inset: '0' }}>
            <div className="dk-box" data-focus={vals.zoomed} style={{ transform: vals.cam }}>
              {vals.isSim ? (
                <>
                  <div className="dk-art" aria-hidden="true">
                    <svg className="dk-back" viewBox="0 0 1600 800" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--wall-b)" />
                          <stop offset="1" stopColor="var(--wall-a)" />
                        </linearGradient>
                        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--floor-a)" />
                          <stop offset="1" stopColor="var(--floor-b)" />
                        </linearGradient>
                        <linearGradient id="shR" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
                          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
                          <stop offset="1" stopColor="#000" stopOpacity=".3" />
                        </linearGradient>
                        <linearGradient id="shD" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
                          <stop offset="1" stopColor="#000" stopOpacity=".32" />
                        </linearGradient>
                        <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--lamp)" stopOpacity=".42" />
                          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                        </linearGradient>
                        <radialGradient id="gGlow">
                          <stop offset="0" stopColor="var(--lamp)" stopOpacity=".6" />
                          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="gGlow2">
                          <stop offset="0" stopColor="var(--glow)" stopOpacity=".5" />
                          <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <rect x="-60" y="-20" width="1720" height="640" rx="0" fill="url(#gWall)" />
                      <path
                        d="M20 46V470M217 46V470M414 46V470M611 46V470M808 46V470M1005 46V470M1202 46V470M1399 46V470M1596 46V470"
                        fill="none"
                        stroke="var(--wall-b)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".7"
                      />
                      <rect x="-60" y="476" width="1720" height="124" rx="0" fill="var(--wall-b)" opacity=".75" />
                      <rect x="-60" y="462" width="1720" height="12" rx="0" fill="var(--metal-c)" />
                      <rect x="-60" y="462" width="1720" height="4" rx="0" fill="var(--metal-b)" />
                      <rect x="-60" y="588" width="1720" height="14" rx="0" fill="var(--trim)" />
                      <g>
                        <rect x="-20" y="120" width="176" height="300" rx="4" fill="var(--metal-c)" />
                        <rect x="-10" y="130" width="156" height="280" rx="0" fill="#0A1B2B" />
                        <circle cx="108" cy="176" r="17" fill="var(--prop-b)" />
                        <circle cx="101" cy="171" r="15" fill="#0A1B2B" />
                        <rect x="-10" y="290" width="32" height="120" rx="0" fill="#123248" />
                        <rect x="-4" y="320" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="8" y="320" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="-4" y="356" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="8" y="374" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="22" y="240" width="32" height="170" rx="0" fill="#0E2A3D" />
                        <rect x="40" y="252" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="28" y="270" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="40" y="270" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="40" y="288" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="40" y="306" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="40" y="324" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="28" y="342" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="40" y="342" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="28" y="378" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="52" y="310" width="32" height="100" rx="0" fill="#123248" />
                        <rect x="58" y="340" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="70" y="340" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="70" y="358" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="58" y="376" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="70" y="376" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="70" y="394" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="84" y="260" width="32" height="150" rx="0" fill="#0E2A3D" />
                        <rect x="90" y="272" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="102" y="272" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="90" y="344" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="102" y="362" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d4" />
                        <rect x="90" y="380" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="102" y="380" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="116" y="220" width="32" height="190" rx="0" fill="#123248" />
                        <rect x="122" y="232" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="134" y="250" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="122" y="268" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="134" y="268" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="134" y="304" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="122" y="322" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="122" y="340" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="134" y="340" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d3" />
                        <rect x="122" y="358" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="134" y="358" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="122" y="376" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d1" />
                        <rect x="134" y="376" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="134" y="394" width="6" height="8" rx="0" fill="var(--lamp)" opacity=".8" className="a-twinkle d2" />
                        <rect x="-10" y="130" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="143" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="156" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="169" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="182" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="195" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="208" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="221" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <rect x="-10" y="234" width="156" height="4" rx="0" fill="var(--metal-b)" opacity=".75" />
                        <path
                          d="M68 130V410"
                          fill="none"
                          stroke="var(--metal-c)"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M138 140V270"
                          fill="none"
                          stroke="var(--metal-a)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <rect x="-24" y="418" width="184" height="12" rx="2" fill="var(--metal-b)" />
                      </g>
                      <rect x="-60" y="-20" width="1720" height="66" rx="0" fill="var(--trim)" />
                      <path
                        d="M-60 46H1660"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect x="330" y="22" width="190" height="18" rx="2" fill="var(--metal-d)" />
                      <rect x="336" y="26" width="178" height="9" rx="0" fill="var(--metal-c)" opacity=".7" />
                      <rect x="1130" y="22" width="190" height="18" rx="2" fill="var(--metal-d)" />
                      <rect x="1136" y="26" width="178" height="9" rx="0" fill="var(--metal-c)" opacity=".7" />
                      <g className="flicker">
                        <rect x="640" y="20" width="190" height="22" rx="2" fill="var(--lamp)" />
                        <rect x="640" y="20" width="190" height="6" rx="2" fill="#fff" opacity=".5" />
                      </g>
                      <path d="M640 46H830L1010 720H460z" fill="url(#gBeam)" opacity=".5" />
                      <rect x="-60" y="600" width="1720" height="260" rx="0" fill="url(#gFloor)" />
                      <path
                        d="M-212 600L-1899 850M-120 600L-1653 850M-28 600L-1408 850M64 600L-1163 850M156 600L-917 850M248 600L-672 850M340 600L-427 850M432 600L-181 850M524 600L64 850M616 600L309 850M708 600L555 850M800 600L800 850M892 600L1045 850M984 600L1291 850M1076 600L1536 850M1168 600L1781 850M1260 600L2027 850M1352 600L2272 850M1444 600L2517 850M1536 600L2763 850M1628 600L3008 850M1720 600L3253 850M1812 600L3499 850M-60 616H1660M-60 638H1660M-60 668H1660M-60 710H1660M-60 768H1660M-60 850H1660"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".6"
                      />
                      <ellipse cx="735" cy="650" rx="230" ry="30" fill="var(--lamp)" opacity=".12" />
                    </svg>
                    <svg className="dk-mid" viewBox="0 0 1600 800" preserveAspectRatio="none">
                      <g transform="translate(556 72) scale(0.95)">
                        <circle cx="50" cy="45" r="36" fill="var(--metal-a)" />
                        <circle cx="50" cy="45" r="30" fill="var(--sheet)" />
                        <path d="M50 18v5M50 67v5M23 45h5M72 45h5" stroke="var(--sheet-ink)" strokeWidth="3" strokeLinecap="round" />
                        <path d="M50 45L42 31M50 45V24" stroke="var(--sheet-ink)" strokeWidth="4" strokeLinecap="round" />
                        <path className="a-second" d="M50 52V22" stroke="var(--prop-a)" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="50" cy="45" r="3.500" fill="var(--prop-a)" />
                      </g>
                      <rect x="585" y="300" width="34" height="58" rx="6" fill="var(--sheet)" />
                      <rect x="591" y="308" width="22" height="18" rx="3" fill="var(--prop-c)" />
                      <path d="M596 358h12l-2 10h-8z" fill="var(--metal-b)" />
                      <circle cx="602" cy="372" r="2.4" fill="var(--glow)" className="a-drip" />
                      <ellipse cx="236" cy="652" rx="52" ry="4.68" fill="#000" opacity="0.32" />
                      <g transform="translate(206 402) scale(1.08)">
                        <path
                          d="M0 -6V228M-16 230H22"
                          fill="none"
                          stroke="var(--metal-b)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M0 12V-6h34"
                          fill="none"
                          stroke="var(--metal-b)"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <g className="a-bones">
                          <ellipse cx="34" cy="24" rx="15" ry="18" fill="var(--sheet)" />
                          <ellipse cx="28" cy="24" rx="4" ry="5" fill="var(--trim)" />
                          <ellipse cx="41" cy="24" rx="4" ry="5" fill="var(--trim)" />
                          <path
                            d="M28 36h13M31 33v6M35 33v6M39 33v6"
                            fill="none"
                            stroke="var(--trim)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M34 44V122"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M34 60q-20 2-17 9M34 60q20 2 17 9"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M34 69q-19 2-16 9M34 69q19 2 16 9"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M34 78q-18 2-15 9M34 78q18 2 15 9"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M34 87q-17 2-14 9M34 87q17 2 14 9"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M34 96q-16 2-13 9M34 96q16 2 13 9"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 54H56"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path d="M18 118q16-10 32 0l-6 16H24z" fill="var(--sheet)" />
                          <path
                            d="M12 54L2 92 6 128"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <g className="a-bonewave">
                            <path
                              d="M56 54L70 88 64 122M64 122l-3 9M64 122l4 10"
                              fill="none"
                              stroke="var(--sheet)"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <path
                            d="M26 132L22 180 25 228h-9M42 132L46 180 43 228h9"
                            fill="none"
                            stroke="var(--sheet)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      </g>
                      <ellipse cx="378" cy="640" rx="96" ry="8.64" fill="#000" opacity="0.32" />
                      <rect x="290" y="474" width="170" height="12" rx="3" fill="var(--metal-a)" />
                      <rect x="296" y="486" width="158" height="150" rx="0" fill="var(--metal-b)" />
                      <rect x="296" y="486" width="158" height="150" rx="0" fill="url(#shR)" />
                      <rect x="302" y="494" width="70" height="132" rx="3" fill="var(--metal-c)" />
                      <rect x="330" y="548" width="5" height="24" rx="2" fill="var(--metal-a)" />
                      <rect x="378" y="494" width="70" height="132" rx="3" fill="var(--metal-c)" />
                      <rect x="350" y="548" width="5" height="24" rx="2" fill="var(--metal-a)" />
                      <path
                        d="M352 474V438q0-14 14-14h8q10 0 10 12"
                        fill="none"
                        stroke="var(--metal-a)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="384" cy="446" r="2.6" fill="var(--glow)" className="a-drip2" />
                      <path d="M356 474h56l-6 10h-44z" fill="var(--metal-d)" />
                      <rect x="307.2" y="434" width="11.5" height="8.0" rx="2" fill="var(--sheet)" />
                      <rect x="304" y="442.0" width="18" height="32.0" rx="3" fill="var(--prop-c)" />
                      <rect x="304" y="453.2" width="18" height="12.0" rx="0" fill="var(--sheet)" />
                      <rect x="306" y="443.6" width="2.9" height="28.0" rx="1" fill="#fff" opacity=".25" />
                      <rect x="420" y="465" width="32" height="8" rx="2" fill="var(--prop-b)" />
                      <rect x="420" y="456" width="32" height="8" rx="2" fill="var(--sheet)" />
                      <rect x="420" y="447" width="32" height="8" rx="2" fill="var(--prop-b)" />
                      <rect x="420" y="438" width="32" height="8" rx="2" fill="var(--sheet)" />
                      <path
                        d="M880 78H1226"
                        fill="none"
                        stroke="var(--metal-a)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M900 78V46M1200 78V46"
                        fill="none"
                        stroke="var(--metal-b)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g className="a-curtain">
                        <path d="M868 80q7 6 13 0V424q-7 6-13 0z" fill="var(--metal-c)" opacity=".92" />
                        <path d="M881 80q7 6 13 0V430q-7 6-13 0z" fill="var(--prop-c)" opacity=".92" />
                        <path d="M894 80q7 6 13 0V424q-7 6-13 0z" fill="var(--metal-c)" opacity=".92" />
                        <path d="M907 80q7 6 13 0V430q-7 6-13 0z" fill="var(--prop-c)" opacity=".92" />
                        <path d="M920 80q7 6 13 0V424q-7 6-13 0z" fill="var(--metal-c)" opacity=".92" />
                      </g>
                      <rect x="958" y="332" width="250" height="42" rx="5" fill="var(--metal-c)" />
                      <circle cx="980" cy="353" r="8" fill="var(--prop-c)" />
                      <circle cx="980" cy="353" r="3.5" fill="var(--trim)" />
                      <circle cx="1010" cy="353" r="8" fill="var(--prop-b)" />
                      <circle cx="1010" cy="353" r="3.5" fill="var(--trim)" />
                      <circle cx="1040" cy="353" r="8" fill="var(--prop-a)" />
                      <circle cx="1040" cy="353" r="3.5" fill="var(--trim)" />
                      <rect x="1076" y="342" width="58" height="22" rx="3" fill="var(--metal-d)" />
                      <rect x="1082" y="347" width="10" height="12" rx="2" fill="var(--metal-a)" />
                      <rect x="1099" y="347" width="10" height="12" rx="2" fill="var(--metal-a)" />
                      <rect x="1116" y="347" width="10" height="12" rx="2" fill="var(--metal-a)" />
                      <circle cx="1156" cy="353" r="5" fill="var(--lamp)" className="a-led" />
                      <path
                        d="M1180 366q8 40-6 80"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <ellipse cx="1050" cy="652" rx="170" ry="15.299999999999999" fill="#000" opacity="0.32" />
                      <rect x="1196" y="392" width="14" height="186" rx="6" fill="var(--metal-a)" />
                      <rect x="1172" y="410" width="28" height="96" rx="8" fill="var(--metal-b)" />
                      <rect x="884" y="440" width="12" height="132" rx="6" fill="var(--metal-a)" />
                      <rect x="890" y="524" width="310" height="22" rx="5" fill="var(--metal-c)" />
                      <rect x="896" y="496" width="300" height="32" rx="10" fill="var(--sheet)" />
                      <rect x="896" y="496" width="300" height="32" rx="10" fill="url(#shD)" />
                      <path d="M898 498q0-20 24-20h146q14 2 12 22v30H898z" fill="var(--prop-c)" />
                      <path
                        d="M930 480v46M972 479v46M1014 479v46M1056 480v46"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".25"
                      />
                      <path d="M1118 498q0-28 30-26h34q16 2 14 26z" fill="#fff" />
                      <path d="M1118 498q0-28 30-26h34q16 2 14 26z" fill="url(#shD)" />
                      <path
                        d="M960 540V498M960 498H1092V540M1004 498v40M1048 498v40"
                        fill="none"
                        stroke="var(--metal-a)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M930 546L1150 612M1150 546L930 612"
                        fill="none"
                        stroke="var(--metal-b)"
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect x="908" y="606" width="270" height="12" rx="5" fill="var(--metal-c)" />
                      <circle cx="926" cy="630" r="14" fill="var(--metal-d)" />
                      <circle cx="926" cy="630" r="5" fill="var(--metal-a)" />
                      <circle cx="1160" cy="630" r="14" fill="var(--metal-d)" />
                      <circle cx="1160" cy="630" r="5" fill="var(--metal-a)" />
                      <rect x="1010" y="528" width="46" height="14" rx="3" fill="var(--trim)" />
                      <circle cx="1020" cy="535" r="3" fill="var(--glow)" className="a-led" />
                      <circle cx="1032" cy="535" r="3" fill="var(--prop-a)" />
                      <circle cx="1044" cy="535" r="3" fill="var(--lamp)" />
                      <ellipse cx="1222" cy="650" rx="30" ry="2.6999999999999997" fill="#000" opacity="0.25" />
                      <g transform="translate(184 122) scale(1.96)">
                        <g className="ob ob-board" data-on={vals.on?.board}>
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
                          <g>
                            <g className="when">
                              <circle cx="33" cy="64" r="8" fill="var(--glow)" />
                              <path
                                d="M29.4 64l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="71" cy="64" r="8" fill="var(--glow)" />
                              <path
                                d="M67.4 64l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="109" cy="64" r="8" fill="var(--glow)" />
                              <path
                                d="M105.4 64l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="147" cy="64" r="8" fill="var(--glow)" />
                              <path
                                d="M143.4 64l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                          <path
                            d="M100 38h34M100 42h22"
                            fill="none"
                            stroke="var(--prop-a)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <rect x="96" y="18" width="18" height="14" rx="0" fill="var(--prop-b)" />
                          <rect x="118" y="16" width="16" height="16" rx="0" fill="var(--lamp)" transform="rotate(6 126 24)" />
                          <path
                            d="M121 23h9M121 27h6"
                            fill="none"
                            stroke="var(--sheet-ink)"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22 91q8-5 16 0t16 0 16 0"
                            fill="none"
                            stroke="var(--prop-c)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path d="M9 11h50L23 99H9z" fill="#fff" opacity=".22" />
                        </g>
                      </g>
                      <g transform="translate(612 136) scale(1.72)">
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
                        {vals.shut ? (
                          <>
                            <g>
                              <rect x="16" y="34" width="108" height="192" rx="0" fill="url(#shR)" />
                              <path
                                d="M40 200h56M40 206h30"
                                fill="none"
                                stroke="var(--metal-a)"
                                strokeWidth="1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                opacity=".6"
                              />
                            </g>
                          </>
                        ) : null}
                      </g>
                      <g transform="translate(968 84) scale(1.5)">
                        <g className="ob ob-monitor" data-on={vals.on?.monitor}>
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
                          <g className="when">
                            <rect x="60" y="38" width="64" height="17" rx="3" fill="var(--glow)" />
                            <path
                              d="M86 47l4 4 8-9"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="60" y="62" width="64" height="17" rx="3" fill="var(--glow)" />
                            <path
                              d="M86 71l4 4 8-9"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="60" y="86" width="64" height="17" rx="3" fill="var(--glow)" />
                            <path
                              d="M86 95l4 4 8-9"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <rect x="8" y="22" width="134" height="96" rx="9" fill="url(#shD)" />
                          <circle cx="30" cy="114" r="2.2" fill="var(--metal-c)" />
                          <circle cx="42" cy="114" r="2.2" fill="var(--metal-c)" />
                          <circle cx="54" cy="114" r="2.2" fill="var(--metal-c)" />
                          <circle cx="66" cy="114" r="2.2" fill="var(--metal-c)" />
                        </g>
                      </g>
                      <ellipse cx="1336" cy="640" rx="110" ry="9.9" fill="#000" opacity="0.32" />
                      <g transform="translate(1238 166) scale(2.12)">
                        <g className="ob ob-cabinet" data-on={vals.on?.cabinet}>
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
                          <rect x="4" y="4" width="112" height="210" rx="5" fill="url(#shR)" />
                          <rect x="18" y="166" width="34" height="8" rx="1" fill="var(--sheet)" />
                          <rect x="68" y="166" width="34" height="8" rx="1" fill="var(--sheet)" />
                          <path
                            d="M23 170h20M73 170h18"
                            fill="none"
                            stroke="var(--sheet-ink)"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <rect x="26" y="-8" width="40" height="12" rx="1" fill="var(--prop-b)" />
                          <rect x="70" y="-14" width="34" height="18" rx="1" fill="var(--prop-c)" />
                          <rect x="76" y="-9" width="18" height="5" rx="0" fill="var(--sheet)" />
                          <g className="when2">
                            <path d="M4 12h7v142H4zM109 12h7v142h-7z" fill="var(--metal-a)" />
                            <g className="when">
                              <circle cx="60" cy="91" r="13" fill="var(--glow)" />
                              <path
                                d="M54.15 91l4.55 5.2 7.8-9.75"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="3.6400000000000006"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                        </g>
                      </g>
                      <g transform="translate(446 392) scale(1.32)">
                        <g className="ob ob-cart" data-on={vals.on?.cart}>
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
                          <rect x="15" y="50" width="106" height="126" rx="4" fill="url(#shR)" />
                          <rect x="24" y="106" width="26" height="7" rx="1" fill="var(--sheet)" />
                          <rect x="24" y="142" width="26" height="7" rx="1" fill="var(--sheet)" />
                          <g className="when">
                            <rect x="28" y="99" width="80" height="18" rx="2" fill="var(--metal-a)" />
                            <rect x="32" y="92" width="15" height="11" rx="1" fill="var(--prop-a)" />
                            <rect x="52" y="90" width="12" height="13" rx="1" fill="var(--sheet)" />
                            <g className="when">
                              <circle cx="94" cy="103" r="8" fill="var(--glow)" />
                              <path
                                d="M90.4 103l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                          <rect x="121" y="70" width="14" height="36" rx="3" fill="var(--prop-a)" />
                          <rect x="123" y="76" width="10" height="9" rx="0" fill="var(--sheet)" />
                          <path
                            d="M10 58H4v50h6"
                            fill="none"
                            stroke="var(--metal-a)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      </g>
                      <g transform="translate(1158 352) scale(1.05)">
                        <g className="x">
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
                        </g>
                      </g>
                      <g transform="translate(978 540) scale(1.5)">
                        <g className="ob ob-chart" data-on={vals.on?.chart}>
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
                          <g className="when">
                            <circle cx="66" cy="48" r="8" fill="var(--glow)" />
                            <path
                              d="M62.4 48l2.8 3.2 4.8-6.0"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.24"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <rect x="14" y="48" width="14" height="12" rx="2" fill="var(--prop-c)" />
                          <path
                            d="M28 51q7 1 0 7"
                            fill="none"
                            stroke="var(--prop-c)"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <g className="a-steam">
                            <path
                              d="M18 44q-3-4 0-8t0-8M24 44q-3-4 0-8t0-8"
                              fill="none"
                              stroke="var(--sheet)"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              opacity=".6"
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </div>
                </>
              ) : null}
              {vals.isPharm ? (
                <>
                  <div className="dk-art" aria-hidden="true">
                    <svg className="dk-back" viewBox="0 0 1600 800" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--wall-b)" />
                          <stop offset="1" stopColor="var(--wall-a)" />
                        </linearGradient>
                        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--floor-a)" />
                          <stop offset="1" stopColor="var(--floor-b)" />
                        </linearGradient>
                        <linearGradient id="shR" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
                          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
                          <stop offset="1" stopColor="#000" stopOpacity=".3" />
                        </linearGradient>
                        <linearGradient id="shD" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
                          <stop offset="1" stopColor="#000" stopOpacity=".32" />
                        </linearGradient>
                        <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--lamp)" stopOpacity=".42" />
                          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                        </linearGradient>
                        <radialGradient id="gGlow">
                          <stop offset="0" stopColor="var(--lamp)" stopOpacity=".6" />
                          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="gGlow2">
                          <stop offset="0" stopColor="var(--glow)" stopOpacity=".5" />
                          <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <rect x="-60" y="-20" width="1720" height="640" rx="0" fill="url(#gWall)" />
                      <rect x="-60" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="26" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="112" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="198" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="284" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="370" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="456" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="542" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="628" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="714" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="800" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="886" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="972" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1058" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1144" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1230" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1316" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1402" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1488" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="1574" y="476" width="78" height="112" rx="3" fill="var(--wall-b)" opacity=".8" />
                      <rect x="-60" y="466" width="1720" height="8" rx="0" fill="var(--metal-c)" />
                      <rect x="-60" y="588" width="1720" height="14" rx="0" fill="var(--trim)" />
                      <path
                        d="M-60 130H1660M-60 172H1660M-60 214H1660M-60 256H1660M-60 298H1660M-60 340H1660M-60 382H1660M-60 424H1660M-60 88v42M24 88v42M108 88v42M192 88v42M276 88v42M360 88v42M444 88v42M528 88v42M612 88v42M696 88v42M780 88v42M864 88v42M948 88v42M1032 88v42M1116 88v42M1200 88v42M1284 88v42M1368 88v42M1452 88v42M1536 88v42M1620 88v42M-18 130v42M66 130v42M150 130v42M234 130v42M318 130v42M402 130v42M486 130v42M570 130v42M654 130v42M738 130v42M822 130v42M906 130v42M990 130v42M1074 130v42M1158 130v42M1242 130v42M1326 130v42M1410 130v42M1494 130v42M1578 130v42M1662 130v42M-60 172v42M24 172v42M108 172v42M192 172v42M276 172v42M360 172v42M444 172v42M528 172v42M612 172v42M696 172v42M780 172v42M864 172v42M948 172v42M1032 172v42M1116 172v42M1200 172v42M1284 172v42M1368 172v42M1452 172v42M1536 172v42M1620 172v42M-18 214v42M66 214v42M150 214v42M234 214v42M318 214v42M402 214v42M486 214v42M570 214v42M654 214v42M738 214v42M822 214v42M906 214v42M990 214v42M1074 214v42M1158 214v42M1242 214v42M1326 214v42M1410 214v42M1494 214v42M1578 214v42M1662 214v42M-60 256v42M24 256v42M108 256v42M192 256v42M276 256v42M360 256v42M444 256v42M528 256v42M612 256v42M696 256v42M780 256v42M864 256v42M948 256v42M1032 256v42M1116 256v42M1200 256v42M1284 256v42M1368 256v42M1452 256v42M1536 256v42M1620 256v42M-18 298v42M66 298v42M150 298v42M234 298v42M318 298v42M402 298v42M486 298v42M570 298v42M654 298v42M738 298v42M822 298v42M906 298v42M990 298v42M1074 298v42M1158 298v42M1242 298v42M1326 298v42M1410 298v42M1494 298v42M1578 298v42M1662 298v42M-60 340v42M24 340v42M108 340v42M192 340v42M276 340v42M360 340v42M444 340v42M528 340v42M612 340v42M696 340v42M780 340v42M864 340v42M948 340v42M1032 340v42M1116 340v42M1200 340v42M1284 340v42M1368 340v42M1452 340v42M1536 340v42M1620 340v42M-18 382v42M66 382v42M150 382v42M234 382v42M318 382v42M402 382v42M486 382v42M570 382v42M654 382v42M738 382v42M822 382v42M906 382v42M990 382v42M1074 382v42M1158 382v42M1242 382v42M1326 382v42M1410 382v42M1494 382v42M1578 382v42M1662 382v42M-60 424v42M24 424v42M108 424v42M192 424v42M276 424v42M360 424v42M444 424v42M528 424v42M612 424v42M696 424v42M780 424v42M864 424v42M948 424v42M1032 424v42M1116 424v42M1200 424v42M1284 424v42M1368 424v42M1452 424v42M1536 424v42M1620 424v42"
                        fill="none"
                        stroke="var(--wall-b)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".45"
                      />
                      <rect x="-60" y="-20" width="1720" height="66" rx="0" fill="var(--trim)" />
                      <path
                        d="M-60 46H1660"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect x="-60" y="58" width="1720" height="26" rx="4" fill="var(--metal-d)" />
                      <g className="a-cross">
                        <rect x="-60" y="60" width="46" height="22" rx="9" fill="var(--prop-a)" />
                        <rect x="-46" y="60" width="16" height="22" rx="0" fill="var(--sheet)" />
                      </g>
                      <rect x="-60" y="58" width="1720" height="26" rx="4" fill="none" stroke="var(--metal-b)" strokeWidth="3" />
                      <rect x="-60" y="62" width="1720" height="5" rx="0" fill="#fff" opacity=".16" />
                      <rect x="60" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="300" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="540" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="780" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="1020" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="1260" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="1500" y="54" width="12" height="34" rx="2" fill="var(--metal-a)" />
                      <rect x="-60" y="600" width="1720" height="260" rx="0" fill="url(#gFloor)" />
                      <path d="M-212 600L-120 600L-218 616L-320 616z" fill="#fff" opacity=".05" />
                      <path d="M-28 600L64 600L-15 616L-116 616z" fill="#fff" opacity=".05" />
                      <path d="M156 600L248 600L189 616L87 616z" fill="#fff" opacity=".05" />
                      <path d="M340 600L432 600L393 616L291 616z" fill="#fff" opacity=".05" />
                      <path d="M524 600L616 600L596 616L495 616z" fill="#fff" opacity=".05" />
                      <path d="M708 600L800 600L800 616L698 616z" fill="#fff" opacity=".05" />
                      <path d="M892 600L984 600L1004 616L902 616z" fill="#fff" opacity=".05" />
                      <path d="M1076 600L1168 600L1207 616L1105 616z" fill="#fff" opacity=".05" />
                      <path d="M1260 600L1352 600L1411 616L1309 616z" fill="#fff" opacity=".05" />
                      <path d="M1444 600L1536 600L1615 616L1513 616z" fill="#fff" opacity=".05" />
                      <path d="M1628 600L1720 600L1818 616L1716 616z" fill="#fff" opacity=".05" />
                      <path d="M-218 616L-116 616L-238 638L-353 638z" fill="#fff" opacity=".05" />
                      <path d="M-15 616L87 616L-7 638L-122 638z" fill="#fff" opacity=".05" />
                      <path d="M189 616L291 616L223 638L108 638z" fill="#fff" opacity=".05" />
                      <path d="M393 616L495 616L454 638L339 638z" fill="#fff" opacity=".05" />
                      <path d="M596 616L698 616L685 638L569 638z" fill="#fff" opacity=".05" />
                      <path d="M800 616L902 616L915 638L800 638z" fill="#fff" opacity=".05" />
                      <path d="M1004 616L1105 616L1146 638L1031 638z" fill="#fff" opacity=".05" />
                      <path d="M1207 616L1309 616L1377 638L1261 638z" fill="#fff" opacity=".05" />
                      <path d="M1411 616L1513 616L1607 638L1492 638z" fill="#fff" opacity=".05" />
                      <path d="M1615 616L1716 616L1838 638L1722 638z" fill="#fff" opacity=".05" />
                      <path d="M1818 616L1920 616L2068 638L1953 638z" fill="#fff" opacity=".05" />
                      <path d="M-468 638L-353 638L-537 668L-671 668z" fill="#fff" opacity=".05" />
                      <path d="M-238 638L-122 638L-270 668L-403 668z" fill="#fff" opacity=".05" />
                      <path d="M-7 638L108 638L-2 668L-136 668z" fill="#fff" opacity=".05" />
                      <path d="M223 638L339 638L265 668L131 668z" fill="#fff" opacity=".05" />
                      <path d="M454 638L569 638L533 668L399 668z" fill="#fff" opacity=".05" />
                      <path d="M685 638L800 638L800 668L666 668z" fill="#fff" opacity=".05" />
                      <path d="M915 638L1031 638L1067 668L934 668z" fill="#fff" opacity=".05" />
                      <path d="M1146 638L1261 638L1335 668L1201 668z" fill="#fff" opacity=".05" />
                      <path d="M1377 638L1492 638L1602 668L1469 668z" fill="#fff" opacity=".05" />
                      <path d="M1607 638L1722 638L1870 668L1736 668z" fill="#fff" opacity=".05" />
                      <path d="M1838 638L1953 638L2137 668L2003 668z" fill="#fff" opacity=".05" />
                      <path d="M-537 668L-403 668L-635 710L-795 710z" fill="#fff" opacity=".05" />
                      <path d="M-270 668L-136 668L-316 710L-476 710z" fill="#fff" opacity=".05" />
                      <path d="M-2 668L131 668L3 710L-157 710z" fill="#fff" opacity=".05" />
                      <path d="M265 668L399 668L322 710L162 710z" fill="#fff" opacity=".05" />
                      <path d="M533 668L666 668L641 710L481 710z" fill="#fff" opacity=".05" />
                      <path d="M800 668L934 668L959 710L800 710z" fill="#fff" opacity=".05" />
                      <path d="M1067 668L1201 668L1278 710L1119 710z" fill="#fff" opacity=".05" />
                      <path d="M1335 668L1469 668L1597 710L1438 710z" fill="#fff" opacity=".05" />
                      <path d="M1602 668L1736 668L1916 710L1757 710z" fill="#fff" opacity=".05" />
                      <path d="M1870 668L2003 668L2235 710L2076 710z" fill="#fff" opacity=".05" />
                      <path d="M2137 668L2271 668L2554 710L2395 710z" fill="#fff" opacity=".05" />
                      <path d="M-954 710L-795 710L-1150 768L-1345 768z" fill="#fff" opacity=".05" />
                      <path d="M-635 710L-476 710L-760 768L-955 768z" fill="#fff" opacity=".05" />
                      <path d="M-316 710L-157 710L-370 768L-565 768z" fill="#fff" opacity=".05" />
                      <path d="M3 710L162 710L20 768L-175 768z" fill="#fff" opacity=".05" />
                      <path d="M322 710L481 710L410 768L215 768z" fill="#fff" opacity=".05" />
                      <path d="M641 710L800 710L800 768L605 768z" fill="#fff" opacity=".05" />
                      <path d="M959 710L1119 710L1190 768L995 768z" fill="#fff" opacity=".05" />
                      <path d="M1278 710L1438 710L1580 768L1385 768z" fill="#fff" opacity=".05" />
                      <path d="M1597 710L1757 710L1970 768L1775 768z" fill="#fff" opacity=".05" />
                      <path d="M1916 710L2076 710L2360 768L2165 768z" fill="#fff" opacity=".05" />
                      <path d="M2235 710L2395 710L2750 768L2555 768z" fill="#fff" opacity=".05" />
                      <path d="M-1150 768L-955 768L-1408 850L-1653 850z" fill="#fff" opacity=".05" />
                      <path d="M-760 768L-565 768L-917 850L-1163 850z" fill="#fff" opacity=".05" />
                      <path d="M-370 768L-175 768L-427 850L-672 850z" fill="#fff" opacity=".05" />
                      <path d="M20 768L215 768L64 850L-181 850z" fill="#fff" opacity=".05" />
                      <path d="M410 768L605 768L555 850L309 850z" fill="#fff" opacity=".05" />
                      <path d="M800 768L995 768L1045 850L800 850z" fill="#fff" opacity=".05" />
                      <path d="M1190 768L1385 768L1536 850L1291 850z" fill="#fff" opacity=".05" />
                      <path d="M1580 768L1775 768L2027 850L1781 850z" fill="#fff" opacity=".05" />
                      <path d="M1970 768L2165 768L2517 850L2272 850z" fill="#fff" opacity=".05" />
                      <path d="M2360 768L2555 768L3008 850L2763 850z" fill="#fff" opacity=".05" />
                      <path d="M2750 768L2945 768L3499 850L3253 850z" fill="#fff" opacity=".05" />
                      <ellipse cx="735" cy="650" rx="240" ry="30" fill="var(--lamp)" opacity=".13" />
                    </svg>
                    <svg className="dk-mid" viewBox="0 0 1600 800" preserveAspectRatio="none">
                      <ellipse cx="82" cy="640" rx="84" ry="7.56" fill="#000" opacity="0.32" />
                      <rect x="-6" y="150" width="160" height="484" rx="10" fill="var(--metal-a)" />
                      <rect x="8" y="166" width="132" height="392" rx="4" fill="#22384A" />
                      <rect x="8" y="166" width="132" height="392" rx="4" fill="url(#gGlow2)" className="a-breathe" />
                      <rect x="18.9" y="198" width="10.2" height="8.4" rx="2" fill="var(--sheet)" />
                      <rect x="16" y="206.4" width="16" height="33.6" rx="3" fill="var(--prop-c)" />
                      <rect x="16" y="218.2" width="16" height="12.6" rx="0" fill="var(--sheet)" />
                      <rect x="18" y="208.1" width="2.6" height="29.4" rx="1" fill="#fff" opacity=".25" />
                      <rect x="37" y="209.2" width="19" height="30.8" rx="2" fill="var(--prop-c)" />
                      <rect x="41" y="217.4" width="11" height="7.4" rx="0" fill="var(--sheet)" />
                      <rect x="63.7" y="197" width="9.6" height="8.6" rx="2" fill="var(--sheet)" />
                      <rect x="61" y="205.6" width="15" height="34.4" rx="3" fill="var(--sheet)" />
                      <rect x="61" y="217.6" width="15" height="12.9" rx="0" fill="var(--sheet)" />
                      <rect x="63" y="207.3" width="2.4" height="30.1" rx="1" fill="#fff" opacity=".25" />
                      <rect x="85.0" y="197" width="14.1" height="8.6" rx="2" fill="var(--sheet)" />
                      <rect x="81" y="205.6" width="22" height="34.4" rx="3" fill="var(--prop-c)" />
                      <rect x="81" y="217.6" width="22" height="12.9" rx="0" fill="var(--sheet)" />
                      <rect x="83" y="207.3" width="3.5" height="30.1" rx="1" fill="#fff" opacity=".25" />
                      <rect x="117.1" y="190" width="10.9" height="10.0" rx="2" fill="var(--sheet)" />
                      <rect x="114" y="200.0" width="17" height="40.0" rx="3" fill="var(--prop-c)" />
                      <rect x="114" y="214.0" width="17" height="15.0" rx="0" fill="var(--sheet)" />
                      <rect x="116" y="202.0" width="2.7" height="35.0" rx="1" fill="#fff" opacity=".25" />
                      <rect x="8" y="240" width="132" height="5" rx="0" fill="var(--metal-b)" />
                      <rect x="18.5" y="279" width="9.0" height="7.4" rx="2" fill="var(--sheet)" />
                      <rect x="16" y="286.4" width="14" height="29.6" rx="3" fill="var(--prop-c)" />
                      <rect x="16" y="296.8" width="14" height="11.1" rx="0" fill="var(--sheet)" />
                      <rect x="18" y="287.9" width="2.2" height="25.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="39" y="283.8" width="22" height="32.2" rx="2" fill="var(--prop-b)" />
                      <rect x="43" y="292.4" width="14" height="7.7" rx="0" fill="var(--sheet)" />
                      <rect x="69.2" y="269" width="11.5" height="9.4" rx="2" fill="var(--sheet)" />
                      <rect x="66" y="278.4" width="18" height="37.6" rx="3" fill="var(--prop-b)" />
                      <rect x="66" y="291.6" width="18" height="14.1" rx="0" fill="var(--sheet)" />
                      <rect x="68" y="280.3" width="2.9" height="32.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="93.3" y="280" width="15.4" height="7.2" rx="2" fill="var(--sheet)" />
                      <rect x="89" y="287.2" width="24" height="28.8" rx="3" fill="var(--glow)" />
                      <rect x="89" y="297.3" width="24" height="10.8" rx="0" fill="var(--sheet)" />
                      <rect x="91" y="288.6" width="3.8" height="25.2" rx="1" fill="#fff" opacity=".25" />
                      <rect x="120.7" y="268" width="9.6" height="9.6" rx="2" fill="var(--sheet)" />
                      <rect x="118" y="277.6" width="15" height="38.4" rx="3" fill="var(--prop-c)" />
                      <rect x="118" y="291.0" width="15" height="14.4" rx="0" fill="var(--sheet)" />
                      <rect x="120" y="279.5" width="2.4" height="33.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="8" y="316" width="132" height="5" rx="0" fill="var(--metal-b)" />
                      <rect x="20.3" y="345" width="15.4" height="9.4" rx="2" fill="var(--sheet)" />
                      <rect x="16" y="354.4" width="24" height="37.6" rx="3" fill="var(--sheet)" />
                      <rect x="16" y="367.6" width="24" height="14.1" rx="0" fill="var(--sheet)" />
                      <rect x="18" y="356.3" width="3.8" height="32.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="55.1" y="348" width="14.7" height="8.8" rx="2" fill="var(--sheet)" />
                      <rect x="51" y="356.8" width="23" height="35.2" rx="3" fill="var(--glow)" />
                      <rect x="51" y="369.1" width="23" height="13.2" rx="0" fill="var(--sheet)" />
                      <rect x="53" y="358.6" width="3.7" height="30.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="83.9" y="355" width="10.2" height="7.4" rx="2" fill="var(--sheet)" />
                      <rect x="81" y="362.4" width="16" height="29.6" rx="3" fill="var(--prop-c)" />
                      <rect x="81" y="372.8" width="16" height="11.1" rx="0" fill="var(--sheet)" />
                      <rect x="83" y="363.9" width="2.6" height="25.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="109.8" y="352" width="13.4" height="8.0" rx="2" fill="var(--sheet)" />
                      <rect x="106" y="360.0" width="21" height="32.0" rx="3" fill="var(--sheet)" />
                      <rect x="106" y="371.2" width="21" height="12.0" rx="0" fill="var(--sheet)" />
                      <rect x="108" y="361.6" width="3.4" height="28.0" rx="1" fill="#fff" opacity=".25" />
                      <rect x="8" y="392" width="132" height="5" rx="0" fill="var(--metal-b)" />
                      <rect x="16" y="443.2" width="19" height="24.8" rx="2" fill="var(--sheet)" />
                      <rect x="20" y="449.9" width="11" height="5.9" rx="0" fill="var(--sheet)" />
                      <rect x="37" y="434.2" width="20" height="33.8" rx="2" fill="var(--sheet)" />
                      <rect x="41" y="443.2" width="12" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="58" y="432.8" width="19" height="35.2" rx="2" fill="var(--glow)" />
                      <rect x="62" y="442.1" width="11" height="8.5" rx="0" fill="var(--sheet)" />
                      <rect x="80" y="434.2" width="27" height="33.8" rx="2" fill="var(--sheet)" />
                      <rect x="84" y="443.2" width="19" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="108" y="434.2" width="22" height="33.8" rx="2" fill="var(--prop-c)" />
                      <rect x="112" y="443.2" width="14" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="8" y="468" width="132" height="5" rx="0" fill="var(--metal-b)" />
                      <rect x="16" y="506.5" width="22" height="37.5" rx="2" fill="var(--sheet)" />
                      <rect x="20" y="516.5" width="14" height="9.0" rx="0" fill="var(--sheet)" />
                      <rect x="41" y="513.2" width="28" height="30.8" rx="2" fill="var(--prop-c)" />
                      <rect x="45" y="521.5" width="20" height="7.4" rx="0" fill="var(--sheet)" />
                      <rect x="77.1" y="511" width="14.7" height="6.6" rx="2" fill="var(--sheet)" />
                      <rect x="73" y="517.6" width="23" height="26.4" rx="3" fill="var(--sheet)" />
                      <rect x="73" y="526.8" width="23" height="9.9" rx="0" fill="var(--sheet)" />
                      <rect x="75" y="518.9" width="3.7" height="23.1" rx="1" fill="#fff" opacity=".25" />
                      <rect x="104.2" y="510" width="11.5" height="6.8" rx="2" fill="var(--sheet)" />
                      <rect x="101" y="516.8" width="18" height="27.2" rx="3" fill="var(--prop-b)" />
                      <rect x="101" y="526.3" width="18" height="10.2" rx="0" fill="var(--sheet)" />
                      <rect x="103" y="518.2" width="2.9" height="23.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="8" y="544" width="132" height="5" rx="0" fill="var(--metal-b)" />
                      <path d="M8 166h54L20 558H8z" fill="#fff" opacity=".12" />
                      <rect x="128" y="300" width="9" height="130" rx="4" fill="var(--metal-c)" />
                      <rect x="8" y="572" width="132" height="46" rx="4" fill="var(--metal-b)" />
                      <text x="74" y="601" fill="var(--sheet-ink)" fontSize="14" fontFamily="DM Mono, monospace" textAnchor="middle">
                        {'COLD'}
                      </text>
                      <rect x="-6" y="150" width="160" height="484" rx="10" fill="url(#shR)" />
                      <g className="a-pend d3">
                        <path
                          d="M1040 84V124"
                          fill="none"
                          stroke="var(--metal-a)"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path d="M1000 150q6-28 40-28t40 28z" fill="var(--prop-a)" />
                        <ellipse cx="1040" cy="150" rx="40" ry="6" fill="var(--lamp)" />
                        <path d="M1002 152H1078L1160 364H920z" fill="url(#gBeam)" opacity=".55" />
                      </g>
                      <ellipse cx="334" cy="640" rx="120" ry="10.799999999999999" fill="#000" opacity="0.32" />
                      <rect x="216" y="404" width="236" height="232" rx="8" fill="var(--metal-c)" />
                      <rect x="226" y="416" width="216" height="170" rx="4" fill="var(--metal-d)" />
                      <rect x="237.8" y="449" width="13.4" height="4.2" rx="2" fill="var(--sheet)" />
                      <rect x="234" y="453.2" width="21" height="16.8" rx="3" fill="var(--prop-a)" />
                      <rect x="234" y="459.1" width="21" height="6.3" rx="0" fill="var(--sheet)" />
                      <rect x="236" y="454.0" width="3.4" height="14.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="266.2" y="436" width="11.5" height="6.8" rx="2" fill="var(--sheet)" />
                      <rect x="263" y="442.8" width="18" height="27.2" rx="3" fill="var(--prop-a)" />
                      <rect x="263" y="452.3" width="18" height="10.2" rx="0" fill="var(--sheet)" />
                      <rect x="265" y="444.2" width="2.9" height="23.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="296.0" y="446" width="14.1" height="4.8" rx="2" fill="var(--sheet)" />
                      <rect x="292" y="450.8" width="22" height="19.2" rx="3" fill="var(--prop-b)" />
                      <rect x="292" y="457.5" width="22" height="7.2" rx="0" fill="var(--sheet)" />
                      <rect x="294" y="451.8" width="3.5" height="16.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="321" y="452.8" width="24" height="17.2" rx="2" fill="var(--prop-a)" />
                      <rect x="325" y="457.4" width="16" height="4.1" rx="0" fill="var(--sheet)" />
                      <rect x="349.1" y="440" width="10.9" height="6.0" rx="2" fill="var(--sheet)" />
                      <rect x="346" y="446.0" width="17" height="24.0" rx="3" fill="var(--prop-a)" />
                      <rect x="346" y="454.4" width="17" height="9.0" rx="0" fill="var(--sheet)" />
                      <rect x="348" y="447.2" width="2.7" height="21.0" rx="1" fill="#fff" opacity=".25" />
                      <rect x="372.1" y="448" width="14.7" height="4.4" rx="2" fill="var(--sheet)" />
                      <rect x="368" y="452.4" width="23" height="17.6" rx="3" fill="var(--prop-c)" />
                      <rect x="368" y="458.6" width="23" height="6.6" rx="0" fill="var(--sheet)" />
                      <rect x="370" y="453.3" width="3.7" height="15.4" rx="1" fill="#fff" opacity=".25" />
                      <rect x="401.6" y="442" width="12.8" height="5.6" rx="2" fill="var(--sheet)" />
                      <rect x="398" y="447.6" width="20" height="22.4" rx="3" fill="var(--prop-c)" />
                      <rect x="398" y="455.4" width="20" height="8.4" rx="0" fill="var(--sheet)" />
                      <rect x="400" y="448.7" width="3.2" height="19.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="226" y="470" width="216" height="4" rx="0" fill="var(--metal-c)" />
                      <rect x="236.9" y="491" width="10.2" height="6.2" rx="2" fill="var(--sheet)" />
                      <rect x="234" y="497.2" width="16" height="24.8" rx="3" fill="var(--prop-a)" />
                      <rect x="234" y="505.9" width="16" height="9.3" rx="0" fill="var(--sheet)" />
                      <rect x="236" y="498.4" width="2.6" height="21.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="258" y="498.0" width="28" height="24.0" rx="2" fill="var(--prop-b)" />
                      <rect x="262" y="504.4" width="20" height="5.8" rx="0" fill="var(--sheet)" />
                      <rect x="292.7" y="495" width="9.6" height="5.4" rx="2" fill="var(--sheet)" />
                      <rect x="290" y="500.4" width="15" height="21.6" rx="3" fill="var(--prop-b)" />
                      <rect x="290" y="508.0" width="15" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="292" y="501.5" width="2.4" height="18.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="313.1" y="495" width="10.9" height="5.4" rx="2" fill="var(--sheet)" />
                      <rect x="310" y="500.4" width="17" height="21.6" rx="3" fill="var(--prop-a)" />
                      <rect x="310" y="508.0" width="17" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="312" y="501.5" width="2.7" height="18.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="334.5" y="501" width="9.0" height="4.2" rx="2" fill="var(--sheet)" />
                      <rect x="332" y="505.2" width="14" height="16.8" rx="3" fill="var(--prop-a)" />
                      <rect x="332" y="511.1" width="14" height="6.3" rx="0" fill="var(--sheet)" />
                      <rect x="334" y="506.0" width="2.2" height="14.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="357.7" y="497" width="9.6" height="5.0" rx="2" fill="var(--sheet)" />
                      <rect x="355" y="502.0" width="15" height="20.0" rx="3" fill="var(--prop-a)" />
                      <rect x="355" y="509.0" width="15" height="7.5" rx="0" fill="var(--sheet)" />
                      <rect x="357" y="503.0" width="2.4" height="17.5" rx="1" fill="#fff" opacity=".25" />
                      <rect x="375" y="502.5" width="27" height="19.5" rx="2" fill="var(--prop-a)" />
                      <rect x="379" y="507.7" width="19" height="4.7" rx="0" fill="var(--sheet)" />
                      <rect x="411.4" y="493" width="12.2" height="5.8" rx="2" fill="var(--sheet)" />
                      <rect x="408" y="498.8" width="19" height="23.2" rx="3" fill="var(--prop-c)" />
                      <rect x="408" y="506.9" width="19" height="8.7" rx="0" fill="var(--sheet)" />
                      <rect x="410" y="500.0" width="3.0" height="20.3" rx="1" fill="#fff" opacity=".25" />
                      <rect x="226" y="522" width="216" height="4" rx="0" fill="var(--metal-c)" />
                      <rect x="237.8" y="547" width="13.4" height="5.4" rx="2" fill="var(--sheet)" />
                      <rect x="234" y="552.4" width="21" height="21.6" rx="3" fill="var(--prop-b)" />
                      <rect x="234" y="560.0" width="21" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="236" y="553.5" width="3.4" height="18.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="265.9" y="553" width="10.2" height="4.2" rx="2" fill="var(--sheet)" />
                      <rect x="263" y="557.2" width="16" height="16.8" rx="3" fill="var(--prop-c)" />
                      <rect x="263" y="563.1" width="16" height="6.3" rx="0" fill="var(--sheet)" />
                      <rect x="265" y="558.0" width="2.6" height="14.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="291.9" y="546" width="10.2" height="5.6" rx="2" fill="var(--sheet)" />
                      <rect x="289" y="551.6" width="16" height="22.4" rx="3" fill="var(--prop-a)" />
                      <rect x="289" y="559.4" width="16" height="8.4" rx="0" fill="var(--sheet)" />
                      <rect x="291" y="552.7" width="2.6" height="19.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="311" y="555.2" width="26" height="18.8" rx="2" fill="var(--prop-a)" />
                      <rect x="315" y="560.2" width="18" height="4.5" rx="0" fill="var(--sheet)" />
                      <rect x="345.5" y="542" width="9.0" height="6.4" rx="2" fill="var(--sheet)" />
                      <rect x="343" y="548.4" width="14" height="25.6" rx="3" fill="var(--prop-c)" />
                      <rect x="343" y="557.4" width="14" height="9.6" rx="0" fill="var(--sheet)" />
                      <rect x="345" y="549.7" width="2.2" height="22.4" rx="1" fill="#fff" opacity=".25" />
                      <rect x="367" y="553.0" width="22" height="21.0" rx="2" fill="var(--prop-c)" />
                      <rect x="371" y="558.6" width="14" height="5.0" rx="0" fill="var(--sheet)" />
                      <rect x="394.1" y="546" width="10.9" height="5.6" rx="2" fill="var(--sheet)" />
                      <rect x="391" y="551.6" width="17" height="22.4" rx="3" fill="var(--prop-c)" />
                      <rect x="391" y="559.4" width="17" height="8.4" rx="0" fill="var(--sheet)" />
                      <rect x="393" y="552.7" width="2.7" height="19.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="421.1" y="542" width="10.9" height="6.4" rx="2" fill="var(--sheet)" />
                      <rect x="418" y="548.4" width="17" height="25.6" rx="3" fill="var(--prop-a)" />
                      <rect x="418" y="557.4" width="17" height="9.6" rx="0" fill="var(--sheet)" />
                      <rect x="420" y="549.7" width="2.7" height="22.4" rx="1" fill="#fff" opacity=".25" />
                      <rect x="226" y="574" width="216" height="4" rx="0" fill="var(--metal-c)" />
                      <g className="a-arm">
                        <rect x="300" y="416" width="8" height="150" rx="0" fill="var(--metal-a)" />
                        <g className="a-arm2">
                          <rect x="284" y="462" width="40" height="18" rx="3" fill="var(--lamp)" />
                          <path
                            d="M290 480v14l7 6M318 480v14l-7 6"
                            fill="none"
                            stroke="var(--metal-a)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      </g>
                      <rect x="226" y="416" width="216" height="8" rx="0" fill="var(--metal-a)" />
                      <path d="M226 416h70l-40 170h-30z" fill="#fff" opacity=".1" />
                      <rect x="226" y="594" width="216" height="32" rx="4" fill="var(--metal-b)" />
                      <circle cx="246" cy="610" r="6" fill="var(--glow)" className="a-led" />
                      <circle cx="266" cy="610" r="6" fill="var(--lamp)" className="a-led d2" />
                      <rect x="300" y="600" width="120" height="20" rx="3" fill="var(--trim)" />
                      <text x="360" y="615" fill="var(--glow)" fontSize="14" fontFamily="DM Mono, monospace" textAnchor="middle">
                        {'PICKING'}
                      </text>
                      <g transform="translate(552 122) scale(1.0)">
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
                      </g>
                      <clipPath id="cBelt">
                        <rect x="862" y="170" width="352" height="70" />
                      </clipPath>
                      <rect x="862" y="232" width="352" height="14" rx="7" fill="var(--metal-d)" />
                      <circle cx="874.0" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M874.0 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="910.5" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M910.5 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="947.0" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M947.0 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="983.5" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M983.5 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="1020.0" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M1020.0 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="1056.5" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M1056.5 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="1093.0" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M1093.0 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="1129.5" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M1129.5 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="1166.0" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M1166.0 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="1202.5" cy="239" r="8" fill="var(--metal-b)" className="a-roller" />
                      <path
                        d="M1202.5 234v10"
                        fill="none"
                        stroke="var(--metal-d)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M890 246v26M1190 246v26"
                        fill="none"
                        stroke="var(--metal-b)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g clipPath="url(#cBelt)">
                        <g className="a-belt">
                          <rect x="830.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="826" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-a)" />
                          <rect x="826" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="828" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="874.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="870" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-a)" />
                          <rect x="870" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="872" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="918.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="914" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-c)" />
                          <rect x="914" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="916" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="962.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="958" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-b)" />
                          <rect x="958" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="960" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="1006.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="1002" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-a)" />
                          <rect x="1002" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="1004" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="1050.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="1046" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-a)" />
                          <rect x="1046" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="1048" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="1094.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="1090" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-c)" />
                          <rect x="1090" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="1092" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="1138.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="1134" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-b)" />
                          <rect x="1134" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="1136" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="1182.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="1178" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-a)" />
                          <rect x="1178" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="1180" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                          <rect x="1226.0" y="193" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                          <rect x="1222" y="200.6" width="22" height="30.4" rx="3" fill="var(--prop-a)" />
                          <rect x="1222" y="211.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                          <rect x="1224" y="202.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                        </g>
                      </g>
                      <rect x="846" y="176" width="26" height="76" rx="4" fill="var(--metal-a)" />
                      <rect x="1204" y="176" width="26" height="76" rx="4" fill="var(--metal-a)" />
                      <ellipse cx="1036" cy="642" rx="184" ry="16.56" fill="#000" opacity="0.32" />
                      <rect x="856" y="472" width="364" height="14" rx="3" fill="var(--metal-a)" />
                      <rect x="864" y="486" width="348" height="150" rx="0" fill="var(--metal-c)" />
                      <rect x="864" y="486" width="348" height="150" rx="0" fill="url(#shR)" />
                      <rect x="872" y="496" width="78" height="40" rx="3" fill="var(--metal-d)" />
                      <rect x="872" y="542" width="78" height="84" rx="3" fill="var(--metal-d)" />
                      <rect x="900" y="512" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="900" y="554" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="958" y="496" width="78" height="40" rx="3" fill="var(--metal-d)" />
                      <rect x="958" y="542" width="78" height="84" rx="3" fill="var(--metal-d)" />
                      <rect x="986" y="512" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="986" y="554" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="1044" y="496" width="78" height="40" rx="3" fill="var(--metal-d)" />
                      <rect x="1044" y="542" width="78" height="84" rx="3" fill="var(--metal-d)" />
                      <rect x="1072" y="512" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="1072" y="554" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="1130" y="496" width="78" height="40" rx="3" fill="var(--metal-d)" />
                      <rect x="1130" y="542" width="78" height="84" rx="3" fill="var(--metal-d)" />
                      <rect x="1158" y="512" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <rect x="1158" y="554" width="22" height="5" rx="2" fill="var(--metal-a)" />
                      <g>
                        <rect x="1156" y="412" width="6" height="54" rx="0" fill="var(--metal-a)" />
                        <rect x="1140" y="464" width="38" height="8" rx="3" fill="var(--metal-a)" />
                        <g className="a-tip">
                          <path
                            d="M1126 414H1192"
                            fill="none"
                            stroke="var(--metal-a)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M1126 414l-10 26h20zM1192 414l-10 26h20z"
                            fill="none"
                            stroke="var(--metal-a)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path d="M1112 440h28q-4 10-14 10t-14-10zM1178 440h28q-4 10-14 10t-14-10z" fill="var(--lamp)" />
                        </g>
                      </g>
                      <rect x="876.7" y="418" width="16.6" height="10.8" rx="2" fill="var(--sheet)" />
                      <rect x="872" y="428.8" width="26" height="43.2" rx="3" fill="var(--prop-a)" />
                      <rect x="872" y="443.9" width="26" height="16.2" rx="0" fill="var(--sheet)" />
                      <rect x="874" y="431.0" width="4.2" height="37.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="905.6" y="432" width="12.8" height="8.0" rx="2" fill="var(--sheet)" />
                      <rect x="902" y="440.0" width="20" height="32.0" rx="3" fill="var(--prop-a)" />
                      <rect x="902" y="451.2" width="20" height="12.0" rx="0" fill="var(--sheet)" />
                      <rect x="904" y="441.6" width="3.2" height="28.0" rx="1" fill="#fff" opacity=".25" />
                      <g transform="translate(184 130) scale(1.9)">
                        <g className="ob ob-board" data-on={vals.on?.board}>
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
                          <g>
                            <g className="when">
                              <circle cx="35" cy="88" r="6.5" fill="var(--glow)" />
                              <path
                                d="M32.075 88l2.275 2.6 3.9-4.875"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="1.8200000000000003"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="71" cy="88" r="6.5" fill="var(--glow)" />
                              <path
                                d="M68.075 88l2.275 2.6 3.9-4.875"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="1.8200000000000003"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="107" cy="88" r="6.5" fill="var(--glow)" />
                              <path
                                d="M104.075 88l2.275 2.6 3.9-4.875"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="1.8200000000000003"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="143" cy="88" r="6.5" fill="var(--glow)" />
                              <path
                                d="M140.075 88l2.275 2.6 3.9-4.875"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="1.8200000000000003"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                          <rect x="10" y="12" width="160" height="88" rx="3" fill="url(#shD)" />
                          <path
                            d="M14 104q10 6 20 0t20 0 20 0"
                            fill="none"
                            stroke="var(--prop-a)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      </g>
                      <g transform="translate(612 136) scale(1.72)">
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
                        {vals.shut ? (
                          <>
                            <g>
                              <rect x="16" y="34" width="108" height="218" rx="0" fill="url(#shR)" />
                              <text x="70" y="240" fill="var(--metal-d)" fontSize="14" fontFamily="DM Mono, monospace" textAnchor="middle">
                                {'CLOSED'}
                              </text>
                            </g>
                          </>
                        ) : null}
                      </g>
                      <g transform="translate(930 270) scale(1.5)">
                        <g className="ob ob-monitor" data-on={vals.on?.monitor}>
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
                          <g className="when">
                            <rect x="54" y="23" width="38" height="12" rx="2" fill="var(--glow)" />
                            <path
                              d="M69 29l3 3 6-6"
                              fill="none"
                              stroke="#2E1500"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="54" y="40" width="38" height="12" rx="2" fill="var(--glow)" />
                            <path
                              d="M69 46l3 3 6-6"
                              fill="none"
                              stroke="#2E1500"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="54" y="57" width="38" height="12" rx="2" fill="var(--glow)" />
                            <path
                              d="M69 63l3 3 6-6"
                              fill="none"
                              stroke="#2E1500"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <rect x="14" y="10" width="92" height="74" rx="8" fill="url(#shD)" />
                          <rect x="24" y="116" width="26" height="8" rx="2" fill="var(--metal-c)" />
                          <rect x="26" y="118" width="4" height="3" rx="0" fill="var(--metal-a)" />
                          <rect x="32" y="118" width="4" height="3" rx="0" fill="var(--metal-a)" />
                          <rect x="38" y="118" width="4" height="3" rx="0" fill="var(--metal-a)" />
                          <rect x="44" y="118" width="4" height="3" rx="0" fill="var(--metal-a)" />
                        </g>
                      </g>
                      <ellipse cx="1336" cy="640" rx="110" ry="9.9" fill="#000" opacity="0.32" />
                      <g transform="translate(1238 166) scale(2.12)">
                        <g className="ob ob-cabinet" data-on={vals.on?.cabinet}>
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
                          <rect x="4" y="4" width="112" height="210" rx="3" fill="url(#shR)" />
                          <rect x="8" y="56" width="104" height="6" rx="0" fill="var(--metal-a)" opacity=".35" />
                          <path
                            d="M22 62v6M60 62v6M98 62v6"
                            fill="none"
                            stroke="var(--prop-b)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <rect x="20" y="-10" width="30" height="14" rx="1" fill="var(--prop-c)" />
                          <rect x="62.9" y="-20" width="10.2" height="4.8" rx="2" fill="var(--sheet)" />
                          <rect x="60" y="-15.2" width="16" height="19.2" rx="3" fill="var(--prop-a)" />
                          <rect x="60" y="-8.5" width="16" height="7.2" rx="0" fill="var(--sheet)" />
                          <rect x="62" y="-14.2" width="2.6" height="16.8" rx="1" fill="#fff" opacity=".25" />
                          <rect x="84.5" y="-16" width="9.0" height="4.0" rx="2" fill="var(--sheet)" />
                          <rect x="82" y="-12.0" width="14" height="16.0" rx="3" fill="var(--prop-a)" />
                          <rect x="82" y="-6.4" width="14" height="6.0" rx="0" fill="var(--sheet)" />
                          <rect x="84" y="-11.2" width="2.2" height="14.0" rx="1" fill="#fff" opacity=".25" />
                          <g className="when">
                            <circle cx="60" cy="93" r="13" fill="var(--glow)" />
                            <path
                              d="M54.15 93l4.55 5.2 7.8-9.75"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="3.6400000000000006"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </g>
                      </g>
                      <g transform="translate(446 388) scale(1.34)">
                        <g className="ob ob-cart" data-on={vals.on?.cart}>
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
                          <rect x="12" y="10" width="116" height="182" rx="8" fill="url(#shR)" />
                          <text x="70" y="25" fill="var(--lamp-ink)" fontSize="14" fontFamily="DM Mono, monospace" textAnchor="middle">
                            {'DISPENSER'}
                          </text>
                          <g className="when">
                            <rect x="63.6" y="158" width="12.8" height="4.8" rx="2" fill="var(--sheet)" />
                            <rect x="60" y="162.8" width="20" height="19.2" rx="3" fill="var(--prop-a)" />
                            <rect x="60" y="169.5" width="20" height="7.2" rx="0" fill="var(--sheet)" />
                            <rect x="62" y="163.8" width="3.2" height="16.8" rx="1" fill="#fff" opacity=".25" />
                            <g className="when">
                              <circle cx="98" cy="172" r="8" fill="var(--glow)" />
                              <path
                                d="M94.4 172l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                          <rect x="128" y="60" width="6" height="70" rx="3" fill="var(--metal-c)" />
                        </g>
                      </g>
                      <ellipse cx="1086" cy="714" rx="120" ry="10.799999999999999" fill="#000" opacity="0.3" />
                      <g transform="translate(978 548) scale(1.5)">
                        <g className="ob ob-chart" data-on={vals.on?.chart}>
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
                          <g className="when">
                            <circle cx="48" cy="46" r="8" fill="var(--glow)" />
                            <path
                              d="M44.4 46l2.8 3.2 4.8-6.0"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.24"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <circle cx="30" cy="60" r="0" fill="none" />
                        </g>
                      </g>
                      <rect x="1452" y="120" width="220" height="516" rx="0" fill="var(--metal-d)" />
                      <rect x="1463.1" y="159" width="10.9" height="7.4" rx="2" fill="var(--sheet)" />
                      <rect x="1460" y="166.4" width="17" height="29.6" rx="3" fill="var(--prop-c)" />
                      <rect x="1460" y="176.8" width="17" height="11.1" rx="0" fill="var(--sheet)" />
                      <rect x="1462" y="167.9" width="2.7" height="25.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1484" y="166.8" width="18" height="29.2" rx="2" fill="var(--prop-c)" />
                      <rect x="1488" y="174.6" width="10" height="7.0" rx="0" fill="var(--sheet)" />
                      <rect x="1509.1" y="154" width="14.7" height="8.4" rx="2" fill="var(--sheet)" />
                      <rect x="1505" y="162.4" width="23" height="33.6" rx="3" fill="var(--prop-c)" />
                      <rect x="1505" y="174.2" width="23" height="12.6" rx="0" fill="var(--sheet)" />
                      <rect x="1507" y="164.1" width="3.7" height="29.4" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1539" y="164.5" width="23" height="31.5" rx="2" fill="var(--prop-a)" />
                      <rect x="1543" y="172.9" width="15" height="7.6" rx="0" fill="var(--sheet)" />
                      <rect x="1567.8" y="159" width="13.4" height="7.4" rx="2" fill="var(--sheet)" />
                      <rect x="1564" y="166.4" width="21" height="29.6" rx="3" fill="var(--prop-b)" />
                      <rect x="1564" y="176.8" width="21" height="11.1" rx="0" fill="var(--sheet)" />
                      <rect x="1566" y="167.9" width="3.4" height="25.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1595.1" y="165" width="14.7" height="6.2" rx="2" fill="var(--sheet)" />
                      <rect x="1591" y="171.2" width="23" height="24.8" rx="3" fill="var(--prop-c)" />
                      <rect x="1591" y="179.9" width="23" height="9.3" rx="0" fill="var(--sheet)" />
                      <rect x="1593" y="172.4" width="3.7" height="21.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1452" y="196" width="220" height="7" rx="0" fill="var(--metal-b)" />
                      <rect x="1460" y="237.8" width="19" height="32.2" rx="2" fill="var(--prop-a)" />
                      <rect x="1464" y="246.3" width="11" height="7.7" rx="0" fill="var(--sheet)" />
                      <rect x="1483" y="231.8" width="24" height="38.2" rx="2" fill="var(--prop-b)" />
                      <rect x="1487" y="241.9" width="16" height="9.2" rx="0" fill="var(--sheet)" />
                      <rect x="1508" y="236.2" width="24" height="33.8" rx="2" fill="var(--prop-c)" />
                      <rect x="1512" y="245.2" width="16" height="8.1" rx="0" fill="var(--sheet)" />
                      <rect x="1538" y="243.0" width="20" height="27.0" rx="2" fill="var(--prop-a)" />
                      <rect x="1542" y="250.2" width="12" height="6.5" rx="0" fill="var(--sheet)" />
                      <rect x="1562.8" y="219" width="13.4" height="10.2" rx="2" fill="var(--sheet)" />
                      <rect x="1559" y="229.2" width="21" height="40.8" rx="3" fill="var(--prop-a)" />
                      <rect x="1559" y="243.5" width="21" height="15.3" rx="0" fill="var(--sheet)" />
                      <rect x="1561" y="231.2" width="3.4" height="35.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1589" y="231.0" width="25" height="39.0" rx="2" fill="var(--prop-b)" />
                      <rect x="1593" y="241.4" width="17" height="9.4" rx="0" fill="var(--sheet)" />
                      <rect x="1618.9" y="239" width="10.2" height="6.2" rx="2" fill="var(--sheet)" />
                      <rect x="1616" y="245.2" width="16" height="24.8" rx="3" fill="var(--prop-a)" />
                      <rect x="1616" y="253.9" width="16" height="9.3" rx="0" fill="var(--sheet)" />
                      <rect x="1618" y="246.4" width="2.6" height="21.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1452" y="270" width="220" height="7" rx="0" fill="var(--metal-b)" />
                      <rect x="1460" y="318.5" width="28" height="25.5" rx="2" fill="var(--prop-a)" />
                      <rect x="1464" y="325.3" width="20" height="6.1" rx="0" fill="var(--sheet)" />
                      <rect x="1492" y="316.2" width="21" height="27.8" rx="2" fill="var(--prop-a)" />
                      <rect x="1496" y="323.6" width="13" height="6.7" rx="0" fill="var(--sheet)" />
                      <rect x="1520.0" y="306" width="14.1" height="7.6" rx="2" fill="var(--sheet)" />
                      <rect x="1516" y="313.6" width="22" height="30.4" rx="3" fill="var(--prop-b)" />
                      <rect x="1516" y="324.2" width="22" height="11.4" rx="0" fill="var(--sheet)" />
                      <rect x="1518" y="315.1" width="3.5" height="26.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1547.9" y="312" width="10.2" height="6.4" rx="2" fill="var(--sheet)" />
                      <rect x="1545" y="318.4" width="16" height="25.6" rx="3" fill="var(--prop-b)" />
                      <rect x="1545" y="327.4" width="16" height="9.6" rx="0" fill="var(--sheet)" />
                      <rect x="1547" y="319.7" width="2.6" height="22.4" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1569" y="311.0" width="26" height="33.0" rx="2" fill="var(--prop-a)" />
                      <rect x="1573" y="319.8" width="18" height="7.9" rx="0" fill="var(--sheet)" />
                      <rect x="1604.0" y="313" width="14.1" height="6.2" rx="2" fill="var(--sheet)" />
                      <rect x="1600" y="319.2" width="22" height="24.8" rx="3" fill="var(--prop-c)" />
                      <rect x="1600" y="327.9" width="22" height="9.3" rx="0" fill="var(--sheet)" />
                      <rect x="1602" y="320.4" width="3.5" height="21.7" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1452" y="344" width="220" height="7" rx="0" fill="var(--metal-b)" />
                      <rect x="1462.5" y="383" width="9.0" height="7.0" rx="2" fill="var(--sheet)" />
                      <rect x="1460" y="390.0" width="14" height="28.0" rx="3" fill="var(--prop-a)" />
                      <rect x="1460" y="399.8" width="14" height="10.5" rx="0" fill="var(--sheet)" />
                      <rect x="1462" y="391.4" width="2.2" height="24.5" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1482.7" y="370" width="9.6" height="9.6" rx="2" fill="var(--sheet)" />
                      <rect x="1480" y="379.6" width="15" height="38.4" rx="3" fill="var(--prop-a)" />
                      <rect x="1480" y="393.0" width="15" height="14.4" rx="0" fill="var(--sheet)" />
                      <rect x="1482" y="381.5" width="2.4" height="33.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1502" y="382.0" width="26" height="36.0" rx="2" fill="var(--prop-c)" />
                      <rect x="1506" y="391.6" width="18" height="8.6" rx="0" fill="var(--sheet)" />
                      <rect x="1535" y="394.0" width="26" height="24.0" rx="2" fill="var(--prop-a)" />
                      <rect x="1539" y="400.4" width="18" height="5.8" rx="0" fill="var(--sheet)" />
                      <rect x="1565.7" y="371" width="9.6" height="9.4" rx="2" fill="var(--sheet)" />
                      <rect x="1563" y="380.4" width="15" height="37.6" rx="3" fill="var(--prop-c)" />
                      <rect x="1563" y="393.6" width="15" height="14.1" rx="0" fill="var(--sheet)" />
                      <rect x="1565" y="382.3" width="2.4" height="32.9" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1589.7" y="373" width="9.6" height="9.0" rx="2" fill="var(--sheet)" />
                      <rect x="1587" y="382.0" width="15" height="36.0" rx="3" fill="var(--prop-b)" />
                      <rect x="1587" y="394.6" width="15" height="13.5" rx="0" fill="var(--sheet)" />
                      <rect x="1589" y="383.8" width="2.4" height="31.5" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1611" y="382.8" width="27" height="35.2" rx="2" fill="var(--prop-a)" />
                      <rect x="1615" y="392.1" width="19" height="8.5" rx="0" fill="var(--sheet)" />
                      <rect x="1452" y="418" width="220" height="7" rx="0" fill="var(--metal-b)" />
                      <rect x="1464.0" y="444" width="14.1" height="9.6" rx="2" fill="var(--sheet)" />
                      <rect x="1460" y="453.6" width="22" height="38.4" rx="3" fill="var(--prop-c)" />
                      <rect x="1460" y="467.0" width="22" height="14.4" rx="0" fill="var(--sheet)" />
                      <rect x="1462" y="455.5" width="3.5" height="33.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1491" y="462.8" width="26" height="29.2" rx="2" fill="var(--prop-a)" />
                      <rect x="1495" y="470.6" width="18" height="7.0" rx="0" fill="var(--sheet)" />
                      <rect x="1527.6" y="458" width="12.8" height="6.8" rx="2" fill="var(--sheet)" />
                      <rect x="1524" y="464.8" width="20" height="27.2" rx="3" fill="var(--prop-c)" />
                      <rect x="1524" y="474.3" width="20" height="10.2" rx="0" fill="var(--sheet)" />
                      <rect x="1526" y="466.2" width="3.2" height="23.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1556.3" y="454" width="15.4" height="7.6" rx="2" fill="var(--sheet)" />
                      <rect x="1552" y="461.6" width="24" height="30.4" rx="3" fill="var(--prop-c)" />
                      <rect x="1552" y="472.2" width="24" height="11.4" rx="0" fill="var(--sheet)" />
                      <rect x="1554" y="463.1" width="3.8" height="26.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1584.2" y="458" width="11.5" height="6.8" rx="2" fill="var(--sheet)" />
                      <rect x="1581" y="464.8" width="18" height="27.2" rx="3" fill="var(--prop-a)" />
                      <rect x="1581" y="474.3" width="18" height="10.2" rx="0" fill="var(--sheet)" />
                      <rect x="1583" y="466.2" width="2.9" height="23.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1609" y="465.8" width="23" height="26.2" rx="2" fill="var(--prop-b)" />
                      <rect x="1613" y="472.8" width="15" height="6.3" rx="0" fill="var(--sheet)" />
                      <rect x="1452" y="492" width="220" height="7" rx="0" fill="var(--metal-b)" />
                      <rect x="1460" y="540.5" width="21" height="25.5" rx="2" fill="var(--prop-c)" />
                      <rect x="1464" y="547.3" width="13" height="6.1" rx="0" fill="var(--sheet)" />
                      <rect x="1489.3" y="528" width="15.4" height="7.6" rx="2" fill="var(--sheet)" />
                      <rect x="1485" y="535.6" width="24" height="30.4" rx="3" fill="var(--prop-a)" />
                      <rect x="1485" y="546.2" width="24" height="11.4" rx="0" fill="var(--sheet)" />
                      <rect x="1487" y="537.1" width="3.8" height="26.6" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1523.0" y="523" width="14.1" height="8.6" rx="2" fill="var(--sheet)" />
                      <rect x="1519" y="531.6" width="22" height="34.4" rx="3" fill="var(--prop-b)" />
                      <rect x="1519" y="543.6" width="22" height="12.9" rx="0" fill="var(--sheet)" />
                      <rect x="1521" y="533.3" width="3.5" height="30.1" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1552.4" y="533" width="12.2" height="6.6" rx="2" fill="var(--sheet)" />
                      <rect x="1549" y="539.6" width="19" height="26.4" rx="3" fill="var(--prop-b)" />
                      <rect x="1549" y="548.8" width="19" height="9.9" rx="0" fill="var(--sheet)" />
                      <rect x="1551" y="540.9" width="3.0" height="23.1" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1576.8" y="521" width="13.4" height="9.0" rx="2" fill="var(--sheet)" />
                      <rect x="1573" y="530.0" width="21" height="36.0" rx="3" fill="var(--prop-a)" />
                      <rect x="1573" y="542.6" width="21" height="13.5" rx="0" fill="var(--sheet)" />
                      <rect x="1575" y="531.8" width="3.4" height="31.5" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1606.1" y="526" width="14.7" height="8.0" rx="2" fill="var(--sheet)" />
                      <rect x="1602" y="534.0" width="23" height="32.0" rx="3" fill="var(--prop-a)" />
                      <rect x="1602" y="545.2" width="23" height="12.0" rx="0" fill="var(--sheet)" />
                      <rect x="1604" y="535.6" width="3.7" height="28.0" rx="1" fill="#fff" opacity=".25" />
                      <rect x="1452" y="566" width="220" height="7" rx="0" fill="var(--metal-b)" />
                      <path
                        d="M1440 128H1660"
                        fill="none"
                        stroke="var(--metal-a)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M1470 130L1448 640M1530 130L1508 640M1469 170h60M1466 222h60M1464 274h60M1461 326h60M1459 378h60M1456 430h60M1453 482h60M1451 534h60M1448 586h60"
                        fill="none"
                        stroke="var(--prop-b)"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </>
              ) : null}
              {vals.isHaunt ? (
                <>
                  <div className="dk-art" aria-hidden="true">
                    <svg className="dk-back" viewBox="0 0 1600 800" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--wall-b)" />
                          <stop offset="1" stopColor="var(--wall-a)" />
                        </linearGradient>
                        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--floor-a)" />
                          <stop offset="1" stopColor="var(--floor-b)" />
                        </linearGradient>
                        <linearGradient id="shR" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
                          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
                          <stop offset="1" stopColor="#000" stopOpacity=".3" />
                        </linearGradient>
                        <linearGradient id="shD" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
                          <stop offset="1" stopColor="#000" stopOpacity=".32" />
                        </linearGradient>
                        <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--lamp)" stopOpacity=".42" />
                          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                        </linearGradient>
                        <radialGradient id="gGlow">
                          <stop offset="0" stopColor="var(--lamp)" stopOpacity=".6" />
                          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="gGlow2">
                          <stop offset="0" stopColor="var(--glow)" stopOpacity=".5" />
                          <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <rect x="-60" y="-20" width="1720" height="640" rx="0" fill="url(#gWall)" />
                      <path
                        d="M-20 100q10-16 0-30q-10 14 0 30M-33 92q12-2 13 8q-13 2-13-8M-7 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M64 100q10-16 0-30q-10 14 0 30M51 92q12-2 13 8q-13 2-13-8M77 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M148 100q10-16 0-30q-10 14 0 30M135 92q12-2 13 8q-13 2-13-8M161 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M232 100q10-16 0-30q-10 14 0 30M219 92q12-2 13 8q-13 2-13-8M245 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M316 100q10-16 0-30q-10 14 0 30M303 92q12-2 13 8q-13 2-13-8M329 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M400 100q10-16 0-30q-10 14 0 30M387 92q12-2 13 8q-13 2-13-8M413 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M484 100q10-16 0-30q-10 14 0 30M471 92q12-2 13 8q-13 2-13-8M497 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M568 100q10-16 0-30q-10 14 0 30M555 92q12-2 13 8q-13 2-13-8M581 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M652 100q10-16 0-30q-10 14 0 30M639 92q12-2 13 8q-13 2-13-8M665 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M736 100q10-16 0-30q-10 14 0 30M723 92q12-2 13 8q-13 2-13-8M749 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M820 100q10-16 0-30q-10 14 0 30M807 92q12-2 13 8q-13 2-13-8M833 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M904 100q10-16 0-30q-10 14 0 30M891 92q12-2 13 8q-13 2-13-8M917 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M988 100q10-16 0-30q-10 14 0 30M975 92q12-2 13 8q-13 2-13-8M1001 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1072 100q10-16 0-30q-10 14 0 30M1059 92q12-2 13 8q-13 2-13-8M1085 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1156 100q10-16 0-30q-10 14 0 30M1143 92q12-2 13 8q-13 2-13-8M1169 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1240 100q10-16 0-30q-10 14 0 30M1227 92q12-2 13 8q-13 2-13-8M1253 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1324 100q10-16 0-30q-10 14 0 30M1311 92q12-2 13 8q-13 2-13-8M1337 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1408 100q10-16 0-30q-10 14 0 30M1395 92q12-2 13 8q-13 2-13-8M1421 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1492 100q10-16 0-30q-10 14 0 30M1479 92q12-2 13 8q-13 2-13-8M1505 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1576 100q10-16 0-30q-10 14 0 30M1563 92q12-2 13 8q-13 2-13-8M1589 92q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M22 162q10-16 0-30q-10 14 0 30M9 154q12-2 13 8q-13 2-13-8M35 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M106 162q10-16 0-30q-10 14 0 30M93 154q12-2 13 8q-13 2-13-8M119 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M190 162q10-16 0-30q-10 14 0 30M177 154q12-2 13 8q-13 2-13-8M203 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M274 162q10-16 0-30q-10 14 0 30M261 154q12-2 13 8q-13 2-13-8M287 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M358 162q10-16 0-30q-10 14 0 30M345 154q12-2 13 8q-13 2-13-8M371 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M442 162q10-16 0-30q-10 14 0 30M429 154q12-2 13 8q-13 2-13-8M455 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M526 162q10-16 0-30q-10 14 0 30M513 154q12-2 13 8q-13 2-13-8M539 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M610 162q10-16 0-30q-10 14 0 30M597 154q12-2 13 8q-13 2-13-8M623 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M694 162q10-16 0-30q-10 14 0 30M681 154q12-2 13 8q-13 2-13-8M707 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M778 162q10-16 0-30q-10 14 0 30M765 154q12-2 13 8q-13 2-13-8M791 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M862 162q10-16 0-30q-10 14 0 30M849 154q12-2 13 8q-13 2-13-8M875 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M946 162q10-16 0-30q-10 14 0 30M933 154q12-2 13 8q-13 2-13-8M959 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1030 162q10-16 0-30q-10 14 0 30M1017 154q12-2 13 8q-13 2-13-8M1043 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1114 162q10-16 0-30q-10 14 0 30M1101 154q12-2 13 8q-13 2-13-8M1127 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1198 162q10-16 0-30q-10 14 0 30M1185 154q12-2 13 8q-13 2-13-8M1211 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1282 162q10-16 0-30q-10 14 0 30M1269 154q12-2 13 8q-13 2-13-8M1295 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1366 162q10-16 0-30q-10 14 0 30M1353 154q12-2 13 8q-13 2-13-8M1379 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1450 162q10-16 0-30q-10 14 0 30M1437 154q12-2 13 8q-13 2-13-8M1463 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1534 162q10-16 0-30q-10 14 0 30M1521 154q12-2 13 8q-13 2-13-8M1547 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1618 162q10-16 0-30q-10 14 0 30M1605 154q12-2 13 8q-13 2-13-8M1631 154q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M-20 224q10-16 0-30q-10 14 0 30M-33 216q12-2 13 8q-13 2-13-8M-7 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M64 224q10-16 0-30q-10 14 0 30M51 216q12-2 13 8q-13 2-13-8M77 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M148 224q10-16 0-30q-10 14 0 30M135 216q12-2 13 8q-13 2-13-8M161 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M232 224q10-16 0-30q-10 14 0 30M219 216q12-2 13 8q-13 2-13-8M245 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M316 224q10-16 0-30q-10 14 0 30M303 216q12-2 13 8q-13 2-13-8M329 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M400 224q10-16 0-30q-10 14 0 30M387 216q12-2 13 8q-13 2-13-8M413 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M484 224q10-16 0-30q-10 14 0 30M471 216q12-2 13 8q-13 2-13-8M497 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M568 224q10-16 0-30q-10 14 0 30M555 216q12-2 13 8q-13 2-13-8M581 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M652 224q10-16 0-30q-10 14 0 30M639 216q12-2 13 8q-13 2-13-8M665 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M736 224q10-16 0-30q-10 14 0 30M723 216q12-2 13 8q-13 2-13-8M749 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M820 224q10-16 0-30q-10 14 0 30M807 216q12-2 13 8q-13 2-13-8M833 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M904 224q10-16 0-30q-10 14 0 30M891 216q12-2 13 8q-13 2-13-8M917 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M988 224q10-16 0-30q-10 14 0 30M975 216q12-2 13 8q-13 2-13-8M1001 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1072 224q10-16 0-30q-10 14 0 30M1059 216q12-2 13 8q-13 2-13-8M1085 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1156 224q10-16 0-30q-10 14 0 30M1143 216q12-2 13 8q-13 2-13-8M1169 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1240 224q10-16 0-30q-10 14 0 30M1227 216q12-2 13 8q-13 2-13-8M1253 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1324 224q10-16 0-30q-10 14 0 30M1311 216q12-2 13 8q-13 2-13-8M1337 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1408 224q10-16 0-30q-10 14 0 30M1395 216q12-2 13 8q-13 2-13-8M1421 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1492 224q10-16 0-30q-10 14 0 30M1479 216q12-2 13 8q-13 2-13-8M1505 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1576 224q10-16 0-30q-10 14 0 30M1563 216q12-2 13 8q-13 2-13-8M1589 216q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M22 286q10-16 0-30q-10 14 0 30M9 278q12-2 13 8q-13 2-13-8M35 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M106 286q10-16 0-30q-10 14 0 30M93 278q12-2 13 8q-13 2-13-8M119 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M190 286q10-16 0-30q-10 14 0 30M177 278q12-2 13 8q-13 2-13-8M203 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M274 286q10-16 0-30q-10 14 0 30M261 278q12-2 13 8q-13 2-13-8M287 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M358 286q10-16 0-30q-10 14 0 30M345 278q12-2 13 8q-13 2-13-8M371 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M442 286q10-16 0-30q-10 14 0 30M429 278q12-2 13 8q-13 2-13-8M455 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M526 286q10-16 0-30q-10 14 0 30M513 278q12-2 13 8q-13 2-13-8M539 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M610 286q10-16 0-30q-10 14 0 30M597 278q12-2 13 8q-13 2-13-8M623 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M694 286q10-16 0-30q-10 14 0 30M681 278q12-2 13 8q-13 2-13-8M707 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M778 286q10-16 0-30q-10 14 0 30M765 278q12-2 13 8q-13 2-13-8M791 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M862 286q10-16 0-30q-10 14 0 30M849 278q12-2 13 8q-13 2-13-8M875 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M946 286q10-16 0-30q-10 14 0 30M933 278q12-2 13 8q-13 2-13-8M959 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1030 286q10-16 0-30q-10 14 0 30M1017 278q12-2 13 8q-13 2-13-8M1043 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1114 286q10-16 0-30q-10 14 0 30M1101 278q12-2 13 8q-13 2-13-8M1127 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1198 286q10-16 0-30q-10 14 0 30M1185 278q12-2 13 8q-13 2-13-8M1211 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1282 286q10-16 0-30q-10 14 0 30M1269 278q12-2 13 8q-13 2-13-8M1295 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1366 286q10-16 0-30q-10 14 0 30M1353 278q12-2 13 8q-13 2-13-8M1379 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1450 286q10-16 0-30q-10 14 0 30M1437 278q12-2 13 8q-13 2-13-8M1463 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1534 286q10-16 0-30q-10 14 0 30M1521 278q12-2 13 8q-13 2-13-8M1547 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1618 286q10-16 0-30q-10 14 0 30M1605 278q12-2 13 8q-13 2-13-8M1631 278q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M-20 348q10-16 0-30q-10 14 0 30M-33 340q12-2 13 8q-13 2-13-8M-7 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M64 348q10-16 0-30q-10 14 0 30M51 340q12-2 13 8q-13 2-13-8M77 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M148 348q10-16 0-30q-10 14 0 30M135 340q12-2 13 8q-13 2-13-8M161 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M232 348q10-16 0-30q-10 14 0 30M219 340q12-2 13 8q-13 2-13-8M245 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M316 348q10-16 0-30q-10 14 0 30M303 340q12-2 13 8q-13 2-13-8M329 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M400 348q10-16 0-30q-10 14 0 30M387 340q12-2 13 8q-13 2-13-8M413 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M484 348q10-16 0-30q-10 14 0 30M471 340q12-2 13 8q-13 2-13-8M497 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M568 348q10-16 0-30q-10 14 0 30M555 340q12-2 13 8q-13 2-13-8M581 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M652 348q10-16 0-30q-10 14 0 30M639 340q12-2 13 8q-13 2-13-8M665 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M736 348q10-16 0-30q-10 14 0 30M723 340q12-2 13 8q-13 2-13-8M749 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M820 348q10-16 0-30q-10 14 0 30M807 340q12-2 13 8q-13 2-13-8M833 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M904 348q10-16 0-30q-10 14 0 30M891 340q12-2 13 8q-13 2-13-8M917 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M988 348q10-16 0-30q-10 14 0 30M975 340q12-2 13 8q-13 2-13-8M1001 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1072 348q10-16 0-30q-10 14 0 30M1059 340q12-2 13 8q-13 2-13-8M1085 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1156 348q10-16 0-30q-10 14 0 30M1143 340q12-2 13 8q-13 2-13-8M1169 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1240 348q10-16 0-30q-10 14 0 30M1227 340q12-2 13 8q-13 2-13-8M1253 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1324 348q10-16 0-30q-10 14 0 30M1311 340q12-2 13 8q-13 2-13-8M1337 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1408 348q10-16 0-30q-10 14 0 30M1395 340q12-2 13 8q-13 2-13-8M1421 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1492 348q10-16 0-30q-10 14 0 30M1479 340q12-2 13 8q-13 2-13-8M1505 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1576 348q10-16 0-30q-10 14 0 30M1563 340q12-2 13 8q-13 2-13-8M1589 340q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M22 410q10-16 0-30q-10 14 0 30M9 402q12-2 13 8q-13 2-13-8M35 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M106 410q10-16 0-30q-10 14 0 30M93 402q12-2 13 8q-13 2-13-8M119 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M190 410q10-16 0-30q-10 14 0 30M177 402q12-2 13 8q-13 2-13-8M203 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M274 410q10-16 0-30q-10 14 0 30M261 402q12-2 13 8q-13 2-13-8M287 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M358 410q10-16 0-30q-10 14 0 30M345 402q12-2 13 8q-13 2-13-8M371 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M442 410q10-16 0-30q-10 14 0 30M429 402q12-2 13 8q-13 2-13-8M455 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M526 410q10-16 0-30q-10 14 0 30M513 402q12-2 13 8q-13 2-13-8M539 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M610 410q10-16 0-30q-10 14 0 30M597 402q12-2 13 8q-13 2-13-8M623 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M694 410q10-16 0-30q-10 14 0 30M681 402q12-2 13 8q-13 2-13-8M707 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M778 410q10-16 0-30q-10 14 0 30M765 402q12-2 13 8q-13 2-13-8M791 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M862 410q10-16 0-30q-10 14 0 30M849 402q12-2 13 8q-13 2-13-8M875 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M946 410q10-16 0-30q-10 14 0 30M933 402q12-2 13 8q-13 2-13-8M959 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1030 410q10-16 0-30q-10 14 0 30M1017 402q12-2 13 8q-13 2-13-8M1043 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1114 410q10-16 0-30q-10 14 0 30M1101 402q12-2 13 8q-13 2-13-8M1127 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1198 410q10-16 0-30q-10 14 0 30M1185 402q12-2 13 8q-13 2-13-8M1211 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1282 410q10-16 0-30q-10 14 0 30M1269 402q12-2 13 8q-13 2-13-8M1295 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1366 410q10-16 0-30q-10 14 0 30M1353 402q12-2 13 8q-13 2-13-8M1379 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1450 410q10-16 0-30q-10 14 0 30M1437 402q12-2 13 8q-13 2-13-8M1463 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1534 410q10-16 0-30q-10 14 0 30M1521 402q12-2 13 8q-13 2-13-8M1547 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path
                        d="M1618 410q10-16 0-30q-10 14 0 30M1605 402q12-2 13 8q-13 2-13-8M1631 402q-12-2-13 8q13 2 13-8"
                        fill="var(--metal-c)"
                        opacity=".32"
                      />
                      <path d="M400 46h70l-12 60 14 30-30-12-18 40-20-62zM1216 46h40l8 90-22 30-10-50-20 8z" fill="var(--wall-b)" />
                      <path d="M442 124l30 12-14-30z" fill="var(--metal-c)" opacity=".6" />
                      <rect x="-60" y="470" width="1720" height="130" rx="0" fill="var(--wood-b)" />
                      <rect x="-52" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="40" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="132" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="224" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="316" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="408" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="500" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="592" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="684" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="776" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="868" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="960" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1052" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1144" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1236" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1328" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1420" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1512" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="1604" y="484" width="80" height="96" rx="3" fill="var(--wood-c)" opacity=".7" />
                      <rect x="-60" y="460" width="1720" height="12" rx="0" fill="var(--wood-a)" />
                      <rect x="-60" y="586" width="1720" height="16" rx="0" fill="var(--wood-c)" />
                      <path d="M-34 440V210Q-34 96 60 74 154 96 154 210V440z" fill="var(--wood-c)" />
                      <clipPath id="cWin">
                        <path d="M-20 428V212Q-20 112 60 92 140 112 140 212V428z" />
                      </clipPath>
                      <g clipPath="url(#cWin)">
                        <rect x="-30" y="80" width="180" height="360" rx="0" fill="#1B2358" />
                        <circle cx="78" cy="180" r="38" fill="var(--prop-b)" className="a-breathe" />
                        <circle cx="66" cy="170" r="6" fill="var(--metal-b)" opacity=".5" />
                        <circle cx="90" cy="192" r="8" fill="var(--metal-b)" opacity=".4" />
                        <path
                          d="M-20 430Q20 340 10 250M10 330Q50 300 58 240M6 290Q-14 262-10 230M34 306q30 4 46-20"
                          fill="none"
                          stroke="#0A0D26"
                          strokeWidth="9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <g className="a-bat2" transform="translate(60 236)">
                          <path d="M0 0q10-14 18-3 5-7 10 0 8-13 18 3-14-3-17 9-5-6-8 0-3-6-8 0-3-11-13-9z" fill="#05060F" />
                        </g>
                        <g className="a-rain">
                          <path
                            d="M88 327l-5 22M65 -27l-5 22M5 -110l-5 22M143 -294l-5 22M56 214l-5 22M88 319l-5 22M-10 42l-5 22M111 331l-5 22M149 -259l-5 22M67 -127l-5 22M150 162l-5 22M78 -140l-5 22M13 -57l-5 22M-17 -187l-5 22M3 218l-5 22M121 -236l-5 22M146 92l-5 22M-4 -2l-5 22M22 390l-5 22M27 131l-5 22M-8 -27l-5 22M23 106l-5 22M41 49l-5 22M-19 -96l-5 22M-29 121l-5 22M-16 87l-5 22M95 -158l-5 22M-24 -58l-5 22M78 -186l-5 22M122 -297l-5 22M1 292l-5 22M20 -93l-5 22M54 -292l-5 22M-9 -164l-5 22M108 -283l-5 22M98 -214l-5 22M116 208l-5 22M107 -98l-5 22M77 -230l-5 22M71 -104l-5 22M133 -205l-5 22M149 293l-5 22M7 -124l-5 22M125 -258l-5 22M-17 -24l-5 22M112 399l-5 22M125 -148l-5 22M38 289l-5 22M-22 -176l-5 22M150 112l-5 22M30 -135l-5 22M126 217l-5 22M-19 74l-5 22M142 234l-5 22M121 278l-5 22M146 -212l-5 22M58 -188l-5 22M119 74l-5 22M85 -85l-5 22M72 -97l-5 22"
                            fill="none"
                            stroke="#C9D4FF"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity=".4"
                          />
                        </g>
                      </g>
                      <path
                        d="M60 92V428M-20 212H140M-20 320H140M-20 212Q20 150 60 212 100 150 140 212"
                        fill="none"
                        stroke="var(--wood-b)"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect x="-44" y="436" width="208" height="16" rx="3" fill="var(--wood-a)" />
                      <g className="a-curtain">
                        <path d="M-50 60Q30 90 6 250 -6 360 -50 440z" fill="var(--prop-a)" />
                        <path d="M-50 60Q10 110 -14 260 -26 360 -50 440z" fill="#000" opacity=".25" />
                      </g>
                      <g className="a-curtain">
                        <path d="M176 60Q112 100 136 250 150 350 176 440z" fill="var(--prop-a)" />
                        <path d="M176 60Q140 110 154 260 164 360 176 440z" fill="#000" opacity=".25" />
                      </g>
                      <path
                        d="M-50 60H186"
                        fill="none"
                        stroke="var(--metal-b)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="188" cy="60" r="9" fill="var(--metal-b)" />
                      <rect x="-60" y="-20" width="1720" height="58" rx="0" fill="var(--wood-c)" />
                      <rect x="30" y="-10" width="40" height="60" rx="0" fill="var(--wood-b)" />
                      <rect x="330" y="-10" width="40" height="60" rx="0" fill="var(--wood-b)" />
                      <rect x="630" y="-10" width="40" height="60" rx="0" fill="var(--wood-b)" />
                      <rect x="930" y="-10" width="40" height="60" rx="0" fill="var(--wood-b)" />
                      <rect x="1230" y="-10" width="40" height="60" rx="0" fill="var(--wood-b)" />
                      <rect x="1530" y="-10" width="40" height="60" rx="0" fill="var(--wood-b)" />
                      <rect x="-60" y="600" width="1720" height="260" rx="0" fill="url(#gFloor)" />
                      <path
                        d="M-181 600L-1817 850M-120 600L-1653 850M-59 600L-1490 850M3 600L-1326 850M64 600L-1163 850M125 600L-999 850M187 600L-836 850M248 600L-672 850M309 600L-508 850M371 600L-345 850M432 600L-181 850M493 600L-18 850M555 600L146 850M616 600L309 850M677 600L473 850M739 600L636 850M800 600L800 850M861 600L964 850M923 600L1127 850M984 600L1291 850M1045 600L1454 850M1107 600L1618 850M1168 600L1781 850M1229 600L1945 850M1291 600L2108 850M1352 600L2272 850M1413 600L2436 850M1475 600L2599 850M1536 600L2763 850M1597 600L2926 850M1659 600L3090 850M1720 600L3253 850M1781 600L3417 850"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".7"
                      />
                      <path
                        d="M339 638H415"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1343 616H1410"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M800 710H905"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M-199 638H-123"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M-218 616H-151"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1013 710H1118"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1691 668H1780"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M257 616H324"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1060 768H1189"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M176 668H264"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1646 638H1722"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M325 616H392"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1876 638H1952"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1547 616H1614"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1691 668H1780"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M-2 668H86"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M339 638H415"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M1246 668H1334"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M-359 668H-271"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M150 768H279"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M906 710H1012"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M31 638H107"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M800 638H876"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M-359 668H-271"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M2230 768H2359"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path
                        d="M-537 668H-449"
                        fill="none"
                        stroke="var(--wood-c)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".8"
                      />
                      <path d="M540 640Q800 612 1060 640L1200 760Q800 806 400 760z" fill="var(--prop-a)" opacity=".55" />
                      <path
                        d="M566 648Q800 624 1034 648L1150 748Q800 786 450 748z"
                        fill="none"
                        stroke="var(--prop-b)"
                        strokeWidth="4"
                        strokeDasharray="14 10"
                        opacity=".6"
                      />
                      <g className="a-roam" opacity=".55">
                        <g className="a-ghost">
                          <g transform="translate(0 250) scale(1.35)">
                            <ellipse display="none" cx="50" cy="172" rx="26" ry="5" fill="#000" opacity=".3" />
                            <g className="x">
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
                          </g>
                        </g>
                      </g>
                    </svg>
                    <svg className="dk-mid" viewBox="0 0 1600 800" preserveAspectRatio="none">
                      <ellipse cx="330" cy="642" rx="140" ry="12.6" fill="#000" opacity="0.32" />
                      <rect x="196" y="404" width="268" height="18" rx="3" fill="var(--wood-a)" />
                      <rect x="208" y="422" width="244" height="212" rx="0" fill="var(--metal-c)" />
                      <rect x="210" y="424" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="251" y="424" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="292" y="424" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="333" y="424" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="374" y="424" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="415" y="424" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="210" y="450" width="19" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="233" y="450" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="274" y="450" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="315" y="450" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="356" y="450" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="397" y="450" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="210" y="476" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="251" y="476" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="292" y="476" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="333" y="476" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="374" y="476" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="415" y="476" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="210" y="502" width="19" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="233" y="502" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="274" y="502" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="315" y="502" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="356" y="502" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="397" y="502" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="210" y="528" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="251" y="528" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="292" y="528" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="333" y="528" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="374" y="528" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="415" y="528" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="210" y="554" width="19" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="233" y="554" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="274" y="554" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="315" y="554" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="356" y="554" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="397" y="554" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="210" y="580" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="251" y="580" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="292" y="580" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="333" y="580" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="374" y="580" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="415" y="580" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="210" y="606" width="19" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="233" y="606" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="274" y="606" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="315" y="606" width="37" height="22" rx="2" fill="var(--metal-b)" opacity=".75" />
                      <rect x="356" y="606" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <rect x="397" y="606" width="37" height="22" rx="2" fill="var(--metal-d)" opacity=".75" />
                      <path d="M244 634V520q0-50 86-50t86 50v114z" fill="#070818" />
                      <ellipse cx="330" cy="600" rx="80" ry="56" fill="url(#gGlow2)" className="a-breathe" />
                      <g className="a-fire">
                        <path
                          d="M280 628Q262 580 294 552 294 580 308 584 304 528 338 502 336 546 356 560 364 546 360 530 394 570 378 628z"
                          fill="var(--glow)"
                          opacity=".85"
                        />
                      </g>
                      <g className="a-fire d2">
                        <path
                          d="M300 628Q290 596 314 580 318 596 326 596 326 560 344 550 344 580 362 590 372 604 360 628z"
                          fill="#F4FFFA"
                        />
                      </g>
                      <rect x="272" y="622" width="120" height="12" rx="5" fill="var(--wood-b)" transform="rotate(-4 330 628)" />
                      <rect x="276" y="618" width="112" height="12" rx="5" fill="var(--wood-a)" transform="rotate(5 330 624)" />
                      <path
                        d="M262 640v-26M398 640v-26M256 618h148"
                        fill="none"
                        stroke="var(--metal-b)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect x="214" y="378" width="10" height="26" rx="2" fill="var(--prop-b)" />
                      <path d="M219 362q6 8 0 14-6-6 0-14z" fill="#FFB54A" className="a-flame" />
                      <circle cx="219" cy="370" r="20" fill="url(#gGlow)" className="a-breathe" />
                      <rect x="232" y="366" width="10" height="38" rx="2" fill="var(--prop-b)" />
                      <path d="M237 350q6 8 0 14-6-6 0-14z" fill="#FFB54A" className="a-flame" />
                      <circle cx="237" cy="358" r="20" fill="url(#gGlow)" className="a-breathe" />
                      <rect x="432" y="374" width="10" height="30" rx="2" fill="var(--prop-b)" />
                      <path d="M437 358q6 8 0 14-6-6 0-14z" fill="#FFB54A" className="a-flame" />
                      <circle cx="437" cy="366" r="20" fill="url(#gGlow)" className="a-breathe" />
                      <path d="M388 404q-3-20 14-20t14 20l-4-1v5h-20v-5z" fill="var(--sheet)" />
                      <circle cx="397" cy="394" r="3.4" fill="#0C0E22" />
                      <circle cx="407" cy="394" r="3.4" fill="#0C0E22" />
                      <g className="a-pend">
                        <path
                          d="M590 38V96"
                          fill="none"
                          stroke="var(--metal-b)"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M524 108Q590 148 656 108M548 104Q590 126 632 104"
                          fill="none"
                          stroke="var(--metal-b)"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="590" cy="118" r="9" fill="var(--metal-a)" />
                        <rect x="519" y="82" width="10" height="24" rx="2" fill="var(--prop-b)" />
                        <path d="M524 64q7 9 0 16-7-7 0-16z" fill="#FFB54A" className="a-flame" />
                        <circle cx="524" cy="74" r="30" fill="url(#gGlow)" />
                        <rect x="551" y="86" width="10" height="24" rx="2" fill="var(--prop-b)" />
                        <path d="M556 68q7 9 0 16-7-7 0-16z" fill="#FFB54A" className="a-flame" />
                        <circle cx="556" cy="78" r="30" fill="url(#gGlow)" />
                        <rect x="619" y="86" width="10" height="24" rx="2" fill="var(--prop-b)" />
                        <path d="M624 68q7 9 0 16-7-7 0-16z" fill="#FFB54A" className="a-flame" />
                        <circle cx="624" cy="78" r="30" fill="url(#gGlow)" />
                        <rect x="651" y="82" width="10" height="24" rx="2" fill="var(--prop-b)" />
                        <path d="M656 64q7 9 0 16-7-7 0-16z" fill="#FFB54A" className="a-flame" />
                        <circle cx="656" cy="74" r="30" fill="url(#gGlow)" />
                        <path
                          d="M540 118v14M570 126v14M610 126v14M640 118v14"
                          fill="none"
                          stroke="var(--glow)"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <ellipse cx="920" cy="642" rx="56" ry="5.04" fill="#000" opacity="0.32" />
                      <path d="M872 196q48-52 96 0v14H872z" fill="var(--wood-c)" />
                      <rect x="876" y="206" width="88" height="108" rx="3" fill="var(--wood-a)" />
                      <circle cx="920" cy="258" r="35" fill="var(--prop-b)" />
                      <path
                        d="M920 230v6M920 280v6M892 258h6M942 258h6"
                        fill="none"
                        stroke="var(--sheet-ink)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M920 258V236M920 258L908 246"
                        fill="none"
                        stroke="var(--sheet-ink)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="920" cy="258" r="3.5" fill="var(--prop-a)" />
                      <rect x="884" y="314" width="72" height="240" rx="0" fill="var(--wood-b)" />
                      <rect x="894" y="326" width="52" height="210" rx="4" fill="#070818" />
                      <g className="a-pendulum">
                        <path
                          d="M920 330V480"
                          fill="none"
                          stroke="var(--metal-b)"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="920" cy="488" r="16" fill="var(--lamp)" />
                      </g>
                      <path d="M894 326h22l-14 210h-8z" fill="#fff" opacity=".08" />
                      <rect x="872" y="554" width="96" height="82" rx="3" fill="var(--wood-a)" />
                      <rect x="884" y="566" width="72" height="54" rx="2" fill="var(--wood-b)" />
                      <ellipse cx="1096" cy="636" rx="110" ry="9.9" fill="#000" opacity="0.32" />
                      <rect x="998" y="398" width="200" height="12" rx="3" fill="var(--wood-a)" />
                      <path d="M1012 410h12l-6 224h-8zM1172 410h12l2 224h-8z" fill="var(--wood-c)" />
                      <path
                        d="M998 410h200v34q-14 14-25 0-12 14-25 0-12 14-25 0-12 14-25 0-12 14-25 0-12 14-25 0-12 14-25 0-12 14-25 0z"
                        fill="var(--prop-b)"
                        opacity=".85"
                      />
                      <rect x="1030" y="621" width="86" height="12" rx="2" fill="var(--prop-a)" />
                      <rect x="1040" y="625" width="20" height="3" rx="0" fill="var(--prop-b)" />
                      <rect x="1033" y="608" width="80" height="12" rx="2" fill="var(--wood-b)" />
                      <rect x="1043" y="612" width="20" height="3" rx="0" fill="var(--prop-b)" />
                      <rect x="1036" y="595" width="74" height="12" rx="2" fill="var(--metal-c)" />
                      <rect x="1046" y="599" width="20" height="3" rx="0" fill="var(--prop-b)" />
                      <g transform="translate(178 118) scale(1.98)">
                        <g className="ob ob-board" data-on={vals.on?.board}>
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
                              <text
                                x="110"
                                y="92"
                                textAnchor="middle"
                                fontFamily="DM Mono, monospace"
                                fontSize="13"
                                fill="var(--sheet-ink)"
                              >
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
                              <text
                                x="150"
                                y="92"
                                textAnchor="middle"
                                fontFamily="DM Mono, monospace"
                                fontSize="13"
                                fill="var(--sheet-ink)"
                              >
                                {'4'}
                              </text>
                            </g>
                          </g>
                          <g>
                            <g className="when">
                              <circle cx="30" cy="52" r="8" fill="var(--glow)" />
                              <path
                                d="M26.4 52l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="70" cy="52" r="8" fill="var(--glow)" />
                              <path
                                d="M66.4 52l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="110" cy="52" r="8" fill="var(--glow)" />
                              <path
                                d="M106.4 52l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                            <g className="when">
                              <circle cx="150" cy="52" r="8" fill="var(--glow)" />
                              <path
                                d="M146.4 52l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                        </g>
                      </g>
                      <g transform="translate(612 136) scale(1.72)">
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
                        {vals.shut ? (
                          <>
                            <g>
                              <rect x="16" y="34" width="108" height="236" rx="0" fill="url(#shR)" />
                              <path
                                d="M20 60q10 30 0 60M118 150q-8 30 2 70"
                                fill="none"
                                stroke="var(--wood-c)"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </>
                        ) : null}
                      </g>
                      <g transform="translate(990 206) scale(1.46)">
                        <g className="ob ob-monitor" data-on={vals.on?.monitor}>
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
                          <g className="when">
                            <rect x="55" y="45" width="46" height="16" rx="3" fill="var(--glow)" />
                            <path
                              d="M74 53l3 4 7-8"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="55" y="68" width="46" height="16" rx="3" fill="var(--glow)" />
                            <path
                              d="M74 76l3 4 7-8"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="55" y="91" width="46" height="16" rx="3" fill="var(--glow)" />
                            <path
                              d="M74 99l3 4 7-8"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <rect x="8" y="26" width="134" height="98" rx="14" fill="url(#shD)" />
                        </g>
                      </g>
                      <ellipse cx="1338" cy="642" rx="118" ry="10.62" fill="#000" opacity="0.32" />
                      <g className="a-peek">
                        <g transform="translate(1398 292) scale(0.72)">
                          <ellipse display="none" cx="50" cy="172" rx="26" ry="5" fill="#000" opacity=".3" />
                          <g className="x">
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
                        </g>
                      </g>
                      <g transform="translate(1230 158) scale(2.14)">
                        <g className="ob ob-cabinet" data-on={vals.on?.cabinet}>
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
                          <rect x="6" y="22" width="108" height="186" rx="0" fill="url(#shR)" />
                          <path
                            d="M24 50q8 10 0 22t2 30M44 124q-8 14 0 30"
                            fill="none"
                            stroke="var(--wood-c)"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M96 58q-4 10 0 22"
                            fill="none"
                            stroke="var(--wood-c)"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <g className="when">
                            <circle cx="72" cy="125" r="13" fill="var(--glow)" />
                            <path
                              d="M66.15 125l4.55 5.2 7.8-9.75"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="3.6400000000000006"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </g>
                      </g>
                      <g transform="translate(446 386) scale(1.34)">
                        <g className="ob ob-cart" data-on={vals.on?.cart}>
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
                          <rect x="14" y="54" width="112" height="124" rx="0" fill="url(#shR)" />
                          <g className="when">
                            <rect x="73" y="112" width="46" height="28" rx="2" fill="var(--wood-a)" />
                            <rect x="82" y="104" width="12" height="12" rx="1" fill="var(--prop-a)" />
                            <g className="when">
                              <circle cx="108" cy="120" r="8" fill="var(--glow)" />
                              <path
                                d="M104.4 120l2.8 3.2 4.8-6.0"
                                fill="none"
                                stroke="#0B2A22"
                                strokeWidth="2.24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </g>
                          </g>
                          <path d="M8 54q14 18 30 4 16 22 34 2 14 16 26 2" fill="var(--metal-a)" opacity=".25" />
                        </g>
                      </g>
                      <g transform="translate(986 560) scale(1.56)">
                        <g className="ob ob-chart" data-on={vals.on?.chart}>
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
                          <g className="when">
                            <circle cx="92" cy="46" r="8" fill="var(--glow)" />
                            <path
                              d="M88.4 46l2.8 3.2 4.8-6.0"
                              fill="none"
                              stroke="#0B2A22"
                              strokeWidth="2.24"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </g>
                      </g>
                      <rect x="1462" y="130" width="220" height="506" rx="0" fill="var(--wood-c)" />
                      <rect x="1472" y="142" width="200" height="482" rx="0" fill="#070818" />
                      <rect x="1476" y="174" width="18" height="40" rx="1" fill="var(--metal-b)" />
                      <rect x="1478" y="182" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1496" y="161" width="9" height="53" rx="1" fill="var(--prop-a)" />
                      <rect x="1498" y="169" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1506" y="160" width="12" height="54" rx="1" fill="var(--wood-a)" />
                      <rect x="1508" y="168" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1520" y="165" width="10" height="49" rx="1" fill="var(--wood-a)" />
                      <rect x="1522" y="173" width="6" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1531" y="173" width="17" height="41" rx="1" fill="var(--prop-a)" />
                      <rect x="1533" y="181" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1557" y="161" width="17" height="53" rx="1" fill="var(--metal-b)" />
                      <rect x="1559" y="169" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1576" y="156" width="12" height="58" rx="1" fill="var(--prop-a)" />
                      <rect x="1578" y="164" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1597" y="171" width="12" height="43" rx="1" fill="var(--metal-b)" />
                      <rect x="1599" y="179" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1611" y="163" width="17" height="51" rx="1" fill="var(--metal-c)" />
                      <rect x="1613" y="171" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1630" y="166" width="11" height="48" rx="1" fill="var(--prop-a)" />
                      <rect x="1632" y="174" width="7" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1642" y="166" width="11" height="48" rx="1" fill="var(--metal-c)" />
                      <rect x="1644" y="174" width="7" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1466" y="214" width="216" height="8" rx="0" fill="var(--wood-b)" />
                      <rect x="1476" y="248" width="18" height="44" rx="1" fill="var(--prop-a)" />
                      <rect x="1478" y="256" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1495" y="238" width="9" height="54" rx="1" fill="var(--metal-c)" />
                      <rect x="1497" y="246" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1513" y="233" width="13" height="59" rx="1" fill="var(--prop-a)" />
                      <rect x="1515" y="241" width="9" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1528" y="248" width="13" height="44" rx="1" fill="var(--metal-b)" />
                      <rect x="1530" y="256" width="9" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1543" y="250" width="11" height="42" rx="1" fill="var(--prop-b)" />
                      <rect x="1545" y="258" width="7" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1556" y="250" width="10" height="42" rx="1" fill="var(--metal-b)" />
                      <rect x="1558" y="258" width="6" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1575" y="235" width="11" height="57" rx="1" fill="var(--metal-b)" />
                      <rect x="1577" y="243" width="7" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1587" y="233" width="13" height="59" rx="1" fill="var(--prop-b)" />
                      <rect x="1589" y="241" width="9" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1609" y="249" width="14" height="43" rx="1" fill="var(--prop-a)" />
                      <rect x="1611" y="257" width="10" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1625" y="248" width="17" height="44" rx="1" fill="var(--metal-c)" />
                      <rect x="1627" y="256" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1643" y="245" width="11" height="47" rx="1" fill="var(--prop-a)" />
                      <rect x="1645" y="253" width="7" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1466" y="292" width="216" height="8" rx="0" fill="var(--wood-b)" />
                      <rect x="1476" y="315" width="11" height="55" rx="1" fill="var(--metal-b)" />
                      <rect x="1478" y="323" width="7" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1496" y="325" width="10" height="45" rx="1" fill="var(--prop-b)" />
                      <rect x="1498" y="333" width="6" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1515" y="322" width="18" height="48" rx="1" fill="var(--prop-b)" />
                      <rect x="1517" y="330" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1534" y="312" width="9" height="58" rx="1" fill="var(--prop-b)" />
                      <rect x="1536" y="320" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1552" y="321" width="17" height="49" rx="1" fill="var(--prop-b)" />
                      <rect x="1554" y="329" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1570" y="313" width="18" height="57" rx="1" fill="var(--wood-a)" />
                      <rect x="1572" y="321" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1589" y="326" width="12" height="44" rx="1" fill="var(--prop-a)" />
                      <rect x="1591" y="334" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1602" y="316" width="16" height="54" rx="1" fill="var(--prop-a)" />
                      <rect x="1604" y="324" width="12" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1627" y="311" width="9" height="59" rx="1" fill="var(--prop-a)" />
                      <rect x="1629" y="319" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1638" y="316" width="12" height="54" rx="1" fill="var(--metal-c)" />
                      <rect x="1640" y="324" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1466" y="370" width="216" height="8" rx="0" fill="var(--wood-b)" />
                      <rect x="1476" y="389" width="18" height="59" rx="1" fill="var(--metal-b)" />
                      <rect x="1478" y="397" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1495" y="389" width="9" height="59" rx="1" fill="var(--prop-b)" />
                      <rect x="1497" y="397" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1505" y="407" width="18" height="41" rx="1" fill="var(--metal-b)" />
                      <rect x="1507" y="415" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1532" y="406" width="18" height="42" rx="1" fill="var(--prop-a)" />
                      <rect x="1534" y="414" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1551" y="389" width="9" height="59" rx="1" fill="var(--metal-c)" />
                      <rect x="1553" y="397" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1561" y="408" width="10" height="40" rx="1" fill="var(--wood-a)" />
                      <rect x="1563" y="416" width="6" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1580" y="391" width="17" height="57" rx="1" fill="var(--metal-b)" />
                      <rect x="1582" y="399" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1598" y="398" width="10" height="50" rx="1" fill="var(--prop-a)" />
                      <rect x="1600" y="406" width="6" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1610" y="394" width="9" height="54" rx="1" fill="var(--metal-b)" />
                      <rect x="1612" y="402" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1620" y="393" width="15" height="55" rx="1" fill="var(--metal-c)" />
                      <rect x="1622" y="401" width="11" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1636" y="401" width="14" height="47" rx="1" fill="var(--metal-b)" />
                      <rect x="1638" y="409" width="10" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1466" y="448" width="216" height="8" rx="0" fill="var(--wood-b)" />
                      <rect x="1476" y="479" width="12" height="47" rx="1" fill="var(--prop-a)" />
                      <rect x="1478" y="487" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1489" y="483" width="9" height="43" rx="1" fill="var(--prop-a)" />
                      <rect x="1491" y="491" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1499" y="483" width="14" height="43" rx="1" fill="var(--prop-a)" />
                      <rect x="1501" y="491" width="10" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1522" y="480" width="17" height="46" rx="1" fill="var(--wood-a)" />
                      <rect x="1524" y="488" width="13" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1540" y="486" width="12" height="40" rx="1" fill="var(--wood-a)" />
                      <rect x="1542" y="494" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1553" y="472" width="9" height="54" rx="1" fill="var(--wood-a)" />
                      <rect x="1555" y="480" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1563" y="470" width="10" height="56" rx="1" fill="var(--metal-b)" />
                      <rect x="1565" y="478" width="6" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1574" y="471" width="13" height="55" rx="1" fill="var(--wood-a)" />
                      <rect x="1576" y="479" width="9" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1588" y="478" width="9" height="48" rx="1" fill="var(--metal-c)" />
                      <rect x="1590" y="486" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1599" y="481" width="9" height="45" rx="1" fill="var(--wood-a)" />
                      <rect x="1601" y="489" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1617" y="477" width="9" height="49" rx="1" fill="var(--prop-a)" />
                      <rect x="1619" y="485" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1627" y="472" width="14" height="54" rx="1" fill="var(--metal-c)" />
                      <rect x="1629" y="480" width="10" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1466" y="526" width="216" height="8" rx="0" fill="var(--wood-b)" />
                      <rect x="1476" y="554" width="18" height="50" rx="1" fill="var(--metal-b)" />
                      <rect x="1478" y="562" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1496" y="551" width="15" height="53" rx="1" fill="var(--metal-c)" />
                      <rect x="1498" y="559" width="11" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1512" y="555" width="13" height="49" rx="1" fill="var(--metal-b)" />
                      <rect x="1514" y="563" width="9" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1534" y="546" width="18" height="58" rx="1" fill="var(--metal-b)" />
                      <rect x="1536" y="554" width="14" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1561" y="559" width="15" height="45" rx="1" fill="var(--wood-a)" />
                      <rect x="1563" y="567" width="11" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1585" y="554" width="9" height="50" rx="1" fill="var(--prop-a)" />
                      <rect x="1587" y="562" width="5" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1595" y="547" width="14" height="57" rx="1" fill="var(--prop-a)" />
                      <rect x="1597" y="555" width="10" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1610" y="553" width="12" height="51" rx="1" fill="var(--metal-c)" />
                      <rect x="1612" y="561" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1623" y="550" width="14" height="54" rx="1" fill="var(--prop-b)" />
                      <rect x="1625" y="558" width="10" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1646" y="547" width="12" height="57" rx="1" fill="var(--wood-a)" />
                      <rect x="1648" y="555" width="8" height="3" rx="0" fill="var(--prop-b)" opacity=".7" />
                      <rect x="1466" y="604" width="216" height="8" rx="0" fill="var(--wood-b)" />
                      <g className="a-book">
                        <path d="M1408 250l34-10 34 10v8l-34-8-34 8z" fill="var(--sheet)" />
                        <path d="M1408 254l34-9 34 9v6l-34-9-34 9z" fill="var(--prop-a)" />
                      </g>
                      <g className="a-mouse" transform="translate(0 612)">
                        <path d="M0 0q4-12 18-12 12 0 16 12z" fill="var(--metal-b)" />
                        <circle cx="30" cy="-6" r="1.6" fill="#0C0E22" />
                        <circle cx="26" cy="-12" r="3.4" fill="var(--metal-b)" />
                        <path
                          d="M0 -1q-12 2-18-6"
                          fill="none"
                          stroke="var(--metal-b)"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    </svg>
                  </div>
                </>
              ) : null}
              {vals.open ? (
                <>
                  <div className="dk-spill" aria-hidden="true" />
                </>
              ) : null}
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
              <div className="dk-dark" aria-hidden="true" style={{ opacity: vals.dark }} />
              <div className="dk-torch" aria-hidden="true" />
              {vals.isSim ? (
                <>
                  <svg className="dk-fore" viewBox="0 0 1600 800" preserveAspectRatio="none">
                    <g transform="translate(34 0)">
                      <path d="M-60 860V640q40-26 92-14 60 10 66 60l-4 40h46v26H86l-10 60v48z" fill="var(--night-bg)" />
                      <path
                        d="M-60 640q40-26 92-14 60 10 66 60"
                        fill="none"
                        stroke="var(--metal-c)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".7"
                      />
                    </g>
                    <g transform="translate(1520 762) scale(1.75)">
                      <g className="a-sway2">
                        <path d="M0 0Q-34 -40 -58 -70Q-10 -44 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q-18 -58 -31 -102Q-5 -64 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q4 -66 7 -116Q1 -73 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q24 -54 41 -94Q7 -59 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q40 -36 68 -63Q12 -40 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q-46 -18 -78 -32Q-14 -20 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q48 -14 82 -24Q14 -15 0 0z" fill="var(--night-bg)" />
                      </g>
                      <path d="M-26 0H26L18 46H-18z" fill="var(--trim)" />
                      <path
                        d="M-26 0H26"
                        fill="none"
                        stroke="var(--metal-c)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <path
                      d="M1430 860q10-70 90-98"
                      fill="none"
                      stroke="var(--metal-c)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity=".4"
                    />
                  </svg>
                </>
              ) : null}
              {vals.isPharm ? (
                <>
                  <svg className="dk-fore" viewBox="0 0 1600 800" preserveAspectRatio="none">
                    <path d="M-60 860V716H190q14 0 14 14v130z" fill="var(--night-bg)" />
                    <path
                      d="M-60 716H190q14 0 14 14"
                      fill="none"
                      stroke="var(--metal-c)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity=".7"
                    />
                    <g>
                      <rect x="26.1" y="652" width="21.8" height="12.8" rx="2" fill="var(--trim)" />
                      <rect x="20" y="664.8" width="34" height="51.2" rx="3" fill="var(--night-bg)" />
                      <rect x="20" y="682.7" width="34" height="19.2" rx="0" fill="var(--trim)" />
                      <rect x="22" y="667.4" width="5.4" height="44.8" rx="1" fill="#fff" opacity=".25" />
                      <rect x="68.7" y="670" width="16.6" height="9.2" rx="2" fill="var(--trim)" />
                      <rect x="64" y="679.2" width="26" height="36.8" rx="3" fill="var(--night-bg)" />
                      <rect x="64" y="692.1" width="26" height="13.8" rx="0" fill="var(--trim)" />
                      <rect x="66" y="681.0" width="4.2" height="32.2" rx="1" fill="#fff" opacity=".25" />
                      <path
                        d="M112 716q-4-30 24-30t24 30M136 686v-8"
                        fill="none"
                        stroke="var(--trim)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <g transform="translate(1540 772) scale(1.6)">
                      <g className="a-sway2">
                        <path d="M0 0Q-34 -40 -58 -70Q-10 -44 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q-18 -58 -31 -102Q-5 -64 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q4 -66 7 -116Q1 -73 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q24 -54 41 -94Q7 -59 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q40 -36 68 -63Q12 -40 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q-46 -18 -78 -32Q-14 -20 0 0z" fill="var(--night-bg)" />
                        <path d="M0 0Q48 -14 82 -24Q14 -15 0 0z" fill="var(--night-bg)" />
                      </g>
                      <path d="M-26 0H26L18 46H-18z" fill="var(--trim)" />
                      <path
                        d="M-26 0H26"
                        fill="none"
                        stroke="var(--metal-c)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                </>
              ) : null}
              {vals.isHaunt ? (
                <>
                  <svg className="dk-fore" viewBox="0 0 1600 800" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="var(--wall-b)" />
                        <stop offset="1" stopColor="var(--wall-a)" />
                      </linearGradient>
                      <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="var(--floor-a)" />
                        <stop offset="1" stopColor="var(--floor-b)" />
                      </linearGradient>
                      <linearGradient id="shR" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#fff" stopOpacity=".16" />
                        <stop offset=".35" stopColor="#fff" stopOpacity="0" />
                        <stop offset="1" stopColor="#000" stopOpacity=".3" />
                      </linearGradient>
                      <linearGradient id="shD" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#fff" stopOpacity=".12" />
                        <stop offset="1" stopColor="#000" stopOpacity=".32" />
                      </linearGradient>
                      <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="var(--lamp)" stopOpacity=".42" />
                        <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                      </linearGradient>
                      <radialGradient id="gGlow">
                        <stop offset="0" stopColor="var(--lamp)" stopOpacity=".6" />
                        <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="gGlow2">
                        <stop offset="0" stopColor="var(--glow)" stopOpacity=".5" />
                        <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <g transform="translate(1452 716) scale(1.15)">
                      <circle cx="0" cy="-20" r="70" fill="url(#gGlow)" className="a-breathe" />
                      <ellipse cx="-18" cy="0" rx="22" ry="28" fill="#B9552F" />
                      <ellipse cx="18" cy="0" rx="22" ry="28" fill="#B9552F" />
                      <ellipse cx="0" cy="0" rx="24" ry="30" fill="#D66A35" />
                      <path
                        d="M0-29q2-12 10-14"
                        fill="none"
                        stroke="var(--wood-b)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g className="a-lantern">
                        <path d="M-20-6l8-10 8 10zM4-6l8-10 8 10zM-22 6q22 16 44 0-6 18-22 18t-22-18z" fill="#FFD36B" />
                        <path d="M-8 11h6v6h-6z" fill="#D66A35" />
                      </g>
                    </g>
                    <g transform="translate(1528 742) scale(1.7)">
                      <circle cx="0" cy="-20" r="70" fill="url(#gGlow)" className="a-breathe" />
                      <ellipse cx="-18" cy="0" rx="22" ry="28" fill="#B9552F" />
                      <ellipse cx="18" cy="0" rx="22" ry="28" fill="#B9552F" />
                      <ellipse cx="0" cy="0" rx="24" ry="30" fill="#D66A35" />
                      <path
                        d="M0-29q2-12 10-14"
                        fill="none"
                        stroke="var(--wood-b)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g className="a-lantern">
                        <path d="M-20-6l8-10 8 10zM4-6l8-10 8 10zM-22 6q22 16 44 0-6 18-22 18t-22-18z" fill="#FFD36B" />
                        <path d="M-8 11h6v6h-6z" fill="#D66A35" />
                      </g>
                    </g>
                    <g transform="translate(44 0)">
                      <path d="M-90 860V700q30-14 60 0v-40q0-12 12-12t12 12v44q60-10 96 40l20 116z" fill="var(--night-bg)" />
                      <path
                        d="M-90 700q30-14 60 0v-40q0-12 12-12t12 12v44q60-10 96 40"
                        fill="none"
                        stroke="var(--metal-c)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity=".6"
                      />
                      <g className="a-eyes">
                        <circle cx="30" cy="746" r="5" fill="var(--glow)" />
                        <circle cx="52" cy="746" r="5" fill="var(--glow)" />
                      </g>
                    </g>
                  </svg>
                </>
              ) : null}
              {vals.hot ? (
                <>
                  <div>
                    {(vals.spots ?? []).map((s, i1) => (
                      <React.Fragment key={i1}>
                        <button
                          type="button"
                          className={s?.cls}
                          data-state={s?.state}
                          aria-label={s?.aria}
                          onClick={s?.pick}
                          style={{ left: s?.l, top: s?.t, width: s?.w, height: s?.h }}
                        >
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
          </div>
        </div>
      </>
    );
  }
}
