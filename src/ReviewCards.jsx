import React, { useState } from 'react';

/* The questions to look over at the end of a game, one card at a time so the screen never scrolls. */
export default function ReviewCards({ items = [], title }) {
  const [at, setAt] = useState(0);
  const n = items.length, m = items[Math.min(at, n - 1)];
  if (!m) return null;
  const arrow = (step, label, d) => (
    <button type="button" className="btn btn-night btn-icon" aria-label={label} onClick={() => setAt((at + step + n) % n)}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
  return (
    <section className="review">
      <div className="review-top">
        <h2>{title}</h2>
        {n > 1 ? (
          <div className="review-nav">
            {arrow(-1, 'Previous question', 'M12.5 4 6.5 10l6 6')}
            <span>{at + 1} of {n}</span>
            {arrow(1, 'Next question', 'm7.5 4 6 6-6 6')}
          </div>
        ) : null}
      </div>
      <div className="review-card skin-paper" aria-live="polite">
        <strong>{m.prompt}</strong>
        <p><b>Answer: </b>{m.answer}</p>
        <p>{m.expl}</p>
      </div>
    </section>
  );
}
