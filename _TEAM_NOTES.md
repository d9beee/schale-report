# Schale Report — ghi chú nhóm

Rút gọn lần 2 ngày 10/12/2026 (bản đầy đủ xem lịch sử git). Mới nhất ở trên. Mỗi mục: việc đã làm + **bẫy** cần nhớ, viết ngắn. Mỗi lần sửa phải ghi thêm một mục ngắn vào đây.

## 10/12/2026 · qfix1: bảng info (`.qhp`) bị cắt ngang ở mép phải màn hình
- Sensei báo bấm nút info ở mục Cơ Chế Boss thì bảng hướng dẫn tràn khỏi mép phải. Đo thật bằng Chromium: `.qhp` neo `left:0` theo nút bấm, mà nút info của thanh boss nằm sát mép phải nên bảng 420px tràn **190px** ở 1440px; bản mobile cũng dính (boss tràn phải 33px, TA/GA tràn trái 11px vì luật `right:-60px` ở ≤900px).
- Sửa 2 lớp: (1) CSS `.bxbar .qhp{left:auto;right:0}` — bảng của thanh boss neo theo mép phải của nút, hết tràn ở mọi bề ngang; (2) JS `qfix1`: mỗi `details.qh` khi mở (`toggle`) sẽ tự đo bảng, nếu vẫn lọt ra ngoài viewport thì **xê dịch vào trong chừa 8px** — bảo hiểm cho cả 4 nút info ở mọi kích thước màn, kể cả nút info đặt sát mép trong tương lai.
- **Bẫy:** bảng info neo theo nút bấm (`position:absolute` trong `details.qh`), nút nào nằm gần mép màn hình là bảng tràn — đừng tin các offset tay kiểu `right:-60px`, cứ để JS đo và xê. Kiểm chứng Chromium thật (t32) 12/12 ở 1920/1440/430 cho cả 4 mục TA/GA, FRR, Banner, Boss. Version thêm `-qfix1` (kèm `css/ui.css`).

## 10/12/2026 · zoom1: nền blur + zoom/kéo cho ảnh trong popup chiêu (chỉ Perorodzilla + Shiro & Kuro)
- Sensei chốt: ảnh khác tỉ lệ 16:9 thì **giữ nguyên tỉ lệ gốc**, phần khung thừa lấp bằng **nền blur** (chính bức ảnh phóng phủ kín + blur 18px + tối 72%), và cho **zoom bằng cuộn chuột/chụm 2 ngón + kéo để di chuyển** ngay trong khung `.bxpm`. Phạm vi Sensei giới hạn: chỉ 2 boss có ảnh guide thật — cờ `ZM` trong `bxSkill` (`k==='Perorodzilla'||k==='Shiro'`), muốn mở cho boss khác thì thêm key vào đó.
- Cách làm: `bxMed(s, zm)` — khi zm và là ảnh: thêm lớp `.bxbg` (backdrop blur) + ảnh chính `.bxzm` + dòng gợi ý `.bxzh` (tự ẩn sau lần zoom đầu) + nút đặt lại `.bxzr` “1×” (chỉ hiện khi zoom ≠ 1×). `bxZoomInit(img)`: tự tính khung chứa theo tỉ lệ gốc, zoom 1–4× bám theo con trỏ/điểm chụm, kéo bằng Pointer Events (chuột + cảm ứng chung một đường), bấm đúp bật/tắt 1× ↔ 2,5×, kẹp không cho kéo ảnh rời khỏi khung. Đổi ảnh qua dải thumb/nút ‹ › là zoom reset (phần tử ảnh tạo mới). Video không áp dụng.
- **Bẫy:** ảnh `.bxzm` có `touch-action:none` nên vuốt bắt đầu từ ảnh sẽ không cuộn popup/không vuốt-xuống-đóng được — đóng bằng × / Esc / bấm ra ngoài / thanh kéo như cũ (đây là đánh đổi chuẩn của trình xem ảnh, đã lường trước). Kiểm chứng Chromium thật (t30) 12/12: blur đúng nguồn ảnh, cuộn zoom đạt 2,61×, kéo di chuyển được, nút 1× đưa về đúng, đổi thumb reset zoom + blur đi theo ảnh, boss khác (Goz) không có tính năng, mobile 430 ảnh dọc vừa khung + blur hai bên. Version thêm `-zoom1` (kèm `css/ui.css`).

