/* Imports the eRooms design (Design Component .dc.html files) as React source.

   Usage: npm run design:import -- <folder holding the design's project/ files>

   Each stateful design component becomes one file in src/components/: its logic class is
   kept as written (it is already React-shaped) and its template is translated to JSX.
   The thin artboards that only mount a component in some state become rows in
   src/screens.js. tokens.css is copied to src/styles/. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'htmlparser2';
import prettier from 'prettier';
import { useGameParts, PARTS_IMPORT } from './game-parts.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = process.argv[2];
if (!srcDir) {
  console.error('Give the folder that holds the design files (canvas.json, Main.dc.html, …).');
  process.exit(1);
}

/* design component → name in this codebase */
const COMPONENTS = {
  Main: 'ProfessorApp',
  Student: 'StudentGame',
  Scene: 'Scene',
  SceneDesk: 'SceneDesk',
  Tokens: 'StyleGuide',
};

/* links between artboards → routes in src/App.jsx */
const LINKS = { 'Student.dc.html': '#/play/simlab', 'Main.dc.html': '#/professor' };

const warnings = [];
const warn = (file, msg) => warnings.push(file + ': ' + msg);

const HOLE = /\{\{\s*([^{}]+?)\s*\}\}/g;
const IDENT = /^[A-Za-z_$][\w$]*$/;

