# CODEMAP · Schale Report (index.html)

Bản đồ code: muốn sửa gì thì tìm (Ctrl+F) đúng **từ khoá** ở cột phải, không cần dò cả file.
Từ khoá là dòng tiêu đề `=====` hoặc tên biến có sẵn trong code, nên thêm/bớt dòng cũng không làm file này sai.
Số dòng chính xác của bản hiện tại: chạy `make_map.ps1` → mở `CODEMAP_lines.md`.

File gồm 3 phần theo thứ tự: **CSS nhỏ** (`<style>` trong `<head>`) → **HTML các màn** → **CSS lớn** (`<style>` thứ hai) → **JavaScript** (5 khối `<script>` ở cuối).
Quy tắc: khối CSS viết **sau** thắng khối viết trước, nên các khối "hệ thống" (nút, sheet, sảnh điện thoại) nằm cuối CSS.

---

## 1. Màn hình (HTML) · tìm `id="..."`

| Màn | Từ khoá | Ghi chú |
|---|---|---|
| Thanh trên cùng | `id="topbar"` | logo, tiêu đề, nút ?, ô số liệu, sáng/tối, nút nhà |
| Dock điện thoại | `id="dock"` | 5 nút dưới cùng |
| Sảnh + các ô | `id="home"` | ô: `tRaid` `tBan` `tPvp` `tStu` `tUe` `tBoss` `tTask` `tSrv` (Roster) `tLock` (JFD) `tFrr` (FRR) |
| TA / GA | `id="s-raid"` | |
| Final Restriction Release | `id="s-frr"` | dữ liệu `const FRR=` · `FRR_RULE` · `function renderFrr` · Plana `stageTalk({sc:'#s-frr'` |
| Banner | `id="s-banner"` | |
| PvP | `id="s-pvp"` | |
| Kế hoạch UE | `id="s-ue"` | |
| Nhiệm vụ | `id="s-task"` | |
| Học sinh (Tier list) + footer | `id="s-stu"` | nút Lọc `id="fopen"` + chip `id="fchips"`, tab rank `id="ttabs"` (điện thoại 6 bậc vừa một hàng, mob2), hàng chọn boss điện thoại `id="ubossRow"` + sheet `id="ubpop"` (lưới `id="ubgrid"`, cuối `<body>` cạnh `#fpop`; máy tính giữ rãnh `id="uboss"`), footer (hàng avatar SS+ do JS gắn); popup lọc `id="fpop"` (5 nhóm `id="sfil"` trong đó, cuối `<body>` cạnh `#setPop`). Credits & Nguồn ở Cài đặt (set5) |
| Roster của tôi | `id="s-roster"` | |
| Cơ chế boss · Thẻ EX | `id="s-boss"` | Thẻ EX = `id="order"` |
| Joint Firing Drill | `id="s-jfd"` | |
| Popup học sinh (sheet) | `id="gm"` | tab `id="gtabs"` |
| Popup "?" | `id="hpop"` | nội dung ở JS `const HELP={` |
| Cài đặt (sidebar / danh sách mục) | `id="setPop"` | mục `data-setview` (general · legal — **legal luôn cuối**), pane `#setPaneList`/`#setPaneGeneral`/`#credits` (nguồn `id="sources"`), logic `showSetView` + khối settings trong `js/app.js`, CSS khối `SETTINGS window (set5)` |

## 2. Giao diện (CSS) · tìm tiêu đề khối

