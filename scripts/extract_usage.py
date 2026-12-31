#!/usr/bin/env python3
"""Build data/usage.js from the YuzuTrends plain-text feeds (raid usage by Plana Stats).

For every student the feed carries a "Raid Usage" section: one line per recent
JP Total Assault (R*) / Grand Assault (E*) season instance with the share of
sampled top-ranked players fielding the student as their own / as a borrow.

Output (window.USAGE):
  u    build date (YYYY-MM-DD)
  st   {siteName: [score, rank, [[label, own, bor], ...] sorted by own+bor desc]}
       score = sum over instances of min(own+bor, 100)/100 ("equivalent assaults")
  bs   {boss: {t:'R'|'E', d:'YYYY-MM-DD', arms:{armKey: [[name, own, bor], ...]}}}
       latest TA instance and latest GA season (all armor variants) per boss;
       armKey 'all' merges variants by max total. Only rows >= 1% are kept.

Feed Id -> site name mapping comes from Icons/weapons/weapons.csv (SchaleDB Id
-> the name this site uses); students missing there fall back to the feed name.
Stdlib only. Usage: python3 scripts/extract_usage.py [repo_root]
"""
import csv, json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
BASE = 'https://yuzutrends.app/txt/en'
UA = {'User-Agent': 'schale-report-usage/1.0 (+https://github.com/d9beee/schale-report)'}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')

id2site = {}
with open(ROOT / 'Icons/weapons/weapons.csv', encoding='utf-8-sig', newline='') as f:
    for row in csv.DictReader(f):
        id2site[row['Id']] = row['Student']
# the Armed Hoshino dealer form shares the base name on the site; keep CSV as-is.

idx = get(BASE + '/students.txt')
ids = [m.group(1) for line in idx.splitlines() if (m := re.match(r'\s*(\d{5})\b', line))]
print(f'index: {len(ids)} students', file=sys.stderr)

ROW = re.compile(r'^JP\s+([RE])(\d+)\s+(.+?):\s+own\s+([\d.]+)%,\s+borrowed\s+([\d.]+)%', re.M)
NAME = re.compile(r'^#\s+(.+?)\s+\(\d+\)', re.M)
# armor labels are display text: site language is armor by colour (DESIGN §2,
# Sensei 21/12/2026) — Light=giáp đỏ, Heavy=giáp vàng, Special=giáp xanh,
# Elastic=giáp tím, Composite=giáp xanh ngọc. Keys stay internal.
ARMOR = {'Unarmed': ('base', 'giáp gốc'), 'LightArmor': ('light', 'giáp đỏ'),
         'HeavyArmor': ('heavy', 'giáp vàng'), 'SpecialArmor': ('special', 'giáp xanh'),
         'ElasticArmor': ('elastic', 'giáp tím'), 'CompositeArmor': ('composite', 'giáp xanh ngọc')}
# feed boss spellings -> the names this site (and the game) uses
BOSSDISP = {'Perorozilla': 'Perorodzilla', 'Shiro&Kuro': 'Shiro & Kuro', 'HOD': 'Hod',
            'Gebura': 'Geburah', 'Drumbarka': 'Drum Crab'}

def parse_desc(desc):
    """'Goz Unarmed (Indoor) 2026-11-18' -> (boss, armKey, armLabel, date)"""
    m = re.match(r'(.+?)\s+(\d{4}-\d{2}-\d{2})$', desc)
    body, dt = m.group(1), m.group(2)
    body = re.sub(r'\s*\([^)]*\)\s*$', '', body)  # terrain
    arm = ('ta', '')
    for a, v in ARMOR.items():
        if body.endswith(' ' + a):
            body = body[: -len(a)].strip()
            arm = v
            break
    return BOSSDISP.get(body, body), arm[0], arm[1], dt

def one(sid):
    txt = get(f'{BASE}/students/{sid}.txt')
    nm = NAME.search(txt)
    feed_name = nm.group(1) if nm else sid
    rows = []
    sec = txt.split('## Raid Usage', 1)
    if len(sec) > 1:
        for m in ROW.finditer(sec[1]):
            boss, ak, al, dt = parse_desc(m.group(3).strip())
            rows.append({'t': m.group(1), 'sn': int(m.group(2)), 'boss': boss,
                         'ak': ak, 'al': al, 'd': dt,
                         'own': float(m.group(4)), 'bor': float(m.group(5))})
    return sid, feed_name, rows

