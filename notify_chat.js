#!/usr/bin/env node
// Posts the run result to a Google Chat webhook (Node 18+, no dependencies).
//   node notify_chat.js success|failure
// Reads: run.log (output of run_check.js), output/*.csv, and the Jenkins env vars
//   CHAT_WEBHOOK_URL (secret), JOB_NAME, BUILD_NUMBER, BUILD_URL.
// With no CHAT_WEBHOOK_URL it prints the message instead of sending (handy for a local test).
'use strict';
const fs = require('fs'), path = require('path');

const status = process.argv[2] === 'success' ? 'success' : 'failure';
const log = fs.existsSync('run.log') ? fs.readFileSync('run.log', 'utf8').split(/\r?\n/).filter(Boolean) : [];
const pick = re => log.find(l => re.test(l));
const csv = fs.existsSync('output') ? fs.readdirSync('output').filter(f => f.endsWith('.csv')).sort().pop() : null;
const E = process.env, build = `${E.JOB_NAME || 'APB SLA check'} #${E.BUILD_NUMBER || '?'}`;
const link = E.BUILD_URL ? (csv ? `${E.BUILD_URL}artifact/output/${encodeURIComponent(csv)}` : E.BUILD_URL) : '';

// Reason breakdown read from the report itself: how many tickets sit under each reason, per check (top 6 each).
function breakdownLines() {
  try {
    if (!csv) return [];
    const rows = require('./core.js').parseCSV(fs.readFileSync(path.join('output', csv), 'utf8'));
    const out = [];
    for (const [label, col] of [['Due date', 'Due Date Reason'], ['Complaint tag', 'Complaint Tag Reason'], ['RBI tag', 'RBI Tag Reason']]) {
      const m = new Map();
      for (const r of rows) {
        const v = r[col]; if (!v) continue;
        const i = v.indexOf(': '), c = (i > 0 ? v.slice(0, i) : v).trim();
        m.set(c, (m.get(c) || 0) + 1);
      }
      if (!m.size) continue;
      out.push('', `*${label}*`);
      for (const [c, n] of [...m].sort((a, b) => b[1] - a[1]).slice(0, 6)) out.push(`• ${c}: ${n.toLocaleString('en-US')}`);
    }
    return out;
  } catch (e) { return ['', `(reason breakdown unavailable: ${e.message})`]; }
}

let text;
if (status === 'success') {
  const used = pick(/ tickets checked as of /), wrote = pick(/^Wrote /), totals = pick(/^Tickets /), warns = log.filter(l => l.startsWith('WARNING'));
  text = [`✅ *APB SLA & Tag Check done* (${build})`, used, totals, ...breakdownLines(), '', wrote && `Report: ${csv || wrote}`, link && `Download: ${link}`, E.BUILD_URL && `All files (Excel reports, update files, SQL, Python): ${E.BUILD_URL}artifact/output/`, ...warns.map(w => `⚠️ ${w}`)].filter(x => x !== undefined && x !== null && x !== false).join('\n');
  if (text.length > 3900) text = text.slice(0, 3850) + '\n… (message shortened; see the report)\n' + (link ? `Download: ${link}` : '');
} else {
  text = [`❌ *APB SLA & Tag Check FAILED* (${build})`, log.length ? '```\n' + log.slice(-12).join('\n') + '\n```' : 'No output captured; open the build log.', E.BUILD_URL && `Build: ${E.BUILD_URL}console`].filter(Boolean).join('\n');
}

(async () => {
  if (!E.CHAT_WEBHOOK_URL) { console.log('[dry run, CHAT_WEBHOOK_URL not set]\n' + text); return; }
  const res = await fetch(E.CHAT_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8' }, body: JSON.stringify({ text }) });
  if (!res.ok) { console.error(`Chat webhook returned ${res.status}`); process.exit(1); }
  console.log('Posted to Google Chat.');
})().catch(e => { console.error('Chat post failed: ' + e.message); process.exit(1); });