## 10/12/2026 · shiro5: ảnh 14 (6 mẫu xe mở trận của Kuro) + sửa khung media popup cho ảnh cao
- Sensei gửi nốt ảnh 14 — chính là file Twitter gốc (`E5qvpL8VkAEKcC2.jpg`, 1280×1079) mà Causew ghi nguồn: 6 ô chụp cùng một trận Very Hard (HP Kuro 735.000, đồng hồ lùi dần 3:48 → 2:35), thứ tự ô trái→phải, trên→dưới đúng thứ tự 6 mẫu. Đã chèn vào thẻ Rush làm ảnh 3 (`p2-charge-opening-patterns.webp`, **giữ nguyên bề ngang 1280** vì là sơ đồ cần đọc chi tiết) và **liệt kê cả 6 mẫu vào phần chi tiết** của thẻ (① 2 bánh kem trước mặt Kuro lao chéo dưới-trái; ② 2 bánh kem lệch phải, đường lao thấp hơn; ③ 2 bánh kem phía nam cắt chữ X; ④ ngựa gỗ + bánh kem phía nam, nhiều đường song song từ trên-trái; ⑤ ngựa gỗ phía tây + bánh kem dưới-trái, đan lưới quanh tâm; ⑥ 2 ngựa gỗ phía nam + bánh kem phía tây, 2 đường dọc từ bắc xuống cắt dải ngang). Điểm chờ chốt “6 mẫu xe” từ shiro2 coi như đã xử lý.
- **Bẫy khung media (quan trọng):** ảnh cao (khác 16:9) bị **tràn khung `.bxpm`** — rule `.bxpop .bxpm .bxv{height:100%}` chỉ giữ đúng ảnh ở lần render đầu; ảnh được thay vào bằng dải thumb (handler `data-bxm`) tính height % ra chiều cao tự nhiên (đo được 752px trong khung 468px) nên chỉ thấy dải giữa của ảnh. Đã sửa tận gốc: `.bxv` trong `.bxpm` dùng `position:absolute;inset:0` như `.bxpmp`. Ảnh 16:9 cũ (pero9) không đổi; ảnh dọc (thanh Groggy khoanh đỏ) và sơ đồ 6 ô giờ hiện trọn trong khung. **Bài học: kiểm chứng popup phải bấm qua dải thumb, đừng chỉ xem ảnh đầu tiên.**
- Kiểm chứng Chromium thật (t28/t29): Rush đủ 3 thumb, bấm thumb 3 hiện trọn sơ đồ; popup Vật cản hiện trọn ảnh dọc; hồi quy popup Peroro vẫn đúng khung. Version thêm `-shiro5` (kèm `css/ui.css`).