raw = {}
with ThreadPoolExecutor(max_workers=16) as ex:
    for sid, feed_name, rows in ex.map(one, ids):
        raw[sid] = (feed_name, rows)

st = {}          # site name -> {'score': float, 'rows': {label: (own, bor)}}
bosses = {}      # boss -> {'R': instance, 'E': {season: {armKey: {...}}}}
unmapped = []
for sid, (feed_name, rows) in raw.items():
    name = id2site.get(sid)
    if not name:
        name = feed_name
        unmapped.append((sid, feed_name))
    e = st.setdefault(name, {'score': 0.0, 'rows': {}})
    for r in rows:
        tot = r['own'] + r['bor']
        e['score'] += min(tot, 100.0) / 100.0
        label = r['boss'] if r['t'] == 'R' else f"{r['boss']} · {r['al']}"
        if tot > e['rows'].get(label, (0, 0))[0] + e['rows'].get(label, (0, 0))[1]:
            e['rows'][label] = (r['own'], r['bor'])
        b = bosses.setdefault(r['boss'], {})
        if r['t'] == 'R':
            cur = b.get('R')
            if not cur or r['d'] > cur['d']:
                b['R'] = {'d': r['d'], 'rows': {}}
            if b['R']['d'] == r['d'] and tot >= 1.0:
                b['R']['rows'][name] = (r['own'], r['bor'])
        else:
            es = b.setdefault('E', {})
            cur = es.get(r['sn'])
            if cur is None:
                cur = es[r['sn']] = {'d': r['d'], 'arms': {}}
            if tot >= 1.0:
                cur['arms'].setdefault(r['ak'], {})[name] = (r['own'], r['bor'])

ranked = sorted(st.items(), key=lambda kv: -kv[1]['score'])
out_st = {}
for i, (name, e) in enumerate(ranked, 1):
    rows = sorted(([l, o, b] for l, (o, b) in e['rows'].items()), key=lambda x: -(x[1] + x[2]))
    out_st[name] = [round(e['score'], 2), i, rows]

out_bs = {}
for boss, b in bosses.items():
    ent = None
    if 'E' in b:  # Grand Assault preferred: it is the fresher, armor-split format
        sn = max(b['E'])
        src = b['E'][sn]
        arms = {}
        merged = {}
        for ak, rows in src['arms'].items():
            arms[ak] = sorted(([n, o, bb] for n, (o, bb) in rows.items()), key=lambda x: -(x[1] + x[2]))
            for n, (o, bb) in rows.items():
                if n not in merged or o + bb > merged[n][1] + merged[n][2]:
                    merged[n] = [n, o, bb]
        arms['all'] = sorted(merged.values(), key=lambda x: -(x[1] + x[2]))
        ent = {'t': 'E', 'd': src['d'], 'arms': arms}
    elif 'R' in b:
        rows = sorted(([n, o, bb] for n, (o, bb) in b['R']['rows'].items()), key=lambda x: -(x[1] + x[2]))
        ent = {'t': 'R', 'd': b['R']['d'], 'arms': {'all': rows}}
    if ent and ent['arms'].get('all'):
        out_bs[boss] = ent

# pkgA (audit 19): fail closed on a half-broken feed instead of committing an
# empty usage file over the good one. Floors sit well under the real counts
# (~285 students, 10 bosses) so a normal week never trips them.
_with_rows = sum(1 for v in out_st.values() if v[2])
if len(ids) < 200 or len(out_st) < 200 or len(out_bs) < 8 or _with_rows < 100:
    sys.exit(f'extract_usage guard: ids={len(ids)} students={len(out_st)} '
             f'bosses={len(out_bs)} with_rows={_with_rows} — refusing to write usage.js')

usage = {'u': date.today().isoformat(), 'st': out_st, 'bs': out_bs}
out = ROOT / 'data/usage.js'
out.write_text('window.USAGE=' + json.dumps(usage, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
scores = sorted((v[0] for v in out_st.values()), reverse=True)
def pct(p): return scores[min(len(scores) - 1, int(len(scores) * p))] if scores else 0
print(f'students: {len(out_st)}  bosses: {len(out_bs)}  unmapped(no CSV): {unmapped}', file=sys.stderr)
print(f'score dist: top={scores[0]:.2f} p10={pct(.10):.2f} p25={pct(.25):.2f} p50={pct(.50):.2f} p75={pct(.75):.2f}', file=sys.stderr)
print('bosses:', ', '.join(sorted(out_bs)), file=sys.stderr)
print(f'wrote {out} ({out.stat().st_size} bytes)', file=sys.stderr)
