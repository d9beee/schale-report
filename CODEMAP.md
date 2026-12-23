# CODEMAP · Schale Report (index.html)

Bản đồ code: muốn sửa gì thì Ctrl+F đúng **từ khoá** ở cột phải, không cần dò cả file.
Từ khoá là tiêu đề khối `=====` hoặc tên biến / hàm có sẵn trong code, nên thêm/bớt dòng không làm file này sai.
Số dòng chính xác của bản hiện tại: chạy `make_map.ps1` → mở `CODEMAP_lines.md` (nếu có trong bản clone đầy đủ).

Cấu trúc repo:
- `index.html`: HTML các màn + `<style>` nhỏ trong `<head>` + thứ tự nạp CSS/JS.
- `css/base.css` (nền, khung, thẻ, bảng, nút/ô cơ bản) và `css/ui.css` (giao diện game, popup, màn hình, các khối sửa sau — **khối viết sau thắng khối trước, khối mới thường ở cuối**).
- `js/app.js` (toàn bộ logic + dữ liệu viết tay) + các file phụ: `js/boot.js` (màn chờ, lite mode, chặn zoom), `js/icons.js` (`MAP` emoji → icon), `js/compact.js` (thu gọn desktop), `js/a11y.js` (bàn phím, focus `.foc`), `js/bossfit.js` (căn ảnh boss). `js/scanner.js` là bản cũ, không nạp trong `index.html`.
- `data/*.js`: dữ liệu sinh tự động hoặc bảng dữ liệu tách riêng (xem HANDOFF để biết file nào không sửa tay).

---

## 1. Màn hình (HTML) · tìm `id="..."`

| Màn | Từ khoá | Ghi chú |
|---|---|---|
| Thanh trên cùng | `id="topbar"` | logo, tiêu đề, nút ?, số liệu, sáng/tối, nút nhà |
| Dock điện thoại | `id="dock"` | 5 nút dưới cùng |
| Sảnh + các ô | `id="home"` | ô: `tRaid` `tBan` `tPvp` `tStu` `tUe` `tBoss` `tTask` `tSrv` (Roster) `tLock` (JFD) `tFrr` (FRR) |
| TA / GA | `id="s-raid"` | |
| Final Restriction Release | `id="s-frr"` | dữ liệu `const FRR=` · `FRR_RULE` · `function renderFrr` · Plana `stageTalk({sc:'#s-frr'` |
| Banner | `id="s-banner"` | |
| PvP | `id="s-pvp"` | |
| Kế hoạch Đầu tư (UE) | `id="s-ue"` | |
| Nhiệm vụ | `id="s-task"` | |
| Học sinh (Tier list) + footer | `id="s-stu"` | nút Lọc `id="fopen"` + chip `id="fchips"`; tab rank `id="ttabs"` (điện thoại 6 bậc vừa một hàng, `mob2`); hàng chọn boss điện thoại `id="ubossRow"` + sheet `id="ubpop"` (lưới `id="ubgrid"`, cuối `<body>` cạnh `#fpop`; máy tính giữ rãnh `id="uboss"`); footer; popup lọc `id="fpop"` (5 nhóm `id="sfil"` trong đó, cuối `<body>` cạnh `#setPop`). Credits & Nguồn nằm ở Cài đặt (`set5`) |
| Roster của tôi | `id="s-roster"` | |
| Cơ chế boss · Thẻ EX | `id="s-boss"` | Thẻ EX = `id="order"` |
| Joint Firing Drill | `id="s-jfd"` | |
| Người mới (lộ trình) | `id="s-new"` | `new1` trong `js/app.js` + `css/ui.css` |
| Popup học sinh (sheet) | `id="gm"` | tab `id="gtabs"` |
| Popup "?" | `id="hpop"` | nội dung ở JS `const HELP={` |
| Cài đặt (sidebar / danh sách mục) | `id="setPop"` | mục `data-setview` (`general` · `legal` — **legal luôn cuối**), pane `#setPaneList` / `#setPaneGeneral` / `#credits` (nguồn `id="sources"`), logic `showSetView`, CSS `SETTINGS window (set5)` |
| Điều khoản lần đầu | `id="tos"` | `INTRO / TERMS` trong CSS, `ba_terms_v*` |
| Màn chờ / chặn xoay | `id="boot"` / `id="rot"` | `js/boot.js`, `ROTATE BLOCK` |
| Changelog | `id="clog"` | `const CLOG=[` (mới nhất ở đầu) |
| Gacha mô phỏng | `#banners` / `.gacharow` | mở bằng `gcPop` |

