# DESIGN · Ngôn ngữ thiết kế Schale Report

Cập nhật: 21/12/2026 (uxg2 — dòng chú thích dưới dải icon boss + icon giáp sheet chọn boss usage + bong bóng sảnh chỉ việc thật; gồm perf1 — hiệu năng sảnh điện thoại: trần Spine sảnh tự thích ứng 60→30fps, dừng hẳn Spine khi ẩn, lite mode đo ở sảnh, mục 5; tab2 — biến thể gọn nhóm B + màu-chỉ navy/vàng, gỡ mảng trượt mot1 toàn bộ; gồm tab1 — nhân rộng mẫu tab Nhiệm vụ uxg1 cho thanh tab màn hình nhóm A: khối liền mạch hai đầu thẳng đứng, chọn navy/chữ vàng, điện thoại hiện hết mục không vuốt ngang; gồm uxg1 — kỷ luật CTA/trạng thái rút từ ảnh game: một loại hành động chính vàng mỗi màn, trạng thái trong thẻ, khóa xem trước, badge việc thật, cột trực 30:70 có chủ đích; gồm font1 — Nunito Sans tự host toàn trang, italic thật cho tiếng Việt; gồm mob2 — thanh rank điện thoại vừa một hàng không vuốt, chọn boss mức sử dụng điện thoại bằng nút một hàng + bottom sheet; gồm set5 — Cài đặt thành khung mục: sidebar máy tính / danh sách điện thoại, Credits & Nguồn dời vào mục Bản quyền & nguồn luôn nằm cuối; gồm ai1 — quét học sinh bằng AI beta ở Roster, model của j7x6 theo AGPL-3.0; gồm gacha7 — popup gacha máy tính mở rộng chiều ngang hai cột, không cuộn chuột; gồm gacha6 — nghiêng giả 3D quanh trục dọc như cầm chồng thẻ, popup máy tính 920px/canvas 55dvh; gồm gacha5 — khóa vuốt xuống đóng popup khi đang mở phong bì/xem hồ sơ, chỉ nhạy lại ở chờ quay và tổng kết; gồm gacha2 — popup gacha máy tính phóng theo màn hình; gồm gacha1 — mô phỏng gacha phong bì tuyển dụng ở Banner Global, mục 19; gồm pyro9 — ô nhập Pyroxene đang có trong popup dự báo, mỗi banner cộng dồn nếu không tiêu, gỡ ô nhập cũ ở Kế hoạch Đầu tư; gồm new15 — bước 1–2 Người mới có dải avatar + nút xổ xuống chi tiết từng em, cộng dồn set4; set4 — mọi tab đang chọn màu Arona/Plana; gồm set3 — tab chọn trong Cài đặt màu Arona/Plana; gồm set2 — đảo màu icon bánh răng theo theme; gồm set1 — Cài đặt giao diện/người trực; gồm cả design21 — nhập phần đã duyệt của bản vá v2-draft: token chữ đạt tương phản, quy tắc đo thật, độ mới dữ liệu, trạng thái giao diện, kiểm tra tự động; các đề xuất đổi hình/đảo chốt cũ chưa nhập, chờ Sensei chốt từng mục). Token mới trong mục 2 là luật cho chỗ mới/sửa tới; code chưa khai token nào thì khai đúng giá trị ở đây khi chạm vào chỗ đó, không tự đổi hàng loạt trong gói khác. **Mọi AI / người sửa giao diện đọc file này trước** (cùng `_TEAM_NOTES.md` và `CODEMAP.md`).
Quy tắc ở đây thắng thói quen riêng. Muốn đổi quy tắc: hỏi người dùng trước, rồi sửa file này.

Tên gọi: **Apple Liquid Glass + UI Blue Archive** (tablet Schale trong game).

---

## 1. Nguyên tắc chung

- Report là **tablet Schale**: mỗi chức năng là một "màn" (sảnh, Dock, học sinh trực bên trái, phòng nền phía sau).
- **60-30-10:** 60% nền phòng + kính, 30% cấu trúc navy, 10% màu nhấn.
- **Thông tin nhanh gói trong 1 màn, hạn chế cuộn.** Chi tiết cất trong popup, "Xem nhanh" (`details.lqk`) hoặc nút **icon info** (`details.qh`).
- **Icon thay chữ khi icon đã đủ nghĩa.** Tên đầy đủ: nhãn vàng khi rê chuột + `aria-label`.
- **Chuẩn truy cập: mục tiêu WCAG 2.2 mức AA** (mục 12), trừ ngoại lệ Sensei đã chốt và ghi rõ ở mục 12 (khóa phóng to trang, chặn xoay ngang). Chuẩn riêng của dự án (vùng bấm 44px…) có thể cao hơn AA.
- **Luật nào kiểm tra được bằng máy thì để máy kiểm** (mục 18: `npm run check`).
- Chạy được ở **≤900px** và **cả theme sáng / tối**. Không code chết, không code trùng, mỗi khối có comment tiếng Anh ngắn.

## 2. Màu

### Theme sáng · Arona (06:00–18:00 giờ VN)
| Token | Giá trị | Dùng cho |
|---|---|---|
| `--bg` | `#f3f8fd` (+ lưới 28px mờ) | nền trang |
| `--paper` | `#ffffff` | giấy, thẻ |
| `--ink` | `#15304d` | chữ chính |
| `--muted` | `#5d7088` | chữ phụ (4,75:1 trên `--bg`; trên `--sky-soft` chỉ 4,45:1, ở đó dùng `--muted-on-glass`) |
| `--muted-on-glass` | `#3a4b61` | chữ phụ trên kính (đạt 4.5:1) |
| `--sky` | `#1597f0` | màu nhấn: **chỉ tô nền / viền / icon lớn, không làm màu chữ nhỏ** (3,13:1 trên `--paper`, 2,93:1 trên `--bg`) |
| `--sky-soft` | `#e3f2ff` | nền nhấn nhạt |
| `--cy` | `#00aeef` | vạch tiêu đề, trang trí; chỉ 2,53:1 trên trắng nên **không làm chữ**, hành động phụ dạng chữ dùng `--sky-ink` |
| `--navy` | `#1e2b3e` | cấu trúc, chữ nút, trạng thái "đang chọn" |
| thanh trình duyệt | `#6CC4FF` | `window.THC.light` |
| `--sky-ink` | `#0b6bcb` | **chữ nhấn** (số, %, liên kết, nút phụ dạng chữ): 5,28:1 trên `--paper`, 4,94:1 trên `--bg`, 4,63:1 trên `--sky-soft` |
| `--ok-ink` | `#0f7d4b` | chữ "Khắc / Chịu tốt" (5,18:1 trên trắng); `#16a362` chỉ dùng cho nền / chấm |
| `--ph` | `#66758a` | chữ gợi ý (placeholder), 4,69:1 trên trắng |
| `--focus` | `#0b5ed7` | viền focus bàn phím, ≥5,1:1 trên mọi nền sáng |

### Theme tối · Plana (18:00–06:00)
| Token | Giá trị |
|---|---|
| `--bg` | `#0e0f1d` |
| `--paper` | `#181a2e` |
| `--ink` | `#e7e9fb` |
| `--muted` / `--muted-on-glass` | `#9aa0c4` / `#cfd3f0` |
| `--sky` (màu nhấn) | **tím Plana `#8b7cf6`** (5,15:1 trên `--paper` tối; chỉ 4,49:1 trên `--sky-soft` tối, chữ nhỏ ở đó dùng `--sky-ink`) |
| `--sky-soft` / `--cyan` | `#25224a` / `#b6a8ff` |
| thanh trình duyệt | `#1E222D` |
| `--sky-ink` | `#b6a8ff` (= `--cyan`, ≥7:1 trên mọi nền tối) |
| `--focus` | `#cfc8ff` (≥9,5:1 trên mọi nền tối) |
| `--ph` | `#8e94b8` (5,77:1 trên `--paper` tối, 5,03:1 trên `--sky-soft` tối) |

### Màu riêng
- **Vàng chanh `--ylw:#fde100`** (viền đáy `--ylw2:#d4bc00`): **CHỈ cho nút CTA chính `.go`, và chỉ một loại hành động chính mỗi màn** (uxg1, Sensei chốt 21/12/2026): lặp lại theo hàng/thẻ cùng loại (Đi tới từng việc, Xem cơ chế từng thẻ boss) thì được; hai loại CTA vàng khác nhau cùng hiện là sai phân cấp, loại còn lại hạ hệ phụ kính/xanh. Nhãn trạng thái/verdict không dùng class `.go` (bẫy uxg1: chip verdict `vd go` bị hệ nút `.go` phóng thành nút vàng khổng lồ — class verdict là `.vd.pull`).
- **Nhãn trạng thái:** vàng `#ffd84a` (thời gian còn lại, nhãn rê chuột) · hồng `#ff7fa6` (đang diễn ra / cần làm). **Chữ trong nhãn luôn là `--ink`** (9,72:1 trên vàng, 5,66:1 trên hồng); chữ trắng chỉ 1,38:1 và 2,38:1, cấm.
- **Tier:** SS+ `#f5a400` · SS `#ff5c8a` · S `#1597f0` · A `#21b37f` · B–C `#94a3b5`. **Chỉ dùng làm màu nền, không bao giờ làm màu chữ** (2,06–3,13:1 trên trắng); ô tier luôn có chữ tier (SS+, SS…), không chỉ màu. Chữ trên ô tier khi sửa tới phải đạt ≥4,5:1 (ứng viên đã đo: `--navy` đạt 4,57–6,93:1 ở cả 5 tier; đổi màu chữ tier là đổi hình, làm gói riêng có ảnh duyệt).
- **Đạn / giáp: MỘT bộ duy nhất** (nền tròn icon SchaleDB, gộp ngày 02/12):

| Màu | Token | Đạn | Giáp |
|---|---|---|---|
| đỏ `#a3242a` | `--exp` | đạn đỏ | giáp đỏ |
| vàng (token cam nâu `#b0733a`) | `--pie` | đạn vàng | giáp vàng |
| xanh dương `#3a6ea5` | `--mys` | đạn xanh | giáp xanh |
| tím `#8c3aa3` | `--son` | đạn tím | giáp tím |
| xanh ngọc `#2e7f78` | `--cor` | đạn xanh ngọc | giáp xanh ngọc |

  `--ic-*` (nền tròn icon) trỏ về các token trên: muốn đổi màu hệ thì chỉ sửa `--exp…--cor` trong `css/base.css`.
  **Ngôn ngữ đạn/giáp theo màu (Sensei chốt 21/12/2026, kiểm duyệt drum1):** mọi chữ hiển thị loại đạn/loại giáp viết **đạn + màu, giáp + màu** (đạn đỏ khắc giáp đỏ, đạn vàng, đạn xanh, đạn tím, đạn xanh ngọc) — không viết Explosive/Piercing/Mystic/Sonic/Corrosive hay giáp Light/Heavy/Special/Elastic/Composite cho người đọc. Nhãn chip/viên lọc hiện đủ "đạn + màu" / "giáp + màu" kèm đĩa kiếm/khiên, không để nhãn màu trơ trọi. Khóa dữ liệu nội bộ (`E/P/M/S/C`, `light/heavy/…`) giữ nguyên. Ngoại lệ giữ nguyên: tên chiêu riêng (Heavy Sandstorm, Ominous Light…), thuật ngữ riêng như Penetration / Piercing Effectiveness, và vai trò **Special** (slot Striker/Special) không phải giáp xanh.

