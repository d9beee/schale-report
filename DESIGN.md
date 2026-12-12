# DESIGN · Ngôn ngữ thiết kế Schale Report

Cập nhật: 12/12/2026 (ux1). **Mọi AI / người sửa giao diện đọc file này trước** (cùng `_TEAM_NOTES.md` và `CODEMAP.md`).
Quy tắc ở đây thắng thói quen riêng. Muốn đổi quy tắc: hỏi người dùng trước, rồi sửa file này.

Tên gọi: **Apple Liquid Glass + UI Blue Archive** (tablet Schale trong game).

---

## 1. Nguyên tắc chung

- Report là **tablet Schale**: mỗi chức năng là một "màn" (sảnh, Dock, học sinh trực bên trái, phòng nền phía sau).
- **60-30-10:** 60% nền phòng + kính, 30% cấu trúc navy, 10% màu nhấn.
- **Thông tin nhanh gói trong 1 màn, hạn chế cuộn.** Chi tiết cất trong popup, "Xem nhanh" (`details.lqk`) hoặc nút **icon info** (`details.qh`).
- **Icon thay chữ khi icon đã đủ nghĩa.** Tên đầy đủ: nhãn vàng khi rê chuột + `aria-label`.
- Chạy được ở **≤900px** và **cả theme sáng / tối**. Không code chết, không code trùng, mỗi khối có comment tiếng Anh ngắn.

## 2. Màu

### Theme sáng · Arona (06:00–18:00 giờ VN)
| Token | Giá trị | Dùng cho |
|---|---|---|
| `--bg` | `#f3f8fd` (+ lưới 28px mờ) | nền trang |
| `--paper` | `#ffffff` | giấy, thẻ |
| `--ink` | `#15304d` | chữ chính |
| `--muted` | `#5d7088` | chữ phụ |
| `--muted-on-glass` | `#3a4b61` | chữ phụ trên kính (đạt 4.5:1) |
| `--sky` | `#1597f0` | màu nhấn |
| `--sky-soft` | `#e3f2ff` | nền nhấn nhạt |
| `--cy` | `#00aeef` | hành động phụ, vạch tiêu đề |
| `--navy` | `#1e2b3e` | cấu trúc, chữ nút, trạng thái "đang chọn" |
| thanh trình duyệt | `#6CC4FF` | `window.THC.light` |

### Theme tối · Plana (18:00–06:00)
| Token | Giá trị |
|---|---|
| `--bg` | `#0e0f1d` |
| `--paper` | `#181a2e` |
| `--ink` | `#e7e9fb` |
| `--muted` / `--muted-on-glass` | `#9aa0c4` / `#cfd3f0` |
| `--sky` (màu nhấn) | **tím Plana `#8b7cf6`** |
| `--sky-soft` / `--cyan` | `#25224a` / `#b6a8ff` |
| thanh trình duyệt | `#1E222D` |

### Màu riêng
- **Vàng chanh `--ylw:#fde100`** (viền đáy `--ylw2:#d4bc00`): **CHỈ cho nút CTA chính `.go`**.
- **Nhãn trạng thái:** vàng `#ffd84a` (thời gian còn lại, nhãn rê chuột) · hồng `#ff7fa6` (đang diễn ra / cần làm).
- **Tier:** SS+ `#f5a400` · SS `#ff5c8a` · S `#1597f0` · A `#21b37f` · B–C `#94a3b5`.
- **Đạn / giáp: MỘT bộ duy nhất** (nền tròn icon SchaleDB, gộp ngày 02/12):

| Màu | Token | Đạn | Giáp |
|---|---|---|---|
| đỏ `#a3242a` | `--exp` | Explosive | Light |
| cam nâu `#b0733a` | `--pie` | Piercing | Heavy |
| xanh dương `#3a6ea5` | `--mys` | Mystic | Special |
| tím `#8c3aa3` | `--son` | Sonic | Elastic |
| xanh ngọc `#2e7f78` | `--cor` | Corrosive | Composite |

  `--ic-*` (nền tròn icon) trỏ về các token trên: muốn đổi màu hệ thì chỉ sửa `--exp…--cor` trong `css/base.css`.
