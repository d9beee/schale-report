#!/usr/bin/env python3
"""Extract Schale Report data from a Pyroxene Planner 3.0 sheet export (.xlsx).

Usage: python3 extract_pyro.py <input.xlsx> <output.js> [--date YYYY-MM-DD] [--start YYYY-MM-DD]

Reads cached values only (openpyxl data_only). Output: data/pyro.js with window.PYRO.
Re-run every ~2 weeks with a fresh export of the sheet.
"""
import argparse, datetime, json, re, sys
import openpyxl

SRC_URL = 'https://docs.google.com/spreadsheets/d/1KZOPcoxPEP8opxs54x4dZn2ecifJZ2_d3kqvVgbSHvQ'
EV_KEYS = ['story', 'quest', 'chal', 'ach', 'shop', 'mile', 'mini', 'eli']  # Event cols F..M


def iso(v):
    return v.strftime('%Y-%m-%d') if isinstance(v, datetime.datetime) else None


def num(v):
    return int(round(v)) if isinstance(v, (int, float)) else 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('xlsx')
    ap.add_argument('out')
    ap.add_argument('--date', default=datetime.date.today().isoformat(), help='export date stamped into the file')
    ap.add_argument('--start', default=None, help='first week (Start date) to include; default: week containing today')
    a = ap.parse_args()

    wb = openpyxl.load_workbook(a.xlsx, data_only=True)

    # --- weeks: 'Pyroxene Planner', data from row 4 while col B is a datetime ---
    ws = wb['Pyroxene Planner']
    rows, r = [], 4
    while isinstance(ws.cell(r, 2).value, datetime.datetime):
        rows.append(r)
        r += 1
    # Sheet year typo guard (22/12/2026): rows after 2027-03-30 say 2026-04-06
    # onwards. When a week starts exactly one year before the previous week
    # ends (same month/day), the intended year is the previous week's year.
    # Normalize BEFORE filtering, else the typo rows get filtered out and the
    # tail weeks overlap the head weeks.
    dates, prev_end = {}, None
    for x in rows:
        s, e = ws.cell(x, 2).value, ws.cell(x, 3).value
        if prev_end and s.date() < prev_end:
            try:
                s2 = s.replace(year=s.year + 1); e2 = e.replace(year=e.year + 1)
            except ValueError:
                s2 = e2 = None
            if s2 and s2.date() == prev_end:
                s, e = s2, e2
        dates[x] = (s, e); prev_end = e.date()
    if a.start:
        start = datetime.date.fromisoformat(a.start)
        rows = [x for x in rows if dates[x][0].date() >= start]
    else:
        today = datetime.date.today()
        rows = [x for x in rows if dates[x][1].date() > today]  # current week first
    fixed = [(x, dates[x][0], dates[x][1]) for x in rows[:40]]
    weeks = [{
        's': iso(s), 'e': iso(e),
        'b': ws.cell(x, 13).value or None, 'r': ws.cell(x, 16).value or None,
        'inc': num(ws.cell(x, 28).value), 'cum': num(ws.cell(x, 23).value),
    } for x, s, e in fixed]
    # pkgA (audit 06): the sheet's cum is anchored before the first exported week
    # (income already received), so rebase it to start from this week's income;
    # otherwise the page adds already-received Pyroxene on top of today's balance.
    if weeks:
        anchor = weeks[0]['cum'] - weeks[0]['inc']
        for w in weeks:
            w['cum'] -= anchor

    # --- events: 'Event', rows 5+ while col B non-empty; col D skipped (#REF! in source) ---
    ev = wb['Event']
    events, r = [], 5
    while ev.cell(r, 2).value:
        tot = num(ev.cell(r, 5).value)
        if tot > 0:
            e = {'n': str(ev.cell(r, 2).value), 'tot': tot}
            for i, k in enumerate(EV_KEYS):
                e[k] = num(ev.cell(r, 6 + i).value)
            events.append(e)
        r += 1
    events = events[:24]

    # --- notices: 'Notice', amount from col E like 'Pyroxene x600' (space after x also occurs) ---
    nt = wb['Notice']
    found = []
    for r in range(2, nt.max_row + 1):
        d, txt = nt.cell(r, 3).value, nt.cell(r, 5).value
        if not isinstance(d, datetime.datetime) or not isinstance(txt, str):
            continue
        m = re.search(r'Pyroxene x\s*([\d,]+)', txt)
        if m:
            found.append({'t': str(nt.cell(r, 2).value or ''), 'd': iso(d),
                          'l': nt.cell(r, 4).value or None,
                          'pyro': int(m.group(1).replace(',', ''))})
    found.sort(key=lambda x: x['d'], reverse=True)
    notices = found[:10]

    # pkgA (audit 19): fail closed on a half-broken source instead of committing
    # it over the good file. Floors sit well under the real counts (40 weeks,
    # 24 events) so a normal week never trips them.
    errs = []
    if len(weeks) < 20:
        errs.append(f'weeks={len(weeks)} < 20')
    if len(events) < 10:
        errs.append(f'events={len(events)} < 10')
    if sum(1 for w in weeks if w['b']) < 5:
        errs.append('banner weeks < 5')
    for i, w in enumerate(weeks):
        if not w['s'] or not w['e'] or w['e'] <= w['s']:
            errs.append(f"week {i} bad dates {w['s']}->{w['e']}")
        if w['inc'] < 0 or w['cum'] < 0:
            errs.append(f"week {i} negative inc/cum")
        if i and w['s'] <= weeks[i - 1]['s']:
            errs.append(f"week {i} start not increasing")
        if i and w['cum'] - weeks[i - 1]['cum'] != w['inc']:
            errs.append(f"week {i} cum step != inc")
    if weeks and weeks[0]['cum'] != weeks[0]['inc']:
        errs.append('first week cum != inc (rebase broken)')
    if errs:
        sys.exit('extract_pyro guard: ' + '; '.join(errs) + ' — refusing to write ' + a.out)

    data = {'u': a.date, 'weeks': weeks, 'events': events, 'notices': notices}
    with open(a.out, 'w', encoding='utf-8') as f:
        f.write('/* generated from Pyroxene Planner 3.0 sheet - do not edit by hand */\n')
        f.write(f'/* source: {SRC_URL} - export {a.date} */\n')
        f.write('window.PYRO=' + json.dumps(data, ensure_ascii=False) + ';\n')
    print(f'weeks={len(weeks)} events={len(events)} notices={len(notices)} -> {a.out}')


if __name__ == '__main__':
    sys.exit(main())