| Muốn sửa | Từ khoá |
|---|---|
| Bảng, chip, tag cơ bản | `/* TABLES */` · `/* CHIPS & TAGS */` |
| Thẻ TA/GA, PvP, banner (bản gốc) | `/* LIVE TRACKER */` · `/* TA/GA + BANNERS side by side */` |
| Trang boss | `/* BOSS PAGER` |
| Tier list (khung tier) | `/* TIER */` |
| Viền focus bàn phím, độ tương phản | `===== ACCESSIBILITY: contrast` |
| Nút ≥44px trên điện thoại | `===== PHONE: 44px touch targets` |
| Icon đạn / giáp / vai trò / vị trí | `===== GAME ICONS for ammo` |
| Máy tính Eligma / Pyroxene | `===== ELIGMA / PYROXENE CALCULATOR` |
| Màu giao diện tối (Plana) | `===== PLANA DARK THEME` |
| Thanh trên, ô sảnh cơ bản, thẻ học sinh | `===== GAME UI: top bar` |
| Dáng nghiêng -12° của nút/tab, màu navy/vàng | `===== BA DESIGN LANGUAGE` |
| Màn Nhiệm vụ (thẻ việc, nút ✓) | `===== NHIỆM VỤ (Tasks screen` · `.tk{` |
| Ảnh nền từng màn | `#s-boss.screen{` · `#s-stu.screen` · `#s-raid.screen` |
| Hiệu ứng mở / đóng màn (zoom) | `===== Apple-style open / close` |
| Dock điện thoại, vuốt quay lại | `===== phone Dock` |
| Bố cục điện thoại (dải học sinh, ảnh phòng) | `===== PHONE LAYOUT (≤900px), one block` |
| Kính Apple của các khung | `===== LIQUID GLASS` |
| Chống tràn trên điện thoại | `===== PHONE ANTI-CUT` |
| Cỡ chữ / khoảng cách / bo góc chung | `UI v2 · design system` |
| Kiểu tiêu đề mục (vạch cyan nghiêng) | `.sec-head h2::before` |
| Icon thay emoji (cỡ, bóng) | `===== game icons (Icons/<key>.png` |
| Nút sáng/tối (mặt trăng/mặt trời) | `#thm{` |
| Popup học sinh dạng sheet (kéo, 2 nấc) | `===== student profile BOTTOM SHEET` |
| Ô sảnh nghiêng, kính mờ, bong bóng trạng thái | `===== LOBBY TILES: Skewed Card` |
| Ô Joint Firing Drill + màn JFD | `===== Joint Firing Drill guide (#s-jfd)` · bản đồ/ba thẻ/meta `===== JFD MAP` trong `css/ui.css`, `jfdMap`/`jfdPop`/`JFMETA` trong `js/app.js` |
| Lưới sảnh máy tính (vị trí từng ô) | `12 equal columns, one gap` |
| Thu gọn thành icon khi chật (desktop) | `===== AUTO-COMPACT (desktop, JS adds .cmp` |
| Popup học sinh kính + tab | `===== STUDENT SHEET · glass` |
| Tab Kỹ năng: thẻ, thanh kéo cấp, tooltip | `===== ski4: student sheet` (cuối `css/ui.css`) |
| **Mọi nút & tab** (nút 40px; thanh tab nhóm A khối tab1 + nhóm B gọn khối tab2 cuối file) | `===== BUTTONS & TABS · one system` |
| Motion máy tính (hover/sheen, stagger pane tab; mảng trượt đã gỡ ở tab2) | `===== mot1: desktop motion` (cuối `css/ui.css` + cuối `js/app.js`, `PANES`) |
| Popup lọc Học sinh (nút Lọc, chip, lưới viên) | `===== fil14:` (cuối `css/ui.css`) |
| Cửa sổ Cài đặt sidebar/danh sách + Bản quyền & nguồn | `===== SETTINGS window (set5)` trong `css/ui.css` |
| Rank vừa một hàng + chọn boss sheet (điện thoại) | `===== mob2:` (cuối `css/ui.css`) |
| Kỷ luật CTA/trạng thái (focus nút Thông tin JFD + popup roster, vùng bấm 44px điện thoại) | `===== uxg1:` (cuối `css/ui.css`) |
| Khung cố định trang boss (cột trái 320 + Stats 360 + thẻ cơ chế luôn 2 cột + lore dải đáy; bảng hai phase nén ô P1/P2) | `===== drum1 sửa kèm 2` trong `css/ui.css`; `bxStb`/`bxStbM`/`bxPage` trong `js/app.js` |
| Dòng chú thích dải icon boss + đĩa giáp sheet usage + bong bóng sảnh chỉ việc thật | `===== uxg2:` (cuối `css/ui.css`); `bxCap`/`bxLab`/`bxMode` + render `#ubgrid` + tile `tPvp`/`tStu` trong `js/app.js`, `#bselCap` trong `index.html` |
| Thanh tab game nhóm A (liền mạch hai đầu thẳng đứng, vách trong thẳng đứng, đoạn bằng nhau, chọn sáng navy/vàng tối trắng/navy, bo 14 bốn góc, điện thoại hiện hết mục lưới đoạn; nhãn bọc `span.tlab`; chấm đỏ Nhiệm vụ vắt mép trên, thanh không clip — uifix2) | `===== tab1` (cuối `css/ui.css`); chấm đỏ/aria-label Nhiệm vụ trong `renderTasks`, template boss/giáp/tuần/Người mới trong `js/app.js` |
| Thanh tab gọn nhóm B (`.settabs/.inv-tabs/.inv-chips/.uepick/.sk-seg/.bxseg` 40/44 bo10 navy/vàng) + màu-chỉ chọn navy/vàng | `===== tab2` (cuối `css/ui.css`); nhãn `span.tlab` trong `index.html` (settabs) + template Kế hoạch/UE/skill/boss trong `js/app.js` |
| Màn Roster (hàng học sinh) | `===== ROSTER screen: one glass row` |
| Ảnh phòng trên ô Banner / PvP / UE | `#home #tBan{--room` |
| Sảnh điện thoại (dải ngang + ô nhỏ) | `===== LOBBY · PHONE BENTO` |

