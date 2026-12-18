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
# Second skill forms (EX/Basic a student switches to mid-battle) live in
# each skill's ExtraSkills list in SchaleDB JSON (ski3, 18/12/2026; ski2
# hand-declared Kokoro/Rana before this field was noticed). They are
# emitted as the parent skill's "x" list; translations sit in
# skill-desc-vi.json under "<key>x" (exx/basicx/gearx), same order.


def load_json(name, cache):
    if cache:
        with open(os.path.join(cache, name), encoding="utf-8") as f:
            return json.load(f)
    # schaledb.com returns 403 without a browser User-Agent.
    req = urllib.request.Request(BASE + name, headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                      "AppleWebKit/537.36 Chrome/120 Safari/537.36"})
    with urllib.request.urlopen(req, timeout=60) as r:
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


def skill_obj(sk, vi_desc, param_limit=None, extra_vi=None):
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
    extra = sk.get("ExtraSkills") or []
    if extra:
        # Second forms the skill switches to (Toki Abi-Eshuh lasers,
        # Kisaki/Ibuki/Neru EX2, Hina (Dress) notes...). Some carry a
        # 10-value parameter row and no cost (aura while summoned);
        # "max" then follows the row length, UI decides the slider.
        o["x"] = [skill_obj(xs, (extra_vi or [None] * len(extra))[i]
                            if i < len(extra_vi or []) else None)
                  for i, xs in enumerate(extra)]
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
            entry[key2] = skill_obj(sk, vi, extra_vi=seed_s.get(key2 + "x"))
            stats["vi" if vi else "en"] += 1
            if entry[key2].get("icon"):
                stats["icons"].add(entry[key2]["icon"])
            for xs in entry[key2].get("x", []):
                stats["vi" if xs["vi"] else "en"] += 1
                if xs.get("icon"):
                    stats["icons"].add(xs["icon"])
        if rec.get("Summons"):
            entry["summons"] = []
            for sref in rec["Summons"]:
                sid = sref["Id"] if isinstance(sref, dict) else sref
                sm = summon_by_id.get(sid)
                if not sm:
                    errors.append(f"{key}: summon {sid} missing in summons data")
                    continue
                skills = []
                # Seed: summon name -> list of translations in skill
                # order (a summon can have several skills, even sharing
                # one name like Sena's ambulance); a plain string is the
                # legacy single-skill form (Toramaru).
                seed_sum = (seed_s.get("summon") or {}).get(sm["Name"])
                for sk in sm["Skills"]:
                    if sk.get("Type") == "Normal":
                        continue
                    if isinstance(seed_sum, list):
                        vi = (seed_sum[len(skills)]
                              if len(skills) < len(seed_sum) else None)
                    else:
                        vi = seed_sum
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
        def check_skill(label, sk):
            need = max([int(x) for x in re.findall(r"<\?(\d+)>", sk["d"])]
                       or [0])
            if need > len(sk["p"]):
                errors.append(f"{label}: placeholder <?{need}> but "
                              f"{len(sk['p'])} parameter rows")
            for row in sk["p"]:
                if len(row) != sk["max"]:
                    errors.append(f"{label}: parameter row length "
                                  f"{len(row)} != max {sk['max']}")
            for i, xs in enumerate(sk.get("x", [])):
                check_skill(f"{label}.x{i}", xs)

        for key, e in out.items():
            for k in ("ex", "basic", "gear", "es", "esplus", "sub"):
                if k not in e:
                    if k != "gear":
                        errors.append(f"{key}: missing {k}")
                    continue
                check_skill(f"{key}.{k}", e[k])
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
                    check_skill(f"{key} summon {sm['name']}", sk)
        aru = out["Aru (Dress)"]["ex"]["p"][0][-1]
        if aru != "83.4%":
            errors.append(f"Aru (Dress) EX max {aru} != 83.4%")
        if out["Iroha"]["ex"]["cost"] != [8, 8, 7, 7, 6]:
            errors.append(f"Iroha EX cost {out['Iroha']['ex']['cost']}")
        tora = out["Iroha"]["summons"][0]["skills"][0]["p"][0]
        if tora != ["279%", "293%", "307%", "363%", "377%"]:
            errors.append(f"Toramaru params {tora} != 279..377%")
        kok = out["Kokoro"]["ex"].get("x", [{}])[0]
        if kok.get("cost") != [2, 2, 2, 2, 2] or \
                kok.get("p") != [["36.4%", "41.9%", "52.8%", "58.3%", "69.2%"]]:
            errors.append(f"Kokoro ex.x {kok.get('cost')} {kok.get('p')}")
        rana = out["Rana"]["ex"].get("x", [{}])[0]
        if rana.get("cost") != [5, 5, 5, 5, 5] or \
                rana.get("p") != [["161%", "210%", "307%", "356%", "453%"]]:
            errors.append(f"Rana ex.x {rana.get('cost')} {rana.get('p')}")
        toki = out["Toki"]["ex"].get("x", [{}])[0]
        if toki.get("cost") != [5, 5, 5, 5, 5] or \
                toki.get("p", [[]])[1][-1] != "1153%":
            errors.append(f"Toki ex.x {toki.get('cost')} {toki.get('p')}")
        for name, want in (("Kisaki (Swimsuit)", "2500"),
                           ("Ibuki (Swimsuit)", "60.7%"),
                           ("Neru (School)", "1469%")):
            xs = out[name]["ex"].get("x", [{}])[0]
            if xs.get("p", [[]])[0][-1] != want:
                errors.append(f"{name} ex.x max {xs.get('p')} != {want}")
        for e in errors:
            print("ERROR:", e)
        print("check:", "FAIL" if errors else "OK")
        return 1 if errors else 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
