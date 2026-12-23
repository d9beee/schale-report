# DESIGN · Hệ thống thiết kế Schale Report

> **Quy tắc gốc:** Đọc file này cùng `_TEAM_NOTES.md` và `CODEMAP.md` trước khi sửa UI. Luật ở đây thắng thói quen riêng. Muốn đổi luật: hỏi Sensei trước, rồi cập nhật file này và cấu hình kiểm tra tương ứng.
> **Phong cách:** Apple Liquid Glass + UI Blue Archive (tablet Schale).

---

## 1. Kiến trúc & Nguyên tắc bất biến

- **Bố cục tablet Schale:** Mỗi chức năng là một màn một-khung-nhìn, hạn chế cuộn trang. Chi tiết dài cất vào popup (`#apop`), "Xem nhanh" (`details.lqk`) hoặc nút icon info (`details.qh`).
- **Tỉ lệ màu 60-30-10:** 60% nền phòng + kính · 30% cấu trúc navy · 10% màu nhấn.
- **Cột học sinh trực (PC):** Cố định **30%** (tối thiểu 240px) : nội dung **70%** (không phóng theo game). Điện thoại dải trực cao 170px, sảnh 210px.
- **Responsive & Theme:** Chạy mượt ở **≤900px** (điện thoại) và **cả theme sáng (Arona) / tối (Plana)**. Không code chết, không code trùng, mỗi khối CSS/JS có comment tiếng Anh ngắn.
- **Không dùng `:has()` toàn cục:** DOM có ~29.000 node. Tuyệt đối không viết selector `:has()` mới ở `html`/`body`/popup; dùng class JS (`html/body.pop-open`, `#apop.mk-*`, `.foc`...).
- **Lưu trữ trình duyệt:** Mọi khóa mới đặt dạng `ba_*` và luôn đọc/ghi qua helper `LS.get / LS.set` (cấm `localStorage` trần).

---

## 2. Token Màu & Quy tắc Tương phản

### Theme sáng · Arona (06:00–18:00 giờ VN)
| Token | Giá trị | Vai trò & Giới hạn |
|---|---|---|
| `--bg` / `--paper` | `#f3f8fd` (+ lưới 28px) / `#ffffff` | Nền trang / giấy, thẻ |
| `--ink` | `#15304d` | Chữ chính |
| `--muted` / `--muted-on-glass` | `#5d7088` / `#3a4b61` | Chữ phụ (trên kính bắt buộc dùng `--muted-on-glass`) |
| `--sky` / `--cy` | `#1597f0` / `#00aeef` | **Chỉ tô nền, viền, icon lớn — cấm làm màu chữ nhỏ** |
| `--sky-soft` | `#e3f2ff` | Nền nhấn nhạt |
| `--sky-ink` | `#0b6bcb` | **Màu chữ nhấn** (số, %, link, nút phụ dạng chữ) |
| `--navy` | `#1e2b3e` | Cấu trúc, chữ nút, nền tab đang chọn (sáng) |
| `--ok-ink` / `--danger` | `#0f7d4b` / `#b4192f` | Chữ Khắc-Chịu tốt (`#16a362` chỉ tô nền/chấm) / Chữ Tránh-Nguy hiểm |
| `--ph` / `--focus` | `#66758a` / `#0b5ed7` | Placeholder / Viền focus bàn phím |
| Thanh trình duyệt | `#6CC4FF` | `window.THC.light` |

### Theme tối · Plana (18:00–06:00)
| Token | Giá trị | Vai trò & Giới hạn |
|---|---|---|
| `--bg` / `--paper` | `#0e0f1d` / `#181a2e` | Nền trang / giấy, thẻ |
| `--ink` | `#e7e9fb` | Chữ chính |
| `--muted` / `--muted-on-glass` | `#9aa0c4` / `#cfd3f0` | Chữ phụ |
| `--sky` / `--sky-soft` | `#8b7cf6` / `#25224a` | Màu nhấn tím Plana / nền nhấn nhạt |
| `--sky-ink` (`--cyan`) | `#b6a8ff` | Màu chữ nhấn |
| `--ph` / `--focus` | `#8e94b8` / `#cfc8ff` | Placeholder / Viền focus |
| Thanh trình duyệt | `#1E222D` | `window.THC.dark` |

