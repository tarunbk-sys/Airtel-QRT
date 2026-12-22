const DEFAULT_HOL = "# Airtel Payments Bank holiday master (rows with Enabled = Yes), 07-Jan-2024 to 26-Jan-2027\n2024-01-07  Sunday\n2024-01-13  Saturday\n2024-01-14  Sunday\n2024-01-21  Sunday\n2024-01-26  Holiday\n2024-01-27  Saturday\n2024-01-28  Sunday\n2024-02-04  Sunday\n2024-02-10  Saturday\n2024-02-11  Sunday\n2024-02-18  Sunday\n2024-02-19  Holiday\n2024-02-24  Saturday\n2024-02-25  Sunday\n2024-03-03  Sunday\n2024-03-08  Holiday\n2024-03-09  Saturday\n2024-03-10  Sunday\n2024-03-17  Sunday\n2024-03-24  Sunday\n2024-03-25  Holiday\n2024-03-29  Holiday\n2024-03-31  Sunday\n2024-04-01  Holiday\n2024-04-07  Sunday\n2024-04-09  Holiday\n2024-04-11  Holiday\n2024-04-13  Saturday\n2024-04-14  Sunday\n2024-04-17  Holiday\n2024-04-21  Sunday\n2024-04-27  Saturday\n2024-04-28  Sunday\n2024-05-01  Holiday\n2024-05-05  Sunday\n2024-05-11  Saturday\n2024-05-12  Sunday\n2024-05-19  Sunday\n2024-05-23  Holiday\n2024-05-25  Saturday\n2024-05-26  Sunday\n2024-06-02  Sunday\n2024-06-08  Saturday\n2024-06-09  Sunday\n2024-06-16  Sunday\n2024-06-17  Holiday\n2024-06-22  Saturday\n2024-06-23  Sunday\n2024-06-30  Sunday\n2024-07-07  Sunday\n2024-07-13  Saturday\n2024-07-17  Holiday\n2024-07-21  Sunday\n2024-07-24  Holiday\n2024-07-27  Saturday\n2024-07-28  Sunday\n2024-08-04  Sunday\n2024-08-10  Saturday\n2024-08-11  Sunday\n2024-08-15  Holiday\n2024-08-18  Sunday\n2024-08-24  Saturday\n2024-08-25  Sunday\n2024-09-01  Sunday\n2024-09-07  Saturday\n2024-09-08  Sunday\n2024-09-14  Saturday\n2024-09-15  Sunday\n2024-09-16  Holiday\n2024-09-18  Holiday\n2024-09-22  Sunday\n2024-09-28  Saturday\n2024-09-29  Sunday\n2024-10-02  Holiday\n2024-10-06  Sunday\n2024-10-12  Saturday\n2024-10-13  Sunday\n2024-10-20  Sunday\n2024-10-26  Saturday\n2024-10-27  Sunday\n2024-10-31  Holiday\n2024-11-01  Holiday\n2024-11-02  Saturday\n2024-11-03  Sunday\n2024-11-09  Saturday\n2024-11-10  Sunday\n2024-11-15  Holiday\n2024-11-17  Sunday\n2024-11-20  Holiday\n2024-11-23  Saturday\n2024-11-24  Sunday\n2024-12-01  Sunday\n2024-12-08  Sunday\n2024-12-14  Saturday\n2024-12-15  Sunday\n2024-12-22  Sunday\n2024-12-25  Holiday\n2024-12-28  Saturday\n2024-12-29  Sunday\n2025-01-06  Holiday\n2025-01-11  Saturday\n2025-01-12  Sunday\n2025-01-13  Holiday\n2025-01-19  Sunday\n2025-01-20  Holiday\n2025-01-25  Saturday\n2025-01-26  Sunday\n2025-01-27  Holiday\n2025-02-02  Sunday\n2025-02-03  Holiday\n2025-02-08  Saturday\n2025-02-09  Sunday\n2025-02-10  Holiday\n2025-02-16  Sunday\n2025-02-17  Holiday\n2025-02-19  Holiday\n2025-02-20  Holiday\n2025-02-22  Saturday\n2025-02-23  Sunday\n2025-02-24  Holiday\n2025-02-26  Holiday\n2025-02-27  Holiday\n2025-03-02  Sunday\n2025-03-03  Holiday\n2025-03-08  Saturday\n2025-03-09  Sunday\n2025-03-10  Holiday\n2025-03-14  Holiday\n2025-03-15  Saturday\n2025-03-16  Sunday\n2025-03-17  Holiday\n2025-03-22  Saturday\n2025-03-23  Sunday\n2025-03-24  Holiday\n2025-03-30  Sunday\n2025-03-31  Holiday\n2025-04-01  Holiday\n2025-04-02  Holiday\n2025-04-06  Sunday\n2025-04-07  Holiday\n2025-04-10  Holiday\n2025-04-11  Holiday\n2025-04-12  Saturday\n2025-04-13  Sunday\n2025-04-14  Holiday\n2025-04-15  Holiday\n2025-04-18  Holiday\n2025-04-19  Saturday\n2025-04-20  Sunday\n2025-04-21  Holiday\n2025-04-26  Saturday\n2025-04-27  Sunday\n2025-04-28  Holiday\n2025-05-01  Holiday\n2025-05-02  Holiday\n2025-05-04  Sunday\n2025-05-05  Holiday\n2025-05-10  Saturday\n2025-05-11  Sunday\n2025-05-12  Holiday\n2025-05-13  Holiday\n2025-05-18  Sunday\n2025-05-19  Holiday\n2025-05-24  Saturday\n2025-05-25  Sunday\n2025-05-26  Holiday\n2025-06-01  Sunday\n2025-06-02  Holiday\n2025-06-07  Saturday\n2025-06-08  Sunday\n2025-06-09  Holiday\n2025-06-14  Saturday\n2025-06-15  Sunday\n2025-06-16  Holiday\n2025-06-22  Sunday\n2025-06-23  Holiday\n2025-06-28  Saturday\n2025-06-29  Sunday\n2025-06-30  Holiday\n2025-07-06  Sunday\n2025-07-07  Holiday\n2025-07-12  Saturday\n2025-07-13  Sunday\n2025-07-14  Holiday\n2025-07-20  Sunday\n2025-07-21  Holiday\n2025-07-26  Saturday\n2025-07-27  Sunday\n2025-07-28  Holiday\n2025-08-03  Sunday\n2025-08-04  Holiday\n2025-08-09  Saturday\n2025-08-10  Sunday\n2025-08-11  Holiday\n2025-08-15  Holiday\n2025-08-16  Saturday\n2025-08-17  Sunday\n2025-08-18  Holiday\n2025-08-23  Saturday\n2025-08-24  Sunday\n2025-08-25  Holiday\n2025-08-27  Holiday\n2025-08-28  Holiday\n2025-08-31  Sunday\n2025-09-01  Holiday\n2025-09-05  Holiday\n2025-09-06  Saturday\n2025-09-07  Sunday\n2025-09-08  Holiday\n2025-09-13  Saturday\n2025-09-14  Sunday\n2025-09-15  Holiday\n2025-09-21  Sunday\n2025-09-22  Holiday\n2025-09-27  Saturday\n2025-09-28  Sunday\n2025-09-29  Holiday\n2025-10-02  Holiday\n2025-10-03  Holiday\n2025-10-05  Sunday\n2025-10-06  Holiday\n2025-10-11  Saturday\n2025-10-12  Sunday\n2025-10-13  Holiday\n2025-10-19  Sunday\n2025-10-20  Holiday\n2025-10-23  Holiday\n2025-10-25  Saturday\n2025-10-26  Sunday\n2025-10-27  Holiday\n2025-11-02  Sunday\n2025-11-03  Holiday\n2025-11-05  Holiday\n2025-11-06  Holiday\n2025-11-08  Saturday\n2025-11-09  Sunday\n2025-11-10  Holiday\n2025-11-16  Sunday\n2025-11-17  Holiday\n2025-11-22  Saturday\n2025-11-23  Sunday\n2025-11-24  Holiday\n2025-11-30  Sunday\n2025-12-01  Holiday\n2025-12-05  Holiday\n2025-12-07  Sunday\n2025-12-08  Holiday\n2025-12-13  Saturday\n2025-12-14  Sunday\n2025-12-15  Holiday\n2025-12-21  Sunday\n2025-12-22  Holiday\n2025-12-25  Holiday\n2025-12-26  Holiday\n2025-12-27  Saturday\n2025-12-28  Sunday\n2025-12-29  Holiday\n2026-01-04  Sunday\n2026-01-10  2nd Saturday\n2026-01-11  Sunday\n2026-01-18  Sunday\n2026-01-24  4th Saturday\n2026-01-25  Sunday\n2026-01-26  Republic Day\n2026-02-01  Sunday\n2026-02-08  Sunday\n2026-02-14  2nd Saturday\n2026-02-15  Sunday\n2026-02-22  Sunday\n2026-02-28  4th Saturday\n2026-03-01  Sunday\n2026-03-04  Holi\n2026-03-08  Sunday\n2026-03-14  2nd Saturday\n2026-03-15  Sunday\n2026-03-21  Eid-ul-Fitr\n2026-03-22  Sunday\n2026-03-28  4th Saturday\n2026-03-29  Sunday\n2026-03-31  Mahaveer Jayanti\n2026-04-01  Annual closing of bank accounts\n2026-04-03  Good Friday\n2026-04-05  Sunday\n2026-04-11  2nd Saturday\n2026-04-12  Sunday\n2026-04-19  Sunday\n2026-04-25  4th Saturday\n2026-04-26  Sunday\n2026-05-01  May Day / Budh Purnima\n2026-05-03  Sunday\n2026-05-09  2nd Saturday\n2026-05-10  Sunday\n2026-05-17  Sunday\n2026-05-23  4th Saturday\n2026-05-24  Sunday\n2026-05-27  Eid-ul-Zuha (Bakrid)\n2026-05-31  Sunday\n2026-06-07  Sunday\n2026-06-13  2nd Saturday\n2026-06-14  Sunday\n2026-06-21  Sunday\n2026-06-26  Muharram\n2026-06-27  4th Saturday\n2026-06-28  Sunday\n2026-07-05  Sunday\n2026-07-11  2nd Saturday\n2026-07-12  Sunday\n2026-07-19  Sunday\n2026-07-25  4th Saturday\n2026-07-26  Sunday\n2026-08-02  Sunday\n2026-08-08  2nd Saturday\n2026-08-09  Sunday\n2026-08-15  Independence Day\n2026-08-16  Sunday\n2026-08-22  4th Saturday\n2026-08-23  Sunday\n2026-08-26  Eid-Milad\n2026-08-30  Sunday\n2026-09-06  Sunday\n2026-09-12  2nd Saturday\n2026-09-13  Sunday\n2026-09-20  Sunday\n2026-09-26  4th Saturday\n2026-09-27  Sunday\n2026-10-02  Mahatma Gandhi Jayanti\n2026-10-04  Sunday\n2026-10-10  2nd Saturday\n2026-10-11  Sunday\n2026-10-18  Sunday\n2026-10-20  Vijaya Dashmi\n2026-10-24  4th Saturday\n2026-10-25  Sunday\n2026-11-01  Sunday\n2026-11-08  Sunday\n2026-11-14  2nd Saturday\n2026-11-15  Sunday\n2026-11-22  Sunday\n2026-11-24  Guru Nanak Birthday\n2026-11-28  4th Saturday\n2026-11-29  Sunday\n2026-12-06  Sunday\n2026-12-12  2nd Saturday\n2026-12-13  Sunday\n2026-12-20  Sunday\n2026-12-25  Christmas Day\n2026-12-26  4th Saturday\n2026-12-27  Sunday\n2027-01-26  Republic Day\n";
// APB SLA / Complaint / RBI tag check — core logic (shared by the web tool and the Node test)
// Calendar = the holiday list only. Nothing (Sundays, Saturdays, 2027 weekends) is assumed.
const DAY = 864e5;
const pad = n => String(n).padStart(2, '0');
const MON = 'janfebmaraprmayjunjulaugsepoctnovdec';
function toMs(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return Math.round((v - 25569) * 86400) * 1000;
  if (v instanceof Date) return Date.UTC(v.getFullYear(), v.getMonth(), v.getDate(), v.getHours(), v.getMinutes(), v.getSeconds());
  const s = String(v).trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ T,]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp][Mm])?)?/);
  if (m) {
    let a = +m[1], b = +m[2], h = +(m[4] || 0);
    const dmy = !(b > 12 && a <= 12); // dd/mm/yyyy unless only mm/dd/yyyy can be valid
    const dd = dmy ? a : b, mm = dmy ? b : a;
    if (m[7]) { const pm = /p/i.test(m[7]); if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; }
    return Date.UTC(+m[3], mm - 1, dd, h, +(m[5] || 0), +(m[6] || 0));
  }
  m = s.match(/^(\d{1,2})[-\/ ]([A-Za-z]{3})[a-z]*[-\/ ,]+(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (m) {
    const mi = MON.indexOf(m[2].toLowerCase()) / 3;
    if (mi >= 0 && Number.isInteger(mi)) return Date.UTC(+m[3], mi, +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
  }
  return null;
}
function fmt(ms) {
  if (ms === null || ms === undefined) return '';
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}
const fday = ms => fmt(ms).slice(0, 10);
const dayOf = ms => Math.floor(ms / DAY);
const endOf = day => day * DAY + DAY - 1000;
const dayName = day => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][(day + 4) % 7];
const fdd = day => `${fday(day * DAY)} (${dayName(day)})`;

// Holiday list: one date per line, optional label after it. Lines starting with # are comments.
function parseHolidays(text) {
  const map = new Map(), bad = [];
  for (const line of String(text).split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    let ms = null, label = '';
    for (const cut of [t.split(/\s{2,}|\t|,(?=\s*[A-Za-z])/)[0], t.split(/\s+/).slice(0, 3).join(' '), t.split(/\s+/).slice(0, 2).join(' '), t.split(/\s+/)[0]]) {
      if (!cut) continue; ms = toMs(cut); if (ms !== null) { label = t.slice(cut.length).replace(/^[\s,\t-]+/, ''); break; }
    }
    if (ms === null) bad.push(t); else map.set(dayOf(ms), label || 'Holiday');
  }
  return { map, bad };
}
// Holiday master workbook rows ({Name, Date, Enabled}) -> list text; only Enabled = Yes rows count
function masterToText(rows) {
  const keep = new Map();
  for (const r of rows) {
    const en = String(r.Enabled ?? r.enabled ?? '').trim().toLowerCase();
    if (en && en !== 'yes' && en !== 'y' && en !== 'true' && en !== '1') continue;
    const ms = toMs(r.Date ?? r.date); if (ms === null) continue;
    const d = dayOf(ms); if (!keep.has(d)) keep.set(d, String(r.Name ?? r.name ?? 'Holiday').trim());
  }
  return [...keep.keys()].sort((a, b) => a - b).map(d => `${fday(d * DAY)}  ${keep.get(d)}`).join('\n');
}
function makeCalendar(map) {
  let lo = Infinity, hi = -Infinity, sun = -Infinity;
  for (const k of map.keys()) { if (k < lo) lo = k; if (k > hi) hi = k; if ((k + 4) % 7 === 0 && k > sun) sun = k; }
  return { map, isWork: d => !map.has(d), why: d => map.get(d) ?? null, listStart: lo === Infinity ? null : lo, listEnd: hi === -Infinity ? null : hi, lastSunday: sun === -Infinity ? null : sun };
}
// Day 0 = creation date (rolled forward if a holiday), then n working days. skipRoll mimics a system that does not roll Day 0.
function dueDay(createdDay, n, isWork, skipRoll) {
  let d = createdDay;
  if (!skipRoll) while (!isWork(d)) d++;
  for (let i = 0; i < n; i++) { d++; while (!isWork(d)) d++; }
  return d;
}
function wdBetween(a, b, isWork) { // working days in (a, b]
  let n = 0; for (let d = a + 1; d <= b; d++) if (isWork(d)) n++; return n;
}

const KEEP = ['Id', 'Case Id', 'Status', 'Sub Status', 'Folder', 'Actor', 'Category', 'Sub Category', 'Sub Sub Category', 'Freeze Or Category Code', 'Ffc Code', 'Rc', 'Disposition Folder Level 9', 'Case Creation Date', 'Due Date', 'Last Assigned Date', 'Case Handled Date', 'Case Close Date', 'Folder Sla', 'Tag Added Time', 'Request Out Of Tat', 'Reportable Complaint', 'All Tag Added Time'];
const DATE_COLS = ['Case Creation Date', 'Due Date', 'Last Assigned Date', 'Case Handled Date', 'Case Close Date', 'Tag Added Time'];
const REQUIRED = ['Case Id', 'Folder Sla', 'Case Creation Date', 'Due Date', 'Case Close Date', 'Request Out Of Tat', 'Tag Added Time', 'Reportable Complaint', 'All Tag Added Time'];
const ASOF_COLS = ['Case Close Date', 'Tag Added Time', 'Last Assigned Date', 'Case Handled Date', 'Case Creation Date'];
const NEW_COLS = ['Any Issue', 'Expected Due Date (BRD)', 'Due Date Check', 'Due Date Reason', 'Expected Complaint Tag', 'Complaint Tag Path', 'Updated Complaint Tag Date', 'Complaint Tag Check', 'Complaint Tag Reason', 'Expected RBI Tag', 'RBI Complaint Tag Date', 'RBI Reportable Tag Check', 'RBI Tag Reason', 'Duplicate Tags'];
const sameDay = (a, b) => a !== null && a !== undefined && b !== null && b !== undefined && dayOf(a) === dayOf(b);
const listAnd = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function analyze(rows, cal, asofOverride) {
  const isWork = cal.isWork;
  let asof = asofOverride ?? null;
  if (asof === null) for (const r of rows) for (const c of ASOF_COLS) { const v = toMs(r[c]); if (v !== null && (asof === null || v > asof)) asof = v; }
  const lastCron = dayOf(asof) * DAY;
  const gapDay = cal.lastSunday;
  // a due date depends on the missing days only if a Saturday or Sunday after the list's last Sunday falls on or before it
  const gapHit = d => { if (gapDay === null || d === null) return false; for (let x = gapDay + 1; x <= d; x++) { const w = (x + 4) % 7; if (w === 0 || w === 6) return true; } return false; };
  // records that share a Case Id (the tag can sit on a sibling record)
  const sib = new Map();
  for (const r of rows) {
    const id = String(r['Case Id'] ?? '').trim(); if (!id) continue;
    const rc = String(r['Reportable Complaint'] ?? '');
    const e = sib.get(id) || { n: 0, comp: [], rbi: [] };
    e.n++;
    const roo = String(r['Request Out Of Tat'] ?? '').trim(), rl = rc.split(',').map(x => x.trim());
    if (roo === 'Complaint' || rl.includes('Complaint')) e.comp.push(String(r['Id'] ?? ''));
    if (roo.includes('RBI') || rc.includes('RBI')) e.rbi.push(String(r['Id'] ?? ''));
    sib.set(id, e);
  }
  const out = [];
  for (const r of rows) {
    const id = String(r['Case Id'] ?? '').trim();
    const created = toMs(r['Case Creation Date']);
    if (!id || created === null) continue;
    const rid = String(r['Id'] ?? '').trim();
    const sysDue = toMs(r['Due Date']);
    const closed = toMs(r['Case Close Date']);
    const la = toMs(r['Last Assigned Date']);
    const slaText = String(r['Folder Sla'] ?? '').trim();
    const m = slaText.match(/(\d+)/);
    const sla = m ? +m[1] : null;
    // ---- Expected due date (SLA BRD) ----
    const cd = dayOf(created);
    // Due date uses the Folder SLA for every ticket, Complaint disposition included (its Complaint/RBI tags follow their own rule below)
    const dispComplaint = String(r['Disposition Folder Level 9'] ?? '').trim().toLowerCase() === 'complaint';
    const slaUse = sla;
    const ed = slaUse === null ? cd : dueDay(cd, slaUse, isWork);
    const expDue = endOf(ed);
    const dueWrong = sysDue !== expDue;
    // ---- reason for a wrong due date ----
    let dueCat = '', dueReason = '';
    if (dueWrong) {
      const sd = sysDue === null ? null : dayOf(sysDue);
      const timeOfDay = sysDue !== null && (sysDue - sd * DAY) !== DAY - 1000;
      const tail = sla === null ? 'Folder has no SLA' : `Folder SLA ${slaText}`;
      const gapNote = gapHit(ed) ? ` BRD date ${fday(expDue)} is also after the last Sunday in the holiday list (${fday(gapDay * DAY)}).` : '';
      if (sysDue === null) { dueCat = 'System due date is blank'; dueReason = `No Due Date in the extract; BRD due is ${fmt(expDue)}. ${tail}.`; }
      else if (timeOfDay) {
        if (sysDue === created + 4 * 3600e3) { dueCat = 'Due time not 23:59:59 (creation + 4 hours)'; dueReason = `System due ${fmt(sysDue)} is the creation time plus 4 hours (old time-based rule). BRD needs 23:59:59 of ${fday(expDue)}. ${tail}.`; }
        else if (sysDue === sd * DAY) {
          dueCat = 'Due time 00:00:00 (old midnight rule)';
          dueReason = sd === ed + 1 ? `System due ${fmt(sysDue)} is 00:00:00 the day after the BRD date, one second later than BRD ${fmt(expDue)} (old midnight rule). ${tail}.`
            : sd === ed ? `System due ${fmt(sysDue)} is 00:00:00 at the start of the BRD due date, almost a full day earlier than BRD ${fmt(expDue)} (old midnight rule). ${tail}.`
            : `System due ${fmt(sysDue)} is at 00:00:00 (old midnight rule) and ${Math.abs(sd < ed ? wdBetween(sd, ed, isWork) : wdBetween(ed, sd, isWork))} working day(s) ${sd < ed ? 'earlier' : 'later'} than BRD ${fmt(expDue)}. ${tail}.`;
        }
        else if (sysDue === created) { dueCat = 'Due time not 23:59:59 (equals creation time)'; dueReason = `System due ${fmt(sysDue)} is the creation time itself, so the SLA was not added. BRD needs 23:59:59 of ${fday(expDue)}. ${tail}.`; }
        else if (la !== null && sysDue === la) { dueCat = 'Due time not 23:59:59 (equals Last Assigned Date)'; dueReason = `System due ${fmt(sysDue)} equals Last Assigned Date, so the SLA was restarted on reassignment. BRD counts from creation ${fday(created)} and is due ${fmt(expDue)}. ${tail}.`; }
        else { dueCat = 'Due time not 23:59:59'; dueReason = `System due ${fmt(sysDue)} carries a time of day (time-based rule). BRD needs 23:59:59 of ${fday(expDue)}. ${tail}.`; }
        dueReason += gapNote;
      } else if (slaUse === null) {
        dueCat = 'No SLA folder: due is not creation date'; dueReason = `Folder has no SLA, so BRD due is the creation date 23:59:59 (${fmt(expDue)}). System shows ${fmt(sysDue)}.`;
      } else if (sd === cd) {
        dueCat = 'SLA not applied (due is creation date)'; dueReason = `System due ${fmt(sysDue)} is the creation date; Folder SLA ${slaText} was not added. BRD due is ${fmt(expDue)}.`;
      } else if (la !== null && dayOf(la) !== cd && sd === dueDay(dayOf(la), slaUse, isWork)) {
        dueCat = 'SLA counted from Last Assigned Date'; dueReason = `System due ${fmt(sysDue)} counts ${slaText} from Last Assigned Date ${fday(la)}; BRD counts from creation ${fday(created)} and is due ${fmt(expDue)}.`;
      } else if (!isWork(cd) && sd === dueDay(cd, slaUse, isWork, true)) {
        dueCat = 'Day 0 not moved past a non-working day'; dueReason = `Created on ${fdd(cd)}, a non-working day in the list (${cal.why(cd)}). BRD moves Day 0 to the next working day; system counted from the creation day. System ${fmt(sysDue)}, BRD ${fmt(expDue)}.`;
      } else if (sd === dueDay(cd + 1, slaUse, isWork) && created - cd * DAY >= DAY - 3600e3) {
        dueCat = 'Counted from the day after creation (created just before midnight)'; dueReason = `Created ${fmt(created)}, in the last hour of the day. System due ${fmt(sysDue)} counts ${slaText} from the next day, ${fdd(cd + 1)}; BRD counts from the creation date and is due ${fmt(expDue)}.`;
      } else if (gapHit(Math.max(ed, sd))) {
        dueCat = 'Depends on days after the holiday list';
        dueReason = `The holiday list has no Sundays or Saturdays after ${fday(gapDay * DAY)}, so every day after it counts as working. ${tail}; BRD due ${fmt(expDue)}, system ${fmt(sysDue)} (${Math.abs(sd - ed)} calendar days ${sd > ed ? 'later' : 'earlier'}). If 2027 non-working days apply, add them to the list and run again.`;
      } else if (sd < ed) {
        const n = wdBetween(sd, ed, isWork); dueCat = 'System due earlier than BRD'; dueReason = `System due ${fmt(sysDue)} is ${n} working day${n === 1 ? '' : 's'} earlier than BRD ${fmt(expDue)}. ${tail}.`;
      } else {
        const n = wdBetween(ed, sd, isWork); dueCat = 'System due later than BRD'; dueReason = `System due ${fmt(sysDue)} is ${n} working day${n === 1 ? '' : 's'} later than BRD ${fmt(expDue)}. ${tail}.`;
      }
    }
    if (dueWrong && closed !== null) {
      const p = [];
      if (sysDue !== null && sameDay(closed, sysDue) && sameDay(closed, expDue)) p.push('the system due date and the BRD due date');
      else if (sysDue !== null && sameDay(closed, sysDue)) p.push('the system due date');
      else if (sameDay(closed, expDue)) p.push('the BRD due date');
      if (sameDay(closed, created)) p.push('the creation date');
      if (p.length) dueReason += ` Case Close Date ${fmt(closed)} is on the same date as ${listAnd(p)}.`;
    }
    // ---- Complaint tag ----
    // Request tickets (SLA breach): not closed by the BRD due date -> Complaint tag at due + 1 s (00:00:00 next day).
    // Complaint disposition: not based on the due date. The Complaint tag is added when the ticket is created (tag date =
    // Case Creation Date), and the RBI window runs from it: Day 0 = creation date (next working day if a holiday),
    // Day 1 = next working day, RBI at 00:00:00 after Day 1 if not closed by 23:59:59 of Day 1.
    const breached = closed !== null ? closed > expDue : asof > expDue;
    const expComplaint = breached || dispComplaint;
    // Tags on this record: "Request Out Of Tat" + "Tag Added Time" hold one tag, "Reportable Complaint" + "All Tag Added Time"
    // list the others. The export can put either tag in either place (e.g. an RBI-only tag in Request Out Of Tat), so read both.
    const roo = String(r['Request Out Of Tat'] ?? '').trim(), primTime = toMs(r['Tag Added Time']);
    const rcList = String(r['Reportable Complaint'] ?? '').split(',').map(x => x.trim()), atRaw = r['All Tag Added Time'];
    const atList = typeof atRaw === 'number' ? [atRaw] : String(atRaw ?? '').split(',').map(x => x.trim());
    const cTimes = [], rTimes = [];
    if (roo === 'Complaint') cTimes.push(primTime); else if (roo.includes('RBI')) rTimes.push(primTime);
    rcList.forEach((t, i) => { if (t === 'Complaint') cTimes.push(toMs(atList[i])); else if (t.includes('RBI')) rTimes.push(toMs(atList[i])); });
    const minT = a => a.reduce((m, v) => v !== null && (m === null || v < m) ? v : m, null);
    const hasTag = cTimes.length > 0;
    const tagTime = minT(cTimes);
    const complaintDate = !expComplaint ? null : dispComplaint ? created : expDue + 1000;
    const tagPath = !expComplaint ? '' : dispComplaint ? 'Complaint disposition (tagged at creation)' : 'SLA breach';
    const S = sib.get(id), others = S ? S.comp.filter(x => x !== rid) : [];
    const sysLater = sysDue !== null && sysDue > expDue, sysEarlier = sysDue !== null && sysDue < expDue;
    let tagIssue = '', tagCat = '', tagReason = '';
    if (expComplaint && !hasTag) {
      tagIssue = 'add';
      const why = dispComplaint
        ? `Disposition Folder Level 9 is Complaint, so the Complaint tag is added when the ticket is created (${fmt(created)}), whatever the due date`
        : closed !== null ? `Closed ${fmt(closed)}, after BRD due ${fmt(expDue)}` : `Open at the check time ${fmt(asof)}, past BRD due ${fmt(expDue)}`;
      const sysNote = dispComplaint ? '' : !dueWrong ? ' System due date is correct; the tag was not applied.' : sysLater ? ` System due ${fmt(sysDue)} is later than BRD, so no breach was seen.` : ` System due ${fmt(sysDue)} differs from BRD.`;
      if (others.length) { tagCat = 'Complaint tag is on another record of this Case Id'; tagReason = `${why}. This record has no tag, but record Id ${others.join(', ')} of the same Case Id does.`; }
      else { tagCat = dispComplaint ? 'Complaint tag missing (Complaint disposition)' : closed !== null ? 'Complaint tag missing (closed after due)' : 'Complaint tag missing (open past due)'; tagReason = why + '.' + sysNote; }
    } else if (!expComplaint && hasTag) {
      tagIssue = 'remove'; tagCat = 'Complaint tag but SLA not breached';
      const why = closed !== null ? `Closed ${fmt(closed)}, within BRD due ${fmt(expDue)}` : `Open, but BRD due ${fmt(expDue)} has not passed at ${fmt(asof)}`;
      tagReason = why + `, and Disposition Folder Level 9 is ${String(r['Disposition Folder Level 9'] ?? '').trim() || 'blank'}, not Complaint.` + (sysEarlier ? ` System due ${fmt(sysDue)} is earlier than BRD, so the tag was raised on the wrong date.` : '');
    } else if (dispComplaint && hasTag && (tagTime === null || Math.abs(tagTime - created) > 300000)) {
      tagIssue = 'early'; tagCat = 'Complaint tag not dated at creation (Complaint disposition)';
      tagReason = `Tag Added Time ${tagTime === null ? '(blank)' : fmt(tagTime)}; a Complaint disposition is tagged when the ticket is created, so the tag date should be ${fmt(created)}.`;
    } else if (expComplaint && hasTag && !dispComplaint && tagTime !== null && tagTime <= expDue) {
      tagIssue = 'early'; tagCat = 'Complaint tag dated before SLA expiry';
      tagReason = `Tag Added Time ${fmt(tagTime)} is on or before BRD due ${fmt(expDue)}; expected ${fmt(expDue + 1000)}.` + (dueWrong ? ` System due is ${fmt(sysDue)}.` : '');
    }
    if (tagIssue && closed !== null && !dispComplaint) {
      const p = [];
      if (sameDay(closed, expDue)) p.push('the BRD due date');
      if (sysDue !== null && sameDay(closed, sysDue) && !sameDay(sysDue, expDue)) p.push('the system due date');
      if (p.length) tagReason += ` Case Close Date ${fmt(closed)} is on the same date as ${listAnd(p)}` + (sameDay(closed, expDue) ? ' (due is 23:59:59 that day, so closing on it is not a breach)' : '') + '.';
    }
    // ---- RBI (solution doc 1.3): Day 0 = Complaint tag date, moved to the next working day if it is a holiday (H1);
    // Day 1 = next working day after Day 0, holidays skipped (H2); expiry 23:59:59 of Day 1 ----
    let rbiExp = null, expRBI = false, rbiFuture = false, d0 = null, d1 = null;
    if (expComplaint) {
      d0 = dayOf(complaintDate); while (!isWork(d0)) d0++;
      d1 = d0 + 1; while (!isWork(d1)) d1++;
      rbiExp = endOf(d1);
      expRBI = closed !== null ? closed > rbiExp : lastCron > rbiExp;
      rbiFuture = closed === null && !expRBI;
    }
    const rc = String(r['Reportable Complaint'] ?? '');
    const isRBI = rTimes.length > 0;
    const rbiTime = minT(rTimes);
    // Duplicate tags: the Complaint / RBI tag recorded more than once on this record. "Request Out Of Tat" + "Tag Added Time"
    // hold one tag; "Reportable Complaint" + "All Tag Added Time" list the others (an entry with the same time is the same tag).
    const dup = { C: [], R: [] };
    {
      let skipC = null, skipR = null;
      if (roo === 'Complaint') { dup.C.push(primTime); skipC = primTime; } else if (roo.includes('RBI')) { dup.R.push(primTime); skipR = primTime; }
      const tl = rc.split(',').map(x => x.trim()), at = r['All Tag Added Time'];
      const tm = typeof at === 'number' ? [at] : String(at ?? '').split(',').map(x => x.trim());
      tl.forEach((t, i) => {
        const k = t === 'Complaint' ? 'C' : t.includes('RBI') ? 'R' : null; if (!k) return;
        const v = toMs(tm[i]);
        if (k === 'C' && skipC !== null && v === skipC) { skipC = null; return; }
        if (k === 'R' && skipR !== null && v === skipR) { skipR = null; return; }
        dup[k].push(v);
      });
    }
    const dupText = [['C', 'Complaint'], ['R', 'RBI Reportable Complaint']].filter(([k]) => dup[k].length > 1)
      .map(([k, n]) => `${n} x${dup[k].length}: ` + dup[k].map(v => v === null ? '(no time)' : fmt(v)).join(', ')).join(' | ');
    const rbiOthers = S ? S.rbi.filter(x => x !== rid) : [];
    let rbiIssue = '', rbiCat = '', rbiReason = '';
    const d0Note = () => d0 !== null && d0 !== dayOf(complaintDate) ? `, a holiday (${cal.why(dayOf(complaintDate)) || 'in the list'}), so Day 0 moves to ${fdd(d0)}` : '';
    if (expRBI && !isRBI) {
      rbiIssue = 'add';
      const why = `Complaint tag date ${fmt(complaintDate)}${d0Note()}, Day 1 is ${fdd(d1)}, expiry ${fmt(rbiExp)}. ` + (closed !== null ? `Closed ${fmt(closed)}, after expiry` : `Still open at ${fmt(lastCron)}, after expiry`);
      if (rbiOthers.length) { rbiCat = 'RBI tag is on another record of this Case Id'; rbiReason = `${why}. This record has no RBI tag, but record Id ${rbiOthers.join(', ')} of the same Case Id does.`; }
      else { rbiCat = closed !== null ? 'RBI tag missing (closed after Day 1)' : 'RBI tag missing (open after Day 1)'; rbiReason = why + (hasTag ? '.' : '. The Complaint tag is also missing.'); }
    } else if (!expRBI && isRBI) {
      rbiIssue = 'remove';
      if (!expComplaint) { rbiCat = 'RBI tag but no Complaint expected'; rbiReason = `SLA was not breached (BRD due ${fmt(expDue)}) and the disposition is not Complaint, so no Complaint and no RBI tag are expected.`; }
      else if (closed !== null) { rbiCat = 'RBI tag but closed within Day 1'; rbiReason = `Closed ${fmt(closed)}, on or before Day 1 expiry ${fmt(rbiExp)}. Complaint tag date ${fmt(complaintDate)}${d0Note()}, Day 1 is ${fdd(d1)}.`; }
      else { rbiCat = 'RBI tag but Day 1 has not expired'; rbiReason = `Open, but Day 1 expiry ${fmt(rbiExp)} has not passed at the check (${fmt(lastCron)}).`; }
    } else if (isRBI && expRBI && rbiTime !== null && rbiTime <= rbiExp) {
      rbiIssue = 'early'; rbiCat = 'RBI tag dated before Day 1 expiry';
      rbiReason = `RBI tag time ${fmt(rbiTime)} is on or before Day 1 expiry ${fmt(rbiExp)}; expected ${fmt(rbiExp + 1000)}. Complaint tag date ${fmt(complaintDate)}${d0Note()}, Day 1 is ${fdd(d1)}.`;
    } else if (rbiFuture && !isRBI) {
      rbiCat = 'Not yet due'; rbiReason = `Open Complaint ticket. RBI tag is due ${fmt(rbiExp + 1000)} if it stays open past ${fmt(rbiExp)}.`;
    }
    if ((rbiIssue || rbiCat) && closed !== null) {
      const p = [];
      if (expComplaint) { if (sameDay(closed, complaintDate)) p.push('Day 0 (the Complaint tag date)'); if (sameDay(closed, d1 * DAY)) p.push('Day 1 (the RBI expiry date)'); }
      else if (sameDay(closed, expDue)) p.push('the BRD due date');
      if (p.length) rbiReason += ` Case Close Date ${fmt(closed)} is on the same date as ${listAnd(p)}.`;
    }
    const rbiShown = expRBI || rbiFuture;
    out.push({
      r, id, rid, siblings: S ? S.n : 1, created, sysDue, expDue, dueWrong, dueGap: dueWrong && gapHit(ed), tagTime, rbiTime, hasTag, isRBI, swapped: roo.includes('RBI') && cTimes.length > 0, complaintDate, dupC: dup.C.length > 1, dupR: dup.R.length > 1, dupTimes: dup, dueCat, expComplaint, complaintDate, tagIssue, tagCat, rbiExp, expRBI, rbiFuture, rbiIssue, rbiCat,
      cols: {
        'Any Issue': dueWrong || tagIssue || rbiIssue ? 'Yes' : (dup.C.length > 1 || dup.R.length > 1 ? 'Duplicate tag only' : 'No'),
        'Expected Due Date (BRD)': fmt(expDue),
        'Due Date Check': dueWrong ? 'Incorrect' : 'Correct',
        'Due Date Reason': dueWrong ? `${dueCat}: ${dueReason}` : '',
        'Expected Complaint Tag': expComplaint ? 'Complaint' : 'No Tag',
        'Complaint Tag Path': tagPath,
        'Updated Complaint Tag Date': fmt(complaintDate),
        'Complaint Tag Check': tagIssue ? 'Incorrect' : 'Correct',
        'Complaint Tag Reason': tagIssue ? `${tagCat}: ${tagReason}` : '',
        'Expected RBI Tag': rbiShown ? 'RBI Reportable Complaint' : 'No Tag',
        'RBI Complaint Tag Date': rbiShown ? fmt(rbiExp + 1000) : '',
        'RBI Reportable Tag Check': rbiIssue ? 'Incorrect' : (rbiFuture && !isRBI ? 'Not Yet Due' : 'Correct'),
        'RBI Tag Reason': rbiIssue || rbiCat ? `${rbiCat}: ${rbiReason}` : '',
        'Duplicate Tags': dupText,
      },
    });
  }
  return { out, asof };
}

function summarize(out) {
  const s = { tickets: out.length, any: 0, due: 0, tag: 0, tagAdd: 0, tagRemove: 0, tagEarly: 0, rbi: 0, rbiAdd: 0, rbiRemove: 0, rbiEarly: 0, notYet: 0, multi: 0, dupC: 0, dupR: 0 };
  for (const o of out) {
    if (o.dueWrong) s.due++;
    if (o.tagIssue) { s.tag++; s['tag' + { add: 'Add', remove: 'Remove', early: 'Early' }[o.tagIssue]]++; }
    if (o.rbiIssue) { s.rbi++; s['rbi' + { add: 'Add', remove: 'Remove', early: 'Early' }[o.rbiIssue]]++; }
    if (o.cols['RBI Reportable Tag Check'] === 'Not Yet Due') s.notYet++;
    if (o.dueWrong || o.tagIssue || o.rbiIssue) s.any++;
    if (o.siblings > 1) s.multi++;
    if (o.dupC) s.dupC++;
    if (o.dupR) s.dupR++;
  }
  return s;
}
// Reason breakdown: how many tickets sit under each reason category, per check
function breakdown(out) {
  const B = { 'Due Date': new Map(), 'Complaint Tag': new Map(), 'RBI Tag': new Map(), 'RBI Tag (not yet due)': new Map(), 'Duplicate tag': new Map() };
  const add = (k, c) => B[k].set(c, (B[k].get(c) || 0) + 1);
  for (const o of out) {
    if (o.dueWrong) add('Due Date', o.dueCat);
    if (o.tagIssue) add('Complaint Tag', o.tagCat);
    if (o.rbiIssue) add('RBI Tag', o.rbiCat);
    else if (o.rbiCat === 'Not yet due') add('RBI Tag (not yet due)', 'Not yet due');
    if (o.dupC) add('Duplicate tag', 'Complaint tag recorded more than once');
    if (o.dupR) add('Duplicate tag', 'RBI tag recorded more than once');
  }
  const rows = [];
  for (const [k, m] of Object.entries(B)) for (const [c, n] of [...m.entries()].sort((a, b) => b[1] - a[1])) rows.push([k, c, n]);
  return rows;
}
// Update files: one row per record and tag action. A record that appears in several files keeps the result from the file with the latest check time.
function latestRecords(allOut) {
  const by = new Map();
  for (const o of allOut) { const k = o.rid ? `${o.id}|${o.rid}` : o.id, prev = by.get(k); if (!prev || (o.asof ?? 0) >= (prev.asof ?? 0)) by.set(k, o); }
  return by;
}
function updateFiles(allOut, includeGap) {
  const by = latestRecords(allOut);
  const multi = new Set(allOut.map(o => o.src)).size > 1;
  const preH = ['ID', 'Ticket ID', ...(multi ? ['Source Report'] : []), 'Ticket Status', 'Sub Status', 'Ticket Creation Date', 'Case Close Date'];
  const pre = o => [o.rid, o.id, ...(multi ? [o.src] : []), String(o.r['Status'] ?? ''), String(o.r['Sub Status'] ?? ''), fmt(o.created), fmt(toMs(o.r['Case Close Date']))];
  const tagH = [...preH, 'Tag ID', 'Tag Name', 'Action', 'Current Tag Date', 'Correct Tag Date', 'Reason'];
  const F = {
    due: { head: [...preH, 'Folder SLA', 'Current Due Date', 'Updated Due Date (Next Follow Up)', 'Due Date Basis', 'Reason'], rows: [] },
    tag: { head: tagH, rows: [] },
    remove: { head: [...preH, 'Tag ID', 'Tag Name', 'Current Tag Date', 'Reason'], rows: [] },
    dup: { head: [...preH, 'Tag ID', 'Tag Name', 'Times Recorded', 'All Recorded Times'], rows: [] },
    fix: { head: [...preH, 'Tags Now', 'Remove Tag IDs', 'Re-add Complaint (5609) Date', 'Re-add RBI (6428) Date', 'Reason'], rows: [] },
  };
  const CT = ['5609', 'Complaint'], RT = ['6428', 'RBI Reportable Complaint'];
  // A Case Id whose records need different fixes (different BRD due date, or one needs the tag and another does not) cannot get one
  // safe update: it stays in Sheet1 with a note but is left out of the upload sheets, the script and escalation.
  const recs = new Map();
  for (const o of by.values()) { if (!recs.has(o.id)) recs.set(o.id, []); recs.get(o.id).push(o); }
  const conflict = new Map();
  for (const [id, rs] of recs) if (new Set(rs.map(o => `${o.expDue}|${o.expComplaint}|${o.expRBI || o.rbiFuture}`)).size > 1) conflict.set(id, rs);
  const cfNote = id => { const rs = conflict.get(id); return `NOT IN UPLOAD SHEET: Case Id ${id} has ${rs.length} records that need different fixes (` + rs.map(o => `Id ${o.rid}: ${String(o.r['Status'] ?? '')}, SLA ${String(o.r['Folder Sla'] ?? '')}, BRD due ${o.cols['Expected Due Date (BRD)']}, ${o.r['Case Close Date'] ? 'closed ' + fmt(toMs(o.r['Case Close Date'])) : 'open'}, Complaint ${o.expComplaint ? 'expected' : 'not expected'}`).join('; ') + '); check which record applies. '; };
  // Upload sheets: only the columns the bulk upload needs, one row per Ticket ID (and Tag ID); tag adds listed before date corrections
  const U = { dup: { head: ['Ticket ID', 'Tag ID', 'Times Recorded'], rows: [] }, due: { head: ['Ticket ID', 'Updated New Follow Up Date'], rows: [], pending: [] }, tag: { head: ['Ticket ID', 'Tag ID', 'Tag Corrected Date'], rows: [] }, remove: { head: ['Ticket ID', 'Tag ID'], rows: [] } };
  U.fix = { head: ['Ticket ID', 'Remove Tag IDs', 'Complaint Tag Date', 'RBI Tag Date'], rows: [] };
  // Tag fix: duplicate tags, tags in swapped columns (RBI in Request Out Of Tat, Complaint in Reportable Complaint), and tickets
  // with an RBI tag whose Complaint tag still has to be added or re-dated. All their Complaint/RBI tags are removed, then the
  // expected ones are added back, Complaint first and RBI second, each with its BRD date. These tickets leave the tag add,
  // date correction and removal uploads, so each tag is handled once.
  const fixWhy = o => [o.dupC ? 'Complaint tag recorded more than once' : '', o.dupR ? 'RBI tag recorded more than once' : '',
    o.swapped ? 'tags in swapped columns (RBI in Request Out Of Tat, Complaint in Reportable Complaint)' : '',
    !o.swapped && o.isRBI && (o.tagIssue === 'add' || o.tagIssue === 'early') ? 'RBI tag exists and the Complaint tag must be ' + (o.tagIssue === 'add' ? 'added' : 're-dated') + ', so both go back in order' : ''].filter(Boolean);
  const fixIds = new Set();
  for (const o of by.values()) if (!conflict.has(o.id) && fixWhy(o).length) fixIds.add(o.id);
  const seen = { due: new Set(), tag: new Set(), remove: new Set(), fix: new Set() };
  const bucket = { addC: [], addR: [], fixC: [], fixR: [] }, detC = [], detR = [];
  // each upload row carries .ids: the record Id(s) of that Case Id that need the fix (shown as the ID column; not sent to the APIs)
  const rowOf = new Map();
  const addU = (k, key, row, list, rid) => {
    const kk = k + '#' + key;
    if (seen[k].has(key)) { const ex = rowOf.get(kk); if (ex && rid && !ex.ids.includes(rid)) ex.ids.push(rid); return; }
    seen[k].add(key); row.ids = rid ? [rid] : []; rowOf.set(kk, row); (list || U[k].rows).push(row);
  };
  for (const o of by.values()) {
    const cf = conflict.has(o.id), c = cf ? { ...o.cols, 'Due Date Reason': cfNote(o.id) + o.cols['Due Date Reason'], 'Complaint Tag Reason': cfNote(o.id) + o.cols['Complaint Tag Reason'], 'RBI Tag Reason': cfNote(o.id) + o.cols['RBI Tag Reason'] } : o.cols;
    const put = cf ? () => {} : addU, inFix = fixIds.has(o.id), putTag = inFix ? () => {} : put;
    const fx = inFix ? 'IN TAG FIX FILE, not in this upload sheet: ' : '';
    if (inFix) {
      const why = fixWhy(o), rem = [...(o.hasTag ? [5609] : []), ...(o.isRBI ? [6428] : [])];
      const cDate = o.expComplaint ? fmt(o.complaintDate) : '', rDate = o.expRBI ? fmt(o.rbiExp + 1000) : '';
      const now = [o.hasTag ? 'Complaint ' + (o.tagTime === null ? '(no time)' : fmt(o.tagTime)) + (o.dupC ? ' x' + o.dupTimes.C.length : '') : '', o.isRBI ? 'RBI ' + (o.rbiTime === null ? '(no time)' : fmt(o.rbiTime)) + (o.dupR ? ' x' + o.dupTimes.R.length : '') : ''].filter(Boolean).join('; ');
      const note = (cDate ? '' : 'Complaint tag not expected, so it is not added back. ') + (rDate ? '' : o.rbiFuture ? 'RBI not due yet, so it is not added back. ' : 'RBI tag not expected, so it is not added back. ');
      F.fix.rows.push([...pre(o), now, rem.join(', '), cDate, rDate, why.join('; ') + '. ' + note.trim()]);
      put('fix', o.id, [o.id, rem.join(','), cDate, rDate], null, o.rid);
    }
    if (o.dueWrong && (includeGap || !o.dueGap) && seen.due.has(o.id)) put('due', o.id, null, null, o.rid);
    if (o.dueWrong && (includeGap || !o.dueGap) && !seen.due.has(o.id)) { put('due', o.id, [o.id, c['Expected Due Date (BRD)']], null, o.rid); if (!cf && String(o.r['Status'] ?? '').trim().toLowerCase() === 'pending' && toMs(o.r['Case Close Date']) === null) U.due.pending.push(o.id); }
    if (o.tagIssue === 'add' || o.tagIssue === 'early') {
      putTag('tag', o.id + '|5609', [o.id, CT[0], c['Updated Complaint Tag Date']], o.tagIssue === 'add' ? bucket.addC : bucket.fixC, o.rid);
      detC.push([...pre(o), ...CT, o.tagIssue === 'add' ? 'Add tag' : 'Correct tag date', o.tagIssue === 'early' ? fmt(o.tagTime) : '', c['Updated Complaint Tag Date'], fx + c['Complaint Tag Reason']]);
    }
    if (o.rbiIssue === 'add' || o.rbiIssue === 'early') {
      putTag('tag', o.id + '|6428', [o.id, RT[0], c['RBI Complaint Tag Date']], o.rbiIssue === 'add' ? bucket.addR : bucket.fixR, o.rid);
      detR.push([...pre(o), ...RT, o.rbiIssue === 'add' ? 'Add tag' : 'Correct tag date', o.rbiIssue === 'early' ? fmt(o.rbiTime) : '', c['RBI Complaint Tag Date'], fx + c['RBI Tag Reason']]);
    }
    if (o.tagIssue === 'remove') { putTag('remove', o.id + '|5609', [o.id, CT[0]], null, o.rid); F.remove.rows.push([...pre(o), ...CT, fmt(o.tagTime), fx + c['Complaint Tag Reason']]); }
    if (o.rbiIssue === 'remove') { putTag('remove', o.id + '|6428', [o.id, RT[0]], null, o.rid); F.remove.rows.push([...pre(o), ...RT, fmt(o.rbiTime), fx + c['RBI Tag Reason']]); }
    for (const [k, g, n] of [['C', '5609', 'Complaint'], ['R', '6428', 'RBI Reportable Complaint']]) {
      const t = o.dupTimes ? o.dupTimes[k] : [];
      if (t.length > 1) { F.dup.rows.push([...pre(o), g, n, t.length, t.map(v => v === null ? '(no time)' : fmt(v)).join(', ')]); const dr = [o.id, g, t.length]; dr.ids = [o.rid]; U.dup.rows.push(dr); }
    }
    if (o.dueWrong) F.due.rows.push([...pre(o), String(o.r['Folder Sla'] ?? ''), fmt(o.sysDue), c['Expected Due Date (BRD)'], cf ? 'Records of this Case Id need different fixes (not in upload sheet)' : o.dueGap ? 'Depends on days after the holiday list' : 'Holiday list', c['Due Date Reason']]);
  }
  F.tag.rows = [...detC, ...detR];
  U.tag.rows = [...bucket.addC, ...bucket.addR, ...bucket.fixC, ...bucket.fixR];
  U.tag.addRows = [...bucket.addC, ...bucket.addR]; U.tag.fixRows = [...bucket.fixC, ...bucket.fixR];
  U.tag.kinds = [...bucket.addC, ...bucket.addR].map(() => 'add').concat([...bucket.fixC, ...bucket.fixR].map(() => 'correct'));
  for (const k in F) F[k].upload = U[k];
  F.conflicts = [...conflict.keys()];
  return F;
}
// SQL: due date update and tag removal only (tag add / date correction go through the bulk upload files).
// One statement per Case Id. Tag removal deletes by ticket, so a ticket that also holds a tag that must stay is skipped and listed in the notes.
function sqlFiles(allOut, cmId, includeGap) {
  const by = latestRecords(allOut), q = x => String(x).replace(/'/g, "''");
  const cases = new Map();
  for (const o of by.values()) { if (!cases.has(o.id)) cases.set(o.id, []); cases.get(o.id).push(o); }
  const due = [], del = [], skipGap = [], skipConf = [], skipKeep = [];
  for (const [id, recs] of cases) {
    const wrong = recs.filter(o => o.dueWrong);
    if (wrong.length) {
      if (new Set(recs.map(o => o.expDue)).size > 1) skipConf.push(id);
      else if (!includeGap && wrong.some(o => o.dueGap)) skipGap.push(id);
      else due.push(`update cm_general_task set next_follow_up='${fmt(wrong[0].expDue)}' where cm_id=${cmId} and ticket_id='${q(id)}';`);
    }
    const remC = recs.some(o => o.tagIssue === 'remove'), remR = recs.some(o => o.rbiIssue === 'remove');
    if (remC || remR) {
      const keepC = recs.some(o => o.hasTag && o.expComplaint), keepR = recs.some(o => o.isRBI && o.expRBI);
      if ((remR && keepC) || (remC && keepR)) skipKeep.push([id, remR ? 'RBI tag must go but the Complaint tag must stay' : 'Complaint tag must go but the RBI tag must stay']);
      else del.push(`delete from ticket_tag_mapping where cm_id=${cmId} and ticket_id='${q(id)}';`);
    }
  }
  const files = [];
  const split = (lines, base) => { for (let i = 0, n = 1; i < lines.length; i += 10000, n++) files.push({ name: lines.length > 10000 ? `${base}_part${n}.sql` : `${base}.sql`, text: lines.slice(i, i + 10000).join('\n') + '\n' }); };
  split(due, 'APB_DueDate_Update'); split(del, 'APB_Tag_Removal');
  const notes = ['APB SQL files', '', `cm_id: ${cmId}`, `Due date update statements: ${due.length}`, `Tag removal statements: ${del.length} (each deletes every tag row of the ticket)`, '',
    `Due date: skipped because the date depends on days after the holiday list: ${skipGap.length}`, `Due date: skipped because records of the same Case Id disagree: ${skipConf.length}`, `Tag removal: skipped because the ticket also holds a tag that must stay: ${skipKeep.length}`, '',
    'Tag add and tag date corrections have no SQL here; use the Complaint and RBI tag Excel files.'];
  if (skipGap.length) notes.push('', 'Skipped, depends on days after the holiday list:', ...skipGap);
  if (skipConf.length) notes.push('', 'Skipped, records disagree:', ...skipConf);
  if (skipKeep.length) notes.push('', 'Skipped, remove only the wrong tag by Tag ID through the bulk upload:', ...skipKeep.map(([i, r]) => `${i}  (${r})`));
  files.push({ name: 'APB_SQL_Notes.txt', text: notes.join('\n') + '\n' });
  return { files, counts: { due: due.length, del: del.length, skipGap: skipGap.length, skipConf: skipConf.length, skipKeep: skipKeep.length } };
}
// Python script with the upload rows built in (dry run by default; the API call itself is filled in separately)
function pyScript(template, upd, meta) {
  const lit = r => '[\n' + r.map(x => '    ' + JSON.stringify(x) + ',').join('\n') + (r.length ? '\n' : '') + ']';
  const due = upd.due.upload.rows.map(r => [String(r[0]), r[1]]);
  const tag = upd.tag.upload.rows.map((r, i) => [String(r[0]), Number(r[1]), r[2], upd.tag.upload.kinds[i]]);
  const rem = upd.remove.upload.rows.map(r => [String(r[0]), Number(r[1])]);
  const esc = upd.due.upload.pending.map(String);
  const fix = upd.fix.upload.rows.map(r => [String(r[0]), String(r[1]).split(',').filter(Boolean).map(Number), r[2], r[3]]);
  const sub = { __DATA_FIX__: lit(fix), __GENERATED__: meta.generated, __ASOF__: meta.asof, __CM_ID__: String(meta.cmId), __NOTE__: meta.note ? '\n' + meta.note + '\n' : '', __DATA_DUE__: lit(due), __DATA_TAG__: lit(tag), __DATA_REMOVE__: lit(rem), __DATA_ESC__: lit(esc) };
  let text = template;
  for (const k in sub) text = text.split(k).join(sub[k]);
  return { text, counts: { due: due.length, tag: tag.length, tagAdd: tag.filter(r => r[3] === 'add').length, rem: rem.length, esc: esc.length, fix: fix.length } };
}
// CSV text -> array of row objects keyed by header (RFC 4180 quotes; values stay text)
function parseCSV(text) {
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); f = ''; if (row.length > 1 || row[0] !== '') rows.push(row); row = []; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift() || [];
  return rows.map(r => { const o = {}; head.forEach((h, i) => { o[h.trim()] = r[i] === '' || r[i] === undefined ? null : r[i]; }); return o; });
}
module.exports = { DEFAULT_HOL, toMs, fmt, parseHolidays, masterToText, makeCalendar, analyze, summarize, breakdown, parseCSV, KEEP, DATE_COLS, REQUIRED, NEW_COLS, ASOF_COLS, DAY, dayOf, updateFiles, sqlFiles, pyScript, latestRecords };