- **Cơ chế boss:** Bắt buộc (đỏ hồng) · Cẩn thận (cam) · Mẹo (xanh), luôn kèm chú thích chữ — không để người dùng đoán nghĩa chỉ từ màu chấm (cam `#ee8a1f` chỉ 2,53:1, đỏ hồng `#e2456b` chỉ 3,96:1 trên trắng).
- **Popup khắc hệ:** Khắc / Chịu tốt = xanh lá `#16a362` (làm chữ thì dùng `--ok-ink` `#0f7d4b`) · Mạnh = xanh lá nhạt · Thường = xám · Tránh = đỏ `#b4192f` (6,73:1 trên trắng, đạt). Khắc / Tránh ghi bằng chữ kèm mũi tên (▲ khắc, ▼ tránh), không chỉ xanh / đỏ.

### Quy tắc tương phản (đo thật 12/12/2026)

- **Chữ thường ≥4,5:1; chữ lớn (≥17px đậm hoặc ≥22px) và thành phần giao diện / icon ≥3:1.** Số tương phản ghi trong mục này đã tính bằng công thức WCAG; màu mới phải đo trước khi ghi vào đây.
- **Màu không bao giờ là tín hiệu duy nhất.** Đạn / giáp: hình (kiếm / khiên) cho LOẠI, chữ "đạn/giáp + màu" cho HỆ (luật ngôn ngữ ở bảng đạn/giáp mục 2) — popup, bảng và `aria-label` ghi đủ đạn/giáp + màu bằng chữ, không chỉ đĩa màu.
- **Chữ trên kính:** `--muted-on-glass` `#3a4b61` chỉ đạt 4,5:1 khi nền sau kính đủ sáng (8,9:1 trên trắng, nhưng kính trắng 48% trên vùng ảnh phòng rất tối chỉ còn ~2,1:1). Mỗi ảnh phòng mới phải kiểm bằng mắt / đo ở vùng tối nhất sau khung kính chứa chữ. axe-core không đo được chữ trên nền ảnh, mục này kiểm tay.
- **Theme + người trực (set1, Sensei chốt 12/12/2026):** hai chế độ trong popup **Cài đặt** (nút bánh răng `rp-setting.png` trên thanh bar; glyph trắng đảo đen trên vòng trắng ở theme sáng, giữ trắng trên vòng tối ở theme tối — cùng hệ vòng `.tb-ic`, không đĩa navy riêng). **Theo giờ:** ẩn hết tùy chọn dưới, 06:00–18:00 sáng + Arona trực, ngoài khung tối + Plana trực (giờ VN), tự đổi khi qua mốc lúc trang đang mở. **Thủ công:** mới hiện hai rãnh riêng Sáng/Tối và Arona/Plana, chọn độc lập. **Nút chuyển theme trên thanh bar chỉ đổi sáng/tối, không liên quan Arona/Plana** — bấm khi đang Theo giờ thì tự chuyển Thủ công, giữ nguyên người đang trực. Lựa chọn lưu khóa `ba_settings` qua helper `LS`; script inline trong `<head>` đọc chế độ thủ công trước khi vẽ (kèm `theme-color` + `color-scheme` + `--bc`, **không scope `--bc` theo `.booting`**, bẫy ux2) để không nháy màu. Ca Spine chỉ nhận người trực từ Cài đặt (`window.castShow`), không tự đổi theme nữa. Điện thoại ẩn nút nhà trên thanh bar (Dock đã có Sảnh) để lấy chỗ cho bánh răng. Tab đang chọn trong Cài đặt theo hệ thanh tab navy/chữ vàng như mọi hàng chọn-một (mục 6, tab2).
- **Khung mục Cài đặt (set5, Sensei chốt 21/12/2026):** Cài đặt là khung chứa nhiều mục để sau này thêm tính năng không phải thiết kế lại. Máy tính: cửa sổ ~760px, **sidebar trái 232px** chọn mục (tiêu đề Cài đặt, chân sidebar © d9beee), nội dung phải cuộn riêng, sidebar đứng yên; mục đang chọn nền `--navy` chữ vàng `#ffd84a` (tab2). Điện thoại ≤900px: **không sidebar** (ăn mất chiều ngang) — mở ra danh sách mục (icon + tên + phụ đề + ›), bấm vào chi tiết, nút ‹ quay lại danh sách; danh sách sheet cao theo nội dung, chi tiết dài (Bản quyền) sheet gần đầy màn thân cuộn riêng tiêu đề cố định. **Luật thứ tự: mục tính năng mới chèn phía trên, "Bản quyền & nguồn" LUÔN là mục cuối cùng** của sidebar và danh sách — không xếp credit lên trên mục tính năng. Mục Bản quyền & nguồn chứa toàn bộ Credits & bản quyền + Nguồn tham khảo (dời nguyên nội dung/link từ cuối màn Học sinh ở set5, chia 3 phần Bản quyền / Credits / Nguồn tham khảo); credit tại chỗ (j7x6 trong popup quét, ghi nguồn icon info, dòng © sảnh/footer) giữ nguyên tại chỗ. Icon mục dùng icon thật sẵn có (`rp-setting.png`, `rp-info.png` trên đĩa navy theme sáng theo mục 7), không icon/emoji mặc định, không hiện mục giả chưa có.

## 3. Chữ

- **Font (font1, Sensei chốt 21/12/2026):** **Nunito Sans** variable tự host trong `fonts/` (subset latin + vietnamese, normal + italic thật, `font-display:swap`, giấy phép OFL ở `fonts/OFL.txt`), stack `--font: "Nunito Sans","Noto Sans JP","Hiragino Sans","Yu Gothic UI",system-ui,sans-serif` khai một chỗ trong `css/base.css`. Không hotlink Google Fonts; ký tự Nhật để fallback hệ thống, không tải Noto Sans JP. Không quay lại font hệ thống: tiêu đề/nút italic đậm bị bẻ nghiêng giả trên điện thoại làm dấu tiếng Việt méo (lý do đổi font). Chữ canvas gacha và Chart.js cũng khai Nunito Sans. Preload subset vietnamese (normal + italic) trong `index.html`.
- **5 cỡ chữ (UI v2, rem từ rem1 19/12/2026):** `--fs-xs` .71875rem · `--fs-sm` .8125rem · `--fs-md` .90625rem · `--fs-lg` 1.0625rem · `--fs-xl` 1.375rem (ở cỡ chữ gốc mặc định 16px = 11.5 · 13 · 14.5 · 17 · 22px như cũ). Chữ khai bằng token rem để tôn trọng cài đặt cỡ chữ của trình duyệt; layout giữ px. Không tự đặt cỡ lẻ (12.5, 12.8…) và không khai `font-size` px mới — cỡ lẻ cũ đã đổi hết sang rem tương đương. Ngoại lệ trần px có chủ đích bằng `min(token, Npx)` chỉ cho nhãn điều hướng/thẻ cố định không được cắt cụt (Dock 14px, tên chiêu boss 16px, tiêu đề thanh trên điện thoại 17px, tên chiêu boss điện thoại 15px).
- **Nhãn nhỏ** (`.k`, `.lm`, `.mode`): `--fs-xs`, đậm 800, VIẾT HOA, giãn chữ .06em.
- **Tiêu đề mục:** đậm, nghiêng, có vạch cyan nghiêng −12° phía trước (`.sec-head h2::before`, `.live-top h2::before`).
- **Số** (đếm ngược, %): đậm 800, `font-variant-numeric:tabular-nums`, màu `--sky-ink` (số ≥ `--fs-xl` đậm vẫn được dùng `--sky`).

## 4. Khoảng cách · bo góc

- **5 bước khoảng cách:** `--s1` 4 · `--s2` 8 · `--s3` 12 · `--s4` 16 · `--s5` 24.
- **3 mức bo góc, không có mức thứ 4:**
  - `--r-lg` **22px**: khung lớn (kính, popup, sheet)
  - `--r-md` **14px**: thẻ, ô, popup "?", icon boss (`--radius` = 14 cho code cũ)
  - `--r-pill` **999px**: chip, tag, nhãn, badge
- **Không còn góc cắt** (`clip-path: polygon`) ở bất cứ đâu.
- Ngoại lệ có chủ đích: nút nghiêng bo **6px** (xem mục 6); icon game bo **27%** (`--icr`).

## 5. Chất liệu kính (Liquid Glass)

| Lớp | Nền | Blur |
|---|---|---|
| Khung lớn (`.live`, `.pane>.block`) | `--lg-bg`: trắng sữa 48–66% (tối: navy sâu 74–82%) | `--lg-blur`: blur 20px · saturate 1.9 (điện thoại 14px) |
| Thẻ trong kính (`.lc`, `.bcard`) | trắng 82% (tối: `rgba(24,26,46,.8)`) | không |
| Thanh trên cùng | cùng công thức kính chung `--lg-bg` như khung lớn — **không dùng nền phẳng** (chốt 09/12) | `--lg-blur` |
| Popup / sheet | `--lg-bg`, nền mờ tối phía sau | `--lg-blur` |

- **Ngoại lệ thanh bar ở sảnh, theme sáng (bar3):** gradient xanh trời trong hơn công thức chung, vì sảnh không cuộn nên blur không có gì để làm nhòe. Các màn khác và theme tối dùng công thức chung. Không quay lại nền trắng phẳng cho thanh bar.
- **Viền sáng** `--lg-rim`: mép trên sáng nhất, mép dưới và hai bên nhạt hơn.
- **Ánh sáng chéo** (`::before`): radial trắng ở góc trên trái, như ánh sáng trên kính cong.
- **Bóng đổ** `--lg-drop`: mềm, xanh navy.
- Trình duyệt không có `backdrop-filter`: dùng nền gần đặc.
- **Ngân sách kính (máy yếu):** tối đa **2 lớp `backdrop-filter` nhìn thấy cùng lúc**. Thẻ trong kính không blur (đã đúng).
- **Hiệu năng sảnh (perf1, Sensei chốt 21/12/2026 sau khi Quantum2 120Hz giật + nóng máy ở sảnh; sửa 17:30 cùng ngày thành tự thích ứng vì iPhone 14 Pro Max dùng bình thường, không phạt oan máy khỏe):** hai canvas Spine sảnh (phòng + học sinh trực) trên điện thoại ≤900px bắt đầu trần **60fps** (animation vẫn đúng tốc độ thật, chỉ giảm nhịp vẽ; máy tính không trần, giao diện/cuộn/chạm không bị trần). Trang đo nhịp vẽ thật của canvas phòng sau khi qua cổng chạm-vào và yên 2,5 giây, cửa sổ 2 giây liên tục suốt lúc ở sảnh (rời sảnh/ẩn tab reset cửa sổ, không tính thời gian ẩn): **hai cửa sổ liên tiếp dưới 45fps** (không giữ nổi gần trần 60; một khựng thoáng qua không đủ) thì trần tự hạ **30fps** giữ suốt phiên, không nâng lại để tránh dao động, và nhớ máy yếu 7 ngày (`ba_spine30` qua helper `LS`) để lần vào sau bắt đầu thẳng 30fps, hết hạn đo lại. Máy khỏe giữ 60fps suốt phiên; giám sát liên tục nên máy biên giảm xung vì nhiệt sau vài phút vẫn tự hạ được. Hạ 30 không tự bật lite: chỉ khi ở trần 30 mà nhịp vẽ phòng dưới 24fps hai cửa sổ 2 giây, hoặc nhịp khung trang dưới 45fps hai mẫu liên tiếp (lite mode đo cả khi đứng yên ở sảnh, không chỉ khi cuộn), mới tắt blur — máy khỏe 60fps và máy yếu ngồi đúng trần 30 đều không bị lite báo oan. `?lite=0` là lối thoát kiểm thử: tắt lite, ép trần 60fps, xóa ghi nhớ máy yếu. Spine nào không nhìn thấy (khác màn, tab trình duyệt ẩn, học sinh trực chờ sau cảnh phòng) thì **dừng hẳn vòng vẽ** — `pause()` của spine-player vẫn render mỗi khung nên không dùng pause làm phanh — quay lại thì chạy tiếp tại chỗ, không nạp lại. Ảnh phòng các màn chỉ preload lúc trình duyệt rảnh, không tranh băng thông với Spine/BGM lúc mới vào. Chưa chốt và không tự thêm: trần DPR canvas Spine, giảm blur riêng ở sảnh — chỉ xét nếu máy thật thử perf1 vẫn nóng.

