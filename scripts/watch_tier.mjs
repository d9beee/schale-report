// ===== Tier update (run daily by .github/workflows/live.yml, job "tier", Node 20+, no packages) =====
// Reads Game8 JP's WHOLE tier list (the SS+ / SS / S / A / B / C tables; the change log is not used, it skips new students),
// turns every Japanese name into its Global name through ba.joexyz.online (each student's searchTags hold the JP name, e.g.
// "カヨコ（正月）"), and writes data/tier.js. Only when a tier really changed: data/tier.js + tier_pr.md are written and the
// workflow opens / updates ONE Pull Request. Merging it changes the site (js/app.js moves each roster student to its Game8 tier).
// The Vietnamese "Vì sao mạnh" text is still written by hand: the PR lists who needs one.
// Safety: if the page looks wrong (a tier missing, too few students) the script stops with an error and writes nothing.
import { readFile, writeFile } from 'node:fs/promises';

const PAGE = 'https://game8.jp/blue-archive/635287';
const API = 'https://ba.joexyz.online/api/v1/students';
const OUT = new URL('../data/tier.js', import.meta.url);
const BODY = new URL('../tier_pr.md', import.meta.url);
const UA = 'Mozilla/5.0 (compatible; schale-report-tier; +https://github.com/d9beee/schale-report)';

const get = async (url, json) => {
  const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'ja' } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return json ? r.json() : r.text();
};

// ---- 1. Game8: one section per tier, from its heading ("最強キャラSS+ランク(Tier1)の評価") to the next h2 / h3
const html = await get(PAGE);
const heads = [...html.matchAll(/<h[23]\b[^>]*>(?:(?!<\/h[23]>)[\s\S])*?最強キャラ(SS\+|SS|S|A|B|C)ランク[（(]Tier\d+[)）]の評価(?:(?!<\/h[23]>)[\s\S])*?<\/h[23]>/g)];
const g8 = [];                                   // [JP name, tier] in Game8 order
for (const h of heads) {
  const from = h.index + h[0].length, next = html.slice(from).search(/<h[23]\b/);
  const part = html.slice(from, next < 0 ? undefined : from + next);
  for (const tr of part.match(/<tr\b[\s\S]*?<\/tr>/g) || []) {
    const cell = (tr.match(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/) || [])[1] || '';
    const alt = (cell.match(/<img\b[^>]*\balt="([^"]+)"/) || [])[1];
    if (alt) g8.push([alt.replace(/画像$/, '').trim(), h[1]]);
  }
}
const per = t => g8.filter(x => x[1] === t).length;
if (['SS+', 'SS', 'S', 'A'].some(t => per(t) < 5) || g8.length < 100)
  throw new Error(`Game8 layout changed? SS+ ${per('SS+')} · SS ${per('SS')} · S ${per('S')} · A ${per('A')} · total ${g8.length}`);

// ---- 2. JP -> Global name. Both sides normalised (full-width brackets, spaces, the "＊" of シロコ＊テラー);
// Game8's form tags like "ホシノ（臨戦・アタッカー）" drop the part after "・". A JP name two students share is never used.
const norm = s => s.normalize('NFKC').replace(/[\s*＊]/g, '');
const JP = new Map();
// the API splits a form-switching student in two ("Hoshino (Armed) / Tank" + "/ Dealer", same JP tags): the site uses one name
const glob = n => n.replace(/\s+\/\s+[^/()]+$/, '');
for (const s of (await get(API, true)).data || [])
  for (const t of s.searchTags || []) { const k = norm(t), en = glob(s.name); JP.set(k, JP.has(k) && JP.get(k) !== en ? null : en); }
const T = {}, odd = [];
// Game8 form tag -> the site's form card ("Hoshino (Armed) · Tank"): each card can sit in its own form's tier (js/app.js VIEW)
const FT = { 'タンク': 'Tank', 'アタッカー': 'Dealer' };
for (const [jp, t] of g8) {
  const en = JP.get(norm(jp.replace(/・[^）)]*/, '')));
  if (!en) { if (!odd.includes(jp)) odd.push(jp); continue; }
  const fm = FT[(norm(jp).match(/・([^）)]*)/) || [])[1]];
  if (fm && !(`${en} · ${fm}` in T)) T[`${en} · ${fm}`] = t;
  if (!(en in T)) T[en] = t;                     // listed twice (two forms): keep the higher tier, met first
}