- **Cơ chế boss:** Bắt buộc (đỏ hồng) · Cẩn thận (cam) · Mẹo (xanh).
- **Popup khắc hệ:** Khắc / Chịu tốt = xanh lá `#16a362` · Mạnh = xanh lá nhạt · Thường = xám · Tránh = đỏ `#b4192f`.

## 3. Chữ

- **Font:** `Segoe UI Variable Display, Segoe UI, Yu Gothic UI, Hiragino Sans, Noto Sans, system-ui`.
- **5 cỡ chữ (UI v2):** `--fs-xs` 11.5 · `--fs-sm` 13 · `--fs-md` 14.5 · `--fs-lg` 17 · `--fs-xl` 22. Không tự đặt cỡ lẻ (12.5, 12.8…).
- **Nhãn nhỏ** (`.k`, `.lm`, `.mode`): 11.5px, đậm 800, VIẾT HOA, giãn chữ .06em.
- **Tiêu đề mục:** đậm, nghiêng, có vạch cyan nghiêng −12° phía trước (`.sec-head h2::before`, `.live-top h2::before`).
- **Số** (đếm ngược, %): đậm 800, `font-variant-numeric:tabular-nums`, màu `--sky`.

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

## 6. Nút · tab

- **Nghiêng −12°** (`--skw`, `transform:skewX`) + bo **6px**: `.go`, `.rf`, tab, nút lọc, nút chọn boss, nhãn trạng thái.
- **Chỉ nút điều khiển chung mới tròn:** Back, Home, sáng / tối, icon info, BGM, nút × đóng popup.
- **Rãnh tab liền mạch (Sensei chốt 12/12/2026, mẫu chuẩn PvP `.pvtabs`):** mọi hàng tab **chỉ chọn một** (giai đoạn, tuần banner, UE/Skill/Gear, boss, tier, PvP, loại boss `#bf`, lọc Roster `#rfil`) nằm trong **một khung nền kính liên tục** nghiêng −12°, không bị khoảng trống cắt quãng. Tab bên trong không viền riêng, không thẻ rời; chỉ tab đang chọn mới có mảng `--btn-on` nổi trong rãnh. Thẻ nghiêng rời cách nhau bằng gap là sai chuẩn, dù từng tab đúng nghiêng/bo góc. **Một khối CSS duy nhất** (khối BUTTONS & TABS trong `css/ui.css`) giữ hình học mọi rãnh — không copy rule rãnh sang từng màn, không chồng lớp đè.
- **Kích thước (ép đúng chuẩn, ux1 12/12/2026):** rãnh cao **40px** (`--trk-h`), bo `--trk-r` = `--r-md` 14px, chữ 13.5px đậm 800. Tab trong rãnh: `--trk-tab` 34px + `--trk-pad` 3px trên/dưới = 40px, bo 6px. Hàng dài (Tier, tuần banner, chọn boss/giáp mức sử dụng) **một hàng cuộn ngang** ẩn thanh cuộn, tab `flex:none` — không quấn nhiều hàng, không ép vừa khít. Dải icon boss `.bsel` không phải tab chữ: nút 40×40px, icon 34px, không nghiêng.
- **2 trạng thái:**
  - bình thường: kính sáng `--btn-bg`, chữ navy (tối: kính trắng 14%, chữ sáng)
  - đang chọn: `--btn-on` = navy (tối: tím Plana)