## 6. Nút · tab

- **Nghiêng −12°** (`--skw`, `transform:skewX`) + bo **6px**: `.go`, `.rf`, tab, nút lọc, nút chọn boss, nhãn trạng thái.
- **Chi phí, hạn, phần thưởng và trạng thái nằm trong thẻ/nút hành động** (uxg1): người đọc không phải tự ghép số ở một chỗ với nút ở chỗ khác (mẫu game: giá trong nút Mua, chi phí trong nút chiêu mộ, đếm ngược trên thẻ boss/banner). Nút xem thông tin/xem trước là hệ phụ kính/xanh, không phải `.go` vàng.
- **Chỉ nút điều khiển chung mới tròn:** Back, Home, sáng / tối, icon info, BGM, nút × đóng popup.
- **Vùng bấm ≥44px trên cảm ứng, tách khỏi kích thước hiển thị:** rãnh 40px, tab 34px, nút `.bsel` 40×40px giữ nguyên hình dạng; vùng bấm thật phải đạt 44px và **đo thật** (Playwright / chạm thử), không kê công thức `::after` chưa kiểm chứng — tab trong rãnh cuộn ngang bị `overflow` cắt pseudo-element ở hai đầu hàng và vùng bấm kề nhau dễ chồng nhau. Mẫu pseudo đã dùng được: `#gmx`, `.pvinfo`, `.bxar`, `.bxq` (ux1).
- **Focus bàn phím:** mọi phần tử bấm được có `:focus-visible` rõ: `outline:2px solid var(--focus); outline-offset:2px`. Không `outline:none` mà không có thay thế.
- **Thao tác kéo / vuốt phải có đường thay thế bằng nút / phím.** Hiện trạng: cổng điều khoản đã bấm Enter/Space trên núm trượt được; sheet học sinh có nút × và phím Enter trên thanh kéo; popup chiêu boss đã có nút đặt lại 1× (zoom1), còn thiếu nút +/− zoom — bổ sung khi chạm vào popup đó, đừng ghi là đã có.
- **Thanh tab game — hệ chọn-một nhóm A (tab1, Sensei duyệt mẫu Nhiệm vụ uxg1 21/12/2026 rồi nhân rộng):** mọi thanh tab chính của màn hình (Nhiệm vụ `#tkTabs`, rank + chế độ Học sinh `#ttabs/#stumode`, chọn boss/giáp mức sử dụng `#uboss/#uarm`, tuần Banner `#bw`, PvP `.pvtabs`, loại boss `#bf`, JFD `#jfdTabs`, giai đoạn Người mới `#nwTabs`, lọc Roster `#rfil`, tab popup học sinh `#gtabs .seg`) là **một khối liền mạch lấp đầy chiều cao thanh** như thanh tab nhiệm vụ trong game: **hai đầu ngoài cùng thẳng đứng**, **chỉ vách ngăn giữa các đoạn mới nghiêng −12°**, đoạn kề sát nhau không khoảng hở nền lọt giữa — không phải thẻ hình bình hành rời, không mảng chọn nhỏ trong rãnh kính. Cả bốn góc bo rõ **14px tại mép đoạn** (bo cả trên lẫn dưới; đoạn phải lấp đầy hộp thanh, không đệm trên — đệm ăn mất cung bo, góc vẫn nhìn vuông). Cao **46px máy tính / 48px điện thoại** (tab popup học sinh điện thoại lưới 2×2 gọn cùng hình học/màu), chữ 13.5px đậm 800 thẳng không nghiêng theo đoạn (bọc `span.tlab` counter-skew; điện thoại trần chữ 14px để root font lớn không cắt nhãn). **Đang chọn theo theme (tab3, Sensei chốt 21/12/2026 sau khi chụp Banner tối): sáng nền `--navy` + chữ vàng `#ffd84a`** (10,32:1), **tối nền trắng giấy `#f4f6ff` + chữ navy `--navy`** — navy chọn trùng nền panel tối nên chỉ còn chữ vàng phân biệt; trắng chọn tách hẳn khỏi đoạn chưa chọn giấy tối `#23263f` chữ sáng. Token `--tab-on-bg/--tab-on-ink/--tab-on-accent` khai một chỗ trong `css/ui.css`, mọi trạng thái chọn nhóm A/B/màu-chỉ đọc token này; dấu phụ trong đoạn chọn (● tuần hiện tại, đếm `x/y`) thừa hưởng màu chữ đoạn, chấm đỏ việc còn lại giữ đỏ, không rim vàng trên nền trắng. Đổi nền cross-fade 180ms, **không còn mảng trượt mot1 ở nhóm A** (nội dung pane vẫn vào theo hướng; giảm chuyển động tức thì). Hình học không dùng `clip-path`: đoạn nghiêng kề nhau khớp cạnh, đoạn đầu hàng/cuối hàng tràn 6px ra ngoài hộp thanh bằng margin âm, khung thanh `overflow:clip` + bo góc cắt thành đầu thẳng đứng — cơ chế cắt chỉ đúng khi đoạn cuối thật sự chạm/tràn mép phải thanh: thanh điện thoại kéo giãn hết bề ngang thì đoạn phải `flex:1 1 0` chia đều, và rule điện thoại phải khớp độ ưu tiên selector với rule máy tính đặt `flex:none` cho thanh co theo nội dung (bẫy `#bf` 21/12/2026: rule điện thoại `#bf>button` thua `#s-boss #bf>button` của máy tính, đoạn giữ bề ngang nội dung trong thanh đã giãn, đầu phải FRR nghiêng nhọn không bo vì không chạm mép để bị cắt). Một khối CSS duy nhất (khối tab1 cuối `css/ui.css`) giữ hình học mọi thanh nhóm A — không copy rule từng màn, không chồng override. **Ô tìm/nút đứng cùng hàng công cụ với thanh tab phải cùng chiều cao thanh (46px máy tính / 48px điện thoại), mép trên/dưới thẳng hàng** (Roster `#rq` + `#rfil`, Học sinh `#q` + nút Lọc cạnh `#ttabs`); thanh tab mang class dùng chung (`.filters`) phải reset margin của class đó — bẫy 22/12/2026: `#rfil` thừa hưởng `margin-bottom:14px` của `.filters`, hộp margin cao 60px bị căn giữa trong `.tools` nên thanh tab ngồi cao hơn ô tìm 7px, hai mép lệch hẳn dù chiều cao thanh đúng 46px.
- **Điện thoại hiện hết mục tab, không vuốt ngang ẩn mục (tab1, Sensei chốt 21/12/2026 15:14 sau khi kiểm iPhone thật):** mọi hàng tab nhóm A ở ≤900px phải thấy đủ mọi mục cùng lúc. Hàng ít mục chia đều một hàng (rank 6 bậc vừa một hàng như mob2 kể cả root font 20/24; PvP/loại boss/lọc Roster/chế độ Học sinh/giáp usage một hàng, nhãn dài xuống dòng trong đoạn); hàng nhiều mục quấn thành **lưới đoạn liền mạch** (Nhiệm vụ 6 tab = 3 cột × 2 hàng giữ nguyên nhãn + đếm `x/y`, tuần Banner 5 cột mỗi hàng hiện đủ mọi tuần, tab popup học sinh 2×2; chọn boss usage điện thoại giữ hàng "Boss đang xem" + sheet lưới 2 cột mob2 hiện đủ 10 boss). Hàng dưới của lưới: vách ngang mảnh, đầu hàng thẳng đứng, góc dưới bo như góc trên. Máy tính cũng ưu tiên hiện hết: chọn boss usage một hàng đủ 10 boss (đo 123px/đoạn ở 1440, nhãn dài xuống dòng trong đoạn), tuần Banner một hàng chia đều. Chấm đỏ việc còn lại **chỉ ở tab Nhiệm vụ** (mục còn việc chưa xong, hết việc tắt, `aria-label` ghi rõ số việc), không rải sang hàng khác.
- **Thanh tab gọn nhóm B (tab2, 21/12/2026):** segmented nhỏ trong thẻ/popup/cài đặt (`.settabs` Cài đặt, `.inv-tabs/.inv-chips` Kế hoạch Đầu tư — chip lọc một-chọn cũng là thanh đoạn liền mạch, không viên thuốc, `.uepick` mốc UE, `.sk-seg` biến thể skill, `.bxseg` Chi tiết/Đơn giản) dùng **cùng hình học/màu nhóm A, một cỡ nhỏ hơn: cao 40px máy tính / 44px điện thoại, bo 10px bốn góc**, đoạn lấp đầy, hai đầu thẳng đứng, vách trong nghiêng −12°, chọn theo token `--tab-on-*` như nhóm A (sáng navy/vàng, tối trắng `#f4f6ff`/navy — tab3), chưa chọn trắng/`--ink` (tối `#23263f`), nhãn `span.tlab` counter-skew, cross-fade 180ms. Điện thoại hiện hết mục không vuốt ngang như nhóm A (Kế hoạch: tab 3 mục một hàng + 5 chip một hàng lưới tỉ lệ, nhãn dài xuống dòng trong đoạn). **Màu-chỉ:** chỗ giữ hình riêng (viên sheet chọn boss `#ubgrid`, nút Đổi boss `#ubossBtn`, sidebar/danh sách mục Cài đặt `.setnav`, chip học sinh đang tuyển gacha `.gc-tgt`, danh sách bản changelog `.clog-ls`) trạng thái chọn cũng theo token `--tab-on-*` (sáng navy/vàng, tối trắng/navy). Token `--btn-on` Arona/Plana **không còn là màu chọn của tab/chip chọn-một**; chỉ còn ở checkbox Roster, slider/step skill, nút Tất cả cấp skill, lưới avatar gacha tự chọn (`.gc-pick`, nhóm C), thanh tiến trình — không xóa token.
- **Bấm:** `scale(.96)`. Nút chưa dùng được (ví dụ "Lưu" chưa sửa gì): xám, không có hiệu ứng bấm.
- **Bộ lọc học sinh dạng viên bo tròn kiểu SchaleDB (Sensei chốt 12/12/2026, fil1→fil7):** icon kèm chữ đậm 800, **đang chọn đảo nền trắng↔đen theo theme** (sáng: chưa chọn nền trắng kính, chọn nền đen chữ trắng; tối: ngược lại) — viên đảo màu là đủ biết đang chọn, **không thêm viền `--sky`, không viền vòng quanh icon**. Icon role 32px tự đảo màu theo nền viên (nền sáng icon tối, nền tối icon trắng). STRIKER đỏ / SPECIAL xanh chọn sắc độ theo nền viên để mọi tổ hợp đạt ≥4.5:1 (nền trắng: `#b3121f`/`#0b6bcb`; nền tối `#23262e`: `#ff8a94`/`#8ecbff`). **Quy tắc phân biệt (Sensei chốt 12/12/2026): chọn một = tab nghiêng trong rãnh liền mạch; chọn nhiều = viên thuốc bo tròn.**
- **Gom bộ lọc Học sinh vào popup (fil14, Sensei chốt 21/12/2026, tham khảo popup Filters SchaleDB):** màn Học sinh chỉ còn thanh tìm tên + nút **"Lọc" có chữ** (icon `rp-list.png` sẵn trong repo — repo không có icon phễu, không tự chế; badge đỏ số lọc đang bật). Bấm mở popup `#fpop`: điện thoại bottom sheet, máy tính drawer trượt từ cạnh phải rộng 440px một cột nhóm (Sensei chê modal giữa màn hai cột, tham khảo sidebar lọc dọc của SchaleDB PC; điện thoại bottom sheet giữ nguyên). Năm nhóm giữ nguyên thứ tự/logic (Vai trò, Hệ đạn, Giáp, Loại, Vị trí), nhãn nhóm riêng một hàng, viên **lưới rộng bằng nhau** (3 cột, Loại 2 cột), vùng bấm ≥44px, `aria-pressed`, lọc áp dụng ngay, chân popup cố định "Đang hiện X / Y em" (tính từ dữ liệu thật) + "Xóa n bộ lọc" + "Xem X em". Lọc đang bật hiện thành **chip gỡ được dưới ô tìm** — giấu bộ lọc mà không có chip/badge thì người dùng quên mình đang lọc. Không thêm search trong popup, Collection, sort hay lọc sao/limited. Chú thích hệ đạn/★/bấm thẻ nằm trong popup info HELP, không để trên màn chính. Nền thẻ popup gần đặc (sáng 94% / tối 96%): blur kính WebKit yếu hơn Chromium, để kính trong là chữ trang lọt qua viên lọc. Nút chân popup theo hệ nút §6, không phải viên thuốc: "Xem X em" là CTA `.go` (vàng chanh, chữ navy, nghiêng −12°, bo 6px), "Xóa n bộ lọc" là nút thường kính `--btn-bg` nghiêng −12° bo 6px, xám disabled khi n=0; chip "Xóa lọc" dưới ô tìm giữ viên thuốc nhưng nền hồng nhãn `#ff7fa6` chữ `--ink` (cấm hồng chữ trắng, §2), badge số lọc theo mẫu badge Dock `#ff3b30`.
- **Màu chữ nút và ô nhập khai tường minh:** mọi nút và ô nhập mới tự khai `color` (thường `--ink` hoặc `--btn-ink`); ô nhập kèm `-webkit-text-fill-color` cùng màu, `caret-color:var(--sky-ink)`, placeholder `--ph` với `opacity:1`. `.live button` và rule ô tìm `.tools input` trong `base.css` từng chỉ đặt font/nền mà không đặt màu — phần tử không khai màu sẽ lấy màu mặc định của trình duyệt, có máy là trắng trên nền trắng, mất chữ (bẫy pvp1, 10/12/2026: chip Meta mất tên học sinh trên Chrome của Sensei; srch1, 18/12/2026: chữ đã nhập ở ô tìm Học sinh/Roster gần như trắng trên nền trắng, môi trường kiểm chứng lại hiện đen nên không bắt được).
- **Bo góc nút trong `.live`:** `base.css` có `.live button{border-radius:999px}` độ ưu tiên cao hơn một class đơn — nút/tab mới đặt trong `.live` mà khai bo góc bằng class đơn sẽ bị đè thành viên thuốc. Khai kèm scope id của màn (ví dụ `#s-pvp .pvtab{border-radius:6px}`) hoặc đưa vào danh sách hệ nút sẵn có trong `ui.css`. Kiểm chứng bằng computed style đối chiếu mẫu thật (`.ttabs`), không chỉ nhìn code.