### Màu ngữ nghĩa & Đạn/Giáp
- **Vàng chanh `--ylw:#fde100` (viền `--ylw2:#d4bc00`):** **CHỈ dùng cho nút CTA chính `.go`**, và **chỉ một loại hành động chính mỗi màn**. Nhãn verdict dùng `.vd.pull`, không dùng `.go`.
- **Nhãn trạng thái:** Vàng `#ffd84a` (còn lại/hover) · Hồng `#ff7fa6` (đang diễn ra/cần làm). **Chữ trong nhãn luôn là `--ink`** (cấm chữ trắng).
- **Tier:** `SS+` `#f5a400` · `SS` `#ff5c8a` · `S` `#1597f0` · `A` `#21b37f` · `B–C` `#94a3b5`. **Chỉ làm màu nền**, luôn kèm chữ tier.
- **Đạn & Giáp (1 bộ duy nhất):** Đỏ `--exp:#a3242a` · Vàng `--pie:#b0733a` · Xanh dương `--mys:#3a6ea5` · Tím `--son:#8c3aa3` · Xanh ngọc `--cor:#2e7f78`.
  - **Luật hiển thị:** Chữ tiếng Việt luôn ghi **"đạn + màu"** / **"giáp + màu"** (đạn đỏ, giáp vàng...), không dùng Explosive/Piercing/Light/Heavy... (trừ tên chiêu riêng, thuật ngữ Penetration/Piercing Effectiveness, và vai trò Special). Trên thẻ kết quả/hồ sơ lớn gacha canvas thì chỉ hiện đĩa icon kiếm/khiên màu hệ.
- **Tương phản & Tín hiệu kép:** Chữ thường ≥4.5:1; chữ lớn (≥17px đậm / ≥22px) & UI/icon ≥3:1. Màu không bao giờ là tín hiệu duy nhất (luôn kèm icon kiếm/khiên, mũi tên ▲/▼ hoặc nhãn chữ). Chữ trên kính phải kiểm mắt ở vùng ảnh phòng tối nhất.

---

## 3. Chữ, Khoảng cách, Bo góc & Chất liệu kính

- **Font:** `Nunito Sans` variable tự host (`fonts/`), stack `--font` khai 1 chỗ trong `css/base.css` (dùng cả cho Canvas & Chart.js). Không hotlink Google Fonts, không quay lại font hệ thống.
- **Cỡ chữ (rem):** `--fs-xs` `.71875rem` · `--fs-sm` `.8125rem` · `--fs-md` `.90625rem` · `--fs-lg` `1.0625rem` · `--fs-xl` `1.375rem`. Không khai `font-size` px lẻ mới (trừ trần `min(token, Npx)` cho nhãn cố định). Số dùng `font-variant-numeric:tabular-nums`.
- **Khoảng cách:** `--s1` 4px · `--s2` 8px · `--s3` 12px · `--s4` 16px · `--s5` 24px.
- **Bo góc (chỉ 3 mức + ngoại lệ):** `--r-lg` **22px** (khung lớn, popup, sheet) · `--r-md` **14px** (thẻ, ô nhập, icon boss) · `--r-pill` **999px** (chip, tag, badge). Ngoại lệ: nút nghiêng bo **6px**, icon game bo **27%** (`--icr`), tab nhóm B bo **10px**. Cấm `clip-path: polygon`.
- **Liquid Glass:**
  - Khung lớn / Thanh bar / Popup: nền `--lg-bg` (sáng trắng sữa 48–66%, tối navy 74–82%) + `--lg-blur` (`blur(20px) saturate(1.9)`, điện thoại `14px`). Tối đa **2 lớp `backdrop-filter`** chồng nhau.
  - Thẻ trong kính: nền gần đặc (sáng trắng 82%, tối `rgba(24,26,46,.8)`), **không blur**.
  - Sheet học sinh điện thoại (≤760px): gradient đặc `#dcecf9→#f0f7fd` ở sáng (`--paper` ở tối), không blur, **cấm dùng `--paper` trắng ở theme sáng**.

---

## 4. Nút, Thanh Tab & Bộ lọc

