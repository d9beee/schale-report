#!/usr/bin/env python3
"""Đối chiếu icon/avatar học sinh vào portrait để định vị mặt (phương pháp Sensei chỉ, 23/12/2026).

Avatar_Collection/ là ảnh 200x226 cắt đầu/vai từ chính art Portrait_Full/,
chèn nền cảnh phía sau, không alpha. Vì cùng art chỉ khác tỉ lệ (~1,3-1,5x)
+ tịnh tiến, khớp đặc trưng SIFT avatar->portrait cho ma trận affine gần như
chỉ scale+translate (xoay ~0 độ). Mặt trong avatar lấy bằng cascade anime
(273/283), 10 em còn lại dùng tâm/kích thước mặt trung vị của avatar.
Biến đổi bbox mặt avatar qua affine -> bbox mặt trong portrait -> điểm neo
header hướng A cùng công thức scan_faces.py.

Chạy: python3 scripts/match_avatar.py [repo_dir]  (cần opencv-python + numpy; cascade MIT cạnh script)
Kết quả cạnh script: face-anchors-avatar.csv/.json,
contact-avatar-unsure21.png, contact-avatar-sample24.png.
Không ghi đè bảng cascade face-anchors.csv.
"""
import csv, json, math, os, statistics, sys
sys.path.insert(0, "/tmp/facecv4")
import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(HERE)
AV = os.path.join(REPO, "Avatar_Collection")
POR = os.path.join(REPO, "Portrait_Full")
CASCADE = cv2.CascadeClassifier(os.path.join(HERE, "lbpcascade_animeface.xml"))
SIFT = cv2.SIFT_create()


def avatar_face(av):
    """Bbox mặt trong avatar 200x226; thử 5 biến thể tiền xử lý."""
    g = cv2.cvtColor(av, cv2.COLOR_BGR2GRAY)
    variants = [("eq", cv2.equalizeHist(g), 1), ("raw", g, 1),
                ("clahe", cv2.createCLAHE(3).apply(g), 1),
                ("eq2x", cv2.resize(cv2.equalizeHist(g), None, fx=2, fy=2), 2),
                ("raw2x", cv2.resize(g, None, fx=2, fy=2), 2)]
    for name, img, sc in variants:
        faces = CASCADE.detectMultiScale(img, 1.05, 3, minSize=(30 * sc, 30 * sc))
        faces = [f for f in faces if f[2] < 0.75 * img.shape[1]]
        if len(faces):
            x, y, w, h = sorted(faces, key=lambda f: -f[2] * f[3])[0]
            return name, (x / sc, y / sc, w / sc, h / sc)
    return None, None


def sift_affine(av, po_bgr, alpha):
    ga = cv2.cvtColor(av, cv2.COLOR_BGR2GRAY)
    gp = cv2.cvtColor(po_bgr, cv2.COLOR_BGR2GRAY)
    f = min(1.0, 900 / max(gp.shape))
    if f < 1:
        gp = cv2.resize(gp, (int(gp.shape[1] * f), int(gp.shape[0] * f)))
        if alpha is not None:
            alpha = cv2.resize(alpha, (gp.shape[1], gp.shape[0]))
    k1, d1 = SIFT.detectAndCompute(ga, None)
    mask = (alpha > 10).astype("uint8") * 255 if alpha is not None else None
    k2, d2 = SIFT.detectAndCompute(gp, mask)
    if d1 is None or d2 is None:
        return None
    good = []
    for pair in cv2.BFMatcher().knnMatch(d1, d2, k=2):
        if len(pair) == 2 and pair[0].distance < 0.75 * pair[1].distance:
            good.append(pair[0])
    if len(good) < 6:
        return {"good": len(good), "inliers": 0, "M": None}
    src = np.float32([k1[m.queryIdx].pt for m in good]).reshape(-1, 1, 2)
    dst = np.float32([k2[m.trainIdx].pt for m in good]).reshape(-1, 1, 2)
    M, inl = cv2.estimateAffinePartial2D(src, dst, method=cv2.RANSAC,
                                         ransacReprojThreshold=4)
    if M is None:
        return {"good": len(good), "inliers": 0, "M": None}
    M = M / f  # dst coords were on downscaled portrait; linear part and translation scale back
    return {"good": len(good), "inliers": int(inl.sum()), "M": M,
            "scale": float(math.hypot(M[0, 0], M[1, 0])),
            "rot": float(math.degrees(math.atan2(M[1, 0], M[0, 0])))}


def anchor(cx, cy, iw, ih, W, H, tx=0.75, ty=0.30, k=1.65):
    dw = iw / ih * k * H
    right = (1 - tx) * W - (1 - cx) * dw
    top = ty * H - cy * k * H
    return round(right / W * 100, 1), round(top / H * 100, 1)


