import React from 'react';

/* After a long syllabus is added: one room for each week, one for each main topic, or a single room.
   The professor ticks the ones to make. */
export default function SplitRooms({ split, onChange, onMake, onOne, onBack }) {
  const by = split.by, list = by === 'week' ? split.weeks : by === 'topic' ? split.topics : [];
  const on = list.filter((x) => x.on).length, word = split.label.toLowerCase();
  const setList = (f) => onChange({ [by === 'week' ? 'weeks' : 'topics']: list.map(f) });
  const ways = [
    ['week', `By ${word}`, `${split.weeks.length} ${word}s found`],
    ...(split.topics.length > 1 ? [['topic', 'By main topic', `${split.topics.length} topics found`]] : []),
    ['one', 'All in one room', 'Everything together'],
  ];
  return (
    <main className="wrap split">
      <div>
        <h1 data-focus="" tabIndex={-1}>Split it into rooms?</h1>
        <p className="split-soft">This syllabus covers a lot for one game. {split.file} was read on this computer and wasn’t sent anywhere.</p>
      </div>
      <fieldset className="split-ways">
        <legend>How to split it</legend>
        {ways.map(([id, name, note]) => (
          <label key={id} className="split-way" data-on={by === id}>
            <input type="radio" name="split-by" checked={by === id} onChange={() => onChange({ by: id })} />
            <span><strong>{name}</strong><small>{note}{id === 'week' ? '. Suggested' : ''}</small></span>
          </label>
        ))}
      </fieldset>
      {by !== 'one' ? (
        <section aria-labelledby="split-h">
          <div className="split-top">
            <h2 id="split-h">Rooms to make</h2>
            <button type="button" className="btn btn-text btn-small" onClick={() => setList((x) => ({ ...x, on: on < list.length }))}>{on < list.length ? 'Pick all' : 'Clear all'}</button>
          </div>
          <ul className="split-list">
            {list.map((x) => (
              <li key={x.id}>
                <label className="split-row">
                  <input type="checkbox" checked={x.on} onChange={() => setList((y) => (y.id === x.id ? { ...y, on: !y.on } : y))} />
                  <span><strong>{x.name}</strong>{x.about ? <small>{x.about}</small> : null}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <p className="split-note"><strong>This is a prototype.</strong> It can’t write questions from your file yet, so each new room starts with the same sample questions. Replace them with your own before you share a room. Nothing is saved yet either, so refreshing the page clears your rooms.</p>
      <div className="split-go">
        <button type="button" className="btn btn-primary" disabled={by !== 'one' && !on} onClick={by === 'one' ? onOne : onMake}>
          {by === 'one' ? 'Make one room' : on ? `Make ${on} ${on === 1 ? 'room' : 'rooms'}` : 'Pick at least one'}
        </button>
        <button type="button" className="btn btn-line" onClick={onBack}>Back to my files</button>
      </div>
    </main>
  );
}
