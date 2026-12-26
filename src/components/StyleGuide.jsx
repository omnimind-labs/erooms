/* Imported from the eRooms design (Tokens.dc.html) by tools/dc-to-jsx.mjs. */
import React from 'react';

export default class StyleGuide extends React.Component {
  constructor(p) {
    super(p);
    this.state = { on: true };
  }
  renderVals() {
    const c = (l) => l.map((n) => ({ n, v: 'var(--' + n + ')' }));
    const night = [
      'night-bg',
      'night-panel',
      'night-raised',
      'night-line',
      'night-ink',
      'lamp',
      'glow',
      'wall-a',
      'wall-b',
      'floor-a',
      'metal-a',
      'metal-c',
      'prop-a',
      'prop-c',
    ];
    return {
      on: this.state.on,
      flip: () => this.setState({ on: !this.state.on }),
      day: c([
        'day-paper',
        'day-surface',
        'day-sunk',
        'day-ink',
        'day-ink-soft',
        'day-line-strong',
        'day-primary',
        'day-tint',
        'tape',
        'ok',
        'ok-bg',
        'warn',
        'warn-bg',
        'bad',
        'bad-bg',
        'focus',
      ]),
      nights: [
        { id: 'simlab', name: 'Night: simulation lab', colors: c(night) },
        { id: 'pharmacy', name: 'Night: hospital pharmacy', colors: c(night) },
        { id: 'haunted', name: 'Night: haunted hospital', colors: c(night) },
      ],
      spaces: [4, 8, 12, 16, 24, 32, 48, 64].map((v, i) => ({ v: v + 'px', n: String(i + 1) })),
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <div
          className="er"
          style={{
            width: '1440px',
            height: '1660px',
            background: 'var(--day-paper)',
            color: 'var(--day-ink)',
            padding: '56px',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          <h1 style={{ fontSize: '48px', fontWeight: '750' }}>{'One system, two shifts, three rooms'}</h1>
          <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2 style={{ fontSize: '24px' }}>{'Day color, professor side'}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '12px' }}>
              {(vals.day ?? []).map((c, i1) => (
                <React.Fragment key={i1}>
                  <div>
                    <div style={{ height: '72px', borderRadius: '10px', border: '1.5px solid var(--day-line-strong)', background: c?.v }} />
                    <div className="label" style={{ marginTop: '6px' }}>
                      {c?.n}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px' }}>
            {(vals.nights ?? []).map((t, i1) => (
              <React.Fragment key={i1}>
                <div data-theme={t?.id}>
                  <div
                    style={{
                      background: 'var(--night-bg)',
                      color: 'var(--night-ink)',
                      borderRadius: '18px',
                      padding: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                    }}
                  >
                    <h2 style={{ fontSize: '24px' }}>{t?.name}</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '8px' }}>
                      {(t?.colors ?? []).map((c, i2) => (
                        <React.Fragment key={i2}>
                          <div>
                            <div
                              style={{ height: '46px', borderRadius: '8px', border: '1.5px solid var(--night-line)', background: c?.v }}
                            />
                            <div className="label" style={{ marginTop: '4px', fontSize: '12px' }}>
                              {c?.n}
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <button type="button" className="btn btn-lamp">
                        {'Check my answer'}
                      </button>
                      <button type="button" className="btn btn-night" style={{ minHeight: '54px' }}>
                        {'Use a hint'}
                      </button>
                      <span className="tape" style={{ background: 'var(--sheet)', color: 'var(--sheet-ink)' }}>
                        {'Locked object'}
                      </span>
                      <span className="tape" style={{ background: 'var(--glow)', color: '#0B2A22' }}>
                        {'Solved object'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span className="digit" data-on="true">
                        {'7'}
                      </span>
                      <span className="digit" data-on="false">
                        {'?'}
                      </span>
                      <button type="button" className="key" style={{ width: '72px' }}>
                        {'5'}
                      </button>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </section>
          <section style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h2 style={{ fontSize: '24px' }}>{'Type'}</h2>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: '750', fontSize: 'var(--text-3xl)', lineHeight: '1.1' }}>
                {'Locked in the lab'}
              </div>
              <div className="label">{'--font-display, Bricolage Grotesque. 28, 40, 56 px'}</div>
              <p style={{ fontSize: 'var(--text-lg)' }}>{'You check every question before a student sees it.'}</p>
              <div className="label">{'--font-body, Atkinson Hyperlegible Next. 15, 17, 21 px'}</div>
              <div style={{ fontFamily: 'var(--font-label)', fontSize: '28px', fontWeight: '500' }}>{'14:32 10 mL'}</div>
              <div className="label">{'--font-label, DM Mono. Numbers, codes and tape only'}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h2 style={{ fontSize: '24px' }}>{'Space, shape and target size'}</h2>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-end' }}>
                {(vals.spaces ?? []).map((s, i1) => (
                  <React.Fragment key={i1}>
                    <div>
                      <div style={{ width: s?.v, height: s?.v, background: 'var(--day-primary)' }} />
                      <div className="label" style={{ marginTop: '6px' }}>
                        {s?.n}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <p>
                {
                  'Radius: 6 for small parts, 10 for controls, 18 for cards. Every control is at least 44 px. Focus is a 3 px ring, dark orange by day and white by night.'
                }
              </p>
              <p>
                {
                  'Motion: 0.18 s for a tap, 0.34 s for a puzzle opening, 1.1 s for the exit door. Idle loops stop when a puzzle is open, when the student turns animation off, and under Reduce Motion.'
                }
              </p>
            </div>
          </section>
          <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 style={{ fontSize: '24px' }}>{'Components'}</h2>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" className="btn btn-primary">
                {'Primary'}
              </button>
              <button type="button" className="btn btn-line">
                {'Secondary'}
              </button>
              <button type="button" className="btn btn-text">
                {'Text'}
              </button>
              <button type="button" className="btn btn-danger">
                {'Destructive'}
              </button>
              <button type="button" className="btn btn-primary" disabled>
                {'Not available'}
              </button>
              <span className="chip chip-ok">{'Checked'}</span>
              <span className="chip chip-warn">{'Needs your check'}</span>
              <span className="chip chip-bad">{'Look closely'}</span>
              <span className="chip chip-off">{'Not in room'}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '24px', alignItems: 'start' }}>
              <div className="field">
                <label htmlFor="t1">{'Field'}</label>
                <input className="input" id="t1" defaultValue="Night Shift" />
              </div>
              <div className="field">
                <label htmlFor="t2">{'Field with an error'}</label>
                <input className="input" id="t2" aria-invalid="true" defaultValue="name@" />
                <span className="err">{'Enter your full email, like name@school.edu.'}</span>
              </div>
              <label className="switch">
                <input type="checkbox" role="switch" checked={vals.on} onChange={vals.flip} />
                <strong>{'Switch'}</strong>
              </label>
            </div>
          </section>
        </div>
      </>
    );
  }
}