## 7. Icon

- **Đạn / giáp (bộ SchaleDB, `Icons/game/Type_Attack.png`, `Type_Defense.png`):** hình cho biết **LOẠI** (kiếm = đạn, khiên = giáp), **màu nền tròn** cho biết **HỆ** (bảng mục 2).
  Cỡ: 24px thường · 40px bộ lọc · 26px góc thẻ học sinh · 22px cạnh tên boss · 18px trong lịch · 30px tiêu đề popup · đĩa gacha 21px thẻ kết quả / 32px hồ sơ lớn (canvas, cùng hệ đĩa kiếm/khiên).
- **Role (`Icons/game/Role_*.png`):** hình trắng không nền, navy ở theme sáng, trắng ở theme tối.
- **Vị trí:** trong bộ lọc Học sinh chỉ chữ nghiêng đậm FRONT / MIDDLE / BACK như SchaleDB (Sensei chốt 12/12/2026, fil2 — không gắn icon `pos-*.png` vào viên lọc). Tấm vị trí của game vẫn dùng ở badge trong popup học sinh (`posIc`).
- **Emoji được thay bằng icon game** qua `js/icons.js` (bảng `MAP`). **HTML nguồn không chứa emoji làm nhãn** (hiện còn 📋👥💠⚔️🎟️🎫🎯🏆🏠📶🔇🔓🤝🧩🧮 trong chip / Dock / ô sảnh / nút — dọn dần khi chạm vào chỗ đó): JS lỗi hoặc trình đọc màn hình sẽ hiện/đọc sai. Thay bằng `<img alt="">` hoặc nền CSS kèm `aria-label` / chữ ẩn.
- **Không dùng icon / emoji mặc định trong UI.** Lục trong repo tìm icon thật trước; thiếu icon nào thì **báo người dùng thêm** file `rp-*` vào `Icons/badge/` (mọi file trong `badge/` bắt đầu bằng `rp-`). Icon mới phải thêm vào bảng `MAP` của `js/icons.js`.
- **Icon phải tương phản được với nền ở cả hai theme.** Icon tông sáng (vd `rp-info.png`) đặt trên nền kính sáng sẽ chìm: ở theme sáng, nút chứa icon đó phải có **đĩa nền mờ + viền mảnh**, và **đĩa phải tương phản với chính glyph của icon** — `rp-info.png` là glyph trắng nên đĩa là navy mờ, đĩa trắng thì glyph vẫn chìm (chốt 10/12/2026, info3).
- **Không ghi nguồn / credit cho bộ icon RidhonPota.**

## 8. Nhãn · chú thích · popup

- **Nhãn trạng thái** (`#home .tile .ttag`): viên vàng / hồng, có đuôi nhọn, nằm trên mép thẻ.
- **Nhãn rê chuột** (`.lpill::after`): cùng kiểu viên vàng có đuôi, bật lên nhẹ. Thiết bị cảm ứng không hiện.
  Khung chứa phần tử có nhãn **không được cắt tràn** (`overflow:hidden`), nếu không nhãn sẽ bị che. Nhãn cũng phải hiện khi **focus bàn phím** (`:focus-visible`), không chỉ khi rê chuột; thông tin quan trọng không chỉ nằm ở hover.
- **Thẻ nhanh dùng chung** (TA/GA, FRR, JFD): `pills()` cho icon giáp / đạn cạnh tên, `whenHTML()` cho ô ngày 1 dòng + đếm ngược. Màn mới có giáp / lịch thì dùng 2 hàm này, không viết lại.
- **Danh sách học sinh trong khung nhỏ** (đội gợi ý FRR, "Xem nhanh" TA/GA): thêm class **`.avo`**: chỉ avatar + huy hiệu ở góc, tên hiện ở nhãn vàng khi rê chuột, bấm vẫn mở hồ sơ.
- **Nguồn / chú thích dài:** luôn nằm trong nút **icon info** cạnh tiêu đề (`details.qh` → `.qhp`), không để chữ mờ ở chân khung. Icon info vẽ ở **50% cỡ vùng bấm**, vùng bấm giữ nguyên (≥44px trên điện thoại).
- **Trạng thái mùa** (`.st`): Đang diễn ra (xanh lá) · Sắp mở (vàng) · Đã kết thúc (xám).
- **Badge/chấm/bong bóng chỉ khi có việc thật cần xử lý** (uxg1, siết ở uxg2 21/12/2026): số việc còn lại, ngày còn lại của mùa đang mở/sắp mở, bản changelog chưa đọc. Số liệu tĩnh (tổng số học sinh, số mùa PvP) không gắn badge lên Dock và không làm bong bóng tile sảnh — thông tin tĩnh gập vào dòng mô tả của tile; bong bóng không có việc làm loãng tín hiệu việc thật.
- **Khóa hai mức** (uxg1, mẫu Diễn tập Hỏa lực Liên hợp): nội dung sắp mở đã biết tên/ngày thì hiện tên + trạng thái + nút Thông tin xem trước; chỉ nội dung chưa công bố mới giấu tên ("Coming soon ???" ở JFD). Không mở rộng "???" sang boss/banner/nội dung đã có dữ liệu.
- **Màn JFD (jfd1, Sensei chốt 23/12/2026):** nền là bản đồ thành phố trong game phủ toàn màn; máy tính phóng khung bản đồ 126% bề ngang để sân vận động bị cắt ở mép trái và sân thể thao nằm lệch phải như góc máy chọn diễn tập trong game, điện thoại giữ khung cắt dọc hiện đủ ba thẻ. Ba thẻ theo đúng thứ tự game: trái = đợt đang mở, nhãn "Mở diễn tập", nút chính **Vào** mở popup luật + meta; giữa = **Coming soon ???** cho nội dung chưa công bố; phải = đợt tiếp theo đã biết tên, nhãn "Diễn tập tiếp theo", thẻ khóa xám + nút phụ **Thông tin** xanh dương nhạt chữ navy như game để xem trước. Meta trong popup phải ghi ngày cập nhật/nguồn, tách Striker/Special, chip học sinh theo roster và chỉ áp cho đúng mùa đã research — mùa sau không tự thừa hưởng đội mẫu của mùa trước.
- **Popup thông tin** (mẫu: `#apop`): kính ở giữa màn, đầu popup có icon + đường kẻ màu hệ, bảng thanh %, rồi danh sách học sinh trong roster. Điện thoại: sheet trượt từ dưới lên. Đóng bằng × / bấm ra ngoài / Esc. **Không làm popup chỉ có một đoạn chữ trơn.**
- **Popup riêng cần cỡ khác popup chung:** đặt class marker trong nội dung và dùng selector `#apop:has(.marker)` để chỉnh cỡ riêng (mẫu: `.bxmtx`, `.pyrow`). **Không sửa `.apb` gốc.**
- **Loa thông báo · Changelog** (thêm 05/12, người dùng duyệt; mẫu MomoTalk trong game):
  - **Loa:** icon `Icons/badge/rp-notice.png`, 52px, góc trên trái sảnh (trong `#lobbyCast`), dùng chung cho máy tính và điện thoại.
    - Chưa đọc bản mới nhất: loa lắc nhẹ, chấm đỏ `#ff4d6a` viền trắng nháy nhẹ ở góc trên trái (cùng chấm của ô sảnh).
    - Đã đọc (đóng popup một lần): loa đứng yên, chấm tắt.
  - **Popup `#clog`:** nền giấy `--paper`, bo `--r-md`, nền sau tối mờ. Thanh tiêu đề màu `--sky`: xanh Arona ban ngày, tím Plana ban đêm. Có icon loa, chữ "Changelog" và nút × bên phải.
    - Thân popup: 1/3 trái là danh sách bản (ngày + số bản, bản đang xem có vạch `--sky`); 2/3 phải là nội dung, cuộn được.
    - ≤900px: popup gần kín màn, danh sách bản thành một hàng ngang phía trên nội dung.
  - **Chuyển động:**
    - Mở: phóng ra từ loa (0,5s), màn chào kín màu (loa to + chữ "Changelog") giữ khoảng 1s, rồi co lên thành thanh tiêu đề.
    - Đóng: thu nhanh về loa (0,22s).
    - Giảm chuyển động: chỉ hiện mờ dần, loa không lắc.

## 9. Bố cục