## 2. Giao diện (CSS) · tìm tiêu đề khối

| Muốn sửa | Từ khoá |
|---|---|
| Bảng, chip, tag cơ bản, thẻ học sinh | `/* TABLES */` · `/* CHIPS & TAGS */` · `/* TIER */` (trong `css/base.css`) |
| Thẻ TA/GA, PvP, banner (bản gốc) | `/* LIVE TRACKER */` · `/* TA/GA + BANNERS side by side */` · `/* PVP */` |
| Trang boss | `/* BOSS PAGER` · khung cố định `===== drum1 sửa kèm 2` · thẻ cơ chế + popup `CƠ CHẾ BOSS` |
| Viền focus bàn phím, tương phản | `===== ACCESSIBILITY: contrast` · `===== CONTRAST PASS` |
| Nút ≥44px trên điện thoại | `===== PHONE: 44px touch targets` |
| Icon đạn / giáp / vai trò / vị trí | `===== GAME ICONS for ammo` · `===== game icons (Icons/badge/<key>.png` |
| Máy tính Eligma / Pyroxene | `===== ELIGMA / PYROXENE CALCULATOR` |
| Màu giao diện tối (Plana) | `===== PLANA DARK THEME` |
| Thanh trên, ô sảnh cơ bản, thẻ học sinh | `===== GAME UI: top bar` |
| Dáng nghiêng −12° của nút, màu navy/vàng | `===== BA DESIGN LANGUAGE` |
| Màn Nhiệm vụ (thẻ việc, nút ✓) | `===== NHIỆM VỤ (Tasks screen` · `.tk{` |
| Ảnh nền từng màn | `#s-boss.screen{` · `#s-stu.screen` · `#s-raid.screen` |
| Hiệu ứng mở / đóng màn (zoom) | `===== Apple-style open / close` |
| Dock điện thoại, vuốt quay lại | `===== phone Dock` · `===== swipe back` |
| Bố cục điện thoại (dải học sinh, ảnh phòng) | `===== PHONE LAYOUT (≤900px), one block` |
| Kính Apple của các khung | `===== LIQUID GLASS` |
| Chống tràn trên điện thoại | `===== PHONE ANTI-CUT` |
| Cỡ chữ / khoảng cách / bo góc chung | `UI v2 · design system` |
| Kiểu tiêu đề mục (vạch cyan nghiêng) | `.sec-head h2::before` |
| Nút sáng/tối (mặt trăng/mặt trời) | `#thm{` |
| Popup học sinh dạng sheet (kéo, 2 nấc) | `===== student profile BOTTOM SHEET` |
| Ô sảnh nghiêng, kính mờ, bong bóng trạng thái | `===== LOBBY TILES: Skewed Card` |
| Ô JFD + màn JFD + bản đồ/ba thẻ/meta | `===== Joint Firing Drill guide (#s-jfd)` · `===== JFD MAP` · `#tLock` |
| Ô FRR | `#tFrr` trong `drum1`/CSS FRR |
| Lưới sảnh máy tính (vị trí từng ô) | `12 equal columns, one gap` |
| Thu gọn thành icon khi chật (desktop) | `===== AUTO-COMPACT (desktop, JS adds .cmp` |
| Popup học sinh kính + tab | `===== STUDENT SHEET · glass` |
| Tab Kỹ năng: thẻ, thanh kéo cấp, tooltip | `===== ski4+ski5: student sheet` |
| **Mọi nút & tab** | `===== BUTTONS & TABS · one system`; thanh tab nhóm A `===== tab1` (cuối `css/ui.css`), nhóm B `===== tab2`; sửa dáng ô thẳng `===== tabfix2` |
| Motion máy tính (hover/sheen, stagger pane tab) | `===== mot1: desktop motion` (cuối `css/ui.css` + cuối `js/app.js`, `PANES`) |
| Popup lọc Học sinh | `===== fil14:` (cuối `css/ui.css`) |
| Cửa sổ Cài đặt sidebar/danh sách + Bản quyền & nguồn | `===== SETTINGS window (set5)` |
| Rank vừa một hàng + chọn boss sheet (điện thoại) | `===== mob2:` |
| Kỷ luật CTA/trạng thái (focus JFD, vùng bấm 44px) | `===== uxg1:` |
| Khung cố định trang boss + bảng Stats hai phase | `===== drum1 sửa kèm 2`; `bxStb`/`bxStbM`/`bxPage` trong `js/app.js` |
| Dòng chú thích icon boss + đĩa giáp sheet usage | `===== uxg2:`; `bxCap`/`bxLab`/`bxMode` + render `#ubgrid` + tile `tPvp`/`tStu` trong `js/app.js`, `#bselCap` trong `index.html` |
| Changelog (popup + loa sảnh) | `===== CHANGELOG`; `#clog` z-120, điện thoại lưới 4 ô/hàng (`uifix2`) |
| Pyroxene popup | `===== pyro3` · `pyro4` · `pyro5` · `pyro9` |
| Gacha mô phỏng | `===== gacha1:` |
| Header popup học sinh hướng A + neo mặt | `===== hdr1+hdr2: student sheet header direction A`; `PORANCH` trong `js/app.js`; sinh neo bằng `scripts/match_avatar.py` |
| Màn Roster (hàng học sinh) | `===== ROSTER screen: one glass row` |
| Sảnh điện thoại (dải ngang + ô nhỏ) | `===== LOBBY · PHONE BENTO` · `===== LOBBY · PHONE LAYOUT A` |
| Ảnh phòng trên ô Banner / PvP / UE | `#home #tBan{--room` |
| Ổn định bố cục (tầng tìm, cụm góc sảnh, `.aph` tiêu đề giữa, segmented đều, clip-path tab) | `===== uifix1` + `===== uifix2` (cuối `css/ui.css`); DESIGN §23 |
| Nền tối / sáng sheet học sinh điện thoại | `===== white1` (trong `uifix`/cuối `css/ui.css`, tìm `dcecf9`) |
| Hiệu năng popup (bỏ `:has()`, scrim rAF) | `===== perf2`: `syncPop`/`apOpen`/`route`, `.gmscrim` (`base.css`), `.apscrim` (`ui.css`) |
| Chip dữ liệu cũ | `===== maint2:`; `.stale-chip` trong `css/ui.css` |