- **Nút hành động:** Nghiêng `−12°` (`--skw`), bo **6px**, nhấn `scale(.96)`. Nút điều khiển chung (Back, Home, theme, info, BGM, ×) hình tròn.
- **Khai báo tường minh:** Mọi nút/ô nhập mới phải tự khai `color` (ô nhập kèm `-webkit-text-fill-color`, `caret-color:var(--sky-ink)`, placeholder `--ph` `opacity:1`, chữ điện thoại ≥16px chống iOS zoom). Nút đặt trong `.live` phải kèm scope ID để thắng `.live button{border-radius:999px}`.
- **Thanh tab chọn-một (Nhóm A & B) — CHUẨN Ô THẲNG:**
  - **Hình học:** Khối liền mạch lấp đầy chiều cao thanh, **hai đầu ngoài cùng thẳng đứng, vách ngăn trong thẳng đứng** (vẽ bằng pseudo-element 1px, không dùng `border`), các đoạn **bề rộng bằng nhau thật**, nhãn `span.tlab` thẳng không transform. Cắt góc bằng `clip-path:inset(0 round 14px)!important` (nhóm A) / `10px!important` (nhóm B) để thắng rule reset clip-path toàn cục. Không dùng thumb trượt `mot1`, đổi màu cross-fade `180ms`.
  - **Kích thước:** Nhóm A (tab màn hình chính): cao **46px PC / 48px mobile**, bo **14px**. Nhóm B (segmented trong thẻ/popup): cao **40px PC / 44px mobile**, bo **10px** (ngoại lệ duy nhất không chia đều: `.sk-seg`).
  - **Màu đang chọn (token `--tab-on-*`):** Sáng = nền `--navy` + chữ vàng `#ffd84a`; Tối = nền `#f4f6ff` + chữ `--navy`. Chỗ màu-chỉ (`#ubgrid`, `#ubossBtn`, `.setnav`, `.gc-tgt`, `.clog-ls`) dùng chung token này.
  - **Hiển thị trên điện thoại (≤900px):** **Cấm vuốt ngang ẩn mục.** Hàng ít mục chia đều 1 hàng; hàng nhiều mục quấn lưới liền mạch (Nhiệm vụ 3×2, Banner 5 cột/hàng, popup học sinh 2×2). Hàng cuối thiếu ô phải chèn **ô filler trơ (`aria-hidden`)** để giữ đủ 4 góc bo.
  - **Chấm đỏ việc còn lại:** Chỉ có ở tab Nhiệm vụ (`top:-5px; right:10px`, vắt mép trên nên `#tkTabs` dùng `overflow:visible` và bo góc từng ô góc).
- **Bộ lọc Học sinh (`#fpop`):** Màn chính chỉ có ô tìm + nút **"Lọc"** (icon `rp-list.png` + badge đỏ số lọc) + dải chip lọc đang bật bên dưới. Popup lọc: PC drawer phải 440px, mobile bottom sheet; 5 nhóm giữ nguyên logic, pill lưới cột đều, đảo nền trắng↔đen theo theme (không thêm viền `--sky`).

---

## 5. Icon, Nhãn & Trạng thái Dữ liệu

- **Icon:** Dùng icon game qua `js/icons.js` (`MAP`), cấm emoji làm nhãn trong HTML. Thiếu icon báo Sensei thêm `Icons/badge/rp-*`. Icon sáng màu (vd `rp-info.png`) trên theme sáng phải đặt trên đĩa nền navy mờ để tương phản. Không ghi credit bộ RidhonPota.
- **Badge / Bong bóng sảnh:** Chỉ hiện khi có **việc thật cần xử lý** (việc nhiệm vụ, ngày còn lại mùa mở/sắp mở, changelog chưa đọc). Số liệu tĩnh không gắn badge.
- **Độ mới dữ liệu:** Khối có lịch cập nhật hiện `"Cập nhật <ngày> · nguồn"` qua helper `freshLine`/`staleChip` trong `js/app.js`; quá **14 ngày** tự gắn chip `"Dữ liệu có thể cũ"`. Lịch Global chưa xác nhận gắn chip `"Dự đoán"`. Câu khuyên có mốc ngày sinh từ trường `exp`, không viết cứng.
- **Roster mẫu:** Khi chưa lưu roster thật, mọi văn bản dùng giọng trung tính `"Roster mẫu..."` kèm nhãn ở sảnh.

---

## 6. Bố cục, Chuyển động & Ổn định Khung hình (CLS = 0)

- **Chiều cao bằng nhau:** Các khung nằm cùng hàng luôn dùng `align-items:stretch`, nút đáy đẩy bằng `margin-top:auto`. **Cấm `align-items:start`.**
- **Bất biến ổn định bố cục:**
  1. **Điều khiển dùng chung lệch 0px:** Chuyển tab/chế độ không được làm xê dịch thanh tìm/nút lọc; khối mô tả đổi nội dung phía trên phải khóa `min-height` theo bản dài nhất (vd `#tierSub` mobile `104px`).
  2. **Khóa kích thước theo text dài nhất:** Nút đổi nhãn (Bỏ qua → Mở nhanh → Xem hết) phải khóa bề rộng cột lưới theo nhãn dài nhất.
  3. **Lưới icon cách đều tâm:** Các icon cùng nhóm nằm trên cột đều nhau; nút phụ phủ lên khe hở, không chiếm cột riêng.
  4. **Popup:** Header `.aph` chia lưới `52px | tiêu đề giữa thật | 52px`; nút `×` vùng bấm `44×44px` nằm trọn trong frame. Z-index: cụm sảnh `90`, `.apop` `120`, `.tos` `140`, `#boot` `9999`, `#rot` `2147483647`.
