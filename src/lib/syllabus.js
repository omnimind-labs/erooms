/* Reads a syllabus in the browser and finds how it divides into rooms: by week (or module, or unit)
   and by main topic. The file is read on the professor's own computer and is not sent anywhere.
   Works on a table with Week and Topic columns, or on headings such as "Week 3: Mobility". */
const clean = (s) => s.replace(/\s+/g, ' ').trim();
const NOT_NEW = /\b(review|evaluation|(?<!physical )exam|midterm|final|zoom|virtual class|orientation|holiday|break|no class)\b/i;

/* --- PDF: words with their place on the page, put back into lines --- */
async function pdfPages(file) {
  const pdf = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdf.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')).default;
  const task = pdf.getDocument({ data: new Uint8Array(await file.arrayBuffer()), verbosity: 0 });
  const doc = await task.promise, pages = [];
  for (let n = 1; n <= Math.min(doc.numPages, 80); n++) {
    const { items } = await (await doc.getPage(n)).getTextContent();
    pages.push(items.filter((i) => i.str && i.str.trim()).map((i) => ({ x: i.transform[4], y: i.transform[5], w: i.width, size: Math.abs(i.transform[3]) || Math.abs(i.transform[0]), text: i.str })));
  }
  task.destroy();
  return pages;
}
function toLines(items) {
  const rows = [];
  [...items].sort((a, b) => b.y - a.y || a.x - b.x).forEach((i) => {
    const row = rows.find((r) => Math.abs(r.y - i.y) < 3);
    if (row) row.items.push(i); else rows.push({ y: i.y, items: [i] });
  });
  return rows.map((r) => {
    let text = '', end = null;
    r.items.sort((a, b) => a.x - b.x).forEach((i) => { text += (end !== null && i.x - end > i.size * 0.12 ? ' ' : '') + i.text; end = i.x + i.w; });
    return { y: r.y, x: r.items[0].x, size: r.items[0].size, text: clean(text) };
  });
}
function pdfTable(pages) {
  const rows = []; let row = null;
  for (const items of pages) {
    const week = items.find((i) => /^(week|module|unit)$/i.test(clean(i.text)) && items.some((j) => Math.abs(j.y - i.y) < 3 && /^(main )?topics?$/i.test(clean(j.text))));
    if (!week) { row = null; continue; }
    const heads = items.filter((i) => Math.abs(i.y - week.y) < 3).sort((a, b) => a.x - b.x);
    const under = items.filter((i) => i.y < week.y - 3), stop = Math.max(-1, ...under.filter((i) => i.size > week.size * 1.5).map((i) => i.y));
    const col = (i) => { let c = 0; heads.forEach((h, k) => { if (i.x >= h.x - 6) c = k; }); return c; };
    const inTable = under.filter((i) => i.y > stop + 3), marks = inTable.filter((i) => col(i) === 0 && /^\d{1,2}$/.test(clean(i.text))).sort((a, b) => b.y - a.y);
    const take = (list) => { if (row) heads.forEach((h, k) => { if (k) row.cells.push({ head: clean(h.text), lines: toLines(list.filter((i) => col(i) === k)).map((l) => l.text) }); }); };
    take(inTable.filter((i) => !marks.length || i.y > marks[0].y + 3));
    marks.forEach((m, k) => {
      row = { label: clean(week.text), n: Number(m.text), cells: [] }; rows.push(row);
      take(inTable.filter((i) => i !== m && i.y <= m.y + 3 && (!marks[k + 1] || i.y > marks[k + 1].y + 3)));
    });
    if (stop > 0) row = null;
  }
  return rows;
}

