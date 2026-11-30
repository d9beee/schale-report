// ===== Tier watch (run daily by .github/workflows/live.yml, job "tier", Node 20+, no packages) =====
// Reads Game8 JP's tier page and keeps only its change-log table ("最強ランキングの更新履歴", e.g. "ミカ SS+ → SS に変更").
// When that table changes it writes data/tier_g8.json (the last seen log) and tier_pr.md (the PR text); the workflow
// then opens / updates ONE Pull Request for review. It never edits js/app.js: tiers and the Vietnamese "Vì sao mạnh"
// text are still changed by hand after the review. Merging the PR only stores "this log has been seen".
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const PAGE = 'https://game8.jp/blue-archive/635287';
const DIR = new URL('../data/', import.meta.url);
const SNAP = new URL('tier_g8.json', DIR);
const BODY = new URL('../tier_pr.md', import.meta.url);

const r = await fetch(PAGE, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; schale-report-tier-watch; +https://github.com/d9beee/schale-report)', 'Accept-Language': 'ja' } });
if (!r.ok) throw new Error(`Game8: HTTP ${r.status}`);
const html = await r.text();

// the change log = the first <table> after its heading; if Game8 changes the layout, stop with an error (owner gets an e-mail)
const at = html.indexOf('更新履歴');
const tbl = at < 0 ? null : html.slice(at).match(/<table[\s\S]*?<\/table>/);
if (!tbl) throw new Error('Game8 layout changed: tier change log not found');

// HTML -> plain lines: one line per row, a student link -> "{id}", a picture -> its alt text without "画像"
const log = tbl[0]
  .replace(/<a\b[^>]*href="[^"]*\/blue-archive\/(\d+)[^"]*"[^>]*>/g, ' {$1} ')
  .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/g, (_, a) => ` ${a.replace(/画像$/, '')} `)
  .replace(/<\/tr>/g, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
  .split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
if (!log.length) throw new Error('tier change log is empty');

// compare with the last seen log; same log = nothing to review
const old = JSON.parse(await readFile(SNAP, 'utf8').catch(() => 'null'));
if (old && JSON.stringify(old.log) === JSON.stringify(log)) { console.log('Tier log unchanged'); process.exit(0); }

// Game8 id -> the site's English name, from the G2 table in js/app.js (last value of each entry is the Game8 id)
const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
const NAME = {};
for (const m of app.matchAll(/'([^'\n]+)':\[[^\n]*?,(\d{6})\]/g)) NAME[m[2]] = m[1];
const show = l => l.replace(/\{(\d+)\}/g, (_, id) => (NAME[id] ? `**${NAME[id]}**` : `[#${id}](https://game8.jp/blue-archive/${id})`));

const upd = (html.match(/最終更新日[\s\S]{0,80}?(\d{4}\.\d{2}\.\d{2})/) || [])[1] || '?';
const fresh = old ? log.filter(l => !old.log.includes(l)) : log;
await mkdir(DIR, { recursive: true });
await writeFile(SNAP, JSON.stringify({ page: PAGE, updated: upd, checked: new Date().toISOString(), log }, null, 1) + '\n');
await writeFile(BODY, [
  old ? '## Game8 JP vừa đổi lịch sử tier' : '## Mốc theo dõi tier đầu tiên (chưa có lần trước để so)',
  `Trang: ${PAGE} · Game8 cập nhật: ${upd}`, '',
  old ? 'Dòng mới so với lần trước:' : 'Lịch sử hiện tại:',
  ...fresh.map(l => `- ${show(l)}`), '',
  'Việc cần làm: đối chiếu với Game8 rồi sửa tier (SSP / SS / S / A / BC) và "Vì sao mạnh" trong `js/app.js`.',
  'Merge PR này chỉ để lưu mốc đã xem, web không đổi gì.',
].join('\n'));
console.log(`Tier log changed: ${fresh.length} new line(s)`);