- **Chuyển động:** Dùng token `--dur-fast` `.12s` · `--dur-base` `.22s` · `--dur-pane` `.26s` · `--dur-open` `.5s` · `--ease-out` `cubic-bezier(.32,.72,0,1)` · `--ease-pop` `cubic-bezier(.2,1.25,.3,1)`. Khi bật `prefers-reduced-motion`, mọi animation hoàn tất tức thì. Cấm animate opacity cả khối panel lớn hay phần tử trang trí nền.
- **Hiệu năng sảnh (Mobile ≤900px):** Spine sảnh trần 60fps, tự hạ 30fps nếu 2 cửa sổ 2s liên tiếp <45fps (nhớ 7 ngày vào `ba_spine30`); chỉ tắt blur (lite mode) khi ở trần 30fps mà nhịp vẽ <24fps. Spine không hiển thị phải dừng hẳn vòng vẽ (không dùng `pause()`).

---

## 7. Quy tắc Riêng theo Màn hình & Tính năng

- **Cài đặt (`set5`):** PC cửa sổ ~760px có sidebar trái `232px` cố định, nội dung phải cuộn riêng; mobile ≤900px dạng danh sách mục → chi tiết. Mục tính năng mới chèn phía trên; **"Bản quyền & nguồn" luôn nằm cuối cùng**.
- **Trang Boss (`#s-boss`):** PC cột trái `320px` (chỉ 1 đội avatar phổ thông; nhiều đội thì thêm nút **Đội độ khó** mở popup), cột phải chia cố định Stats `360px` + lưới thẻ cơ chế luôn **2 cột**; hồ sơ `.bxlore` nằm ngang đáy cột phải. Toàn trang PC vừa 1 màn không cuộn. Ảnh `Boss_Portrait` dùng `object-fit:contain` căn trên (trừ Set gắn class `tall`). Dưới `#bsel` có 1 dòng chú thích `.bsel-cap` cập nhật khi hover/focus/chọn.
- **JFD (`jfd1`):** Nền bản đồ thành phố (PC 126% bề ngang); 3 thẻ: trái = đợt mở (nút chính **Vào**), giữa = **Coming soon ???**, phải = đợt kế tiếp đã biết tên (khóa xám + nút phụ **Thông tin**). Meta popup tách Striker/Special và chỉ áp dụng cho đúng mùa đã research.
- **Gacha mô phỏng (`#banners`):** Popup `.gacharow` (PC rộng tới `1120px` 2 cột, canvas `52dvh`, không cuộn). Bốc đúng tỉ lệ (3★ 3%, Fest 6%, pickup 0.7%, Pity 100 50/50, Spark 200 nhận thẳng), ví 24.000 Pyroxene reset theo ngày VN lưu tại `ba_gacha` (không đụng `ba_pyr`). Pool thường trực sinh từ `scripts/gen_gacha.py`.
- **AI Scanner (`j7x6`):** 1 nút **Quét ảnh/video** trong Roster, xử lý cục bộ. Bắt buộc giữ credit **j7x6** và giấy phép `AGPL-3.0` trong popup + mục Bản quyền & nguồn.
- **Popup Học sinh (`hdr1` + `ski4`):** Header ngang trên cùng (250px mobile / 300px PC), chân dung neo phải (`PORANCH` cho 22 ngoại lệ, cập nhật bằng `scripts/match_avatar.py`), phủ tối trái→phải bảo vệ mặt. 4 tab: `Cơ bản → Kỹ năng → Nâng cấp → Meta & Raid`. Dữ liệu kỹ năng sinh từ `tools/gen_skills.py` (sửa `tools/skill-desc-vi.json` & `skill-terms-vi.json`, **không sửa tay `data/skills.js`**).

---

## 8. Truy cập (WCAG 2.2 AA) & Kiểm thử Bắt buộc

- **Truy cập:** Vùng bấm cảm ứng **≥44×44px** đo thật; mọi tương tác kéo/vuốt đều có nút/phím thay thế; focus rõ (`outline:2px solid var(--focus); outline-offset:2px`); hỗ trợ cỡ chữ gốc trình duyệt tới `20px` không tràn ngang. Giữ nguyên 2 ngoại lệ đã chốt: khóa zoom viewport và màn chặn xoay ngang `#rot`.
- **Kiểm tra tự động & Nghiệm thu:**
  1. Chạy `npm run check` (Stylelint + `tools/check-rules.mjs` + Playwright/axe-core trên 4 viewport: `430×932` WebKit, `412×915`, `820×1180`, `1280×800`, 2 theme). Nếu môi trường không chạy được Playwright phải báo rõ, không báo xanh ảo.
  2. **Baseline là cái khóa:** Chỉ chạy `npm run baseline` khi số lỗi giảm hoặc có sự đồng ý của Sensei ghi trong `_TEAM_NOTES.md`.
  3. **Bàn giao:** Tăng khóa cache `d=` trong `index.html` khi sửa `css/` hoặc `js/`, cập nhật `_TEAM_NOTES.md`, quét toàn bộ các màn dùng chung pattern vừa sửa để không sót họ hàng, và trả file + đường dẫn để Sensei kiểm localhost & tự push.