## 3. Dữ liệu (JS) · tìm tên biến

| Dữ liệu | Từ khoá |
|---|---|
| Roster theo tier + mốc UE mặc định | `const SSP=` · `const SS=` · `const S=` · `const A=` · `const BC=` |
| Sửa roster đã lưu (có/chưa có, sao, Lv, skill) | `roster edits from the Roster screen` (`RST`, `RALL`, `rget`) |
| Mốc UE đã lưu | `const UEX=` · `const saveRoster=` |
| Vai trò / đạn / giáp / Striker-Special | `const STAT={}` |
| Vị trí Front/Middle/Back | `battle position (Blue Archive Wiki` |
| Tiểu sử học sinh | `const BIO={}` |
| Hệ đạn theo màu | `const TYPE=` · `const AM=` |
| Học sinh đang có | `const OWN={}` |
| Boss: cơ chế, đội, thẻ mở đầu | `const BOSSES3=` · `const BOSS_KEYS=` · `teams`/`bxTeams` · `stbm`/`stbh` bảng Stats hai phase |
| Giáp boss / học sinh | `const AR={` · `ARMC` · `UARM_L` · nhãn usage sinh ở `scripts/extract_usage.py` (`ARMOR`/`BOSSDISP`) |
| Lịch banner + đánh giá quay | `.map(b=>({...b,S:new Date(b.s)` · `const VD=` · `BAN` |
| Lịch Joint Firing Drill | `===== Joint Firing Drill schedule` |
| Địa hình JFD từng học sinh | `const JTR={}` |
| Kiểu đề / thưởng JFD | `const JTYPE=` · `const JRW=` |
| Ảnh nền ô sảnh | `const LBG=` |
| Học sinh trực + câu chào từng màn | `const CAST=` |
| Thoại sảnh (Hina, Arona, Plana) | `const L2D=` |
| Thoại Rin, Aoi, Ayumu, Sora, Momoka… | `===== Talk screens` · `stageTalk({` |
| Hướng dẫn nút "?" | `const HELP={` |
| Emoji → icon | `const MAP={` (`js/icons.js`) |
| Khung mặt boss trên ô sảnh | `const BFACE=` |
| Neo mặt popup học sinh (22 ngoại lệ) | `const PORANCH=` (`js/app.js`) |
| Lịch sử / phiên bản changelog | `const CLOG=[` |