- **Bấm:** `scale(.96)`. Nút chưa dùng được (ví dụ "Lưu" chưa sửa gì): xám, không có hiệu ứng bấm.
- **Bộ lọc học sinh dạng viên bo tròn kiểu SchaleDB (Sensei chốt 12/12/2026, fil1→fil7):** icon kèm chữ đậm 800, **đang chọn đảo nền trắng↔đen theo theme** (sáng: chưa chọn nền trắng kính, chọn nền đen chữ trắng; tối: ngược lại) — viên đảo màu là đủ biết đang chọn, **không thêm viền `--sky`, không viền vòng quanh icon**. Icon role 32px tự đảo màu theo nền viên (nền sáng icon tối, nền tối icon trắng). STRIKER đỏ / SPECIAL xanh chọn sắc độ theo nền viên để mọi tổ hợp đạt ≥4.5:1 (nền trắng: `#b3121f`/`#0b6bcb`; nền tối `#23262e`: `#ff8a94`/`#8ecbff`). **Quy tắc phân biệt (Sensei chốt 12/12/2026): chọn một = tab nghiêng trong rãnh liền mạch; chọn nhiều = viên thuốc bo tròn.**
- **Màu chữ nút khai tường minh:** mọi nút mới tự khai `color` (thường `--ink` hoặc `--btn-ink`). `.live button` trong `base.css` chỉ đặt font, không đặt màu — nút không khai màu sẽ lấy màu mặc định của trình duyệt, có máy là trắng trên nền trắng, mất chữ (bẫy pvp1, 10/12/2026: chip Meta mất tên học sinh trên Chrome của Sensei, môi trường kiểm chứng lại hiện đen nên không bắt được).
- **Bo góc nút trong `.live`:** `base.css` có `.live button{border-radius:999px}` độ ưu tiên cao hơn một class đơn — nút/tab mới đặt trong `.live` mà khai bo góc bằng class đơn sẽ bị đè thành viên thuốc. Khai kèm scope id của màn (ví dụ `#s-pvp .pvtab{border-radius:6px}`) hoặc đưa vào danh sách hệ nút sẵn có trong `ui.css`. Kiểm chứng bằng computed style đối chiếu mẫu thật (`.ttabs`), không chỉ nhìn code.

## 7. Icon

- **Đạn / giáp (bộ SchaleDB, `Icons/game/Type_Attack.png`, `Type_Defense.png`):** hình cho biết **LOẠI** (kiếm = đạn, khiên = giáp), **màu nền tròn** cho biết **HỆ** (bảng mục 2).
  Cỡ: 24px thường · 40px bộ lọc · 26px góc thẻ học sinh · 22px cạnh tên boss · 18px trong lịch · 30px tiêu đề popup.
- **Role (`Icons/game/Role_*.png`):** hình trắng không nền, navy ở theme sáng, trắng ở theme tối.
- **Vị trí:** trong bộ lọc Học sinh chỉ chữ nghiêng đậm FRONT / MIDDLE / BACK như SchaleDB (Sensei chốt 12/12/2026, fil2 — không gắn icon `pos-*.png` vào viên lọc). Tấm vị trí của game vẫn dùng ở badge trong popup học sinh (`posIc`).
- **Emoji được thay bằng icon game** qua `js/icons.js` (bảng `MAP`).
- **Không dùng icon / emoji mặc định trong UI.** Lục trong repo tìm icon thật trước; thiếu icon nào thì **báo người dùng thêm** file `rp-*` vào `Icons/badge/` (mọi file trong `badge/` bắt đầu bằng `rp-`). Icon mới phải thêm vào bảng `MAP` của `js/icons.js`.
- **Icon phải tương phản được với nền ở cả hai theme.** Icon tông sáng (vd `rp-info.png`) đặt trên nền kính sáng sẽ chìm: ở theme sáng, nút chứa icon đó phải có **đĩa nền mờ + viền mảnh**, và **đĩa phải tương phản với chính glyph của icon** — `rp-info.png` là glyph trắng nên đĩa là navy mờ, đĩa trắng thì glyph vẫn chìm (chốt 10/12/2026, info3).
- **Không ghi nguồn / credit cho bộ icon RidhonPota.**

## 8. Nhãn · chú thích · popup

- **Nhãn trạng thái** (`#home .tile .ttag`): viên vàng / hồng, có đuôi nhọn, nằm trên mép thẻ.
- **Nhãn rê chuột** (`.lpill::after`): cùng kiểu viên vàng có đuôi, bật lên nhẹ. Thiết bị cảm ứng không hiện.
  Khung chứa phần tử có nhãn **không được cắt tràn** (`overflow:hidden`), nếu không nhãn sẽ bị che.
- **Thẻ nhanh dùng chung** (TA/GA, FRR, JFD): `pills()` cho icon giáp / đạn cạnh tên, `whenHTML()` cho ô ngày 1 dòng + đếm ngược. Màn mới có giáp / lịch thì dùng 2 hàm này, không viết lại.
- **Danh sách học sinh trong khung nhỏ** (đội gợi ý FRR, "Xem nhanh" TA/GA): thêm class **`.avo`**: chỉ avatar + huy hiệu ở góc, tên hiện ở nhãn vàng khi rê chuột, bấm vẫn mở hồ sơ.
- **Nguồn / chú thích dài:** luôn nằm trong nút **icon info** cạnh tiêu đề (`details.qh` → `.qhp`), không để chữ mờ ở chân khung. Icon info vẽ ở **50% cỡ vùng bấm**, vùng bấm giữ nguyên (≥44px trên điện thoại).
- **Trạng thái mùa** (`.st`): Đang diễn ra (xanh lá) · Sắp mở (vàng) · Đã kết thúc (xám).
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
- **≤900px:**
  - Dock kính nổi ở đáy
  - sảnh lưới 2 cột (bento), TA/GA rộng gấp đôi
  - popup thành sheet từ dưới lên
  - vùng bấm ≥ 44px
