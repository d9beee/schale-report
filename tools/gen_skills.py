#!/usr/bin/env python3
# Generate data/skills.js (student skill details for the profile popup) from
# SchaleDB. Vietnamese descriptions come from tools/skill-desc-vi.json and
# term tooltips from tools/skill-terms-vi.json; untranslated skills keep the
# English source text with vi=0 so the UI must not publish them as-is.
# Usage: python tools/gen_skills.py [--cache DIR] [--check]
import argparse, json, os, re, sys, urllib.request
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://schaledb.com/data/en/"
FILES = ["students.min.json", "summons.min.json", "localization.min.json"]
SKILL_KEYS = [("Ex", "ex"), ("Public", "basic"), ("GearPublic", "gear"),
              ("Passive", "es"), ("WeaponPassive", "esplus"),
              ("ExtraPassive", "sub")]
# Second EX form some students switch to; SchaleDB JSON only carries the
# first form, so these are verified by hand (ski2, 18/12/2026):
# Kokoro "Back to Surface!" per Wikiru (cost 2, same 36.4->69.2% series as
# EX1, 15s, removes the EX1 buff, leaves the submerged state).
# Rana "1-byte Burst" per SchaleDB student page + Fandom (cost 5, 8 bouncing
# hits, repeat hits on the same enemy deal 90% less, Puppy's stats).
MANUAL_EX2 = {
    "Kokoro": {"Name": "Back to Surface!", "Cost": [2, 2, 2, 2, 2],
               "Parameters": [["36.4%", "41.9%", "52.8%", "58.3%", "69.2%"]],
               "Desc": "Increases one ally except self's "
                       "<b:EnhanceBasicsDamageRate> by <?1> for 15s. "
                       "Removes the effect of \"Dive, Start!\" if present. "
                       "Kokoro leaves the submerged state."},
    "Rana": {"Name": "1-byte Burst", "Cost": [5, 5, 5, 5, 5], "Range": 1500,
             "Parameters": [["161%", "210%", "307%", "356%", "453%"]],
             "Desc": "Deals <?1> damage 8 times, bouncing between up to 8 "
                     "enemies. Repeat hits on the same enemy deal 90% less "
                     "damage. (Calculated using Puppy's stats.)"},
}