## 3. Dữ liệu (JS) · tìm tên biến

| Dữ liệu | Từ khoá |
|---|---|
| Roster theo tier + mốc UE mặc định | `const SSP=` · `const SS=` · `const S=` · `const A=` · `const BC=` |
| Sửa roster đã lưu (có/chưa có, sao, Lv, skill) | `roster edits from the Roster screen` (`RST`, `RALL`, `rget`) |
| Mốc UE đã lưu | `const UEX=` · `const saveRoster=` |
| Vai trò / đạn / giáp / Striker-Special | `const STAT={}` |
| Vị trí Front/Middle/Back | `battle position (Blue Archive Wiki` |
| Tiểu sử học sinh | `const BIO={}` |
| Hệ đạn theo màu (đạn đỏ/vàng/xanh/tím/xanh ngọc; khóa E/P/M/S/C giữ nguyên) | `const TYPE=` · `const AM=` |
| Học sinh đang có | `const OWN={}` |
| Boss: cơ chế, đội, thẻ mở đầu | `const BOSSES3=` · `const BOSS_KEYS=` · `teams`/`bxTeams` đội theo độ khó · `stbm`/`stbh` bảng Stats hai phase |
| Giáp boss theo màu (giáp đỏ/vàng/xanh/tím/xanh ngọc) | `const AR={` · `ARMC` giáp học sinh · `UARM_L` tab giáp usage · nhãn usage sinh ở `scripts/extract_usage.py` (`ARMOR`/`BOSSDISP`: giáp theo màu + Geburah/Drum Crab, maint1) |
| Lịch banner + đánh giá quay | `.map(b=>({...b,S:new Date(b.s)` (dữ liệu ngay trên) · `const VD=` |
| Lịch Joint Firing Drill | `===== Joint Firing Drill schedule` |
| Địa hình JFD từng học sinh | `const JTR={}` |
| Kiểu đề / thưởng JFD | `const JTYPE=` · `const JRW=` |
| Ảnh nền ô sảnh | `const LBG=` |
| Học sinh trực + câu chào từng màn | `const CAST=` |
| Thoại sảnh (Hina, Arona, Plana) | `const L2D=` |
| Thoại Rin, Aoi, Ayumu, Sora, Momoka… | `===== Talk screens` · `stageTalk({` |
| Hướng dẫn nút "?" | `const HELP={` |
| Emoji → icon | `const MAP={` |
| Khung mặt boss trên ô sảnh | `const BFACE=` |

