#!/usr/bin/env python3
"""Watch Tactical Challenge (PvP) seasons and alert when action is needed.

PvP meta has no machine-readable feed (defense teams are not public), so this
watcher automates the trigger, not the writing: it reads the season table on
bluearchive.wiki (JP + Global start dates) and reports when
  - a new JP season appears          -> prepare the next-season preview
  - the next Global season gets a date -> start drafting the switch
  - a Global season actually starts   -> switch the PvP section content
State lives in data/pvp-watch.json; each alert fires once. The workflow turns
the printed ALERT lines into GitHub issues with a checklist and source links.

Usage: python3 scripts/watch_pvp.py [repo_root]
Prints zero or more lines:  ALERT <key> <title>
Exit code 0 even when the wiki is unreachable (state untouched, retry next run).
"""
import json
import os
import re
import sys
import urllib.request
from datetime import date

API_PATHS = ["/w/api.php", "/api.php"]  # WikiTide serves the API under /w/
API_QS = "?action=parse&page=Arena&redirects=1&prop=wikitext&format=json&formatversion=2"
UA = "SchaleReport-PvPWatch/1.0 (+https://github.com/d9beee/schale-report)"


def fetch_seasons():
    last_err = None
    for path in API_PATHS:
        try:
            req = urllib.request.Request(
                "https://bluearchive.wiki" + path + API_QS,
                headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                wikitext = json.load(r)["parse"]["wikitext"]
            break
        except Exception as e:
            last_err = e
    else:
        raise last_err
    # Season rows in wikitext, one cell per line, rows split by "|-":
    #   |12 / |{{Icon|Indoors|size=24}} / |2026/11/11 / | (GL date, may be
    #   empty) / |Noble Hallway / |HP of all units ... (gimmick, optional)
    def clean(c):
        c = re.sub(r"\[\[[^]|]*\|([^]]*)\]\]", r"\1", c)
        c = re.sub(r"\[\[([^]]*)\]\]", r"\1", c)
        c = re.sub(r"<[^>]+>", " ", c)
        return re.sub(r"\s+", " ", c).strip()
    seasons = []
    for row in re.split(r"^\|-.*$", wikitext, flags=re.M):
        cells = []
        for line in row.splitlines():
            line = line.strip()
            if line.startswith("|") and not line.startswith(("|}", "|+", "|!")):
                cells += [c.strip() for c in line[1:].split("||")]
        if len(cells) < 5 or not re.fullmatch(r"\d{1,2}", cells[0]):
            continue
        icon = re.search(r"\{\{Icon\|(\w+)", cells[1])
        if not icon:
            continue
        jp, gl = clean(cells[2]), clean(cells[3])
        seasons.append({
            "n": int(cells[0]),
            "terrain": icon.group(1),
            "jp": jp if re.fullmatch(r"\d{4}/\d{2}/\d{2}", jp) else "",
            "gl": gl if re.fullmatch(r"\d{4}/\d{2}/\d{2}", gl) else "",
            "bgm": clean(cells[4]),
            "gimmick": clean(cells[5]) if len(cells) > 5 else "",
        })
    return seasons


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else "."
    state_path = os.path.join(root, "data", "pvp-watch.json")
    try:
        with open(state_path, encoding="utf-8") as f:
            state = json.load(f)
    except (OSError, ValueError):
        state = {}
    alerted = set(state.get("alerted", []))

    try:
        seasons = fetch_seasons()
    except Exception as e:  # wiki down / layout changed: keep state, retry next run
        print(f"watch_pvp: fetch failed ({e}); state unchanged", file=sys.stderr)
        return 0
    if not seasons:
        print("watch_pvp: no season rows parsed; state unchanged", file=sys.stderr)
        return 0

    today = date.today().isoformat()
    jp_latest = max(seasons, key=lambda s: s["n"])
    gl_started = [s for s in seasons if s["gl"] and s["gl"].replace("/", "-") <= today]
    gl_current = max(gl_started, key=lambda s: s["n"]) if gl_started else None
    gl_next = min((s for s in seasons if s["n"] > (gl_current["n"] if gl_current else 0)),
                  key=lambda s: s["n"], default=None)

    alerts = []
    def alert(key, title):
        if key not in alerted:
            alerts.append((key, title))
            alerted.add(key)

    # First run only seeds the state; do not alert for history.
    if state:
        if jp_latest["n"] > state.get("jpLatest", 0):
            alert(f"jp{jp_latest['n']}",
                  f"PvP: JP đã sang Season {jp_latest['n']} — chuẩn bị mục xem trước mùa tới")
        if gl_next and gl_next["gl"] and not state.get("glNextDate"):
            alert(f"gl{gl_next['n']}announced",
                  f"PvP: Global Season {gl_next['n']} mở ngày {gl_next['gl']} — bắt đầu soạn nội dung chuyển mùa")
        if gl_current and gl_current["n"] > state.get("glCurrent", 0):
            alert(f"gl{gl_current['n']}started",
                  f"PvP: Global đã sang Season {gl_current['n']} — chuyển nội dung mục PvP ngay")

    new_state = {
        "jpLatest": jp_latest["n"],
        "glCurrent": gl_current["n"] if gl_current else 0,
        "glNext": gl_next["n"] if gl_next else None,
        "glNextDate": gl_next["gl"] if gl_next else "",
        "seasons": seasons,
        "alerted": sorted(alerted),
        "checked": today,
    }
    # "checked" alone must not cause a commit every week.
    old_cmp = {k: v for k, v in state.items() if k != "checked"}
    new_cmp = {k: v for k, v in new_state.items() if k != "checked"}
    if old_cmp != new_cmp:
        os.makedirs(os.path.dirname(state_path), exist_ok=True)
        with open(state_path, "w", encoding="utf-8") as f:
            json.dump(new_state, f, ensure_ascii=False, indent=1)
            f.write("\n")
        print("watch_pvp: state updated", file=sys.stderr)
    for key, title in alerts:
        print(f"ALERT {key} {title}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