- **Các khung nằm cạnh nhau trên một hàng LUÔN cao bằng nhau,** kể cả khi một khung mở rộng: `align-items:stretch`, nút chính ở đáy bằng `margin-top:auto`. **KHÔNG BAO GIỜ `align-items:start`.**
- Khung bị kéo dài mà trống: xử lý bằng nội dung / bố cục, không làm khung thấp hơn khung bên cạnh.
- **Phần mở rộng** ("Xem nhanh"…) đóng sẵn, người dùng bấm mới mở.
- **Mỗi màn có ảnh phòng riêng,** phủ hết chiều ngang (`BG/`, `Spine/*/assets/*_Bg.png`), có bản đêm cho theme tối nếu ảnh có.
- **Màn có học sinh:** Spine bên trái + khung thoại kiểu game. **Màn không có học sinh:** một khung kính rộng toàn màn.
- **Tỉ lệ cột học sinh trực (uxg1, Sensei chốt 21/12/2026):** máy tính cột trực **30%** (tối thiểu 240px) : nội dung **70%** là quyết định có chủ đích — game chia vùng sân khấu gần 50:50 (thân học sinh trực : mục kế bên khoảng 40:60, đo từ ảnh game 21/12/2026) vì game là màn chơi, trang này là trang tra cứu cần nội dung. Không phóng cột trực theo game nếu chưa có mockup riêng được duyệt. Điện thoại dải trực cao 170px, sảnh 210px, giữ nguyên.
- **≤900px:**
  - Dock kính nổi ở đáy
  - sảnh lưới 2 cột (bento), TA/GA rộng gấp đôi
  - popup thành sheet từ dưới lên
  - vùng bấm ≥ 44px
- **Chuẩn màn hình kiểm nghiệm (bắt buộc, chốt 10/12/2026):** mọi thay đổi có yếu tố điện thoại phải đo đạt ở cả **430×932 (iPhone 14 Pro Max)** và **412×915 (Galaxy Quantum2)** — đo bằng engine đích khi lỗi phụ thuộc engine (WebKit cho iPhone). Điểm gãy đang dùng: **≤900px** = điện thoại · **≥1100px** = thẻ banner xếp 2 cột · **≤820px** = trang boss xếp dọc. Bộ kiểm tra tự động đo thêm **820×1180 (tablet)** và **1280×800 (laptop)** để phát hiện tràn ngang; chưa có bố cục riêng cho dải tablet/điện thoại nằm ngang thì chỉ ghi nhận kết quả đo, không tự thiết kế lại. Không có thanh cuộn ngang ở bất kỳ cỡ nào; bảng / code rộng cuộn trong khung riêng.

## 10. Chuyển động

- **Mở / đóng màn:** màn mới phóng ra từ ô vừa bấm và thu lại về ô đó. Đường cong `cubic-bezier(.32,.72,0,1)`.
- **Popup:** mờ dần + nảy nhẹ (`cubic-bezier(.2,1.25,.3,1)`). Thanh % chạy ra lần lượt, cách nhau 40ms.
- **Sheet học sinh:** kéo xuống để đóng, 2 nấc trên điện thoại.
- **Màn loading:** logo SCHALE lật như đồng xu, tắt kiểu CRT (0,25s).
- Hệ thống bật **"giảm chuyển động"** thì mọi animation chạy xong ngay.
- **Token chuyển động** (đặt tên cho số đang dùng, khai khi chạm vào chỗ đó): `--dur-fast` .12s (bấm) · `--dur-base` .22s (đóng popup) · `--dur-open` .5s (mở màn / popup) · `--ease-out` `cubic-bezier(.32,.72,0,1)` · `--ease-pop` `cubic-bezier(.2,1.25,.3,1)`. Không đặt thời lượng / đường cong lẻ.
- **Motion máy tính (mot1, Sensei chốt nhịp 240ms từ mockup 19/12/2026; tab1/tab2 bỏ mảng trượt):** mọi thanh tab chọn-một (nhóm A + B) đổi nền đoạn cross-fade 180ms, **không còn mảng chọn trượt** — đoạn lấp đầy hai đầu thẳng đứng không hợp thumb trượt. Nội dung pane vẫn vào theo hướng lệch 8px + stagger ngắn (opacity bắt đầu 0,92, tổng ≤~470ms); hover nâng thẻ học sinh 3px + ảnh phóng 1,045 + vệt sáng chéo một lần (alpha 0,20, chạy trên `::before` để không đè lớp kính mờ `::after` của thẻ), thẻ cơ chế boss nâng 2px; bấm nén 0,95–0,97, viên lọc chọn-nhiều nảy nhẹ 1,07 khi được chọn; xổ/thu 280ms. Token: `--dur-pane` .26s · `--dur-hover` .15s · `--ease-glide`. Hover chỉ khi `(hover:hover) and (pointer:fine)`, giảm chuyển động thì bỏ cross-fade/vệt sáng và nội dung vào.
- **Bẫy motion (mot1):** hiệu ứng nội dung vào **không animate cả khối panel** (cả panel mờ/lệch đọc thành nháy flash — vụ Nhiệm vụ) và **không kéo phần tử trang trí nằm tuyệt đối** vào opacity (chân dung Banner Global mờ cố định 0,18 bị kéo lên gần 1 đè chữ); chỉ animate hàng/thẻ con, opacity bắt đầu gần đích.

## 11. Âm thanh

- **Mỗi màn có BGM riêng** (`TR` trong khối BGM của `js/app.js`), mặc định 50%. Tên file trong `BGM/` **không có dấu cách**.
- Khi học sinh nói, BGM nhỏ còn 20% âm lượng đang đặt.
- Chạm học sinh thì có tiếng "pop" ngắn (tạo bằng Web Audio, không cần file).

## 12. Khả năng truy cập

- **Mục tiêu: WCAG 2.2 mức AA**, trừ hai ngoại lệ Sensei đã chốt dưới đây. Tương phản phải **đo thật** (quy tắc ở mục 2), không ước lượng bằng mắt.
- **Bàn phím:** viền focus rõ (mục 6); Esc đóng popup / màn; mọi chức năng dùng được bằng bàn phím; thao tác kéo có đường thay thế (mục 6).
- **Nút chỉ có icon:** luôn có `aria-label`. `<html lang="vi">`; thứ tự tiêu đề (h1 → h2…) không nhảy cấp; mỗi màn có tiêu đề rõ.
- **Vùng bấm trên điện thoại:** ≥ 44px, đo thật (mục 6).
- Thông tin quan trọng không chỉ nằm ở màu (mục 2) hay chỉ nằm ở hover (mục 8).
- Thông báo ngắn (toast, "Đã lưu") có `role="status"` / `aria-live="polite"`.
- **Cỡ chữ lớn (rem1, audit 19/12/2026):** chữ theo token rem (mục 3) nên cài đặt cỡ chữ trình duyệt có tác dụng. Mục tiêu: cỡ gốc 20px (Chrome "Large") mọi màn một-màn máy tính vẫn vừa một màn, không tràn ngang; cỡ gốc 24px ("Very large") dùng được, Banner/PvP/Boss cuộn thêm là chấp nhận, tên học sinh trên thẻ cắt ellipsis nhiều hơn là chấp nhận. Sửa giao diện mới phải kiểm thêm root20 ở màn liên quan.
- **Ngoại lệ đã chốt, không tự gỡ:** (1) thẻ viewport khóa phóng to trang (`maximum-scale=1.0, user-scalable=no`, Sensei chốt 04/12 vì pinch zoom làm vỡ bố cục) — test viewport trong bộ kiểm tra tự động đỏ ở điểm này là cố ý; (2) màn chặn xoay ngang `#rot` trên điện thoại (Sensei chốt 03/12 "chặn luôn, không cho xoay"). Muốn đổi hai điểm này phải hỏi Sensei và thử trên iPhone thật trước.

---

## 13. Cơ chế boss (thêm 06/12/2026, người dùng duyệt)

- **Thẻ cơ chế** (`.bxc`): icon skill 44px bo `--icr` trên nền navy + tên ngắn tối đa 3 dòng, điện thoại 4 dòng (trần chữ 16px, điện thoại 15px từ rem1 để không cắt cụt/gãy giữa từ ở cỡ chữ lớn), vạch màu bên trái theo loại: Bắt buộc `#e2456b` · Cẩn thận `#ee8a1f` · Mẹo `--sky`. Bấm mở popup `#apop`; không để chữ dài ngoài trang.
- **Avatar đội** (`.bxa`): 44px tròn. Có trong roster = viền `--sky`; chưa có = xám mờ + vòng nét đứt. Số thứ tự thẻ mở đầu ở góc trên trái, thẻ thứ 4–5 viền nét đứt.
- **Video / gif minh họa:** phần tử thứ 5 của mục `sk` (đường dẫn file). Video luôn tắt tiếng, chạy lặp, chỉ tải khi mở popup; ảnh động dùng `.gif` / `.webp`. Đặt file trong `Video/boss/`, tên không dấu cách.
- **Cập nhật 06/12 (bx4), thay cho dòng "Thẻ cơ chế" ở trên:** mọi thẻ chung một lưới, không chia nhóm, không vạch màu; loại nhận biết bằng **chấm tròn 10px góc dưới phải** (cùng 3 màu), chú thích 3 chấm đặt trên lưới.
- **Viền thẻ cơ chế (drum1 sửa kèm, Sensei quay video Binah tối 21/12/2026):** thẻ `.bxc` luôn có **viền 1px pha màu loại với `--line`** ở trạng thái thường và nền tách khỏi panel (theme tối `#22253f`, sáng hơn `--paper` một nấc — nền giấy tối trùng panel làm thẻ chìm, chỉ icon/chữ/chấm nổi). **Hover/focus-visible: viền chuyển hẳn màu loại `--k`** (Bắt buộc hồng · Cẩn thận cam · Mẹo sky) kèm ring 1px cùng màu, giữ nâng `translateY` và vệt sáng mot1; vệt sáng phải cắt trong bo góc thẻ (`overflow:hidden`). Điện thoại không hover thì viền thường vẫn đủ tách thẻ khỏi nền.
- **Popup cơ chế** (`.bxpop`): nền kính Liquid Glass theo theme (chốt lại 10/12/2026 — bản cũ ghi "luôn nền tối", không còn đúng). Bố cục theo popup skill trong game: ô icon bên trái, tên + loại chiêu + nhãn mức độ bên cạnh; khung media 16:9 viền 3px màu loại; dải chữ mô tả + "Cách xử lý" bên dưới.
- **Dải chọn boss đọc được không cần bấm (uxg2, Sensei chốt 21/12/2026):** dải `#bsel` 18 icon giữ nguyên kích thước/quấn hàng hiện hết, dưới dải có **một dòng chú thích** (`.bsel-cap`) hiện tên + chip giáp (icon đĩa khiên thật + chữ) + địa hình + thời gian trận + loại TA·GA/FRR của boss đang chọn; rê chuột/focus icon nào dòng xem trước boss đó, rời ra quay về boss đang chọn, chạm điện thoại chọn luôn như cũ. Nút icon `aria-label` ghi đủ tên/giáp/địa hình/thời gian/loại, dòng chú thích `aria-live="polite"`. Không gắn tên dưới từng icon (phá một-màn máy tính), không hàng boss ảnh nền tên lớn cho 18 boss. Sheet chọn boss mức sử dụng điện thoại (`#ubgrid`) mỗi nút có đĩa icon giáp thật cạnh tên (giáp gốc theo `BOSSES3`, boss hai giáp hiện hai đĩa), lưới 2 cột hiện hết, chọn theo token `--tab-on-*`.
- **Bố cục trang boss — khung cố định mọi boss (drum1 sửa kèm 2, Sensei giao quyết 21/12/2026 sau khi so Drum Crab với Perorodzilla):** PC cột trái cố định **320px** (chân dung + giới thiệu `.bxh`, đội/chìa khóa/nút `.bxt`, không chèn khối cao); cột phải `.bxm` lưới cố định **Stats trái rộng 360px + thẻ cơ chế phải phần còn lại luôn 2 cột** — bề ngang bảng Stats không được quyết số cột thẻ. Bảng một phase Độ khó/HP/ATK; bảng hai phase (`stbm`) nén vào cùng 360px thành 3 cột, ô HP/ATK xếp hai dòng nhãn nhỏ P1/P2, chú thích phase trên bảng, số tabular không cắt. Thẻ cơ chế luôn lưới 2 cột, hàng cao đều; boss chưa có Stats dùng cùng lưới 2 cột trải hết cột phải. Hồ sơ boss `.bxlore` là dải ngang dưới Stats+thẻ, spanning toàn cột phải, neo đáy cột, chữ kẹp 2 dòng mỗi đoạn (điện thoại 3), nguồn ở góc trên phải PC. **Một màn PC không cuộn trang, không cuộn nội bộ cột phải** cho mọi boss (boss nhiều thẻ nhất hiện tại 11 thẻ/6 hàng là ngân sách trần). Điện thoại ≤900px xếp dọc chân dung → Stats → thẻ 2 cột → đội → lore, hiện hết, tràn ngang 0.
- **Chân dung + media cơ chế boss (drum1 sửa kèm 3, Sensei bắt 22:00 21/12/2026):** `Boss_Portrait` là banner trong suốt 923×284 (3,25:1) — hero `.bxhero`, nền mờ popup `.bxpmp` và dải thẻ TA/GA `.lbg` phải **`object-fit:contain` hiện trọn hình mẫu**, không `cover` cắt hai bên/trên (cua Drum Crab bị cắt càng + chìm nền tối tới không nhận ra). Hero/dải thẻ căn trên để hàng tên nằm trong dải gradient dưới hình, nền radial sáng hơn panel một nấc cả hai theme cho boss tối tách nền. Ngoại lệ duy nhất: portrait dọc Set (566×1045) gắn class `tall`, `cover` căn trên 10% — contain thu nó thành vệt 65px. Media minh họa chiêu đặt `video/boss/<Boss>/*.webp`, phần tử thứ 5 của thẻ `sk` (đường dẫn hoặc mảng + thumbnail); GIF nguồn convert webp động nén (400px, 8fps) không chép GIF gốc nhiều MB, ghi nguồn ảnh trong team notes/README của gói.
- **Đội theo độ khó (drum1, 21/12/2026):** boss có nhiều đội theo độ khó thì cột trái vẫn chỉ một đội avatar (đội phổ thông nhất), thêm trường `teams` `[tiêu đề, striker, special, ghi chú]` và nút **Đội độ khó** trong hàng nút cột trái mở popup liệt kê đủ đội bằng chip học sinh + ghi chú; khi có `teams`, nhãn nút rút gọn (Đội độ khó / Diễn biến / Gợi ý thay) để ba nút vừa một hàng, không quấn lòi mép một-màn. Bảng Stats hai phase dùng `stbm` + `stbh` (tên phase cho chú thích P1/P2, bảng nén 3 cột như luật khung cố định ở trên). Số chưa kiểm chứng (HP bộ phận, công thức gauge, timeline) ghi rõ chưa kiểm chứng hoặc bỏ, không ghi số đoán; lịch raid chưa patch notes ghi rõ dự đoán.