def face_at_default(cx, cy, iw, ih, W=430, H=250):
    k, right, top = 1.65, -0.03 * W, -0.08 * H
    dw = iw / ih * k * H
    fx = (W - right - (1 - cx) * dw) / W
    fy = (top + cy * k * H) / H
    return 0.58 <= fx <= 0.92 and 0.10 <= fy <= 0.50


def main():
    old = {r["key"]: r for r in csv.DictReader(open(os.path.join(HERE, "face-anchors.csv")))}
    # trung vị bbox mặt avatar từ lượt quét đầu (chỉ avatar, không portrait)
    boxes = []
    av_files = {}
    av_cache = {}
    for key, r in old.items():
        avf = "Hoshino_Armed.webp" if key == "Hoshino (Armed)" else r["file"]
        av_files[key] = avf
        av = cv2.imread(os.path.join(AV, avf))
        method, box = avatar_face(av)
        av_cache[key] = (method, box)
        if box:
            boxes.append(box)
    med = tuple(statistics.median(b[i] for b in boxes) for i in range(4))
    print("avatar face hit", len(boxes), "/", len(old), "median box", [round(x, 1) for x in med])

    rows = []
    for key, r in old.items():
        av = cv2.imread(os.path.join(AV, av_files[key]))
        po = cv2.imread(os.path.join(POR, r["file"]), cv2.IMREAD_UNCHANGED)
        ih, iw = po.shape[:2]
        alpha = po[:, :, 3] if po.ndim == 3 and po.shape[2] == 4 else None
        if alpha is not None:
            a = alpha[:, :, None].astype(float) / 255
            po_bgr = (po[:, :, :3] * a + 255 * (1 - a)).astype("uint8")
        else:
            po_bgr = po
        method, box = av_cache[key]
        box_src = "cascade_avatar" if box else "median_avatar"
        if box and not (55 <= box[2] <= 165 and 55 <= box[3] <= 165):
            # cascade avatar bắt hộp quá nhỏ/to (Saori Dress, Pina, Yoshimi Band...)
            box, box_src = None, "median_avatar_reject"
        if not box:
            box = med
        sm = sift_affine(av, po_bgr, alpha)
        row = {"key": key, "file": r["file"], "avatar_file": av_files[key],
               "old_category": r["category"], "avatar_face_src": box_src,
               "avatar_face_method": method or ""}
        if not sm or sm["M"] is None:
            row.update(status="no_match", category="unsure",
                       sift_good=sm["good"] if sm else 0, sift_inliers=0)
            rows.append(row)
            continue
        M = sm["M"]
        corners = np.array([[box[0], box[1]], [box[0] + box[2], box[1]],
                            [box[0] + box[2], box[1] + box[3]],
                            [box[0], box[1] + box[3]]], float)
        mapped = corners @ M[:, :2].T + M[:, 2]
        fx, fy = mapped[:, 0].min(), mapped[:, 1].min()
        fw, fh = mapped[:, 0].max() - fx, mapped[:, 1].max() - fy
        cx, cy = (fx + fw / 2) / iw, (fy + fh / 2) / ih
        # khung avatar nguyên vẹn ánh xạ vào portrait (để vẽ kiểm chứng)
        av_corners = np.array([[0, 0], [200, 0], [200, 226], [0, 226]], float)
        av_mapped = av_corners @ M[:, :2].T + M[:, 2]
        dist = ""
        if r["center_x"]:
            dist = round(math.hypot(cx * 100 - float(r["center_x"]),
                                    cy * 100 - float(r["center_y"])), 2)
        row.update(
            status="ok", sift_good=sm["good"], sift_inliers=sm["inliers"],
            scale=round(sm["scale"], 3), rot_deg=round(sm["rot"], 2),
            face_x=round(fx / iw * 100, 1), face_y=round(fy / ih * 100, 1),
            face_w=round(fw / iw * 100, 1), face_h=round(fh / ih * 100, 1),
            center_x=round(cx * 100, 1), center_y=round(cy * 100, 1),
            dist_cascade_pct=dist,
            category="default" if face_at_default(cx, cy, iw, ih) else "exception",
            _av_mapped=av_mapped.tolist(), _face_px=[fx, fy, fw, fh], _iw=iw, _ih=ih)
        for label, (W, H) in {"phone": (430, 250), "pc": (940, 300)}.items():
            row[f"right_{label}_pct"], row[f"top_{label}_pct"] = anchor(cx, cy, iw, ih, W, H)
        rows.append(row)

    from collections import Counter
    print("status", Counter(r["status"] for r in rows))
    print("category", Counter(r["category"] for r in rows))
    print("old unsure ->", Counter(r["category"] for r in rows if r["old_category"] == "unsure"))
    print("old exception ->", Counter(r["category"] for r in rows if r["old_category"] == "exception"))
    print("old default ->", Counter(r["category"] for r in rows if r["old_category"] == "default"))
    dists = sorted(r["dist_cascade_pct"] for r in rows if r["dist_cascade_pct"] != "")
    if dists:
        print("dist vs cascade n=%d median=%.2f p90=%.2f max=%.2f" %
              (len(dists), statistics.median(dists), dists[int(len(dists) * .9)], dists[-1]))
    print("dist>3%:", [(r["key"], r["dist_cascade_pct"], r["old_category"])
                        for r in rows if r["dist_cascade_pct"] != "" and r["dist_cascade_pct"] > 3])
    print("inliers min:", sorted((r["sift_inliers"], r["key"]) for r in rows)[:8])
    print("rot |.|>2:", [(r["key"], r["rot_deg"]) for r in rows if r["status"] == "ok" and abs(r["rot_deg"]) > 2])
    print("scale range:", min(r["scale"] for r in rows if r["status"] == "ok"),
          max(r["scale"] for r in rows if r["status"] == "ok"))

    cols = ["key", "file", "avatar_file", "status", "category", "old_category",
            "sift_good", "sift_inliers", "scale", "rot_deg", "avatar_face_src",
            "avatar_face_method", "face_x", "face_y", "face_w", "face_h",
            "center_x", "center_y", "dist_cascade_pct",
            "right_phone_pct", "top_phone_pct", "right_pc_pct", "top_pc_pct"]
    with open(os.path.join(HERE, "face-anchors-avatar.csv"), "w", newline="", encoding="utf-8") as fh:
        wr = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
        wr.writeheader(); wr.writerows(rows)
    pub = [{k: v for k, v in r.items() if not k.startswith("_")} for r in rows]
    with open(os.path.join(HERE, "face-anchors-avatar.json"), "w", encoding="utf-8") as fh:
        json.dump({"head": "d1fe0b7", "method": "SIFT avatar->portrait + cascade on avatar",
                   "rows": pub}, fh, ensure_ascii=False, indent=1)

    sample = json.load(open(os.path.join(HERE, "sample24.json")))
    sheet(rows, [r for r in rows if r["old_category"] == "unsure"],
          os.path.join(HERE, "contact-avatar-unsure21.png"), old)
    sheet(rows, [r for r in rows if r["key"] in sample],
          os.path.join(HERE, "contact-avatar-sample24.png"), old)
    sheet(rows, [r for r in rows if r["old_category"] == "exception"],
          os.path.join(HERE, "contact-avatar-exception20.png"), old)