## 10/12/2026 · shiro4: chèn 6 ảnh Sensei chụp tay từ guide Causew vào bộ chiêu Shiro & Kuro
- Sensei tự chụp màn hình 6/12 ảnh còn thiếu (đường tải tự động bị Google chặn hết) và gửi qua chat; Muse đối chiếu từng ảnh với **văn bản quanh vị trí ảnh trong doc gốc** (không đoán theo cảm tính) rồi mới chèn. Ánh xạ: ảnh 02 (bom + học sinh bị nhắm, stack ×3) → thẻ Dokkaan `p1-bombs-targeting.webp` (ảnh thứ 2, sau `p1-bombs`); ảnh 10 (đúng 2 quả bom đầu ở 3:40) → thẻ Dòng thời gian Phase 1 `p1-timeline-first-bombs.webp`; ảnh 04 (2 bóng lăn 2 làn) → thẻ Roll `p1-roll-balls.webp`; ảnh 05 (điểm an toàn mép ngoài bản đồ) → Roll `p1-roll-safe-edge.webp`; ảnh 06 (điểm an toàn sát mép trên làn, ảnh Insane) → Roll `p1-roll-safe-top.webp`; ảnh 07 (thanh Groggy được khoanh đỏ) → thẻ Vật cản `p1-cover-groggy-gauge.webp`. Roll thành thẻ 3 ảnh (dải thumb như pero9).
- **Bẫy:** hai điểm an toàn 05/06 rất dễ nhầm nhau — căn cứ phân biệt là câu chữ ngay trước ảnh trong doc (“very edge of the map” vs “very top of the lane”); cả hai cùng thuộc thẻ Roll nên dù thứ tự 05/06 có lệch thì vị trí chèn không đổi. Ảnh là **ảnh chụp màn hình của Sensei** (không phải file gốc của tác giả), đã nén về bề ngang tối đa 800px cho khớp các ảnh trước.
- Còn thiếu 6 ảnh: 01 (banner), 09 (bảng đội mẫu Phase 1), 12 (meme Haruna), 14 (6 mẫu xe mở trận của Kuro — vẫn chờ ảnh này để liệt kê từng mẫu), 20 (Strat#4 S.Mashiro), 21 (meme). Kiểm chứng Chromium thật (t27): 4 popup mở đúng ảnh + dải thumb, bấm thumb đổi ảnh đúng. Version thêm `-shiro4`.

## 10/12/2026 · shiro3: gộp bảng Stats Shiro & Kuro thành 1 bảng 5 cột
- Sensei chốt “cứ làm theo cách bạn, sai sửa” cho điểm bố cục còn treo của shiro2 → gộp 2 bảng xếp chồng thành **1 bảng gộp**: trường `stbm` (mỗi hàng: Độ khó · HP Shiro · ATK Shiro · HP Kuro · ATK Kuro), render bằng `bxStbM` — đầu bảng 2 tầng có nhãn nhóm “Phase 1 · Shiro” / “Phase 2 · Kuro” + vạch chia trước nhóm Kuro; chân bảng `st` giữ nguyên. Đã gỡ `stb2`, tham số caption của `bxStb` và rule `.bxstc` (không để code chết). Boss 1 phase vẫn dùng `stb` như cũ.
- Đo bằng Chromium thật (t26): ở 1440×900 phần cuộn nội bộ của cột phải giảm từ 139px (bản 2 bảng) xuống **còn 16px** ở đáy “Hồ sơ boss” — nguyên nhân còn lại là trang này có 11 thẻ + Hồ sơ dài hơn Peroro, không phải do bảng; 1920×1080 vừa hẳn 1 màn; điện thoại 430×932 bảng vừa khung, không tràn ngang. Muốn hết hẳn 16px phải thu thẻ/Hồ sơ cho mọi boss — không tự ý đụng bố cục chung, chờ Sensei xem thực tế.
- Kiểm chứng: bảng gộp đúng số cả 5 hàng, Peroro vẫn 1 bảng cũ và vừa 1 màn, popup không đổi. Sửa `js/app.js`, `css/ui.css` (khối shiro3), version ở `index.html` thêm `-shiro3`.

## 10/12/2026 · shiro2: bộ chiêu Shiro & Kuro theo guide Causew + bảng Stats 2 phase + ảnh minh họa
- Đối chiếu text Causew với 10 thẻ shiro1: bổ sung ý chưa có, không trộn chỗ trái nguồn. **Mới:** thang bom theo ATG (2 quả ×1 → 3 quả ×1,5 sau 1 phút → 4 quả ×2 sau 2 phút; choáng reset ATG về 0), bom rơi chồng nhau + hướng hất văng từ tâm AoE; 2 điểm an toàn trong vùng lăn bóng (mép ngoài bản đồ, sát mép trên làn); Shizuko bật bóng được từ 2★, Lv.40, EX1 (Extreme); **thẻ mới “Dòng thời gian Phase 1”** (đổi làn mỗi phút giữa → trái → phải, choáng là đổi làn ngay; bom 3:40/3:23 → bóng 3:06, bom 2:35/2:15 → bóng 1:59, bom 1:30/1:12 → bóng 0:55; thả vật cản sau 3:10/2:05/1:00); xe Kuro **gấp đôi sát thương khi ATG đầy**, mở trận 6 mẫu cố định, ATG đầy lặp 3 mẫu tới khi choáng, xe trúng cùng người cộng dồn, chặn xe bằng vật triệu hồi (Peroro Hifumi, xe Shizuko, ụ Utaha); góc trên-phải bản đồ né gần hết xe (kéo bằng EX dời đội, vd nồi cà ri Fuuka; Asuna/Izuna tự lên được), Aris Slot 4 dùng EX 1 lần để lùi hẳn vào góc; Asuna/Izuna tự dịch chuyển rẻ + “đẩy” DPS bất động khỏi vùng bom; thanh Groggy giữ nguyên khi đổi đội, đội mồi có thể nhét DPS không phải Mystic (vd Iori) để không nạp đầy choáng quá sớm. `GUIDE.Shiro` thêm 2 dòng (dòng thời gian + bài đánh nhanh Strat#1 với Koharu hồi cả đội không cần tank).
- **Bảng Stats 2 phase:** cơ chế `stb` cũ chỉ 1 bảng → thêm `stb2` + helper `bxStb(rows,cap)` (nhãn `Phase 1 · Shiro` / `Phase 2 · Kuro`, CSS `.bxstc`), chân bảng chung `DEF 700 · Crit RES 100 · Crit DMG RES 5.000 — cố định từ Normal tới Extreme`. Shiro: Normal 280.000/600 → Extreme 4.500.000/3.700; Kuro: Normal 320.000/600 → Extreme 6.000.000/3.700. Boss khác chỉ có `stb` thì hiển thị y như cũ, không nhãn phase.
- **Ảnh:** 5 ảnh WebP mới ở `Video/boss/ShiroKuro/` (`p1-bombs`, `p2-charge-prop`, `p2-charge-atg-patterns`, `p2-safe-spot-top-right`, `p2-arisu-corner`) gắn vào ô media `sk[4]` (Dokkaan 1 ảnh; Rush 2 ảnh; Vùng an toàn 2 ảnh; dải thumb như pero9). **Chưa tải được 12 ảnh** (01, 02, 04, 05, 06, 07, 09, 10, 12, 14, 20, 21 — Google vẫn trả 403 tính đến trưa 10/12, thử lại tay 02/04/14 lúc ~11:10 vẫn 403; script retry nền chết sau 1 vòng, không sống qua phiên): ảnh 03 (thanh ATG 111×40, quá nhỏ, không chèn), 08/09/16/17 là biểu đồ đội (không chèn theo quy tắc), 12 (meme Haruna), 21 (meme Hardcore) không chèn. Cần Sensei mở URL docs-images-rt trên IP khác hoặc gửi ảnh như đã làm với Peroro.
- **Không đưa vào / chờ Sensei chốt:** (1) Strat#4 S.Mashiro stall (1 tank + S.Mashiro spam EX 4 phút) — chính Causew ghi “không khuyến nghị trừ khi chắc chắn mình làm gì”, nên chưa chèn; (2) “Phase 2 cứ ném đội vào là qua, không cần DPS Mystic (đội Binah cũng được)” — nhận định chung chung, chưa có số kiểm chứng; (3) điểm an toàn “sát mép trên của làn” — chính Causew ghi chưa từng thử ở Extreme (ảnh chụp ở Insane); (4) 6 mẫu xe mở trận của Kuro — nội dung nằm trong ảnh 14 chưa tải được, chỉ ghi câu “mở trận 6 mẫu cố định” mà chưa liệt kê được từng mẫu.
- **Bẫy:** tên học sinh trong hộp Cách xử lý phải là counter thật (pero10) — Hifumi/Shizuko/Utaha ở thẻ Rush là chặn xe thật nên chip đúng; Fuuka chỉ nằm trong phần chi tiết (không sinh chip). “Aris” trong repo = Arisu (Causew viết “Arisu”) — đừng sửa thành tên khác. `BXI.Shiro` thêm `''` ở vị trí thẻ timeline mới (thứ tự BXI phải khớp thứ tự `sk`).
- Kiểm chứng: jsdom + Chromium thật (desktop + mobile, xem ảnh trước khi giao). `?v=` thêm `-shiro2` (app.js) và `?d=20261210-shiro2` (ui.css).

## Việc sắp làm · 10/12/2026: sửa mục PvP
- Sensei hẹn sửa mục PvP (`#s-pvp`) ngày 10/12 — chưa chốt sửa gì, Sensei nói rõ khi bắt đầu. Trước khi sửa: đọc `DESIGN.md`, `HANDOFF.md`, `CODEMAP.md` + team notes liên quan.

## Việc sắp làm · Issue #7 “Nhận góp ý và sửa lại thông tin”
- Issue: https://github.com/d9beee/schale-report/issues/7 — góp ý là **đánh giá sơ bộ** còn sai; đề xuất thêm nút report từng hạng mục (chủ trang hẹn bàn sau). Phần sửa câu chữ: xem mục iss7 của Dia bên dưới (đã sửa Kokoro + rà các câu tương tự).

## 10/12/2026 · pero9–11: ảnh minh họa bộ chiêu Peroro + chip counter Tia nhiệt
- **pero9:** chèn 11 ảnh gameplay từ guide Causew (Sensei gửi) vào bộ chiêu Peroro: chuyển WebP, tên bỏ tiền tố số (vd `skill4-cutscene.webp`), đặt ở `Video/boss/Perorodzilla/`. Ô media `sk[4]` nay nhận **mảng nhiều ảnh**: popup hiện ảnh đầu + dải thumb `.bxthumbs`, bấm đổi ảnh (handler `data-bxm`). Phân bổ: Laser 1 · Triệu hồi 2 · Truyền sát thương 4 · Groggy 2 · Tia nhiệt 2; Shiny/Aqua Ball/Burning/Địa hình chưa có ảnh. Không chèn: banner, meme, 2 biểu đồ đội, dải Strat#3.
- **pero10 — bẫy chip counter:** `noteKeys` biến **mọi tên học sinh trong hộp Cách xử lý thành chip counter**. Kayoko (New Year) bị nêu làm ví dụ “không nên mang” ở thẻ Tia nhiệt + Burning → hiện chip như thể counter được chiêu. Đã gỡ tên cô ấy khỏi cả 2 hộp Cách xử lý, dời cảnh báo lên phần chi tiết (không sinh chip). **Đừng nêu tên học sinh trong hộp Cách xử lý nếu không phải counter thật.**
- **pero11:** bổ sung counter dời đội vào thẻ Tia nhiệt (chi tiết + đơn giản): **Yuuka (Track)** cắm cờ kéo 3 đồng minh + khiên; **Mine (Pop Idol)** dựng Stage Set kéo 3 đồng minh. Tên đúng key là “Mine (Pop Idol)” (không phải “Mine (Idol)”) — sai key là không sinh chip.
- **Bẫy cache:** Sensei báo “vẫn thấy bản cũ” gần như luôn do chép thiếu file — phải chép **cả `index.html` (mang chuỗi version mới) lẫn `js/app.js`**, xong Ctrl+F5.

## 10/12/2026 · pero3–8: bảng Stats + bố cục trang Peroro (theo guide Causew)
- Peroro có trường `stb` (bảng Độ khó · HP · ATK: Normal 380.000/400 → Extreme 8.000.000/6.000) + dòng `st` chân bảng (DEF 4.000 · Crit RES 100 · Crit DMG RES 5.000, cố định Normal–Extreme). Bổ sung 3 ý Causew vào bộ chiêu (laser theo mốc cố định → đặt mồi trước; khóa vị trí Peroro đã gục giữ góc nón; khung chuyển giao Groggy — AoE trúng cả Peroro gục lẫn Small Peroro). Thẻ Tia nhiệt viết lại theo Causew (tia có giới hạn tầm, kéo cực nam né được, 2 hit heal chen giữa được) — bản cũ theo NamuWiki ghi ngược; **hai nguồn lớn trái nhau thì hỏi Sensei, không tự trộn.**
- Bố cục cuối (đã ghi vào `DESIGN.md` §13): cột trái ~330px chỉ chân dung/giới thiệu + đội gợi ý; cột phải mở đầu bằng hàng `.bxtop` — bảng Stats trái 430px, lưới thẻ lấp phần phải; Hồ sơ boss ở dưới; cả trang vừa 1 màn không cuộn; ≤820px xếp dọc.
- **Bẫy:** Sensei nói “bảng Stats” = hiện đủ bảng, đừng tự rút gọn. Cột trái đừng chèn khối cao. **Sửa bố cục xong phải mở trang thật chụp/đo xem có phải cuộn không, đừng chỉ test DOM (jsdom).**

## 09/12/2026 · tag1: đuôi nhãn Pyroxene hàn liền thân nhãn
- `.pyro-tag::after`: bỏ tam giác border (đáy phẳng chạm đầu tròn chỉ 1 điểm → hở rãnh), thay bằng hình vuông 11×11 xoay 45° lồng một nửa vào thân nhãn, cùng màu `#ffd84a`. **Bẫy: đuôi bong bóng phải chồng vào trong thân cùng màu, đừng vẽ tam giác chạm mép hình tròn.**

## 09/12/2026 · gtab1–3: popup học sinh — tab “Meta & Raid” + sửa iPhone
- **gtab1:** popup `#gm` thêm tab **Meta & Raid** (`metaInfo(f)`: “Vì sao mạnh” + “Mức sử dụng raid” + dòng boss tiêu biểu); “Thông tin cơ bản” chỉ còn tier/UE, bảng thông số, banner, tiểu sử. Mọi học sinh hiện đều có meta nên nút tab luôn hiện.
- **gtab2:** ≤900px cho `.gtabs .seg` `flex-wrap:wrap` + nút `flex:1 1 auto` (3 tab xuống hàng 2+1). **Bẫy: thêm tab vào rãnh flex `nowrap` phải tính lại bề ngang màn hẹp nhất.**
- **gtab3:** nút ✕ `#gmx` bị WebKit bóp ngang 32→26,4px thành ellipse → `.gtabs #gmx{flex:none!important}`. Kèm đẩy ảnh popup ≤760px sang phải (`right:-16%`) để chữ/vũ khí không đè mặt. **Bẫy: phần tử cố định trong hàng flex phải khai `flex:none`. Đo hình học phải đo ở engine đích (WebKit) — Chrome không tái hiện lỗi này. Chuẩn viewport: iPhone 14 Pro Max 430×932, thấp hơn cỡ Quantum2 (~412×915) cũng phải ổn.**

## 09/12/2026 · use1–6: chế độ “Mức sử dụng raid” ở mục Học sinh
- **use1:** chạy **song song** 2 chế độ (gạt `#stumode`, lưu `ba_stumode` qua `LS`): Sức mạnh giữ nguyên; Mức sử dụng raid lấy từ `data/usage.js` (sinh bởi `scripts/extract_usage.py` từ feed YuzuTrends/Plana Stats, **không sửa tay**; workflow thứ Ba 09:30 VN, chỉ commit khi số đổi thật). Nhóm tổng hợp theo điểm hot (≥2,5 / ≥1 / ≥0,25 / còn lại); theo boss: Trụ cột ≥60% · Thường dùng 25–60% · Ngách 5–25%. Popup có mục “Mức sử dụng raid gần đây” ở cả 2 chế độ.
  - **Bẫy:** feed chỉ có ~20 kỳ gần nhất (~6 tháng) → boss lâu chưa tái xuất chưa có số; **FRR không có trong feed** (chỉ TA/GA). % own+borrowed **có thể >100%** (dùng nhiều đội) — đừng “sửa”. Map tên theo **Id SchaleDB** qua `weapons.csv`; feed viết sai `Perorozilla` → bảng `BOSSDISP` sửa.
- **use2:** biểu đồ `#tchart` giữ ở cả 2 chế độ. **Bẫy: thêm chế độ xem mới chỉ ẩn phần đặc thù của chế độ cũ, phần chung thì giữ.**
- **use3:** nút gạt + chip lọc đưa vào hệ thống BUTTONS & TABS chung (nghiêng −12°, `--btn-on`). **Bẫy: điều khiển mới phải thêm vào các list `:is(...)` của khối đó, đừng tự đặt màu/bo góc riêng.** Sao trên thẻ sử dụng in bằng `uStars()` (icon `rp-star` vàng / `rp-star-ue` xanh như sti1) — **không dùng `OWN` trong khối use1 (khai báo sau → TDZ)**.
- **use5 — bẫy TDZ quan trọng:** mã chạy *lúc nạp trang* không được gọi hàm đụng `const`/`let` khai báo phía sau file (vụ `FSEL`: nạp lại với `ba_stumode='u'` làm chết cả `app.js` → localhost không load Spine). Đã hoãn khôi phục chế độ tới `DOMContentLoaded`. **Test phải gồm nạp lại trang với trạng thái đã lưu; bấm nút sau khi nạp xong không bắt được lỗi này.** Luôn dùng `LS.get/LS.set`, không đọc/ghi `localStorage` trần (chết ở origin mờ file://).
- **use4→use6 — bẫy `.scard`:** đừng chèn phần tử in-flow vào `.scard` (thẻ là overlay tuyệt đối trên ảnh; thêm dòng in-flow làm thẻ cao thêm, phá mọi neo). Sensei chốt bỏ hẳn dòng “Hot:” trên thẻ (số % vẫn còn trong popup). use6 cũng sửa gốc rễ bo góc tab: mọi rãnh tab (`.ttabs`, `.gtabs .seg`, `.useg`) đều `border-radius:6px`.

## 09/12/2026 · lock0: bỏ hẳn khoá site
- Khoá `locked.html` chưa từng hoạt động (script SITE LOCK chưa bao giờ có trong `index.html`). Sensei đã tự xoá `locked.html`. **Đừng gắn lại khoá.** Mục khoá trang 06/12 bên dưới chỉ còn là lịch sử.

## 09/12/2026 · bar1–3: thanh bar trên cùng thành kính mờ
- `.topbar` dùng công thức kính chung `var(--lg-bg)` + `var(--lg-blur)` như `.live`/`.dock` (bỏ nền trắng phẳng — icon info tông sáng chìm trên nền trắng). Riêng sảnh theme sáng: gradient xanh trời trong hơn (`body:has(#home.on)`), vì sảnh không cuộn nên blur không có gì để làm nhòe. **Bẫy: đừng quay lại nền phẳng cho topbar.**

## 09/12/2026 · mbx1–3: Hòm thư góp ý
- Icon `rp-mailbox.png` ở góc sảnh, thế chỗ loa Changelog sau khi đã đọc; bấm mở thẻ → nút mở **Google Form** (id `1FAIpQLScOuZp-xNFAVhgRLsF4ifJQby7pBdfTfAmnxUFgzo5IJL2fdQ`, ô phiên bản tự điền qua `entry.483045716`). Đổi form thì sửa hằng `FORM` trong khối mbx1. Đã mở 1 lần (`ba_mbx_open`) thì hết lắc/nhãn nhắc — theo thiết kế.
- **Bẫy (mbx3):** `.cast` có `pointer-events:none` kế thừa — phần tử tương tác nào nằm trong `.cast` cũng phải tự khai `pointer-events:auto`, không là bấm xuyên xuống nhân vật.

## 09/12/2026 · info1–2 + rf1 + pop1: icon info, bỏ Refresh, vuốt đóng popup
- Cả 5 nút “?” (topbar + 4 `details.qh`) và 9 nút `.bxq` thay bằng icon `rp-info.png`; ảnh icon chỉ 50% cỡ nút (info2), vùng bấm giữ nguyên.
- Xoá nút Refresh `#lrf` ở TA/GA (trang tự cập nhật). **Bẫy: đừng xoá `renderLive()`** — vẫn tự chạy khi nạp + mỗi giây. Nút `#prf` ở PvP giữ nguyên.
- pop1: `#apop` + `#clog` có thanh kéo `.grab` + vuốt xuống để đóng (theo mẫu `#gm`); `#hpop`, `#tos` không thêm.

## 09/12/2026 · pyro6 + scroll1
- pyro6: icon Pyroxene về 0° (giữ lắc ±7°), điện thoại treo ngay dưới thanh bar. **Bẫy: không dùng `position:fixed` trong `.live`** — `backdrop-filter` làm fixed neo theo khung thay vì viewport.
- scroll1: thanh cuộn toàn trang mỏng kiểu viên thuốc, màu theo theme (`--sb-t`); chỗ chủ ý ẩn thanh cuộn vẫn ẩn.

## 09/12/2026 · shiro1 + pero1–2: cẩm nang Shiro & Kuro, Perorodzilla
- Cả 2 boss: thẻ chiêu viết lại có **bản Chi tiết + Đơn giản** (`sk[i][5]/[6]`, nút gạt lưu `ba_bxview`, chỉ hiện ở thẻ có bản đơn giản). Peroro 9 thẻ, Shiro & Kuro 10 thẻ; `BXI` sắp lại khớp thứ tự thẻ. Thẻ cơ chế để icon trống là đúng thiết kế (fallback icon boss) — đừng đoán mã SKILLICON.
- Shiro & Kuro — số cứng: **Lunatic chưa ra mắt, không bịa số**; DEF 700, Crit DMG RES 8.000 Insane+, hồi máu −80%; bóng đánh vật cản 300% Insane / 200% Torment, bật kép cần Cover HP ≥96.000; xe tăng Iroha không bật được bóng; **Yuuka (Track)** là chủ lực né bom Dokkaan (không phải Serina — Serina chỉ cứu 1 người). Xu hướng dùng học sinh theo YuzuTrends chỉ ghi định tính, không có % kiểm chứng.
- Script tải icon boss: `get_pero_icons.ps1` + `get_all_boss_icons.ps1` (gốc repo, **không push**) — tải từ Fandom CDN, kiểm tra header RIFF/WEBP, file hỏng chuyển `_old` không xoá. **Bẫy: đừng tải icon từ schale.gg bằng đường dẫn đoán — trả HTML (SPA fallback).**

## 08/12/2026 · pyro1–5: “Banner sau sẽ có bao nhiêu Pyroxene?”
- Thiết kế chốt (bác 2 bản đầu): **không làm khung riêng** — icon `rp-pyroxene.png` ở góc phải **bên trong** khung `#banners`, bấm mở popup `#apop` (10 hàng banner + bảng event + nguồn). Phóng to popup chỉ qua marker `#apop:has(.pyrow)`, **đừng sửa `.apb` gốc**.
- Dữ liệu `data/pyro.js` sinh từ Sheet “Pyroxene Planner 3.0” bằng `scripts/extract_pyro.py`, **không sửa tay**; số cộng dồn tính từ dư 0, chưa trừ chi tiêu. Phần Notice **ẩn** (tab gốc ngừng cập nhật từ 08/2023).
- **gha1:** GitHub Actions `pyro-update.yml` chạy thứ Ba 09:00 VN, chỉ commit khi dự báo đổi thật. Cron dự phòng của Muse vẫn bật tới khi thấy commit tự động đầu tiên. **Bẫy: repo im ~60 ngày GitHub có thể tạm dừng workflow — vào tab Actions bật lại.**

## 08/12/2026 · bgm1 + star1
- bgm1: mục Boss có track riêng `'s-boss':'BGM/Track_370_KARUT_Sublimation.ogg.mp3'` trong bảng `TR`. **Bẫy: tên file nhạc phải đúng từng ký tự, không dấu cách.**
- star1: `RSTAR` đã cập nhật theo roster Sensei (Chiaki (Swimsuit) 3★, Renge (Swimsuit) 3★, Wakamo (Swimsuit) 4★, Chinatsu (Hot Spring) 4★, Karin 4★, Erika 4★, Juri 5★, Asuna 5★, Kirino 5★). **Bẫy: `RSTAR` chỉ là mặc định cho roster mới/reset; roster đã lưu localStorage không tự đổi. Sửa phải khớp token `Tên:số`, đừng nhầm biến thể (Karin (School) ≠ Karin).**

## 08/12/2026 · bx9 + bx10: popup khắc hệ + icon lịch
- bx9: popup “Đạn nào khắc giáp nào” to trên PC qua marker `.bxmtx` + `#apop:has(.bxmtx)` (2 cột <1000px, 3 cột ≥1000px; điện thoại giữ nguyên). **Bẫy: `.pairs` có `!important` toàn cục — override phải scope `#apop .bxmtx`; đừng dùng auto-fit min 260px (tràn ở 901–1000px).**
- bx10: icon boss ở hàng lịch TA/GA + FRR hết lệch trái: `.lsched .ls b .bsi{margin:0 6px 0 0}` (rule gốc còn bù −4px từ thời icon chưa vuông 1:1).

## 08/12/2026 · weap1–2: vũ khí trong hồ sơ học sinh
- `#gwep` dưới tên + hàng sao trong popup: ảnh vũ khí + tên + loại. Dữ liệu `data/weapons.js` sinh từ `Icons/weapons/weapons.csv`, **không sửa tay** (sửa CSV rồi sinh lại); tra `wepOf(f)`: `byForm` → `byStudent` tên chính xác → `byStudent[fBase(f)]`, phải truyền **tên card** (không dùng tên đã `fBase`).
- **Bẫy Hoshino (Armed):** 2 dòng — Tank `10098` “Eye of Horus”, Dealer + tên gốc `10099` “Eye of Horus + Backup Pistol”; `byStudent['Hoshino (Armed)']` cố ý gán đè `10099` — sinh lại thuần từ CSV mà quên gán đè là tên gốc hiện sai vũ khí. Index CSV theo `Id`, không theo `Student` (trùng tên mất dòng).
- Chờ làm (đã chốt): màn Học sinh hiện đủ toàn bộ học sinh (kể cả chưa sở hữu) + điền BIO / “Vì sao mạnh” còn thiếu — làm sau khi chốt bố cục.

## 09/12/2026 · iss7 + og1 (Dia): sửa đánh giá banner, cache-bust, ảnh xem trước
- **iss7:** viết lại đánh giá banner Kokoro theo góp ý Issue #7 + rà cùng lỗi ở Kasumi (Swimsuit), Tomoe (Qipao), Azusa (Racing), `UEP` Kokoro, Kotone. **Quy tắc viết đánh giá:** chỉ gọi “Buffer + hệ đạn” khi em đó buff **hiệu quả của chính hệ đạn đó** (Kayoko (New Year) = Mystic, Hikari = Sonic, Kasumi (Swimsuit) = Piercing). Gợi ý raid phải xét **cả giáp học sinh với đạn boss** (Striker giáp Special vào boss đánh Mystic là bị khắc), không chỉ đạn học sinh với giáp boss.
- **Cache-bust của Dia:** chỉ chèn khoá `d=` riêng trước `v=` (vd `css/ui.css?d=20261209-iss7&v=…`), **không thay nguyên chuỗi `?v=`** (từng xoá đuôi của người khác + trả URL cũ vào cache).
- **og1:** trang chạy chính ở **Cloudflare Pages `schalerp.pages.dev`** (push `main` là tự đăng lại). Thẻ `og:` trỏ URL tuyệt đối về tên miền này + ảnh `Icons/brand/apple-touch-icon-white.png`; đổi tên miền phải sửa cả 3 chỗ; Facebook cần “Scrape Again” ở Sharing Debugger.

## 08/12/2026 · Dia: Roster gear, FRR, Kế hoạch Đầu tư, icon badge (gr, frr1, inv, rp1)
- **rp1:** mọi file trong `Icons/badge/` bắt đầu bằng `rp-` (sao = `rp-star`, sao UE = `rp-star-ue`, địa hình = `rp-tr-city/desert/indoor`, info = `rp-info`…). Icon mới thêm vào `badge/` cũng phải theo `rp-`; đổi tên file thì sửa cả bản vá trong `_patch`.
- **gr:** Roster có 3 ô bậc gear (T1–T10) cạnh 4 ô skill, lưu `localStorage ba_gear`, đi theo Xuất/Nhập file.
- **frr1:** thẻ FRR ở sảnh luôn mở như JFD; giữa mùa ghi “mở sau … ngày”.
- **inv:** “Kế hoạch UE” → **“Kế hoạch Đầu tư”**: khối `#invest` gói 1 khung (3 tab UE/Skill/Gear, chip lọc, danh sách cuộn trong khung, dialog chi tiết). Hai mục cũ `#ue` + `#steps` **giữ nguyên nhưng phải nằm trong** ô gập “Xem thêm” `.inv-more` (đặt ra ngoài là trang dài lại); vào màn thì “Xem thêm” luôn đóng + cuộn về đầu.
- **cl12:** chữ cho banner học sinh dùng **tuyển dụng / chiêu mộ**, **không dùng “bán/mua”**.

## 07/12/2026 · Dia: popup boss, sao icon, Hoshino (Armed) (dedup1, bxc1, sti1, por, bio1)
- **dedup1 — bẫy bản vá:** khối `### APPEND` chỉ bỏ qua khi còn y nguyên từng ký tự; CSS người khác đã chạm vào thì dùng `### CUT` hoặc thêm khối mới tên riêng, không thì sync dán trùng bản cũ đè lên bản mới. `preview.ps1` kiểm tra bản vá lúc khởi động (OK/ERROR).
- **sti1:** sao vẽ bằng icon game (`rp-star` / `rp-star-ue`): có UE hiện sao xanh, chưa UE hiện sao vàng — như danh sách trong game.
- **por:** Hoshino (Armed) có 2 ảnh lớn: Tank → `Portrait_Full/Hoshino_Armed_Tanker.webp`, Dealer + tên chung → `..._Dealer.webp` (bảng `PORF`/`porFile`).
- **bio1:** đã điền BIO + WHY cho nhóm banner Global 24/11/2026 → 03/2027 (chỉ khóa còn trống).

## 07/12/2026 · tos1: màn Giới thiệu + Điều khoản lần đầu
- `#tos`: cuộn hết → tick đồng ý → kéo Slide to unlock → vào sảnh; chỉ hiện 1 lần (`ba_terms_v1`). Khi gate mở, BGM chạy volume 0 (`__bgmHold`) để mở khoá autoplay, đồng ý xong mới fade-in. **Bẫy lịch sử: chèn khối INTRO/TERMS từng ghi đè mất khối BGM — chèn code mới phải kiểm tra khối kề.**
- Chưa chốt: nút “Xem lại điều khoản”; tăng `ba_terms_v2` khi đổi điều khoản; bỏ fallback bàn phím của slide.

## 06/12/2026 · bx1–8: làm lại trang Cơ chế boss + các việc cùng ngày
- Trang boss: lưới thẻ icon (bấm mới xem chữ), 18 boss; mỗi boss 1 `.bpage` (đầu trang `.bxh` · lưới thẻ `.bxm` · đội gợi ý `.bxt`). Popup thẻ dùng `#apop` (icon, tên, mô tả, Cách xử lý + chip, ‹ ›). Bảng `BXI` phải **cùng thứ tự với `sk`** (`'X'` = `Icons/boss/<key>/SKILLICON_X.webp`, `'e:X'` = icon hiệu ứng, `''` = icon boss). Media minh họa là phần tử thứ 5 của `sk` (video tắt tiếng lặp / ảnh), chỉ tải khi mở popup. Hồ sơ boss ở `.bxlore` (bảng `BXL`).
- **Bẫy:** muốn chỉnh cỡ popup thì sửa `.apb`, **đừng sửa `#apop`** (đó là lớp phủ toàn màn). Rule chung viết sau khối điện thoại sẽ đè bản điện thoại — cần thì lặp lại bản điện thoại ngay sau (bx8). Giữ tên `showBoss`, `CUR`, `BF`, `keyOf`… vì màn khác gọi.
- Cùng ngày: **hud2** (nút “<” ẩn toàn bộ HUD sảnh qua `body.hud-off`); **ban1** (`banPrune` tự xoá banner đã qua khỏi `BAN`); **ban2** (thêm 20 em banner sắp ra vào `G2`/`SKD` theo Game8); **ue1** (`UEP` xong tier SS+ — bước tiếp: SS rồi S; chi phí UE 2★ 120 / 3★ 180 / 4★ 200 Eleph); **xưng hô:** học sinh nói với Sensei **xưng “em”, gọi “thầy”** (chỉ nhân vật thù địch mới xưng “tôi”); **Changelog 1.1** (`CLOG`, chữ `<` phải viết `&lt;`).
- Cách sửa file lớn của Dia: bản vá trong `_patch\` (`### APPEND` / `### REPLACE` / `### CUT` + `### WITH`); `preview.ps1` áp khi xem trước, `sync_out.ps1` ghi vào repo. **Đừng sửa lại khối APPEND đã sync — thêm khối mới.**

## Quy tắc & bẫy chung (mọi thời điểm)
- **Trước khi sửa:** đối chiếu `?v=` trong `index.html` với `main` trên GitHub; đọc `DESIGN.md` / `HANDOFF.md` / `CODEMAP.md`. **Tra CODEMAP trước khi đặt tên hàm/biến/class mới** — trùng tên (`stuRow`) từng làm trắng sảnh. Không robocopy đè thư mục đang có file chưa đồng bộ.
- **Bản quyền d9beee không bao giờ xoá:** README, `.meta-line`, `<meta>`, comment `/*!` đầu file, `SR_ID` trong `app.js`. Không thêm LICENSE. Icon cộng đồng ghi chung “icon cộng đồng”, không ghi tên pack.
- **Nguồn dữ liệu game:** JP Game8 → wiki/SchaleDB → Global; ghi nguồn + ngày; chưa kiểm chứng thì nói rõ. **Bỏ một nguồn dữ liệu phải hỏi trước** (vụ Game8: điều khoản cấm sao chép, chủ trang giữ job tier + đang xin phép, chốt ~11/12/2026).
- **Giao diện:** thông tin gói trong 1 màn, chi tiết vào popup / “Xem nhanh” / nút info. Khung cạnh nhau cao bằng nhau (`align-items:stretch`). Icon thay chữ khi đủ nghĩa (nhãn vàng khi rê + `aria-label`). Đạn/giáp dùng token `--exp --pie --mys --son --cor`; Striker `#BB302E`, Special `#2D69F6`. Emoji mới phải thêm vào `MAP` của `icons.js`; không dùng 🌙/☀ cho theme (đã thuộc địa hình JFD).
- **Điện thoại:** không `background-attachment:fixed`; thẻ học sinh không `backdrop-filter` (giật); viewport chống phóng to; chế độ nhẹ `html.lite` khi fps thấp (`ba_lite`). Sửa `display` màn thì ghi `.screen.on`. Thêm popup mới phải thêm selector vào handler Esc ở sảnh. Loading chờ Spine (`lobbyready`) + mốc an toàn 30s — đừng xoá.
- **Học sinh:** Hoshino (Armed) 2 thẻ Tank/Dealer qua `FORM`/`fBase` nhưng là 1 học sinh trong roster. 66 em `RNEW` mặc định chưa sở hữu. `commit` roster phải lưu `o` khi khác mặc định của chính em đó. Roster cho người khác: `RBASE` (`ba_rbase` = demo/empty).
- **TA/GA, FRR, JFD:** dùng chung `pills`, `whenHTML`, `stOf`; cơ chế FRR (Chokmah/Tiphareth) từ Game8 JP; `update_live.mjs` chưa lấy lịch FRR. JFD: ảnh wiki để ở `Icons/jfd/wiki/`, chỉ push file đang dùng; không đặt file lẻ ở gốc `Icons/`.
- **iOS + BGM:** âm lượng iOS qua Web Audio `GainNode` (`setV`/`getV`); tên file nhạc **không dấu cách**. Thanh Safari đen khi chuyển màn: đã thử nhiều cách, **chưa có kết luận**.
- **Theme:** theo giờ VN (06–18 Arona sáng, còn lại Plana tối); Spine chỉ tải khi chạm/mở màn; Chart.js tải lười.