## 14. Thanh cuộn · pattern trình bày đã chốt (thêm 10/12/2026)

- **Thanh cuộn toàn trang (scroll1):** mỏng kiểu viên thuốc nổi, track trong suốt, thumb màu theo theme (`--sb-t`); Firefox `scrollbar-width:thin`. Các chỗ chủ ý ẩn thanh cuộn (hàng cuộn ngang, rãnh chip) vẫn ẩn.
- **Bảng rộng trên điện thoại → xếp thẻ dọc** (mẫu: bảng Pyroxene theo event, pyro8): ẩn đầu bảng, mỗi hàng thành một khối — tên + số tổng ở dòng đầu, các khoản thành phần thành nhãn–số bên dưới, ô trống / 0 thì ẩn. PC giữ nguyên dạng bảng. Không bắt người dùng vuốt ngang để đọc số.
- **Dự báo tài nguyên theo banner → ô nhập số dư ngay trong popup dự báo** (mẫu: Pyroxene, pyro9): nhập số đang có (lưu khóa `ba_pyr` qua helper `LS`; chuyển chỗ nhập thì **dùng lại khóa cũ** để số người dùng đã nhập không mất), mỗi hàng banner hiện tổng = số dư + phần thu thêm cộng dồn nếu không tiêu, kèm số lượt quay và mốc chắc chắn 24.000; bỏ trống ô thì hàng chỉ hiện phần thu thêm cộng dồn. Ô nhập tài nguyên không nằm ở màn khác với nơi tính.
- **Đoạn chữ dài trên điện thoại → kẹp 2 dòng + nút "Xem thêm"** mở tại chỗ (mẫu: đánh giá banner, bnv1): nút chỉ hiện khi chữ thật sự bị kẹp. PC hiện đầy đủ.
- **Hàng tab trên điện thoại → hiện hết mục, không vuốt ngang ẩn mục** (tab1, Sensei chốt 21/12/2026, thay luật cuộn ngang bnv1 cho hàng tab): chia đều một hàng hoặc quấn lưới đoạn liền mạch theo mục 6. Dải icon boss `#bsel` không phải tab chữ, giữ quấn hàng icon như cũ.
- **Nhiều thẻ trên PC → xếp 2 cột bằng `column-count`** (mẫu: thẻ banner ≥1100px, bnv1): đầu thẻ bắc cả 2 cột, mỗi thẻ `break-inside:avoid`. Grid từng thử: hàng bị kéo theo thẻ cao nhất, phí chỗ hơn.
- **Bước lộ trình dài có học sinh được nêu tên → tóm tắt ngắn + dải avatar + nút xổ xuống** (mẫu: bước 1–2 Người mới, new15): ngoài thẻ chỉ để câu chốt và avatar kèm tên mọi em được nhắc trong chữ (bấm avatar mở hồ sơ); nút xổ xuống toàn chiều ngang, cùng ngôn ngữ thanh + mũi tên của `details.lqk`, mở panel nhóm học sinh theo tình huống, mỗi em một hàng avatar 48px + tên + một lý do rõ ràng, nhóm "không ưu tiên" ghi bằng chữ chứ không chỉ làm xám ảnh. Hàng học sinh ở đây **không dùng chip `nm()`** vì chip đó mang nhãn UE / "chưa có · mượn" theo roster của Sensei, sai với tài khoản mới.
- **Ảnh khác tỉ lệ khung trong popup → giữ tỉ lệ gốc + nền blur** (mẫu: popup chiêu boss, zoom1): lớp nền là chính bức ảnh phóng phủ kín + blur + tối đi; ảnh chính fit trọn, **zoom 1–4× bằng cuộn chuột / chụm 2 ngón, kéo để di chuyển**, bấm đúp đổi 1× ↔ 2,5×, đổi ảnh là reset zoom. Video không áp dụng.

## 15. Độ mới của dữ liệu · roster mẫu (thêm 12/12/2026, design21)

- **Mọi khối có ngày** (banner, TA/GA, FRR, JFD, kế hoạch UE, tier) hiển thị **"Cập nhật <ngày> · nguồn"** trong icon info hoặc chip nhỏ cạnh tiêu đề. Lịch Global dự đoán gắn chip **"Dự đoán"** (xám, có icon info giải thích), không dùng màu mới.
- **Nội dung có mốc ngày phải có hạn:** câu khuyên kiểu "trước 1/12" **không viết cứng trong HTML**; sinh từ dữ liệu có trường `exp` (ngày hết hạn). Qua mốc, UI tự ẩn câu đó hoặc đổi thành "đã qua". Mục "Mùa" dùng `.st` (Đang diễn ra / Sắp mở / Đã kết thúc) đã có sẵn, hãy dùng chung.
- **Cảnh báo dữ liệu cũ:** khối có lịch cập nhật mà quá **14 ngày** chưa cập nhật thì hiện chip "Dữ liệu có thể cũ". Không gắn cảnh báo này cho nội dung tĩnh (guide boss, BIO…) — ở đó ghi ngày rà soát trong icon info là đủ.
- **Triển khai (maint2, 23/12/2026):** một helper `freshLine`/`staleChip`/`tierDate` trong `js/app.js` sinh dòng "Cập nhật <ngày> · nguồn" + chip cũ quá 14 ngày cho tier (Game8 JP, ngày lấy từ `TIER.u` — không ghi cứng ngày tier ở bất cứ chỗ hiển thị nào), usage (Plana Stats qua YuzuTrends, `USAGE.u`) và lịch live TA/GA + banner (Joe, `LIVE.updated`, ghi rõ dự đoán). Chip dùng hệ `.st.off` + class `stale-chip` cuối `css/ui.css`.
- **Roster mẫu:** khi người dùng **chưa lưu roster thật**, mọi câu kiểu "Bạn đã nâng xong…", "Bạn có 2.595 Eligma" phải đổi sang giọng trung tính "Roster mẫu…" kèm nhãn **"Roster mẫu"** ở sảnh. Chỉ dùng giọng "của bạn" sau khi bấm **Lưu**.
- **Khóa lưu trên trình duyệt:** khóa mới đặt theo quy ước `ba_*` và **luôn đọc/ghi qua helper `LS.get / LS.set`**, không dùng `localStorage` trần (chết ở origin mờ — bẫy trong HANDOFF).

## 16. Chia sẻ (thêm 12/12/2026, design21)

- **Hash ổn định:** `#banners`, `#live`, `#tier` không đổi tên. Muốn đổi thì giữ bí danh cũ.
- **Ảnh xem trước:** `og:image` riêng **1200×630** (tên trang + banner / boss hiện tại) và `twitter:card = summary_large_image`. Không dùng icon apple-touch làm ảnh xem trước (hiện trạng đang dùng, sửa khi có ảnh 1200×630).

## 17. Trạng thái giao diện · ô nhập · lớp chồng (thêm 12/12/2026, design21)

- **Đang tải:** khung xương (skeleton) bằng khối kính đúng kích thước, không để bố cục nhảy; màn loading toàn app chỉ lần đầu.
- **Trống:** icon game + 1 câu ngắn + 1 nút hành động (vd roster trống → "Mở Roster").
- **Lỗi / mất mạng:** 1 câu ngắn + nút **"Thử lại"**; nếu có dữ liệu đã lưu thì vẫn hiện kèm nhãn "Dữ liệu đã lưu".
- **Toast** ("Đã lưu", "Đã xuất file"): kính, nằm trên Dock, 3 giây, `role="status"`.
- **Nút nguy hiểm** (Bắt đầu lại, xóa roster): chữ `--danger` `#b4192f` (6,73:1 trên trắng), **luôn có hộp xác nhận**. Không dùng vàng `--ylw`.
- **Ô nhập / tìm kiếm:** cao **44px**, bo `--r-md`, viền kính, focus theo mục 6; chữ **≥16px trên điện thoại** (iOS tự phóng to khi focus vào ô nhỏ hơn 16px); placeholder `--ph`; có nút × xóa nội dung.
- **Lớp chồng (z-index) — hiện trạng, không tự đặt thang mới:** `.apop` 120 · `.tos` 140 · `#boot` 9999 · `#rot` 2147483647, còn lại là giá trị nhỏ 0–80 trong từng màn. Thêm lớp mới thì đối chiếu bảng này và chụp kiểm chứng chồng lớp thật; muốn chuẩn hóa thành token phải lập bảng đối chiếu giá trị thật và làm gói riêng.