function pathExpr(raw, scope, file) {
  const p = raw.trim();
  if (/^(true|false|null|undefined|-?\d+(\.\d+)?)$/.test(p)) return p;
  if (/^(['"]).*\1$/.test(p)) return JSON.stringify(p.slice(1, -1));
  const parts = p.split('.');
  if (!parts.every((x) => IDENT.test(x))) warn(file, 'not a dotted lookup: {{' + p + '}}');
  const head = parts[0];
  const base = head === '$index' ? scope.index : scope.vars.includes(head) ? head : 'vals.' + head;
  return [base, ...parts.slice(1)].join('?.');
}

/* "literal", {{ hole }} or "mixed {{ hole }} text" → a JS expression */
function valueExpr(str, scope, file) {
  const whole = str.match(/^\s*\{\{\s*([^{}]+?)\s*\}\}\s*$/);
  if (whole) return pathExpr(whole[1], scope, file);
  if (!str.includes('{{')) return JSON.stringify(str);
  let out = '`', last = 0;
  const esc = (s) => s.replace(/[\\`]/g, '\\$&').replace(/\$\{/g, '\\${');
  for (const m of str.matchAll(HOLE)) {
    out += esc(str.slice(last, m.index)) + '${' + pathExpr(m[1], scope, file) + '}';
    last = m.index + m[0].length;
  }
  return out + esc(str.slice(last)) + '`';
}

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function splitDecls(s) {
  const out = [];
  let depth = 0, quote = '', cur = '';
  for (const ch of s) {
    if (quote) { if (ch === quote) quote = ''; }
    else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ';' && !depth) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

/* inline style → a style object. React drops "!important" values, so those are set through a ref. */
function styleParts(s, scope, file) {
  const entries = [], important = [];
  for (const decl of splitDecls(s)) {
    const i = decl.indexOf(':');
    if (i < 0 || decl.slice(0, i).includes('{{')) { warn(file, 'style declaration not understood: ' + decl); continue; }
    const name = decl.slice(0, i).trim();
    let val = decl.slice(i + 1).trim();
    if (/!important$/.test(val)) {
      val = val.replace(/\s*!important$/, '');
      important.push([name, val]);
      continue;
    }
    const key = name.startsWith('--') ? JSON.stringify(name) : camel(name.replace(/^-ms-/, 'ms-').replace(/^-/, '').replace(/^(webkit|moz)-/, (m) => m[0].toUpperCase() + m.slice(1)));
    entries.push(key + ': ' + valueExpr(val, scope, file));
  }
  return { entries, important };
}

const RENAME = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  autocomplete: 'autoComplete', autocapitalize: 'autoCapitalize', inputmode: 'inputMode', novalidate: 'noValidate',
  colspan: 'colSpan', rowspan: 'rowSpan', autofocus: 'autoFocus', spellcheck: 'spellCheck',
};
const BOOLEAN = new Set(['disabled', 'checked', 'readonly', 'multiple', 'novalidate', 'required', 'hidden', 'selected', 'autofocus']);
/* parents where a whitespace text node is invalid or meaningless */
const NO_TEXT = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'select', 'ul', 'ol', 'dl', 'colgroup']);
const SVG_TEXT = new Set(['text', 'tspan', 'title', 'desc']);

function attrName(name) {
  if (RENAME[name]) return RENAME[name];
  if (name.includes('-') && !/^(data|aria)-/.test(name)) return camel(name);
  if (name.includes(':')) return camel(name.replace(':', '-'));
  return name;
}

function emitAttrs(node, ctx, file) {
  const a = node.attribs, out = [];
  const control = ['input', 'textarea', 'select'].includes(node.name);
  const live = 'onChange' in a || 'onInput' in a || 'readonly' in a;
  for (const [name, value] of Object.entries(a)) {
    if (name.startsWith('hint-')) continue;
    if (name === 'style') {
      const { entries, important } = styleParts(value, ctx.scope, file);
      if (entries.length) out.push('style={{ ' + entries.join(', ') + ' }}');
      if (important.length) {
        if ('ref' in a) warn(file, '!important style on an element that already has a ref');
        else out.push('ref={(el) => { if (el) { ' + important.map(([k, v]) => 'el.style.setProperty(' + JSON.stringify(k) + ', ' + JSON.stringify(v) + ", 'important');").join(' ') + ' } }}');
      }
      continue;
    }
    let key = attrName(name);
    const literal = !value.includes('{{');
    if (name === 'href' && /\.dc\.html$/.test(value)) {
      if (!LINKS[value]) warn(file, 'link to an artboard with no route: ' + value);
      out.push('href="' + (LINKS[value] || '#/') + '"');
      continue;
    }
    if (control && literal && !live && name === 'value') key = 'defaultValue';
    if (control && literal && !live && name === 'checked') key = 'defaultChecked';
    if (control && !literal && !live && (name === 'value' || name === 'checked')) warn(file, '<' + node.name + '> has a bound ' + name + ' and no onChange');
    if (literal && value === '' && BOOLEAN.has(name)) out.push(key);
    else if (literal) out.push(key + '=' + (/["{}<>\\\n]/.test(value) ? '{' + JSON.stringify(value) + '}' : '"' + value + '"'));
    else out.push(key + '={' + valueExpr(value, ctx.scope, file) + '}');
  }
  return out.length ? ' ' + out.join(' ') : '';
}

function emitText(data, ctx, file) {
  if (!data.trim()) return data.includes('\n') || ctx.noText ? '' : '{" "}';
  let out = '', last = 0;
  const lit = (s) => (s ? '{' + JSON.stringify(s) + '}' : '');
  for (const m of data.matchAll(HOLE)) {
    out += lit(data.slice(last, m.index)) + '{' + pathExpr(m[1], ctx.scope, file) + '}';
    last = m.index + m[0].length;
  }
  return out + lit(data.slice(last));
}

function emitChildren(nodes, ctx, file) {
  return nodes.map((n) => emit(n, ctx, file)).join('');
}

function emit(node, ctx, file) {
  if (node.type === 'text') return emitText(node.data, ctx, file);
  if (node.type !== 'tag') return '';
  const { name, attribs: a } = node;
  if (name === 'sc-if') {
    return '{' + valueExpr(a.value || '', ctx.scope, file) + ' ? (<>' + emitChildren(node.children, ctx, file) + '</>) : null}';
  }
  if (name === 'sc-for') {
    const index = 'i' + (ctx.depth + 1), as = a.as || 'item';
    const inner = { ...ctx, depth: ctx.depth + 1, scope: { vars: [...ctx.scope.vars, as], index } };
    return '{(' + valueExpr(a.list || '', ctx.scope, file) + ' ?? []).map((' + as + ', ' + index + ') => (<React.Fragment key={' + index + '}>' + emitChildren(node.children, inner, file) + '</React.Fragment>))}';
  }
  if (name === 'dc-import') {
    const target = COMPONENTS[a.name];
    if (!target) { warn(file, 'unknown component ' + a.name); return ''; }
    ctx.imports.add(target);
    const props = Object.entries(a).filter(([k]) => k !== 'name' && !k.startsWith('hint-'))
      .map(([k, v]) => camel(k) + '={' + valueExpr(v, ctx.scope, file) + '}');
    return '<' + target + ' ' + props.join(' ') + ' />';
  }
  if (name === 'textarea' && node.children.length) warn(file, '<textarea> with children');
  const inSvg = ctx.inSvg || name === 'svg';
  const inner = { ...ctx, inSvg, noText: NO_TEXT.has(name) || (inSvg && !SVG_TEXT.has(name)) };
  const kids = emitChildren(node.children, inner, file);
  const open = '<' + name + emitAttrs(node, ctx, file);
  return kids ? open + '>' + kids + '</' + name + '>' : open + ' />';
}

function templateToJsx(tpl, file) {
  const doc = parseDocument(tpl, { lowerCaseTags: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true, decodeEntities: true });
  const imports = new Set();
  const jsx = emitChildren(doc.children, { scope: { vars: [], index: '0' }, depth: 0, imports, inSvg: false, noText: false }, file);
  return { jsx: '<>' + jsx + '</>', imports };
}

function readDc(file) {
  const html = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const tpl = html.slice(html.indexOf('</helmet>') + '</helmet>'.length, html.lastIndexOf('</x-dc>'));
  const open = html.match(/<script type="text\/x-dc" data-dc-script data-props='[^']*'>/);
  const start = open.index + open[0].length;
  return { tpl, script: html.slice(start, html.indexOf('</script>', start)) };
}

async function writeComponent(designName) {
  const name = COMPONENTS[designName], file = designName + '.dc.html';
  const { tpl, script } = readDc(file);
  const { jsx, imports } = templateToJsx(tpl, file);
  let js = script.replace('class Component extends DCLogic', 'export default class ' + name + ' extends React.Component');
  if (js === script) warn(file, 'logic class not found');
  const end = js.lastIndexOf('}');
  js = js.slice(0, end) + '\nrender() {\nconst vals = this.renderVals();\nreturn (' + jsx + ');\n}\n}' + js.slice(end + 1);
  const head = ['/* Imported from the eRooms design (' + file + ') by tools/dc-to-jsx.mjs. */', "import React from 'react';",
    ...[...imports].filter((x) => x !== name).map((x) => 'import ' + x + " from './" + x + ".jsx';"),
    ...(name === 'StudentGame' ? [PARTS_IMPORT] : [])].join('\n');
  const style = { parser: 'babel', printWidth: 140, singleQuote: true };
  let code = await prettier.format(head + '\n\n' + js, style);
  /* ProfessorApp.jsx has been changed by hand since it was imported. */
  if (name === 'ProfessorApp' && !process.argv.includes('--professor')) return;
  if (name === 'StudentGame') code = await prettier.format(useGameParts(code), style);
  fs.writeFileSync(path.join(root, 'src/components', name + '.jsx'), code);
  console.log(name + '.jsx', (code.length / 1024).toFixed(0) + ' KB');
}

const SECTIONS = [
  ['P', 'Professor: laptop first'],
  ['S', 'Student: from the link into the game'],
  ['Z', 'Puzzles: start, hint, not yet, correct'],
  ['L', 'Three rooms, one layout'],
  ['D', 'Desktop rooms'],
  ['X', 'System for the build'],
];

async function writeScreens() {
  const canvas = JSON.parse(fs.readFileSync(path.join(srcDir, 'canvas.json'), 'utf8'));
  const screens = [];
  for (const file of canvas.order) {
    const board = canvas.boards[file], stem = file.replace(/\.dc\.html$/, '');
    const row = { id: stem.match(/^[A-Z]\d+/)?.[0] || stem, title: board.title, w: board.w, h: board.h, fill: board.expand === 'fill' };
    if (COMPONENTS[stem]) {
      Object.assign(row, { id: COMPONENTS[stem], component: COMPONENTS[stem], props: {}, section: stem === 'Main' ? 'P' : stem === 'Student' ? 'S' : 'X' });
    } else {
      const doc = parseDocument(readDc(file).tpl);
      const find = (ns) => { for (const n of ns) { if (n.name === 'dc-import') return n; const f = n.children && find(n.children); if (f) return f; } };
      const imp = find(doc.children);
      const { name, 'hint-size': _hint, ...props } = imp.attribs;
      Object.assign(row, { component: COMPONENTS[name], props, section: stem[0] });
    }
    screens.push(row);
  }
  const code = '/* The design\'s artboards: which component each one mounts, in which state and at what size.\n   Written by tools/dc-to-jsx.mjs from the design\'s canvas.json. */\n'
    + 'export const SECTIONS = ' + JSON.stringify(SECTIONS.map(([id, title]) => ({ id, title }))) + ';\n\n'
    + 'export const SCREENS = ' + JSON.stringify(screens) + ';\n';
  fs.writeFileSync(path.join(root, 'src/screens.js'), await prettier.format(code, { parser: 'babel', printWidth: 140, singleQuote: true }));
  console.log('screens.js', screens.length + ' screens');
}

fs.mkdirSync(path.join(root, 'src/components'), { recursive: true });
fs.mkdirSync(path.join(root, 'src/styles'), { recursive: true });
for (const name of Object.keys(COMPONENTS)) await writeComponent(name);
await writeScreens();
fs.copyFileSync(path.join(srcDir, 'tokens.css'), path.join(root, 'src/styles/tokens.css'));
console.log('tokens.css');
if (warnings.length) { console.warn('\n' + warnings.length + ' warning(s):\n' + [...new Set(warnings)].join('\n')); process.exitCode = 2; }
