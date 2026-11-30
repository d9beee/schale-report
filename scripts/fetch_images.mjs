// ===== Download missing student images for upcoming Global banners (Node 18+, no packages) =====
// Names come from ba.joexyz.online /banners (same names the site adds to the banner list).
// Images come from SchaleDB by schaleDbId:
//   collection art -> Avatar_Collection/<File>.webp   (site: avImg)
//   full portrait  -> Portrait_Full/<File>.webp       (site: porImg)
// Existing files are never overwritten, so hand-picked images stay as they are.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const API = 'https://ba.joexyz.online/api/v1';
const IMG = 'https://schaledb.com/images/student';
const SETS = [['collection', 'Avatar_Collection'], ['portrait', 'Portrait_Full']];

// same rule as avFile() in js/app.js: "Shiroko (Swimsuit)" -> "Shiroko_Swimsuit"
const fileOf = n => n.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const wait = ms => new Promise(r => setTimeout(r, ms));

// fetch with 3 tries, 5 s apart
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

// a real WebP starts with "RIFF....WEBP"; refuse anything else (error pages, HTML)
const isWebp = b => b.length > 1000 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP';

// unique students from every banner the API knows about
const res = await get(API + '/banners');
if (!res) throw new Error('banners endpoint missing');
const list = (await res.json()).data || [];
const stu = new Map();
list.forEach(b => (b.pickupStudents || []).forEach(s => { if (s.name && s.schaleDbId) stu.set(s.name, s.schaleDbId); }));

// download only what is missing; one image at a time to stay polite
let added = 0, missing = [];
for (const [name, id] of stu) {
  for (const [kind, dir] of SETS) {
    const out = `${dir}/${fileOf(name)}.webp`;
    if (existsSync(out)) continue;
    const r = await get(`${IMG}/${kind}/${id}.webp`);
    const buf = r ? Buffer.from(await r.arrayBuffer()) : null;
    if (!buf || !isWebp(buf)) { missing.push(`${name} (${kind})`); continue; }
    mkdirSync(dir, { recursive: true });
    writeFileSync(out, buf);
    added++;
    console.log('Saved', out, Math.round(buf.length / 1024) + ' KB');
    await wait(300);
  }
}

console.log(`Images: ${added} new, ${stu.size} banner students checked`);
if (missing.length) console.log('Not on SchaleDB yet:', missing.join(', '));