def load_json(name, cache):
    if cache:
        with open(os.path.join(cache, name), encoding="utf-8") as f:
            return json.load(f)
    with urllib.request.urlopen(BASE + name, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def site_names():
    """Student keys from the tier arrays in js/app.js (282 names)."""
    app = open(os.path.join(ROOT, "js", "app.js"), encoding="utf-8").read()
    names = []
    for tier in ("SSP", "SS", "S", "A", "BC"):
        m = re.search(r"const " + tier + r"=\[(.*?)\];", app, re.S)
        body = m.group(1)
        names += re.findall(r"\['([^']+)',", body)
        for pipe in re.findall(r"'([^']*\|[^']*)'", body):
            names += [n for n in pipe.split("|") if n]
    # BC also spreads RNEW (JP students not yet tiered by Game8).
    m = re.search(r"const RNEW=new Set\((.*?)\)\.split", app, re.S)
    if m:
        for pipe in re.findall(r"'([^']*\|[^']*)'", m.group(1)):
            names += [n for n in pipe.split("|") if n]
    return names


def conv_desc(desc):
    # <b:ATK> -> [[b:ATK]] so the UI can attach icon + tooltip per term.
    return re.sub(r"<([bdcs]):([^>]+)>", r"[[\1:\2]]", desc or "")


def skill_obj(sk, vi_desc, param_limit=None):
    params = sk.get("Parameters", [])
    if param_limit:
        params = [row[:param_limit] for row in params]
    o = {"n": sk.get("Name", ""), "d": vi_desc or conv_desc(sk.get("Desc", "")),
         "vi": 1 if vi_desc else 0, "p": params}
    if sk.get("Cost"):
        o["cost"] = sk["Cost"]
    if sk.get("Range"):
        o["range"] = sk["Range"]
    if sk.get("Duration"):
        o["dur"] = sk["Duration"]  # cast duration, frames
    if sk.get("Radius"):
        o["radius"] = sk["Radius"]
    if sk.get("Icon"):
        o["icon"] = sk["Icon"] + ".webp"
    o["max"] = len(o["p"][0]) if o["p"] else len(o.get("cost", []))
    return o


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", help="read SchaleDB JSON from this folder")
    ap.add_argument("--check", action="store_true",
                    help="validate icons/placeholders/counts, exit 1 on error")
    args = ap.parse_args()

    students = load_json(FILES[0], args.cache)
    summons = load_json(FILES[1], args.cache)
    load_json(FILES[2], args.cache)  # fetched for term work; not embedded
    by_name = {}
    for rec in students.values():
        by_name.setdefault(rec["Name"], []).append(rec)
    summon_by_id = {s["Id"]: s for s in summons}

    desc_vi = json.load(open(os.path.join(ROOT, "tools", "skill-desc-vi.json"),
                             encoding="utf-8"))
    templates, seed = desc_vi.get("templates", {}), desc_vi.get("students", {})
    terms_path = os.path.join(ROOT, "tools", "skill-terms-vi.json")
    terms = (json.load(open(terms_path, encoding="utf-8"))
             if os.path.exists(terms_path) else {})

    names = site_names()
    out, errors, stats = {}, [], {"vi": 0, "en": 0, "icons": set()}

    def add_student(key, rec, jp_only=False):
        entry = {"id": rec["Id"]}
        if jp_only:
            entry["jpOnly"] = 1
        seed_s = seed.get(key, {})
        normal = rec["Skills"].get("Normal")
        if normal:
            eff = (normal.get("Effects") or [{}])[0]
            entry["normal"] = {
                "hits": eff.get("Hits", []), "scale": eff.get("Scale", []),
                "ammo": rec.get("AmmoCount"), "range": rec.get("Range"),
                "d": seed_s.get("normal"), "vi": 1 if seed_s.get("normal") else 0}
        else:
            entry["normal"] = None
        for src_key, key2 in SKILL_KEYS:
            sk = rec["Skills"].get(src_key)
            if not sk:
                continue
            vi = seed_s.get(key2) or templates.get(sk.get("Desc", ""))
            entry[key2] = skill_obj(sk, vi)
            stats["vi" if vi else "en"] += 1
            if entry[key2].get("icon"):
                stats["icons"].add(entry[key2]["icon"])
        if key in MANUAL_EX2:
            vi = seed_s.get("ex2")
            entry["ex2"] = skill_obj(MANUAL_EX2[key], vi)
            if entry.get("ex", {}).get("icon"):
                entry["ex2"]["icon"] = entry["ex"]["icon"]
            stats["vi" if vi else "en"] += 1
        if rec.get("Summons"):
            entry["summons"] = []
            for sref in rec["Summons"]:
                sid = sref["Id"] if isinstance(sref, dict) else sref
                sm = summon_by_id.get(sid)
                if not sm:
                    errors.append(f"{key}: summon {sid} missing in summons data")
                    continue
                skills = []
                for sk in sm["Skills"]:
                    if sk.get("Type") == "Normal":
                        continue
                    vi = (seed_s.get("summon") or {}).get(sm["Name"])
                    # Summon skills scale with the summoner's EX level
                    # (Lv1-5), not Basic: only the first 5 values apply
                    # (Wikiru Iroha; Toramaru max 377%, not 531%).
                    o = skill_obj(sk, vi, param_limit=5)
                    o["type"] = sk.get("Type", "")
                    o["lvlBy"] = "ex"
                    o["max"] = 5  # even when the skill has no parameters
                    skills.append(o)
                    stats["vi" if vi else "en"] += 1
                    if o.get("icon"):
                        stats["icons"].add(o["icon"])
                entry["summons"].append(
                    {"id": sid, "name": sm["Name"],
                     "src": sref.get("SourceSkill", "") if isinstance(sref, dict) else "",
                     "skills": skills})
        out[key] = entry

    for name in names:
        recs = by_name.get(name)
        if not recs:
            errors.append(f"{name}: not found in SchaleDB")
            continue
        if name == "Hoshino (Armed)" and len(recs) == 2:
            tank = next(r for r in recs if r["Id"] == 10098)
            dealer = next(r for r in recs if r["Id"] == 10099)
            add_student("Hoshino (Armed) · Tank", tank)
            add_student("Hoshino (Armed) · Dealer", dealer)
            add_student(name, dealer)  # base key = Dealer record
        else:
            add_student(name, recs[0])
    # JP-only students not on the site list yet (e.g. Shimiko (Magical)):
    # keep their data ready, flagged jpOnly, so a future banner needs no regen.
    for name, recs in by_name.items():
        if name not in names:
            add_student(name, recs[0], jp_only=True)

    data = {"src": "SchaleDB (schaledb.com)", "date": str(date.today()),
            "students": out, "terms": terms}
    path = os.path.join(ROOT, "data", "skills.js")
    with open(path, "w", encoding="utf-8") as f:
        f.write("// Student skill details, generated by tools/gen_skills.py "
                "from SchaleDB data.\n// Do not edit by hand; edit "
                "tools/skill-desc-vi.json / tools/skill-terms-vi.json and "
                "rerun the script.\n")
        f.write("window.SKILL_DATA=")
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    total = stats["vi"] + stats["en"]
    print(f"students: {len(out)} keys ({len(names)} site names, "
          f"Hoshino 2 forms, JP-only flagged)")
    print(f"skill descriptions: {total}, Vietnamese {stats['vi']} "
          f"({stats['vi'] * 100 // total}%), untranslated {stats['en']}")
    print(f"skill icons referenced: {len(stats['icons'])} unique")
    print(f"terms: {len(terms)}")
    print(f"wrote {path} ({os.path.getsize(path)} bytes)")

    if args.check:
        icon_dir = os.path.join(ROOT, "Icons", "skill")
        for icon in sorted(stats["icons"]):
            p = os.path.join(icon_dir, icon)
            if not (os.path.exists(p) and os.path.getsize(p) > 500):
                errors.append(f"icon missing/small: {icon}")
        for key, e in out.items():
            for k in ("ex", "ex2", "basic", "gear", "es", "esplus", "sub"):
                if k not in e:
                    if k not in ("gear", "ex2"):
                        errors.append(f"{key}: missing {k}")
                    continue
                sk = e[k]
                need = max([int(x) for x in re.findall(r"<\?(\d+)>", sk["d"])]
                           or [0])
                if need > len(sk["p"]):
                    errors.append(f"{key}.{k}: placeholder <?{need}> but "
                                  f"{len(sk['p'])} parameter rows")
                for row in sk["p"]:
                    if len(row) != sk["max"]:
                        errors.append(f"{key}.{k}: parameter row length "
                                      f"{len(row)} != max {sk['max']}")
            for sm in e.get("summons", []):
                for sk in sm["skills"]:
                    if sk["max"] != 5 or sk.get("lvlBy") != "ex":
                        errors.append(f"{key} summon {sm['name']}: "
                                      f"max {sk['max']} lvlBy "
                                      f"{sk.get('lvlBy')} != 5/ex")
                    for row in sk["p"]:
                        if len(row) != 5:
                            errors.append(f"{key} summon {sm['name']}: "
                                          f"parameter row length {len(row)}")
        aru = out["Aru (Dress)"]["ex"]["p"][0][-1]
        if aru != "83.4%":
            errors.append(f"Aru (Dress) EX max {aru} != 83.4%")
        if out["Iroha"]["ex"]["cost"] != [8, 8, 7, 7, 6]:
            errors.append(f"Iroha EX cost {out['Iroha']['ex']['cost']}")
        tora = out["Iroha"]["summons"][0]["skills"][0]["p"][0]
        if tora != ["279%", "293%", "307%", "363%", "377%"]:
            errors.append(f"Toramaru params {tora} != 279..377%")
        kok = out["Kokoro"].get("ex2", {})
        if kok.get("cost") != [2, 2, 2, 2, 2] or \
                kok.get("p") != [["36.4%", "41.9%", "52.8%", "58.3%", "69.2%"]]:
            errors.append(f"Kokoro ex2 {kok.get('cost')} {kok.get('p')}")
        rana = out["Rana"].get("ex2", {})
        if rana.get("cost") != [5, 5, 5, 5, 5] or \
                rana.get("p") != [["161%", "210%", "307%", "356%", "453%"]]:
            errors.append(f"Rana ex2 {rana.get('cost')} {rana.get('p')}")
        for e in errors:
            print("ERROR:", e)
        print("check:", "FAIL" if errors else "OK")
        return 1 if errors else 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
