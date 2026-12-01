// ===== Download missing student images (Node 18+, no packages) =====
// Which students: every student of ba.joexyz.online whose exact name appears in js/app.js (roster, banners, PvP meta, boss
// teams...) plus every student of the upcoming Global banners (they reach the site through data/live.js).
// Images come from SchaleDB by schaleDbId:
//   collection art -> Avatar_Collection/<File>.webp   (site: avImg)
//   full portrait  -> Portrait_Full/<File>.webp       (site: porImg)
// Existing files are never overwritten, so hand-picked images stay as they are.
// A name written in app.js that the API spells differently is listed at the end of the log, never guessed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const API = 'https://ba.joexyz.online/api/v1';
const IMG = 'https://schaledb.com/images/student';
const SETS = [['collection', 'Avatar_Collection'], ['portrait', 'Portrait_Full']];

// same rule as avFile() in js/app.js: "Shiroko (Swimsuit)" -> "Shiroko_Swimsuit"
const fileOf = n => n.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// fetch with 3 tries, 5 s apart; 404 = not there (null)
async function get(url) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'schale-report-bot (GitHub Actions)' } });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r;
    } catch (e) {
      if (i >= 3) throw new Error(url + ' -> ' + e.message);
      await wait(5000);
    }
  }
}
const json = async url => { const r = await get(url); if (!r) throw new Error(url + ' missing'); return (await r.json()).data || []; };

// a real WebP starts with "RIFF....WEBP"; refuse anything else (error pages, HTML)
const isWebp = b => b.length > 1000 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP';

// name -> { id, db } ; banner entries already carry schaleDbId, the others get it from /students/{id} when needed
const want = new Map();
for (const b of await json(API + '/banners'))
  for (const s of b.pickupStudents || []) if (s.name && s.id) want.set(s.name, { id: s.id, db: s.schaleDbId });

// a name counts as "used by the site" when it stands on its own in app.js: not part of a longer word and not the base name
// of a variant ("Aru" inside "Aru (Dress)" does not count, "Aru" in 'Aru' or |Aru| does)
const app = readFileSync('js/app.js', 'utf8');
const used = n => new RegExp(`(?<![\\p{L}\\p{N}*])${esc(n)}(?![\\p{L}\\p{N}*]| \\()`, 'u').test(app);
const all = await json(API + '/students');
for (const s of all) if (s.name && !want.has(s.name) && used(s.name)) want.set(s.name, { id: s.id });

// download only what is missing; one request at a time to stay polite (API limit 120 / minute)
let added = 0;
const missing = [];
for (const [name, st] of want) {
  const todo = SETS.filter(([, dir]) => !existsSync(`${dir}/${fileOf(name)}.webp`));
  if (!todo.length) continue;
  if (!st.db) { await wait(600); const d = await get(`${API}/students/${st.id}`); st.db = d && (await d.json()).data?.schaleDbId; }
  if (!st.db) { missing.push(`${name} (no SchaleDB id)`); continue; }
  for (const [kind, dir] of todo) {
    const r = await get(`${IMG}/${kind}/${st.db}.webp`);
    const buf = r ? Buffer.from(await r.arrayBuffer()) : null;
    if (!buf || !isWebp(buf)) { missing.push(`${name} (${kind})`); continue; }
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/${fileOf(name)}.webp`, buf);
    added++;
    console.log('Saved', `${dir}/${fileOf(name)}.webp`, Math.round(buf.length / 1024) + ' KB');
    await wait(300);
  }
}

// names the site writes inside quotes that the API does not know (spelled differently, e.g. a costume name): fix by hand
const known = new Set(all.map(s => s.name));
const odd = [...new Set([...app.matchAll(/'([A-Z][A-Za-z*]+(?: \([A-Za-z -]+\))?)'/g)].map(m => m[1]))]
  .filter(n => / \(/.test(n) && !known.has(n) && !SETS.some(([, dir]) => existsSync(`${dir}/${fileOf(n)}.webp`)));

console.log(`Images: ${added} new, ${want.size} students checked`);
if (missing.length) console.log('Not on SchaleDB yet:', missing.join(', '));
if (odd.length) console.log('Name not found in the API (check spelling by hand):', odd.join(', '));