## 18. Kiểm tra tự động (thêm 12/12/2026, design21)

Bộ công cụ nằm ở gốc repo (xem `README-TOOLING.md`, đã push 12/12/2026). `npm run check` = **Stylelint** (`.stylelintrc.json`) + **luật riêng** (`tools/check-rules.mjs`) + **Playwright / axe-core** (`tests/`). **Trạng thái:** Stylelint và luật riêng đã chạy thật; phần Playwright **chưa chạy thử** trong môi trường soạn gói — lần chạy đầu trên máy Sensei có thể cần chỉnh nhỏ, đừng tin là đã xanh sẵn.

| Luật trong file này | Ai kiểm |
|---|---|
| Dùng token màu / cỡ chữ / bo góc, không giá trị lẻ (mục 2–4) | Stylelint (cảnh báo, hạ ngưỡng dần) |
| Cấm `align-items:start`, cấm `clip-path: polygon` (mục 4, 9) | Stylelint (lỗi) |
| Vàng chỉ ở `.go` (mục 2) | `check-rules.mjs` |
| Sửa `css/` / `js/` thì tăng khóa cache + ghi `_TEAM_NOTES.md` | `check-rules.mjs` |
| Tương phản, `aria-label`, `lang` (mục 12) | axe-core (WCAG 2.2 AA), 2 theme |
| Không tràn ngang; vùng bấm ≥44px trên điện thoại (mục 6, 9) | Playwright, 430/412/820/1280 |
| Chữ trên nền ảnh phòng, hover-only, nội dung hết hạn | **Kiểm tay** (máy chưa đo được) |

- **Baseline là cái khóa (ratchet), không phải chỗ giấu lỗi:** chỉ chạy `npm run baseline` khi lỗi **giảm**, hoặc khi Sensei chấp nhận tạm và có ghi lý do trong `_TEAM_NOTES.md`. Test viewport khóa zoom đỏ là ngoại lệ đã chốt (mục 12), không "sửa" bằng baseline.
- Agent sửa code: chạy `npm run check` khi môi trường cho phép và dán kết quả trước khi báo xong; không chạy được thì nói rõ chưa chạy, không báo xanh thay. Luồng giao việc giữ nguyên: agent trả file + đường dẫn đích, **Sensei chép, kiểm localhost, tự push** — không tự đổi sang nhánh/pull request khi chưa được chốt.
- Đổi luật trong file này thì **cập nhật cấu hình kiểm tra tương ứng** cùng lúc.

## 19. Gacha mô phỏng phong bì tuyển dụng (thêm 13/12/2026, Sensei duyệt)

- **Lối vào:** icon `Icons/badge/rp-recruitment.png` ở Banner Global, **cùng hàng và bên trái** icon Pyroxene (máy tính trong khung `#banners`, điện thoại cố định dưới thanh bar như icon Pyroxene). Hai nhãn vàng **luân phiên** trên chu kỳ 18s, không hiện cùng lúc; nhãn Pyroxene dịch qua khỏi icon Gacha và bỏ đuôi tam giác để không đè/gây hiểu nhầm sang icon Gacha. Nhãn Gacha: **"Thử mở phong bì tuyển dụng?"**. Hover/focus hiện nhãn ngay, `aria-label` đầy đủ (mục 7, 8).
- **Popup** dùng `#apop` chung, cỡ riêng bằng marker `.gacharow` (mục 8): điện thoại gần full màn, **máy tính rộng tới 1120px hai cột (điều khiển trái, canvas phải rộng 52dvh), vừa một màn không cuộn — mở rộng chiều ngang, không kéo dài chiều cao** (gacha2, Sensei chê bản gacha1 nhỏ như điện thoại trên PC), canvas giữa popup: phong bì mặt sau nắp xanh (`Icons/gacha/schale-envelope-back-clean.png`) kéo cắt dưới nắp — mảnh giấy phía trên đường cắt tách/peel theo tay rồi bay rơi khi cắt hết, miệng túi hở tối, chồng hồ sơ trồi từ trong túi lên trong lúc thân túi còn che nửa dưới rồi mới chìm mờ đi (gacha12, Sensei chê bản cũ hồ sơ hiện từ hư không), chồng hồ sơ mặt theo sao (`gacha_r1/r2/r3.png`: 1★ xanh dương, 2★ vàng, 3★ cầu vồng), chỉ nắm mép trái/phải mới nghiêng giả 3D quanh trục dọc hé mép hồ sơ sau (mép 3★ hồng `#FEC1FF`), vuốt giữa chỉ trượt qua hồ sơ kế; giữ nguyên thứ tự bốc theo tỉ lệ, 3★ nằm vị trí nào cũng được, không xếp sao tăng dần; tới hồ sơ 3★ chưa biết là ai chạy VFX silhouette/halo ~1,2 giây (bấm bỏ qua), nền chồng hồ sơ theo sao: 3★ hồng tím tia sáng/tam giác bay, 1★/2★ xanh ít VFX hơn (gacha10), cuối hiện toàn bộ kết quả (chỉ xem, không bấm mở hồ sơ). Hồ sơ phải đủ **màu theo sao + số sao + đạn + giáp + tên + avatar** (+ Striker/Special, vai trò, nhãn MỚI/ĐANG TUYỂN). **Trên thẻ kết quả và hồ sơ lớn, đạn/giáp hiện bằng đĩa icon kiếm/khiên màu hệ, không chữ "đạn/giáp + màu"** (Sensei chốt 23:52 21/12/2026, sửa kèm drum1 — chữ chỉ còn ở chip/popup/bảng ngoài canvas); sao cấp học sinh vẽ bằng icon vàng thật `Icons/badge/rp-star.png` (đã có sẵn, sti1), không vẽ đa giác sao, kể cả số sao ở đầu hồ sơ. Ảnh canvas gacha (avatar/icon) tải lỗi phải **tự thử lại** (2 lần, kèm khóa chống cache) — lỗi tải một lần không được để ô avatar trống xanh suốt phiên popup. Nút quay dùng icon thật `rp-x1.png`/`rp-x10.png`, x10 là CTA `.go` (vàng chỉ ở `.go`, mục 2); vùng bấm ≥44px, thao tác kéo có nút Bỏ qua/Xem hết + phím mũi tên thay thế (mục 6, 12); đang thao tác trên canvas thì vuốt không đóng popup, đóng bằng ×/Esc/thanh kéo.
- **Dữ liệu:** pickup lấy từ **banner Global đang mở** trong `BAN` (chọn em mục tiêu khi banner có nhiều em 3★; pity/spark giữ riêng từng em); **banner tự chọn** (gacha14, Sensei chốt 17/12/2026): nút dashed kế bên các em đang chạy, mở popup chọn học sinh phủ trong popup gacha (giữ tỉ lệ popup máy tính hai cột/điện thoại sheet, lưới 6 cột máy tính/3 cột điện thoại, có tìm tên, cuộn trong lưới) gồm **mọi em 3★ đã ra mắt Global kể cả limited/Fest/archive** (gacha15, 211 em; maint1 23/12/2026 thêm Kasumi (Swimsuit) thành 212 em; dữ liệu phụ `a` trong `data/gacha.js`, lệch banner vẫn bốc pool thường trực); nhãn nút tự chọn căn giữa; em chọn là pickup 0,7%, **tỉ lệ 3★ 3% như banner thường kể cả khi banner đang chạy là Fest**, pity 100/spark 200 giữ riêng, lựa chọn nhớ trong `ba_gacha` (`custom`/`mode`); avatar trong picker/nút tự chọn phải `pointer-events:none` vì `avImg` mang `data-stu` mở hồ sơ học sinh, pool thường trực ở `data/gacha.js` sinh từ SchaleDB (Global đã ra mắt + thường trực; limited/welfare/Fest/Archive loại ra, pickup limited được cộng lại lúc chạy). Học sinh thường trực mới ra mắt Global thì **sinh lại `data/gacha.js` bằng `scripts/gen_gacha.py`**, không thì pool thiếu em đó; SchaleDB chậm cờ Global vài ngày thì thêm em vào `MANUAL_ADD` trong script kèm lý do/ngày (script tự cảnh báo khi SchaleDB bắt kịp để gỡ override). Tỉ lệ 1★ 78,5% · 2★ 18,5% · 3★ 3% (Fest 6%), pickup 0,7%, suất 10 của x10 bảo đảm ≥2★; **Pity 100** bảo đảm 3★ với 50/50 ra học sinh trong banner, **lượt 200 là spark: nhận thẳng học sinh trong banner** (Sensei chốt thuật ngữ 13/12/2026, không gọi Charge), ra pickup thì pity của em đó về 0.
- **Ví mô phỏng** 24.000 Pyroxene **reset mỗi ngày** (ngày VN), lưu khóa `ba_gacha` qua helper `LS` cùng pity/spark/thống kê/đã thấy; tuyệt đối không đụng `ba_pyr`. Không có ô demo ép kết quả trên trang thật. Âm thanh chưa làm (chờ Sensei xem bản này), chỉ rung nhẹ Android khi lật ra 3★.


## 20. Quét học sinh bằng AI j7x6 — bản lai chính (chốt 13/12/2026, Sensei duyệt)

- **Lối vào:** một nút duy nhất **Quét ảnh/video** trong Roster (nhãn không ghi AI/j7x6; credit j7x6 trong popup + mục Bản quyền & nguồn trong Cài đặt). Nút Quét video cũ và Quét AI (beta) đã gỡ sau đo A/B; code scanner cũ còn chết trong `js/app.js`, dọn sau khi push bản này.
- **Đầu vào:** video quay màn hình chi tiết học sinh (Basic Info) hoặc một ảnh chụp màn hình đó. Popup nói rõ lần đầu tải khoảng 11 MB model, video/ảnh xử lý ngay trên máy, không tải lên.
- **Pipeline lai:** lấy frame/gộp nhóm/OCR lô của j7x6 (seek từng mốc fps 5/3,2/2,4/1,8 theo độ dài, seek theo sự kiện chống kẹt iPhone VFR, MAD 7,0 giữ frame nét nhất, không loại nhóm 1 frame, OCR tên lô PSM 6) + cứu hộ của Schale (multi-crop PSM 7/8, strip nameplate, OCR đa ngưỡng 150/195 phóng 3×, khớp tên 0,62 + chặn mơ hồ, đọc Lv). Không dùng fps 4 của v2 sạch.
- **Số đo A/B video 216 em máy Sensei:** lai **213 em/hơn 2 phút**, sạch v2 nguồn 181/3 phút, sạch ai3 173/1 phút 58, beta cũ ~100. Lai thắng phục vụ cộng đồng nên là bản chính.
- **Kết quả:** bảng rà soát sửa được (Lv/sao/UE/Skill/Gear), ô chưa chắc viền vàng + nhãn chữ, chỉ Áp dụng mới ghi roster. Tên không nhận diện được thì bỏ qua và báo số khung bỏ qua.
- **Credit/giấy phép:** popup và mục Bản quyền & nguồn ghi **j7x6** kèm link GitHub; model `models/ai-scanner/`, `LICENSE-AGPL-3.0.txt`, `NOTICE-AI-SCANNER.md`. Không gỡ credit khi sửa scanner.

## 21. Tab Kỹ năng popup học sinh — nền dữ liệu (ski1, Sensei chốt 18/12/2026)

