#!/usr/bin/env node
// APB SLA & Tag Checker - unattended version.
// Uses the exact same rules as the browser tool (core.js is copied from it unchanged)
// and writes ONE CSV for the client. With --full it also writes every file the HTML offers for download
// (html_export.js, whose builders are copied unchanged from the HTML).
//
// Usage:
//   node run_check.js <extract.xlsx|.csv|folder> [more files...] [options]
//     a folder = every .xlsx/.csv in it (use --latest to take only the newest file)
// Options:
//   --out <dir>           where to write the CSV (default: ./output)
//   --issues-only         only tickets with an issue (default: every ticket)
//   --holidays <file>     holiday master .xlsx (Enabled = Yes rows) or a .txt list; default = built-in APB list
//   --asof "YYYY-MM-DD HH:MM:SS"   check time (default: latest timestamp in each file, same as the tool)
//   --from YYYY-MM-DD --to YYYY-MM-DD   only tickets created in this range
//   --latest              with a folder, use only the most recently modified extract
//   --full                also write every file the HTML tool offers (reports .xlsx, update files, SQL, Python scripts)
//   --cm-id <digits>      cm_id for the SQL and Python files (default 1000295, as in the HTML)
//   --include-gap         same as the HTML's "Include due dates that depend on days after the holiday list" box
'use strict';
const fs = require('fs'), path = require('path'), XLSX = require('xlsx');
const C = require('./core.js');

const argv = process.argv.slice(2), opt = { out: 'output', inputs: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--out') opt.out = argv[++i];
  else if (a === '--issues-only') opt.issuesOnly = true;
  else if (a === '--holidays') opt.holidays = argv[++i];
  else if (a === '--asof') opt.asof = argv[++i];
  else if (a === '--from') opt.from = argv[++i];
  else if (a === '--to') opt.to = argv[++i];
  else if (a === '--latest') opt.latest = true;
  else if (a === '--full') opt.full = true;
  else if (a === '--cm-id') opt.cmId = argv[++i];
  else if (a === '--include-gap') opt.includeGap = true;
  else opt.inputs.push(a);
}
if (!opt.inputs.length) { console.error('Give at least one extract file or folder.'); process.exit(2); }

// ---- inputs ----
const isExtract = f => /\.(xlsx?|csv)$/i.test(f) && !path.basename(f).startsWith('~$');
let files = [];
for (const p of opt.inputs) {
  if (fs.statSync(p).isDirectory()) {
    let fl = fs.readdirSync(p).filter(isExtract).map(f => path.join(p, f));
    if (opt.latest) fl = fl.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs).slice(0, 1);
    files.push(...fl);
  } else files.push(p);
}
if (!files.length) { console.error('No .xlsx or .csv extracts found in: ' + opt.inputs.join(', ')); process.exit(3); }

function readRows(f) {
  if (/\.csv$/i.test(f)) return C.parseCSV(fs.readFileSync(f, 'utf8'));
  const wb = XLSX.read(fs.readFileSync(f), { type: 'buffer', dense: true });
  return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { raw: true, defval: null });
}

// ---- calendar (same as the tool) ----
let holText = C.DEFAULT_HOL;
if (opt.holidays) {
  if (/\.xlsx?$/i.test(opt.holidays)) {
    const wb = XLSX.read(fs.readFileSync(opt.holidays), { type: 'buffer', cellDates: false });
    holText = C.masterToText(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { raw: false, defval: null }));
    if (!holText) { console.error('Holiday master has no rows with Enabled = Yes and a Date.'); process.exit(4); }
  } else holText = fs.readFileSync(opt.holidays, 'utf8');
}
const cal = C.makeCalendar(C.parseHolidays(holText).map);

