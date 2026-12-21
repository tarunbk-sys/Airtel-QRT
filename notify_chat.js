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

let text;
if (status === 'success') {
  const used = pick(/ tickets checked as of /), wrote = pick(/^Wrote /), totals = pick(/^Tickets /), warns = log.filter(l => l.startsWith('WARNING'));
  text = [`✅ *APB SLA & Tag Check done* (${build})`, used, totals, wrote && `Report: ${csv || wrote}`, link && `Download: ${link}`, ...warns.map(w => `⚠️ ${w}`)].filter(Boolean).join('\n');
} else {
  text = [`❌ *APB SLA & Tag Check FAILED* (${build})`, log.length ? '```\n' + log.slice(-12).join('\n') + '\n```' : 'No output captured; open the build log.', E.BUILD_URL && `Build: ${E.BUILD_URL}console`].filter(Boolean).join('\n');
}

(async () => {
  if (!E.CHAT_WEBHOOK_URL) { console.log('[dry run, CHAT_WEBHOOK_URL not set]\n' + text); return; }
  const res = await fetch(E.CHAT_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8' }, body: JSON.stringify({ text }) });
  if (!res.ok) { console.error(`Chat webhook returned ${res.status}`); process.exit(1); }
  console.log('Posted to Google Chat.');
})().catch(e => { console.error('Chat post failed: ' + e.message); process.exit(1); });