## 4. Chức năng (JS) · tìm tiêu đề

| Chức năng | Từ khoá |
|---|---|
| Ưu tiên âm thanh giữa các màn | `===== sound priority` |
| Vẽ Tier list (thẻ, chip, lưới) | `function gridCards` · `function cards(` |
| Popup học sinh: mở, nội dung, tab | `function openStu` · `function stuInfo` · `function uePick` · `function growBody` |
| Header popup hướng A + điểm neo mặt 21 ngoại lệ | khối `===== hdr1+hdr2:` cuối `css/ui.css` · `PORANCH` trong `js/app.js` · sinh neo bằng `scripts/match_avatar.py` (avatar→portrait SIFT, cascade `scripts/lbpcascade_animeface.xml`) |
| Tab Kỹ năng popup (thẻ skill, kéo cấp, tooltip thuật ngữ) | `===== ski4: student sheet` · `function renderSkillTab` · dữ liệu lười `data/skills.js` (`window.SKILL_DATA`, sinh bằng `tools/gen_skills.py`) |
| Lọc học sinh (vai trò, đạn, giáp…) | `// search + filters (role` |
| **Màn Roster** (sửa, lưu, xuất/nhập file) | `===== ROSTER screen (#roster)` |
| Số liệu trang đầu + "điểm dừng" theo roster | `===== metrics + stop lanes` |
| Banner: vẽ tuần, chọn tuần | `function renderBan` · `function curBan` |
| Popup Pyroxene: dự báo + ô nhập số dư cộng dồn từng banner | `function pyroPop` · `pyro-bal` · khóa `ba_pyr` |
| Quét ảnh/video (AI lai j7x6, một nút) | `aiPopup('j7')` · `function aiScanRun(file,mode)` seek sự kiện/MAD 7,0/OCR lô + cứu hộ multi-crop/đa ngưỡng · `aiDetect` · `aiExtract` · model `models/ai-scanner/*.onnx` · credit j7x6 / AGPL-3.0 |
| Độ mới dữ liệu (dòng Cập nhật · nguồn + chip cũ >14 ngày, ngày tier từ `TIER.u`) | `freshLine` · `staleChip` · `tierDate` trong `js/app.js`; chip `.stale-chip` cuối `css/ui.css` |
| Gacha mô phỏng phong bì tuyển dụng | `function gcPop` · `gcBanner` · pool `data/gacha.js` (`window.GACHA_POOL`, sinh bằng `scripts/gen_gacha.py`, override `MANUAL_ADD` khi SchaleDB chậm cờ Global) · khóa `ba_gacha` |
| Changelog (loa sảnh + popup `#clog` z-120 trên cụm sảnh; điện thoại lưới phiên bản 4/hàng + filler, hiện hết không vuốt ngang — uifix2) | `const CLOG=[` trong `js/app.js` (mới nhất ở đầu, khóa đọc `ba_clog`) |
| Máy tính Eligma / kế hoạch UE | `===== Eligma plan` · `function planFor` · `function renderCalc` |
| Nhiệm vụ: danh sách, tích, hoàn thành hết | `===== Nhiệm vụ (replaces MomoTalk)` · `function taskList` · `function renderTasks` |
| Đổi sáng / tối + khung mục Cài đặt | `===== theme toggle` · `===== settings (set1)` · `showSetView` (set5) |
| Biến tên học sinh trong chữ thành link | `===== make student names in plain text clickable` |
| Chuyển màn (hash), zoom mở/đóng màn | `===== game shell` · `function route()` · `function zoomScr` |
| Số liệu trên sảnh + thanh trên | `function fillShell` |
| Ô JFD trên sảnh / màn JFD | `===== Joint Firing Drill card on the lobby` · `===== Joint Firing Drill guide screen` |
| Học sinh chạm được ở sảnh (xoa đầu, chọc má) | `===== lobby student you can touch` |
| Nhân vật Spine (Arona/Plana ngày đêm, nạp file) | `===== Spine (real in-game rig)` |
| Hiệu năng Spine sảnh (trần tự thích ứng 60→30fps điện thoại, nhớ máy yếu 7 ngày `ba_spine30`, dừng khi ẩn) + lite mode đo ở sảnh | `spnWatch` trong `js/app.js` · `LITE MODE` trong `js/boot.js` |
| Hiệu năng popup: cấm `:has()` (perf2), class trạng thái `pop-open`/`scr-home`/`scr-jfd`/`mk-*`, scrim opacity + rAF khi kéo đóng | `syncPop`/`apOpen`/`route` trong `js/app.js` · `.gmscrim` trong `css/base.css` · `.apscrim` trong `css/ui.css` · DESIGN mục 22 |
| Popup "?" | `"?" next to the screen title` |
| Nút ẩn ô sảnh để ngắm học sinh | `lobby HUD hide` |
| Căn mép nghiêng các ô sảnh | `every card leans around its own middle` |
| Vuốt mép để quay lại (điện thoại) | `===== swipe back` |
| Sheet học sinh: kéo, 2 nấc, đóng | `===== student profile = iOS-style BOTTOM SHEET` |
| Thay emoji bằng icon | `===== game icons instead of emoji` |
| Thu gọn thành icon khi chật | `===== AUTO-COMPACT (desktop ≥901px)` |
| Bàn phím, trình đọc màn hình | `===== ACCESSIBILITY (keyboard` |
| Đặt mặt boss vào ô sảnh | `===== BOSS FACE BOXES` · `function fit(img)` |

