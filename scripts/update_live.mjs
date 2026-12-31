// ===== Daily data job (run by .github/workflows/live.yml, Node 20+, no packages) =====
// Reads the public API of Joe's Blue Archive Tools (ba.joexyz.online/developers, no key needed) and writes data/live.js:
//   raids   = Global Total Assault (TA) / Grand Assault (GA) seasons that have not ended (predicted from JP by joexyz)
//   jfd     = Global Joint Firing Drill seasons (same roadmap)
//   banners = upcoming Global pick-up banners, students grouped by banner window
// The site loads data/live.js before js/app.js; app.js merges it into its own hand-written SCHED / BAN lists.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const API = 'https://ba.joexyz.online/api/v1';
const DIR = new URL('../data/', import.meta.url);
const OUT = new URL('live.js', DIR);
const OPT = { headers: { 'User-Agent': 'schale-report-live (github.com/d9beee/schale-report)' } };

// GET one endpoint, 3 tries 5 s apart: one network hiccup should not skip a whole day
async function get(path) {
  for (let i = 1; ; i++) {
    const r = await fetch(API + path, OPT).catch(e => ({ ok: false, status: e.message }));
    if (r.ok) return (await r.json()).data;
    if (i === 3) throw new Error(`${path}: ${r.status}`);
    await new Promise(z => setTimeout(z, 5000));
  }
}

// API names -> the short codes app.js uses (TYPE, AR, ROLE). Unknown values are left empty / raw, app.js skips them.
const AMMO = { Explosion: 'E', Pierce: 'P', Mystic: 'M', Sonic: 'S', Chemical: 'C' };
const ARMOR = { LightArmor: 'light', HeavyArmor: 'heavy', Unarmed: 'special', ElasticArmor: 'elastic', CompositeArmor: 'composite' };
const ROLE = { DamageDealer: 'DPS', Supporter: 'Buffer', Healer: 'Healer', Tanker: 'Tank' };
const uniq = a => [...new Set(a.filter(Boolean))];

// Raid / JFD seasons run Tue 02:00 UTC -> Mon 18:59:59 UTC (6d 16h59m59s). Joe's roadmap once
// shipped Geburah ending 14:59 UTC, which showed the wrong end date in VN time; snap a season
// end that lands within 12h of the standard slot back onto it, and say so in the job log.
const SEASON_MS = (6 * 24 + 16) * 3600e3 + 59 * 60e3 + 59e3;
function seasonEnd(s, e, label) {
  const want = Date.parse(s) + SEASON_MS, got = Date.parse(e);
  if (Number.isFinite(want) && Number.isFinite(got) && got !== want && Math.abs(got - want) <= 12 * 3600e3) {
    console.log(`Normalized ${label} end ${e} -> ${new Date(want).toISOString()}`);
    return new Date(want).toISOString();
  }
  return e;
}

// TA / GA seasons still running today or later. TA armor is on the season, GA armor is one per room.
const today = new Date().toISOString().slice(0, 10);
const road = await get(`/roadmap?categories=raid&from=${today}`);
const raids = road
  .filter(x => x.type === 'Raid' || x.type === 'EliminateRaid')
  .map(x => ({
    m: x.type === 'Raid' ? 'TA' : 'GA',
    b: x.raidBoss,
    a: uniq((x.type === 'Raid' ? x.defenseTypes : x.rooms.map(r => r.defenseTypes[0])).map(d => ARMOR[d])),
    s: x.startDate, e: seasonEnd(x.startDate, x.endDate, x.raidBoss),
  }));
// Joint Firing Drill: exercise type, enemy armor, terrain (Street = the site's 'urban')
const TERR = { Indoor: 'indoor', Outdoor: 'outdoor', Street: 'urban' };
const jfd = road
  .filter(x => x.type === 'TimeAttackDungeon')
  .map(x => ({ t: x.timeAttackDungeonType, a: ARMOR[x.defenseTypes[0]] || '', g: TERR[x.terrains[0]] || '', s: x.startDate, e: seasonEnd(x.startDate, x.endDate, x.timeAttackDungeonType) }));

// Banners: one API item per pick-up student; armor and Striker / Special come from each student's own profile
const list = await get('/banners');
const prof = {};
for (const id of uniq(list.flatMap(b => b.pickupStudents.map(p => p.id)))) prof[id] = await get(`/students/${encodeURIComponent(id)}`);
const win = new Map();
for (const b of list) {
  const k = b.startDate + '|' + b.endDate;
  if (!win.has(k)) win.set(k, { s: b.startDate, e: b.endDate, st: [] });
  for (const p of b.pickupStudents) {
    const d = prof[p.id];
    win.get(k).st.push([p.name, AMMO[p.attackType] || '', ARMOR[d.defenseType] || '', d.combatClass === 'Main' ? 'Striker' : 'Special',
      ROLE[p.combatRole] || p.combatRole, p.isFestGlobal ? 'F' : p.isLimitedGlobal ? 'L' : '']);
  }
}
const banners = [...win.values()].sort((p, q) => (p.s < q.s ? -1 : 1));

// pkgA (audit 19): fail closed on a half-broken answer instead of committing it
// over the good file and deploying it. Every array must clear a floor well under
// the real counts (9 raids / 4 JFD / 11 banner windows), every row must carry
// usable dates, and no array may drop by more than half versus the current file.
const badDate = x => !x.s || !x.e || !(Date.parse(x.e) > Date.parse(x.s));
const errs = [];
if (raids.length < 3) errs.push(`raids=${raids.length} < 3`);
if (jfd.length < 1) errs.push(`jfd=${jfd.length} < 1`);
if (banners.length < 3) errs.push(`banners=${banners.length} < 3`);
if (raids.some(x => !x.b || !x.a.length || badDate(x))) errs.push('raid row missing boss/armor/dates');
if (jfd.some(x => !x.t || badDate(x))) errs.push('jfd row missing type/dates');
if (banners.some(x => !x.st.length || x.st.some(st => !st[0]) || badDate(x))) errs.push('banner window empty or bad dates');
const old = await readFile(OUT, 'utf8').catch(() => '');
try {
  const prev = JSON.parse(old.slice(old.indexOf('"d":') + 4, old.lastIndexOf('}')));
  for (const [k, v] of [['raids', raids], ['jfd', jfd], ['banners', banners]])
    if (prev[k]?.length && v.length * 2 < prev[k].length)
      errs.push(`${k} dropped ${prev[k].length} -> ${v.length}`);
} catch { /* no readable previous file: the floors above still apply */ }
if (errs.length) throw new Error('update_live guard: ' + errs.join('; ') + ' — refusing to write data/live.js');

// Rewrite only when the data changed, so the repo gets a commit only on real updates
const d = JSON.stringify({ raids, jfd, banners });
if (old.includes(d)) { console.log('No change'); process.exit(0); }
await mkdir(DIR, { recursive: true });
await writeFile(OUT, '// Auto-generated by scripts/update_live.mjs (GitHub Actions). Do not edit by hand.\n'
  + `window.LIVE={"updated":"${new Date().toISOString()}","src":"ba.joexyz.online","d":${d}};\n`);
console.log(`Wrote ${raids.length} raids, ${jfd.length} JFD, ${banners.length} banner windows`);