## 4. Chức năng (JS) · tìm tiêu đề / tên hàm

| Chức năng | Từ khoá |
|---|---|
| Ưu tiên âm thanh giữa các màn | `===== sound priority` |
| Vẽ Tier list (thẻ, chip, lưới) | `function gridCards` · `function cards(` |
| Popup học sinh: mở, nội dung, tab | `function openStu` · `function stuInfo` · `function uePick` · `function growBody` |
| Tab Kỹ năng popup (thẻ skill, kéo cấp, tooltip) | `===== ski4: student sheet` · `function renderSkillTab` · dữ liệu lười `data/skills.js` (`window.SKILL_DATA`, sinh bằng `tools/gen_skills.py`) |
| Lọc học sinh (vai trò, đạn, giáp…) | `// search + filters (role` |
| **Màn Roster** (sửa, lưu, xuất/nhập file) | `===== ROSTER screen (#roster)` |
| Số liệu trang đầu + "điểm dừng" theo roster | `===== metrics + stop lanes` |
| Banner: vẽ tuần, chọn tuần | `function renderBan` · `function curBan` |
| Popup Pyroxene: dự báo + số dư cộng dồn | `function pyroPop` · `pyro-bal` · khóa `ba_pyr` |
| Quét ảnh/video (AI lai j7x6, một nút) | `aiPopup('j7')` · `function aiScanRun(file,mode)` · `aiDetect` · `aiExtract` · model `models/ai-scanner/*.onnx` · credit j7x6 / AGPL-3.0 |
| Độ mới dữ liệu (dòng Cập nhật · nguồn + chip cũ >14 ngày) | `freshLine` · `staleChip` · `tierDate`; chip `.stale-chip` cuối `css/ui.css` |
| Gacha mô phỏng phong bì tuyển dụng | `function gcPop` · `gcBanner` · pool `data/gacha.js` (`window.GACHA_POOL`, sinh bằng `scripts/gen_gacha.py`, override `MANUAL_ADD`) · khóa `ba_gacha` |
| Changelog (loa sảnh + popup) | `const CLOG=[` · khóa `ba_clog` · `CHANGELOG` |
| Máy tính Eligma / kế hoạch UE | `===== Eligma plan` · `function planFor` · `function renderCalc` |
| Kế hoạch Đầu tư (card "Kế hoạch UE của bạn") | `===== "Kế hoạch UE của bạn"` · `inv2` |
| Nhiệm vụ: danh sách, tích, hoàn thành hết | `===== Nhiệm vụ (replaces MomoTalk)` · `function taskList` · `function renderTasks` |
| Đổi sáng / tối + khung mục Cài đặt | `===== theme toggle` · `===== settings (set1)` · `function showSetView` |
| Biến tên học sinh trong chữ thành link | `===== make student names in plain text clickable` |
| Chuyển màn (hash), zoom mở/đóng màn | `===== game shell` · `function route()` · `function zoomScr` |
| Số liệu trên sảnh + thanh trên | `function fillShell` |
| Ô JFD trên sảnh / màn JFD | `===== Joint Firing Drill card on the lobby` · `===== Joint Firing Drill guide screen` |
| Map JFD + popup meta | `===== JFD map` · `jfdMap`/`jfdPop`/`JFMETA` trong `js/app.js` |
| Học sinh chạm được ở sảnh (xoa đầu, chọc má) | `===== lobby student you can touch` |
| Nhân vật Spine (Arona/Plana ngày đêm) | `===== Spine (real in-game rig)` |
| Hiệu năng Spine sảnh (60→30fps, nhớ `ba_spine30`, dừng khi ẩn) + lite mode | `spnWatch` trong `js/app.js` · `LITE MODE` trong `js/boot.js` |
| Hiệu năng popup: cấm `:has()`, class trạng thái, scrim + rAF | `syncPop`/`apOpen`/`route` · `.gmscrim` (`css/base.css`) · `.apscrim` (`css/ui.css`) |
| Popup "?" | `"?" next to the screen title` |
| Nút ẩn ô sảnh để ngắm học sinh | `lobby HUD hide` |
| Căn mép nghiêng các ô sảnh | `every card leans around its own middle` |
| Vuốt mép để quay lại (điện thoại) | `===== swipe back` |
| Sheet học sinh: kéo, 2 nấc, đóng | `===== student profile = iOS-style BOTTOM SHEET` |
| Thay emoji bằng icon | `===== game icons instead of emoji` |
| Thu gọn thành icon khi chật | `===== AUTO-COMPACT (desktop ≥901px)` |
| Bàn phím, trình đọc màn hình | `===== ACCESSIBILITY (keyboard` |
| Đặt mặt boss vào ô sảnh | `===== BOSS FACE BOXES` · `function fit(img)` |
| Góp ý (hòm thư sảnh) + lộ trình người mới | `mbx1` · `new1` · `#s-new` |
| Điều khoản lần đầu | `===== INTRO / TERMS` · `ba_terms_v*` |
| Nhạc nền (BGM) + âm lượng + ducking | `===== Background Music (BGM)` · `setV`/`getV` |
| Ảnh nền phòng mở màn (điện thoại) | `===== phone room backdrop (#roomBg` |
| Nạp trước ảnh nền màn | `===== preload every screen's room picture` |
| Nút lên đầu trang | `===== back-to-top button` |
| Hướng dẫn nút "?" (nội dung) | `const HELP={` |