- **Trật tự tab đã chốt:** Cơ bản → **Kỹ năng** → **Nâng cấp** → Meta & Raid (tab cũ "Kỹ năng & trang bị" đổi tên "Nâng cấp"). Tab Kỹ năng ghi thông tin đầy đủ cho người mới, giữ số liệu chính; tab Nâng cấp chỉ lo cấp nên nâng/thứ tự/trang bị/UE.
- **Dữ liệu:** `data/skills.js` sinh tự động bằng `tools/gen_skills.py` từ SchaleDB, khóa theo tên học sinh (Hoshino (Armed) có thêm khóa dạng Tank/Dealer; em mới JP chưa lên trang mang cờ `jpOnly`). **Không sửa tay `data/skills.js`** — sửa `tools/skill-desc-vi.json` (mô tả tiếng Việt, chỗ trống `<?n>` khớp Parameters, thuật ngữ `[[loai:Ten|nhan]]`) và `tools/skill-terms-vi.json` (từ điển tooltip + ánh xạ icon `Icons/status/`) rồi chạy lại script. Mô tả chưa dịch mang cờ `vi:0` và giữ tiếng Anh gốc trong dữ liệu — **gắn UI không được đăng nguyên tiếng Anh đó**, phải dịch hoặc ghi rõ chưa dịch.
- **Icon kỹ năng:** `Icons/skill/` 152 file WebP duy nhất, tải từ schaledb.com bằng `get_skill_icons.ps1` (phải có User-Agent trình duyệt, không thì 403; GitHub SchaleDB thiếu 50 icon mới). UI chỉ tải icon của em đang mở.
- **Hiển thị khi gắn UI (gói sau):** thẻ Normal Attack gọn để đầu; thanh kéo cấp từng kỹ năng kèm nút −/+ và nhãn Lv, mặc định cấp tối đa, nút Tất cả Lv1/Tối đa; ES gạt ES/ES+ (UE2), Basic gạt bản thường/Basic+ khi có GearPublic; thuật ngữ gạch chân + tooltip rê chuột/chạm/focus, màu phân biệt buff/debuff/chỉ số (không đỏ hết, màu không là tín hiệu duy nhất — mục 2).
- ski1 chỉ đặt nền dữ liệu/icon/từ điển, **chưa gắn giao diện**; trang chạy như cũ.
- **ski2 (18/12/2026):** dịch mô tả đợt 1 nhóm ưu tiên (tier SS+/SS/S/A + banner Global sắp tới + meta raid top 50) — độ phủ 1.079/1.513 mô tả (71%); còn 434 mô tả chưa dịch (123 em × EX/Basic/Sub + 49 GearPublic + 16 kỹ năng triệu hồi) để ski3. **Kỹ năng vật triệu hồi theo cấp EX của người triệu hồi** (Wikiru Iroha; Toramaru tối đa 377%, không phải 531%): generator cắt Parameters còn 5 giá trị, `max:5`, cờ `lvlBy:"ex"` — thẻ triệu hồi không có thanh kéo riêng, đổi số theo thanh kéo EX.
- **ski3 (18/12/2026):** dịch nốt toàn bộ mô tả còn lại — độ phủ **1.539/1.539 (100%)**, không còn cờ `vi:0`. **Kỹ năng dạng 2 nằm ở trường `ExtraSkills`** của SchaleDB JSON (ski2 chưa thấy nên khai tay Kokoro/Rana; ski3 bỏ khai tay, generator đọc thẳng): 28 kỹ năng dạng 2 của 18 em (Toki Abi-Eshuh cost 5 tia 167/1153/230%, Kisaki (Swimsuit) cost 0 hồi cost 2500, Ibuki (Swimsuit) Crit DMG 60,7%, Neru (School), Hina (Dress) 3 nốt, Mika (Swimsuit)/Rabu/Aris (Armed) 2–3 dạng, Basic dạng 2 của Toki/Shiroko*Terror/Utaha (Cheer Squad)…) sinh thành danh sách `x` trong kỹ năng cha, dịch ở khóa `exx/basicx/gearx` cùng thứ tự. Dạng 2 không cost có dãy thông số 10 giá trị (hào quang khi triệu hồi: Hatsune Miku, Izumi (New Year), Azusa (Racing), Kurumi) — `max` theo độ dài dãy, gói UI quyết thanh kéo theo cấp nào. Vật triệu hồi nhiều kỹ năng (Sena 2 kỹ năng trùng tên, Reisa (Magical) 3) dịch dạng danh sách theo thứ tự. Icon kỹ năng nay 154 file (thêm `COMMON_SKILLICON_SUMMON`, `SKILLICON_CH0334_EXSKILL`). Thẻ Normal Attack: chỉ 7 em có câu viết tay, 186 em có dữ liệu hit/băng đạn để UI sinh thẻ gọn, 92 em Support không đòn thường.
- **Bẫy định dạng thông số khi gắn UI:** Parameters có giá trị không phải số thuần — `20s`/`3.9s` (đổi thành giây + dấu phẩy thập phân), `1.5&times;`, mảnh câu tiếng Anh (Eimi (Swimsuit), Izumi, Chinatsu…), chữ `one/two/once`, `1 debuff`; mô tả còn thẻ `<kb:1>` (khoảng cách đẩy/kéo, Mine/Aoba). Khâu hiển thị phải định dạng/dịch các giá trị này, không thay nguyên văn vào câu tiếng Việt.
- **ski4 (18/12/2026) — gắn UI thật:** popup học sinh đủ 4 tab Cơ bản → Kỹ năng → Nâng cấp → Meta & Raid (tab cũ "Kỹ năng & trang bị" đổi tên "Nâng cấp", nội dung giữ nguyên; điện thoại rãnh tab xếp lưới 2×2). `data/skills.js` nạp lười khi mở tab Kỹ năng lần đầu (có trạng thái đang tải/lỗi + nút Thử lại), icon chỉ tải của em đang mở. Thẻ theo mockup đã duyệt: Normal gọn để đầu (92 em không đòn thường ghi rõ không có; 186 em sinh câu từ hit/băng đạn/tầm, 7 em câu viết tay), EX, Basic (+gạt Basic+/trang bị yêu thích), Enhanced gạt ES/ES+ dùng chung cấp, Sub, kỹ năng dạng 2 ngay sau thẻ cha, thẻ vật triệu hồi sau EX đổi số theo thanh kéo EX. Thanh kéo cấp từng kỹ năng + −/+ + nhãn Lv, mặc định tối đa, Tất cả Lv1/Tối đa; Hoshino (Armed) gạt Tank/Dealer đổi chân dung + toàn bộ thẻ. **Dạng 2 cùng số cấp với thẻ cha** (EX dạng 2 Lv1–5, Basic dạng 2 Lv1–10) đi theo thanh kéo của thẻ cha, ghi rõ trên thẻ; **dạng 2 không cost dãy 10 giá trị** (hào quang triệu hồi Hatsune Miku/Izumi (New Year)/Azusa (Racing), Kurumi Iron Defense) có **thanh kéo riêng Lv1–10** — nguồn không nói cấp nào trong game quyết dãy này nên không gán bừa cho EX/Basic, mặc định tối đa như mọi thẻ. Thuật ngữ gạch chân chấm + icon `Icons/status/`, màu buff xanh lá / debuff+CC đỏ / chỉ số cam / đặc biệt `--sky-ink` (đo tương phản cả hai theme, không đỏ hết), tooltip rê chuột/chạm/focus; thuật ngữ thiếu icon (19) hiện không icon, chưa chắc icon (12) vẫn hiện icon ứng viên — danh sách theo `iconState` trong `tools/skill-terms-vi.json`, chờ Sensei bổ sung/xác nhận icon. Bẫy định dạng thông số xử lý ở khâu hiển thị (`skParam`): giây, ×, mảnh câu tiếng Anh, `one/two/once/twice`, `<kb:1>` → "nhất định", dấu phẩy thập phân.
- **ski5 (18/12/2026):** ô icon kỹ năng nhuộm màu theo loại đạn của học sinh (`STAT[tên].a`, Nagisa (Swimsuit) là Sonic tím): Explosive `--exp` đỏ / Piercing `--pie` vàng / Mystic `--mys` xanh dương / Sonic `--son` tím / Corrosive `--cor`, gradient sáng dần bằng `color-mix`, áp mọi thẻ gồm Normal/dạng 2/triệu hồi, glyph trắng giữ nguyên. Thẻ Normal Attack dùng `Icons/badge/rp-attack.png` sẵn trong repo (không có icon Normal Attack riêng trong `Icons/skill/`). Tab Kỹ năng thu padding ngang `.gpane` 20px → 12px để card dãn hết bề ngang cột phải (đo PC: khoảng trống mép phải 20px → 12px, card 558,8px → 574,8px ở popup 1000px).
- **ski6 (18/12/2026):** thanh kéo popup (`.gbox.sheet>.grab`, cao 24px, absolute mép trên) không được đè rãnh tab: bản hai cột (≥761px) `.gtabs` chừa `padding-top:32px` riêng cho thanh kéo (trước 12px nên viên kéo chồng lên mép rãnh 2,5px, vùng kéo chồng 12px; sau: viên kéo cách rãnh 17,5px, vùng kéo cách 8px). Điện thoại giữ 12px vì dải chân dung đã tách thanh kéo khỏi tab. **Bẫy:** thêm thanh tab/nội dung sát mép trên popup sheet phải trừ chiều cao thanh kéo, đừng chỉ nhìn padding của khối con. Bốn tab chia đều lấp hết rãnh tới sát nút × (`#gtabs .seg button{flex:1 1 0}`, chữ căn giữa; điện thoại lưới 2×2 lấp hết bề ngang) — **bẫy specificity:** rule rãnh tab chung chứa ID trong `:is()` (`#s-new .nw-tabs`) nên `flex:none` của nó thắng mọi rule `.gtabs .seg button`, tab dồn trái trống ~150px bên phải rãnh; muốn thắng phải dùng selector ID.

---

## Khi thêm thành phần mới: kiểm tra nhanh

1. Dùng token có sẵn (màu, cỡ chữ, khoảng cách, bo góc), không đặt số lẻ.
2. Đủ theme sáng **và** tối? Đủ ≤900px?
3. Vàng chỉ ở `.go`? Nút nghiêng −12° bo 6px? Nút và ô nhập mới đã khai `color` tường minh (ô nhập kèm `-webkit-text-fill-color`, caret và placeholder) và bo góc thắng được `.live button` chưa (kiểm computed style, mục 6)?
4. Khung cạnh nhau cao bằng nhau (`stretch`, không `align-items:start`)? Cột lệch nhau thì cân lại bố cục, không để khung lơ lửng kết thúc giữa chừng?
5. Thông tin dài đã cất vào icon info, popup hoặc "Xem nhanh" chưa? Màn vẫn vừa 1 cửa sổ?
6. Đã tăng khóa cache trong `index.html` (chèn `d=` riêng, không thay nguyên chuỗi `?v=`) và ghi vào `_TEAM_NOTES.md`?
7. Chữ nhỏ dùng `--sky-ink` (không dùng `--sky`/`--cy`)? Màu tier chỉ làm nền? Có thông tin nào chỉ dựa vào màu hoặc hover không? Chữ trên kính đã kiểm ở vùng ảnh tối nhất chưa?
8. Vùng bấm ≥44px đo thật, có focus rõ, thao tác kéo có đường thay thế bằng nút/phím?
9. Khối có ngày đã có "Cập nhật" / "Dự đoán" và hạn (`exp`)? Chưa lưu roster thật thì chữ vẫn giọng "Roster mẫu"? Khóa lưu mới là `ba_*` qua helper `LS`?
10. `npm run check` đã chạy (hoặc đã nói rõ chưa chạy được)? Lỗi mới đã xử lý, không giấu bằng baseline?