// ---- run ----
const DAY = C.DAY, fmt = C.fmt, toMs = C.toMs;
const asofIn = opt.asof ? toMs(opt.asof) : null;
const fromMs = opt.from ? toMs(opt.from) : null, toEnd = opt.to ? toMs(opt.to) + DAY - 1000 : null;
const results = [];
for (const f of files) {
  const rows = readRows(f);
  if (!rows.length) throw new Error(`${f} has no rows`);
  const miss = C.REQUIRED.filter(c => !(c in rows[0]));
  if (miss.length) throw new Error(`${path.basename(f)} is missing column(s): ${miss.join(', ')}`);
  let use = rows, asof = asofIn;
  if (fromMs !== null || toEnd !== null) {
    if (asof === null) for (const r of rows) for (const c of C.ASOF_COLS) { const v = toMs(r[c]); if (v !== null && (asof === null || v > asof)) asof = v; }
    use = rows.filter(r => { const v = toMs(r['Case Creation Date']); return v !== null && (fromMs === null || v >= fromMs) && (toEnd === null || v <= toEnd); });
  }
  const { out, asof: a } = C.analyze(use, cal, asof);
  const name = path.basename(f).replace(/\.(xlsx?|csv)$/i, '');
  out.forEach(o => { o.src = name; o.asof = a; }); // as the HTML does: the update files keep each record's result from the file checked last
  results.push({ name, out, asof: a, s: C.summarize(out) });
  console.log(`${name}: ${out.length} tickets checked as of ${fmt(a)}`);
}

// ---- one CSV: same columns as the Report sheet of the tool ----
const all = results.flatMap(r => r.out);
const hasIssue = o => o.dueWrong || o.tagIssue || o.rbiIssue || o.dupC || o.dupR;
const rowsOut = opt.issuesOnly ? all.filter(hasIssue) : all;
const multi = results.length > 1;
const base = [...C.KEEP, 'Records for Case Id'];
const head = [...(multi ? ['Source Report'] : []), ...base, ...C.NEW_COLS];
const cellOf = (o, c) => c === 'Case Id' ? o.id : c === 'Records for Case Id' ? o.siblings : C.DATE_COLS.includes(c) ? fmt(toMs(o.r[c])) : (o.r[c] === null || o.r[c] === undefined ? '' : o.r[c]);
const q = v => { const s = String(v ?? ''); return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const lines = [head.map(q).join(',')];
for (const o of rowsOut) lines.push([...(multi ? [o.src] : []), ...base.map(c => cellOf(o, c)), ...C.NEW_COLS.map(c => o.cols[c])].map(q).join(','));

// file name dated by the run day in IST
const ist = new Date(Date.now() + 19800000).toISOString().slice(0, 10).replace(/-/g, '');
fs.mkdirSync(opt.out, { recursive: true });
const outFile = path.join(opt.out, `APB_SLA_Tag_Check_${opt.issuesOnly ? 'Issues_' : ''}${ist}.csv`);
fs.writeFileSync(outFile, '\uFEFF' + lines.join('\r\n') + '\r\n'); // BOM so Excel opens it as UTF-8

// ---- short summary on screen (and for the scheduled run's message) ----
const T = results.reduce((a, r) => { for (const k in r.s) a[k] = (a[k] || 0) + r.s[k]; return a; }, {});
console.log(`\nWrote ${outFile} (${rowsOut.length} rows)`);
console.log(`Tickets ${T.tickets} | any issue ${T.any} | due date wrong ${T.due} | Complaint tag wrong ${T.tag} (add ${T.tagAdd}, remove ${T.tagRemove}, date ${T.tagEarly}) | RBI tag wrong ${T.rbi} (add ${T.rbiAdd}, remove ${T.rbiRemove}, early ${T.rbiEarly}) | RBI not yet due ${T.notYet}`);
if (cal.lastSunday !== null) { const g = all.filter(o => C.dayOf(o.expDue) > cal.lastSunday).length; if (g) console.log(`WARNING: ${g} BRD due dates fall after ${fmt(cal.lastSunday * DAY).slice(0, 10)}, the last Sunday in the holiday list. Update the holiday list.`); }

// ---- --full: every file the HTML offers for download (reports, update files, SQL, Python) ----
if (opt.full) {
  const X = require('./html_export.js').exportAll({ results, cal, cmId: opt.cmId || '1000295', includeGap: !!opt.includeGap, outDir: opt.out });
  const u = X.counts.upd, s = X.counts.sql;
  console.log(`HTML files: ${X.written.length} written under ${opt.out} | update rows: due ${u.due}, tag ${u.tag}, remove ${u.remove}, fix ${u.fix}, duplicate ${u.dup} | SQL: ${s.due} due date, ${s.del} removal` + (X.counts.conflicts ? ` | ${X.counts.conflicts} Case Id(s) left out of the upload sheets (records disagree)` : ''));
  for (const w of X.written) console.log('  ' + w);
}