// ---- 3. compare with the last data/tier.js; none yet = the hand-written lists in js/app.js
const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
const block = k => (app.match(new RegExp(`const ${k}=\\[([\\s\\S]*?)\\];\\n`)) || [])[1] || '';
const ROSTER = {};
for (const [k, t] of [['SSP', 'SS+'], ['SS', 'SS'], ['S', 'S'], ['A', 'A'], ['BC', 'B–C']]) {
  const b = block(k);
  for (const m of b.matchAll(/\['([^']+)',/g)) ROSTER[m[1]] = t;
  for (const m of b.matchAll(/'([^'\n]*\|[^'\n]*)'/g)) m[1].split('|').filter(Boolean).forEach(n => { ROSTER[n] = t; });
}
const prev = await readFile(OUT, 'utf8').then(s => JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)).t).catch(() => null);
const old = prev || ROSTER;
const same = (a, b) => a === b || (a === 'B–C' && /^[BC]$/.test(b)) || (b === 'B–C' && /^[BC]$/.test(a));
const moved = Object.keys(T).filter(n => n in old && !same(old[n], T[n]));
// first run (no data/tier.js yet): only roster students are compared, so "new" would just list every student you don't own
const added = prev ? Object.keys(T).filter(n => !(n in old)) : [];
const gone = prev ? Object.keys(prev).filter(n => !(n in T)) : [];
if (prev && !moved.length && !added.length && !gone.length) { console.log('Tiers unchanged'); process.exit(0); }

// ---- 4. write data/tier.js (Game8 order) + the PR text
const upd = (html.match(/最終更新日[\s\S]{0,80}?(\d{4}\.\d{2}\.\d{2})/) || [])[1] || '?';
await writeFile(OUT, '// written by scripts/watch_tier.mjs from Game8 JP: do not edit by hand, the next run overwrites it\n'
  + `window.TIER=${JSON.stringify({ u: upd, t: T })};\n`);
// a "why" exists when the name is a WHY key ('Name':'...') or an SS+ / SS row (['Name',UE,slot,ammo,'why'])
const TOP = block('SSP') + block('SS');
const hasWhy = n => app.includes(`'${n}':'`) || TOP.includes(`['${n}',`);
const own = n => (n.split(' · ')[0] in ROSTER ? '' : ' _(không có trong roster)_');
const need = n => (n in ROSTER && /^(SS\+|SS|S|A)$/.test(T[n]) && !hasWhy(n) ? ' ⚠️ cần viết "Vì sao mạnh"' : '');
const line = n => `- **${n}**: ${n in old ? `${old[n]} → ` : ''}${T[n]}${own(n)}${need(n)}`;
await writeFile(BODY, [
  `## ${prev ? 'Game8 JP đổi tier' : 'Lần đầu tự lấy tier từ Game8 JP'} · Game8 cập nhật ${upd}`,
  `Trang: ${PAGE}`, '',
  'Merge PR này thì trang **tự đổi tier** cho học sinh có trong roster (UE và mô tả đi theo). Học sinh không có trong roster không hiện trên trang.', '',
  ...(!prev && !moved.length ? ['Tier trên trang đang khớp Game8, merge để bắt đầu tự cập nhật.', ''] : []),
  ...(moved.length ? ['### Đổi hạng', ...moved.map(line), ''] : []),
  ...(added.length ? ['### Mới có trong bảng tier', ...added.map(line), ''] : []),
  ...(gone.length ? ['### Không còn trong bảng (trang giữ tier cũ)', ...gone.map(n => `- ${n}`), ''] : []),
  ...(odd.length ? ['<details><summary>Không ghép được tên Global (' + odd.length + ', thường là học sinh chỉ có ở JP)</summary>', '', odd.join(' · '), '</details>', ''] : []),
  'Dòng có ⚠️: học sinh trong roster vào SS+ / SS / S / A mà chưa có "Vì sao mạnh": viết thêm trong `WHY` (hoặc dòng SS+ / SS) ở `js/app.js`.',
].join('\n'));
console.log(`Tiers changed: ${moved.length} moved, ${added.length} new, ${gone.length} gone, ${odd.length} JP names not matched`);