- **Chuẩn màn hình kiểm nghiệm (bắt buộc, chốt 10/12/2026):** mọi thay đổi có yếu tố điện thoại phải đo đạt ở cả **430×932 (iPhone 14 Pro Max)** và **412×915 (Galaxy Quantum2)** — đo bằng engine đích khi lỗi phụ thuộc engine (WebKit cho iPhone). Điểm gãy đang dùng: **≤900px** = điện thoại · **≥1100px** = thẻ banner xếp 2 cột · **≤820px** = trang boss xếp dọc.

## 10. Chuyển động

- **Mở / đóng màn:** màn mới phóng ra từ ô vừa bấm và thu lại về ô đó. Đường cong `cubic-bezier(.32,.72,0,1)`.
- **Popup:** mờ dần + nảy nhẹ (`cubic-bezier(.2,1.25,.3,1)`). Thanh % chạy ra lần lượt, cách nhau 40ms.
- **Sheet học sinh:** kéo xuống để đóng, 2 nấc trên điện thoại.
- **Màn loading:** logo SCHALE lật như đồng xu, tắt kiểu CRT (0,25s).
- Hệ thống bật **"giảm chuyển động"** thì mọi animation chạy xong ngay.

## 11. Âm thanh

- **Mỗi màn có BGM riêng** (`TR` trong khối BGM của `js/app.js`), mặc định 50%. Tên file trong `BGM/` **không có dấu cách**.
- Khi học sinh nói, BGM nhỏ còn 20% âm lượng đang đặt.
- Chạm học sinh thì có tiếng "pop" ngắn (tạo bằng Web Audio, không cần file).

## 12. Khả năng truy cập

- **Tương phản:** chữ nhỏ trên kính khoảng 4.5:1 ở cả hai theme.
- **Bàn phím:** có viền focus; Esc đóng popup / màn.
- **Nút chỉ có icon:** luôn có `aria-label`.
- **Vùng bấm trên điện thoại:** ≥ 44px.

---

## Khi thêm thành phần mới: kiểm tra nhanh

1. Dùng token có sẵn (màu, cỡ chữ, khoảng cách, bo góc), không đặt số lẻ.
2. Đủ theme sáng **và** tối? Đủ ≤900px?
3. Vàng chỉ ở `.go`? Nút nghiêng −12° bo 6px? Nút mới đã khai `color` tường minh và bo góc thắng được `.live button` chưa (kiểm computed style, mục 6)?
4. Khung cạnh nhau cao bằng nhau (`stretch`, không `align-items:start`)? Cột lệch nhau thì cân lại bố cục, không để khung lơ lửng kết thúc giữa chừng?
5. Thông tin dài đã cất vào icon info, popup hoặc "Xem nhanh" chưa? Màn vẫn vừa 1 cửa sổ?
6. Đã tăng `?v=` trong `index.html` và ghi vào `_TEAM_NOTES.md`?

## 13. Cơ chế boss (thêm 06/12/2026, người dùng duyệt)