/* --- Word: the paragraphs and tables inside the .docx --- */
async function docxParts(file) {
  const { unzipSync, strFromU8 } = await import('fflate');
  const zip = unzipSync(new Uint8Array(await file.arrayBuffer()), { filter: (f) => f.name === 'word/document.xml' });
  const doc = new DOMParser().parseFromString(strFromU8(zip['word/document.xml']), 'application/xml');
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', all = (n, t) => [...n.getElementsByTagNameNS(W, t)];
  const para = (p) => clean(all(p, 't').map((t) => t.textContent).join(''));
  const tables = all(doc, 'tbl').map((t) => all(t, 'tr').map((r) => all(r, 'tc').map((c) => all(c, 'p').map(para).filter(Boolean))));
  return { lines: all(doc, 'p').map(para).filter(Boolean), tables };
}
function docxTable(tables) {
  const rows = [];
  for (const t of tables) {
    const heads = (t[0] || []).map((c) => c.join(' ')), w = heads.findIndex((h) => /^(week|module|unit)\b/i.test(h)), k = heads.findIndex((h) => /topic/i.test(h));
    if (w < 0 || k < 0) continue;
    t.slice(1).forEach((r) => {
      const n = parseInt(((r[w] || []).join(' ').match(/\d+/) || [])[0], 10);
      const cells = heads.map((head, c) => ({ head, lines: r[c] || [] })).filter((x, c) => c !== w);
      if (n) rows.push({ label: heads[w].match(/^\w+/)[0], n, cells }); else if (rows.length) rows[rows.length - 1].cells.push(...cells);
    });
  }
  return rows;
}

/* --- From rows or headings to rooms --- */
/* The short topics a week lists under "Exemplars", "Key topics" or "Concepts". */
function subtopics(cells) {
  const out = [];
  cells.forEach((c) => {
    let on = false;
    c.lines.forEach((line) => {
      const l = clean(line.replace(/^[\u2022\u25CF\u25AA\uF0B7\u00B7o*-]\s+/, ''));
      if (/^(exemplars?|concepts?|main topics?)\s*:?$/i.test(l)) { on = true; return; }
      if (!on || !l) return;
      if (/:$|^(week|chp|chapter|engage|assignment|reading)\b/i.test(l)) { on = false; return; }
      if (/^[a-z]/.test(l) && out.length) out[out.length - 1] += ' ' + l; else out.push(l);
    });
  });
  return out.filter((t) => t.length < 70);
}
const tidy = (t) => clean(t.replace(/^topics?\s*:\s*/i, '').replace(/[\s:;,.\u2013-]+$/, ''));
function fromRows(rows) {
  const parts = new Map();
  rows.forEach((r) => {
    const topic = r.cells.filter((c) => /topic/i.test(c.head)).flatMap((c) => c.lines), old = parts.get(r.n);
    if (old) {   // the same week again, on a second row or page: keep both
      const more = tidy(topic.join(' ')); if (more && !old.title.includes(more)) old.title = old.title ? old.title + '; ' + more : more;
      old.topics.push(...subtopics(r.cells)); return;
    }
    parts.set(r.n, { label: r.label[0].toUpperCase() + r.label.slice(1).toLowerCase(), n: r.n, title: tidy(topic.join(' ')), topics: subtopics(r.cells) });
  });
  return [...parts.values()].filter((p) => p.title);
}
function fromLines(lines) {
  const parts = new Map();
  lines.forEach((l, i) => {
    const m = l.match(/^(week|module|unit)\s+(\d{1,2})\b\s*[:.)\u2013\u2014-]*\s*(.*)$/i); if (!m) return;
    const title = tidy(m[3] || (lines[i + 1] || '')), n = Number(m[2]);
    if (title && title.length < 110 && !parts.has(n)) parts.set(n, { label: m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(), n, title, topics: [] });
  });
  return [...parts.values()].sort((a, b) => a.n - b.n);
}

/* What the split screen shows. Returns null when the file has no clear weeks or topics.
   Throws when the file has no text that can be read. */
export async function readSyllabus(file) {
  let rows, lines;
  if (/\.pdf$/i.test(file.name)) { const pages = await pdfPages(file); rows = pdfTable(pages); lines = pages.flatMap((p) => toLines(p).map((l) => l.text)); }
  else { const d = await docxParts(file); rows = docxTable(d.tables); lines = d.lines; }
  if (lines.join('').length < 40) throw new Error('no text');
  let parts = fromRows(rows); if (parts.length < 2) parts = fromLines(lines);
  return plan(parts);
}
export function plan(parts) {
  if (parts.length < 2) return null;
  const label = parts[0].label, seen = new Set();
  const weeks = parts.map((p) => ({ id: 'w' + p.n, name: `${label} ${p.n}: ${p.title}`, about: p.topics.join(', '), on: !NOT_NEW.test(p.title) }));
  const topics = parts.flatMap((p) => p.topics.map((t) => ({ name: t, about: `${label} ${p.n}` }))).filter((t) => { const k = t.name.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).map((t, i) => ({ id: 't' + i, ...t, on: true }));
  return { label, weeks, topics };
}