def sheet(all_rows, sel, path, old):
    """Contact sheet: portrait + khung avatar ánh xạ (xanh lá), bbox mặt (đỏ),
    tâm cascade cũ (chữ thập xanh dương) nếu có."""
    cols, cw, chh = 5, 300, 400
    nrows = math.ceil(len(sel) / cols)
    canvas = np.full((nrows * chh, cols * cw, 3), 255, np.uint8)
    for i, r in enumerate(sel):
        po = cv2.imread(os.path.join(POR, r["file"]), cv2.IMREAD_UNCHANGED)
        ih, iw = po.shape[:2]
        if po.ndim == 3 and po.shape[2] == 4:
            a = po[:, :, 3:4].astype(float) / 255
            po = (po[:, :, :3] * a + 255 * (1 - a)).astype("uint8")
        s = min((cw - 8) / iw, (chh - 28) / ih)
        img = cv2.resize(po, (int(iw * s), int(ih * s)))
        if r["status"] == "ok":
            pts = (np.array(r["_av_mapped"]) * s).astype(int)
            cv2.polylines(img, [pts], True, (0, 180, 0), 2)
            fx, fy, fw, fh = [v * s for v in r["_face_px"]]
            cv2.rectangle(img, (int(fx), int(fy)), (int(fx + fw), int(fy + fh)), (0, 0, 255), 2)
        o = old[r["key"]]
        if o["center_x"]:
            cx, cy = float(o["center_x"]) / 100 * iw * s, float(o["center_y"]) / 100 * ih * s
            cv2.drawMarker(img, (int(cx), int(cy)), (255, 0, 0), cv2.MARKER_CROSS, 18, 2)
        x0, y0 = (i % cols) * cw, (i // cols) * chh
        canvas[y0:y0 + img.shape[0], x0:x0 + img.shape[1]] = img
        label = "%s inl%s %s" % (r["key"][:30], r.get("sift_inliers", "-"), r["category"])
        cv2.putText(canvas, label, (x0 + 4, y0 + chh - 8),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 1)
    cv2.imwrite(path, canvas)
    print("sheet", path, canvas.shape)


if __name__ == "__main__":
    main()