## 5. Lưu trên trình duyệt (localStorage)

| Khoá | Nội dung | Ghi ở |
|---|---|---|
| `ba_ue` | mốc UE đã sửa | popup, Nhiệm vụ, Roster |
| `ba_roster` | có/chưa có, sao, Lv, skill (chỉ phần khác mặc định) | Roster |
| `ba_theme` | sáng / tối | nút sáng/tối |
| `ba_pyr` | Pyroxene đang có (ô nhập trong popup dự báo Banner) | popup Pyroxene (`pyroPop`) |
| `ba_gacha` | Ví mô phỏng 24.000 reset mỗi ngày, Pity/spark từng pickup, thống kê, đã thấy | popup Gacha (`gcPop`) |
| (nhiệm vụ đã tích) | xem `tkGet` | Nhiệm vụ |

## 6. Font

`fonts/` Nunito Sans variable tự host (font1): `nunito-sans-latin.woff2`, `nunito-sans-vietnamese.woff2` + bản `-italic`, giấy phép `OFL.txt`. Khai `@font-face` + token `--font` ở đầu `css/base.css`; preload subset vietnamese trong `index.html`. Chữ canvas gacha (`ctx.font` trong `js/app.js`) và Chart.js (`Chart.defaults.font`) cũng trỏ Nunito Sans.

## 7. Thư mục ảnh

`Icons/` icon chia thư mục con: `brand/` logo + favicon · `badge/` rp-* (all files, incl. rp-st-*, rp-home, rp-star*, rp-tr-*, rp-recruitment, rp-x1, rp-x10) (icon thay emoji) · `gacha/` mặt hồ sơ theo sao + phong bì Schale · `game/` Role_* / pos-* / Type_* · `jfd/wiki/` icon JFD · `BG/` ảnh nền phòng · `Avatar_Collection/` avatar · `Portrait_Full/` chân dung · `BlueArchive_TA_GA_Bosses_HD/` boss · `Spine/` nhân vật động + thoại.

| Ổn định bố cục uifix1+uifix2 (tầng tìm cố định + `#tierSub` giữ chiều cao, cụm góc sảnh cột đều, chấm Nhiệm vụ vắt mép, `.aph` tiêu đề giữa, segmented đoạn đều, clip-path tab khai !important thắng luật giết toàn cục) | DESIGN §23; khối `===== uifix1` + `===== uifix2` cuối `css/ui.css`; `bxSkill` lọc Nhật giữ điều kiện, filler Changelog trong `js/app.js` |