- **Thẻ cơ chế** (`.bxc`): icon skill 44px bo `--icr` trên nền navy + tên ngắn 2 dòng, vạch màu bên trái theo loại: Bắt buộc `#e2456b` · Cẩn thận `#ee8a1f` · Mẹo `--sky`. Bấm mở popup `#apop`; không để chữ dài ngoài trang.
- **Avatar đội** (`.bxa`): 44px tròn. Có trong roster = viền `--sky`; chưa có = xám mờ + vòng nét đứt. Số thứ tự thẻ mở đầu ở góc trên trái, thẻ thứ 4–5 viền nét đứt.
- **Video / gif minh họa:** phần tử thứ 5 của mục `sk` (đường dẫn file). Video luôn tắt tiếng, chạy lặp, chỉ tải khi mở popup; ảnh động dùng `.gif` / `.webp`. Đặt file trong `Video/boss/`, tên không dấu cách.
- **Cập nhật 06/12 (bx4), thay cho dòng "Thẻ cơ chế" ở trên:** mọi thẻ chung một lưới, không chia nhóm, không vạch màu; loại nhận biết bằng **chấm tròn 10px góc dưới phải** (cùng 3 màu), chú thích 3 chấm đặt trên lưới.
- **Popup cơ chế** (`.bxpop`): nền kính Liquid Glass theo theme (chốt lại 10/12/2026 — bản cũ ghi "luôn nền tối", không còn đúng). Bố cục theo popup skill trong game: ô icon bên trái, tên + loại chiêu + nhãn mức độ bên cạnh; khung media 16:9 viền 3px màu loại; dải chữ mô tả + "Cách xử lý" bên dưới.
- **Bố cục trang boss (chốt 10/12/2026, người dùng duyệt — mẫu: Perorodzilla):** trang boss là lưới 2 cột. **Cột trái (~330px) chỉ gồm** chân dung + tên + hàng thông tin nhanh + đoạn giới thiệu (`.bxh`) và đội gợi ý / chìa khóa bên dưới (`.bxt`): **không chèn khối cao vào cột trái**, nó sẽ ép hàng học sinh tràn xuống. **Cột phải (`.bxm`):** hàng đầu tiên là khối `.bxtop` — **bảng chỉ số của boss (độ khó · HP · ATK, trường `stb`; dòng chỉ số cố định `st` làm chân bảng) nằm bên trái, lưới thẻ cơ chế lấp đầy phần bên phải**; Hồ sơ boss (`.bxlore`) nằm dưới cùng. Toàn bộ trang phải **vừa một màn hình, không cuộn** mới đạt (bảng chôn ở cuối cột phải là sai, vì cột phải cuộn riêng). **≤820px:** `.bxtop` xếp dọc — bảng trên, thẻ dưới. Boss chưa có `stb` thì cột phải bắt đầu thẳng bằng lưới thẻ như cũ.

## 14. Thanh cuộn · pattern trình bày đã chốt (thêm 10/12/2026)

- **Thanh cuộn toàn trang (scroll1):** mỏng kiểu viên thuốc nổi, track trong suốt, thumb màu theo theme (`--sb-t`); Firefox `scrollbar-width:thin`. Các chỗ chủ ý ẩn thanh cuộn (hàng cuộn ngang, rãnh chip) vẫn ẩn.
- **Bảng rộng trên điện thoại → xếp thẻ dọc** (mẫu: bảng Pyroxene theo event, pyro8): ẩn đầu bảng, mỗi hàng thành một khối — tên + số tổng ở dòng đầu, các khoản thành phần thành nhãn–số bên dưới, ô trống / 0 thì ẩn. PC giữ nguyên dạng bảng. Không bắt người dùng vuốt ngang để đọc số.
- **Đoạn chữ dài trên điện thoại → kẹp 2 dòng + nút "Xem thêm"** mở tại chỗ (mẫu: đánh giá banner, bnv1): nút chỉ hiện khi chữ thật sự bị kẹp. PC hiện đầy đủ.
- **Hàng nút có nhiều mục trên điện thoại → 1 hàng cuộn ngang** ẩn thanh cuộn (mẫu: hàng ngày banner, bnv1), giống dải icon boss `#bsel`. Không để quấn nhiều hàng.
- **Nhiều thẻ trên PC → xếp 2 cột bằng `column-count`** (mẫu: thẻ banner ≥1100px, bnv1): đầu thẻ bắc cả 2 cột, mỗi thẻ `break-inside:avoid`. Grid từng thử: hàng bị kéo theo thẻ cao nhất, phí chỗ hơn.
- **Ảnh khác tỉ lệ khung trong popup → giữ tỉ lệ gốc + nền blur** (mẫu: popup chiêu boss, zoom1): lớp nền là chính bức ảnh phóng phủ kín + blur + tối đi; ảnh chính fit trọn, **zoom 1–4× bằng cuộn chuột / chụm 2 ngón, kéo để di chuyển**, bấm đúp đổi 1× ↔ 2,5×, đổi ảnh là reset zoom. Video không áp dụng.
