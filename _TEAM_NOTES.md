# Schale Report — ghi chú nhóm

Rút gọn lần 2 ngày 10/12/2026 (bản đầy đủ xem lịch sử git). Mới nhất ở trên. Mỗi mục: việc đã làm + **bẫy** cần nhớ, viết ngắn. Mỗi lần sửa phải ghi thêm một mục ngắn vào đây.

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