## 5. Lưu trên trình duyệt (localStorage)

Mọi truy cập đi qua `LS.get` / `LS.set`; khóa mới đặt dạng `ba_*`.

| Khoá | Nội dung | Ghi ở |
|---|---|---|
| `ba_ue` | mốc UE đã sửa | popup, Nhiệm vụ, Roster |
| `ba_roster` | có/chưa có, sao, Lv, skill (chỉ phần khác mặc định) | Roster |
| `ba_theme` | sáng / tối | nút sáng/tối |
| `ba_settings` | chế độ theme tự động / thủ công + người trực sảnh | Cài đặt (`set1`) |
| `ba_pyr` | Pyroxene đang có (ô nhập popup dự báo Banner) | popup Pyroxene (`pyroPop`) |
| `ba_gacha` | Ví mô phỏng 24.000 reset mỗi ngày, Pity/spark từng pickup, thống kê, đã thấy | popup Gacha (`gcPop`) |
| `ba_clog` | phiên bản changelog mới nhất đã đọc | Changelog |
| `ba_terms_v*` | phiên bản điều khoản đã đồng ý | màn Điều khoản |
| `ba_spine30` | nhớ máy yếu đã hạ Spine xuống 30fps (7 ngày) | `spnWatch` |
| nhiệm vụ đã tích | xem `tkGet` | Nhiệm vụ |

## 6. Font

`fonts/` Nunito Sans variable tự host: `nunito-sans-latin.woff2`, `nunito-sans-vietnamese.woff2` + bản `-italic`, giấy phép `OFL.txt`. Khai `@font-face` + token `--font` ở đầu `css/base.css`; preload subset vietnamese trong `index.html`. Chữ canvas gacha (`ctx.font` trong `js/app.js`) và Chart.js (`Chart.defaults.font`) cũng trỏ Nunito Sans.

## 7. Thư mục ảnh và âm thanh

- `Icons/` chia thư mục con: `brand/` logo + favicon · `badge/` `rp-*` (icon thay emoji) · `gacha/` mặt hồ sơ theo sao + phong bì Schale · `game/` `Role_*` / `pos-*` / `Type_*` · `jfd/wiki/` icon JFD · `boss/<key>/` icon kỹ năng boss.
- `BG/` ảnh nền phòng · `Avatar_Collection/` avatar · `Portrait_Full/` chân dung · `BlueArchive_TA_GA_Bosses_HD/` boss · `Spine/` nhân vật động + thoại · `BGM/` nhạc nền · `Voice/` thoại màn tiêu đề · `video/boss/` media cơ chế boss.
- Tên file nhạc / ảnh **không dấu cách** (bẫy iOS); xem `HANDOFF.md` để biết ảnh/media nào không push.
