# Schale Report — ghi chú nhóm

Rút gọn 06/12/2026 (bản đầy đủ cũ nằm trong lịch sử git của repo). Mới nhất ở trên. Mỗi mục: việc đã làm + **bẫy** cần nhớ. Mỗi lần sửa phải ghi thêm một mục ngắn vào đây.

## 10/12/2026 · pero9: chèn ảnh minh họa của Causew vào bộ chiêu Perorodzilla
- Sensei gửi 11 ảnh gameplay từ guide Causew (đã đối chiếu md5: trùng hệt bản Muse tự tải từ doc) và yêu cầu đối chiếu kỹ với bộ chiêu trong repo trước khi chèn. **Đối chiếu từng ảnh với nội dung thẻ:** 03 laser thiêu Peroro-sama → thẻ Laser · 04 số Weak dội lên mặt boss (phản damage kể cả Peros 0 HP) → thẻ Truyền sát thương · 05 boss choáng mắt sao + mini Peroro → thẻ Groggy · 06 cutscene tia nhiệt + 07 giao diện kéo học sinh/vòng tầm → thẻ Tia nhiệt · 11 + 12 Peroro trên sân + đường ngắm → thẻ Triệu hồi & Hút · 13 vạch nón BKarin + 14 nổ max hits + 16 pattern góc xấu → thẻ Truyền sát thương (counter của thẻ này nói về khóa vị trí + DPS nón hẹp) · 17 Peroro nằm đất + mini cùng tồn tại → thẻ Groggy (minh họa đúng mục “Khung chuyển giao” của pero3).
- Cách chèn: ảnh **giữ nguyên tên gốc, chỉ đổi đuôi sang WebP** (11 file, 11–69KB) đặt ở `Video/boss/Perorodzilla/` (thư mục riêng theo boss như Sensei chốt) theo luật DESIGN §13. Ô media của thẻ (`sk[4]`) nay nhận **mảng nhiều ảnh**: popup hiện ảnh đầu trong khung 16:9 + **dải ảnh thu nhỏ `.bxthumbs`** bên dưới, bấm để đổi ảnh chính (handler `data-bxm` cạnh handler `data-bxv`). Thẻ 1 ảnh vẫn dùng chuỗi như cũ. Peroro: thẻ Laser 1 ảnh · Triệu hồi 2 · Truyền sát thương 4 · Groggy 2 · Tia nhiệt 2. Thẻ Shiny / Aqua Ball / Burning / Địa hình không có ảnh trong số Sensei gửi nên để trống.
- **Không chèn:** banner, meme Discord, 2 biểu đồ đội (xây đội + đội mẫu) và dải đội Strat#3 — không nằm trong 11 ảnh Sensei gửi; muốn gắn thêm thì Sensei nói.
- Kiểm chứng: jsdom 26/26 (đủ media đúng thẻ, popup mở đúng ảnh đầu, bấm thumb đổi ảnh + viền .on chạy theo) + Chromium thật: popup thẻ Truyền sát thương tải đủ 4 ảnh, bấm thumb 3 đổi sang ảnh max-hits, đã tự xem ảnh chụp. Sửa `js/app.js`, `css/ui.css` (khối pero9), version ở `index.html` (`ui.css?d=20261210-pero9`, `app.js` thêm `-pero9`) + 11 file mới ở `Video/boss/`.

## 10/12/2026 · pero8: ghi luật bố cục trang boss vào DESIGN.md
- Sensei duyệt layout pero7 và chốt: **nhớ layout kiểu này, điền vào DESIGN luôn.**
- Đã thêm vào `DESIGN.md` §13 (Cơ chế boss) một mục **“Bố cục trang boss (chốt 10/12/2026)”**: cột trái ~330px chỉ chứa chân dung/giới thiệu + đội gợi ý/chìa khóa (không chèn khối cao); cột phải mở đầu bằng hàng `.bxtop` (bảng chỉ số bên trái, lưới thẻ cơ chế lấp phần phải), Hồ sơ boss ở dưới; cả trang vừa một màn không cuộn; ≤820px xếp dọc. Boss chưa có `stb` thì cột phải bắt đầu bằng lưới thẻ như cũ.
- Chỉ sửa tài liệu (`DESIGN.md` + mục này), không đổi code.

## 10/12/2026 · pero7: bộ chiêu dời lên cạnh bảng Stats — lấp khoảng trống bên phải
- Sensei xem ảnh kiểm chứng pero6: bảng chỉ rộng 430px ở đầu cột phải, **phần bên phải bảng vẫn trống**. Sensei chốt: dời bộ chiêu lên trên đó.
- Đã gói bảng + lưới thẻ vào hàng flex `.bxtop` ở đầu cột phải `.bxm`: bảng bên trái (cố định 430px), khối thẻ `.bxcards` chiếm hết phần còn lại (lưới `auto-fill minmax(160px,1fr)` tự thích ứng bề ngang). ≤820px: `.bxtop` xếp dọc, bảng trên thẻ dưới.
- Kiểm chứng trình duyệt thật (harness `t23.js`): máy tính 1440×900 — thẻ nằm cạnh bảng, mép phải lưới cách mép cột 12px, **cột phải hết cuộn hẳn** (scrollHeight = clientHeight 559); iPhone 430×932 — bảng hiện trọn màn đầu, thẻ xếp dưới. Đã tự xem cả 2 ảnh chụp trước khi giao. jsdom 17/17. Sửa `js/app.js`, `css/ui.css` (khối pero7), version ở `index.html` (`ui.css?d=20261210-pero7`, `app.js` thêm `-pero7`).

## 10/12/2026 · pero6: bảng Stats lên đầu cột phải — hiện ngay, không phải cuộn
- Sensei nhắc: bản pero5 để bảng ở cuối cột phải (`.bxm` có cuộn riêng) nên vẫn phải **cuộn mới thấy** — trái DESIGN §1 “thông tin gói trong 1 màn, hạn chế cuộn”. Lỗi của Muse: hai vòng trước chỉ kiểm tra DOM bằng jsdom, **không kiểm chứng hình ảnh thật** nên không thấy vấn đề này.
- Đã dời `.bxstb` lên **đầu cột phải `.bxm`** (trước lưới thẻ cơ chế và Hồ sơ boss). Cột trái giữ nguyên như bản gốc; “dưới Hồ sơ boss” của pero5 không giữ được vì vị trí đó nằm trong vùng cuộn — đầu cột phải là vị trí duy nhất vừa không ép cột trái vừa hiện ngay.
- **Kiểm chứng bằng trình duyệt thật lần này** (Chromium headless, harness `t23.js`): máy tính 1440×900 — bảng nằm trọn trong vùng hiện của cột (231–495px so với cột 219–851px), cả trang gồm bảng + 9 thẻ + Hồ sơ boss vừa một màn; iPhone 430×932 — bảng hiện trọn trong màn đầu (508–771px / 932px). jsdom 16/16. Chỉ sửa `js/app.js` + version (`-pero6`); CSS không đổi.
- **Bẫy quy trình: sửa bố cục xong phải tự mở trang thật chụp/đo xem có phải cuộn không, đừng chỉ test DOM.**

## 10/12/2026 · pero5: dời bảng Stats xuống dưới “Hồ sơ boss”
- Sensei xem bản pero4: bảng để trong cột trái (khối đầu trang `.bxh`) làm cột trái cao lên, **ép hàng học sinh (đội gợi ý / chìa khóa ở `.bxt`) tràn xuống dưới**. Sensei chốt: chèn bảng **dưới khối “Hồ sơ boss”** (`.bxlore`, cột phải `.bxm`, dưới lưới thẻ cơ chế).
- Đã dời nguyên khối `.bxstb` từ `.bxh` sang cuối `.bxm`, ngay sau `bxLore(k)`. Dữ liệu `stb`/`st`, CSS pero4 giữ nguyên; chỉ sửa `js/app.js` + version (`app.js` thêm `-pero5`).
- **Bẫy bố cục trang boss:** cột trái chỉ rộng ~330px và chứa cả hàng học sinh bên dưới khối đầu trang — đừng chèn khối cao vào `.bxh`; nội dung phụ dài thuộc về cột phải `.bxm`.
- Kiểm chứng: jsdom 16/16 (bảng không còn trong `.bxh`, nằm trong `.bxm` sau `.bxlore`, số liệu và các bổ sung pero3 còn nguyên).

## 10/12/2026 · pero4: bảng Stats đầy đủ (Độ khó · HP · ATK) ở đầu trang Perorodzilla — sửa lại pero3
- Sensei nhắc: yêu cầu là **chèn cả bảng độ khó + HP + ATK** vào trang Peroro ở mục Cơ Chế Boss; pero3 mới chỉ hiện 3 chỉ số cố định thành một chip nhỏ nên Sensei xem không thấy. Đã sửa đúng ý:
  - Thêm trường `stb` cho Perorodzilla: 5 hàng **Normal 380.000/400 · Hard 1.100.000/650 · Very Hard 1.600.000/900 · Hardcore 2.500.000/1.400 · Extreme 8.000.000/6.000** (HP/ATK, theo bảng Causew).
  - `bxPage` vẽ `.bxstb` (bảng `.mtx` gọn) ngay trong khối đầu trang, dưới đoạn giới thiệu; dòng `st` (DEF/Crit RES/Crit DMG RES cố định) thành chân bảng. **Chip `.bxmeta` trong hàng `.bxpills` của pero3 đã gỡ** — chỉ còn một chỗ hiện chỉ số, khỏi trùng.
  - CSS: khối `pero4` cuối `ui.css` (bảng tối đa 430px, số tabular-nums, chân bảng `.bxstf`). Boss khác chưa có `stb` thì không hiện bảng.
- **Bẫy: khi Sensei nói “bảng Stats cho hiện ở đầu trang”, phải hiện đủ cả bảng (độ khó/HP/ATK), đừng tự rút gọn thành mấy chỉ số cố định.**
- Kiểm chứng: jsdom 14/14 (bảng 5 hàng đúng số ở đầu trang Peroro, chân bảng đủ 3 chỉ số cố định, hàng pills trở lại bình thường, boss khác không có bảng, các bổ sung pero3 còn nguyên). Sửa `js/app.js`, `css/ui.css`, version ở `index.html` (`ui.css?d=20261210-pero4`, `app.js` thêm `-pero4`).

## 10/12/2026 · pero3: hiện chỉ số boss ở đầu trang Perorodzilla + bổ sung 3 ý từ guide Causew vào bộ chiêu
- Nguồn bổ sung: “Blue Archive General Raid Strategy Guide” của Causew#5130 (Sensei đưa đọc 10/12; đã tổng hợp riêng, chỉ lấy ý đối chiếu, không chép nguyên văn).
- **Chỉ số ở đầu trang boss:** thêm trường tùy chọn `st` cho boss — `bxPage` hiện nó thành một chip `.bxmeta` trong hàng `.bxpills` ở đầu trang. Perorodzilla là boss đầu tiên có: **“DEF 4.000 · Crit RES 100 · Crit DMG RES 5.000 — cố định từ Normal tới Extreme”** (bảng stats của Causew chỉ tới Extreme; Insane+ DEF đã tăng 6.000–7.000 như thẻ Truyền sát thương đang ghi, nên chip phải ghi rõ phạm vi Normal–Extreme kẻo mâu thuẫn nội bộ). Boss khác chưa có `st` thì không hiện gì.
- **Bổ sung vào bộ chiêu Peroro (chỉ những ý guide hiện tại chưa có, cả bản chi tiết + đơn giản):**
  - Thẻ **Laser**: laser bắn theo **mốc cố định** sau khi Peroro xuất hiện → đặt mồi triệu hồi **trước** mốc đó.
  - Thẻ **Truyền sát thương**: mẹo **khóa vị trí** — chủ động hạ Peroro ở vị trí mong muốn, con đã gục nằm yên tại chỗ, giữ góc bắn cho DPS nón hẹp.
  - Thẻ **Groggy & Small Peroro**: **khung chuyển giao** — khoảnh khắc Groggy đầy, Big Peroro đã gục và 5 Small Peroro cùng tồn tại trong tích tắc, AoE trúng cả hai lớp (Arisu tối đa 7 hit).
- **Thẻ Tia nhiệt (Hyper Spiral) viết lại theo Causew — Sensei chốt 10/12:** bản cũ ghi “không né được” (theo NamuWiki/docx); Causew ghi tia **có giới hạn tầm — kéo học sinh xuống cực nam bản đồ là né được**, đòn chia **2 hit** nên heal chen giữa được, Extreme trở xuống không one-shot. Sensei chọn theo Causew: đã viết lại cả bản chi tiết + đơn giản (giữ lại lưu ý giáp Special máu giấy ở Torment+ vì không mâu thuẫn). **Bẫy: hai nguồn guide lớn trái nhau ở cơ chế này — khi đối chiếu nguồn mới, đừng tự trộn, phải hỏi Sensei.**
- Kiểm chứng: jsdom 11/11 (chip hiện đúng ở đầu trang Peroro, boss khác không có chip, 9 thẻ còn nguyên, 3 bổ sung có mặt ở cả bản chi tiết/đơn giản, thẻ Tia nhiệt đã theo bản mới). Chỉ sửa `js/app.js` + version ở `index.html`; CSS không đổi (dùng lại `.bxmeta`). `?v=` của `app.js` thêm `-pero3`.

## 09/12/2026 · tag1: hàn đuôi nhãn Pyroxene liền thành một khối với thân nhãn
- Sensei phóng ảnh nhãn “Banner sau sẽ có bao nhiêu Pyroxene?” và thấy **cái rãnh ở giữa nhãn** — nhãn nhìn như ghép từ 2 hình. Đúng thật: thân nhãn là viên thuốc đầu tròn, còn đuôi tam giác là mảnh CSS riêng (`.pyro-tag::after` vẽ bằng border) gắn ở mép phải; đáy tam giác **phẳng** mà đầu viên thuốc **cong** nên chỉ chạm nhau một điểm ở giữa, hai bên hở thành rãnh tối.
- **Đã sửa (chỉ CSS, sửa tại chỗ rule `.pyro-tag::after` trong khối pyro3):** bỏ tam giác border, thay bằng **hình vuông 11×11 xoay 45°** (nền `#ffd84a`, bo 2px) đặt `right:-5px` — nửa trái của hình vuông **lồng vào trong thân nhãn**, nửa phải nhô ra thành mũi nhọn; cùng màu + chồng lấp nên liền thành một khối, không còn rãnh. Đuôi vẫn không có bóng đổ như trước (bóng của nhãn chỉ theo thân).
- Kiểm chứng: dựng lại đúng cụm nút bằng WebKit thật (Playwright, viewport 430) với CSS thật, chụp trước/sau — sau sửa nhãn chảy liền thành một khối bong bóng thoại, mũi nhọn hướng vào viên Pyroxene. (Ảnh Sensei gửi là bản live; code live khớp repo ở rule này nên sửa tại chỗ an toàn.)
- **Bẫy:** đừng vẽ đuôi bong bóng bằng border-triangle chạm mép một hình đầu tròn — luôn hở rãnh hai bên; muốn liền khối thì cho đuôi **chồng vào trong thân** cùng màu.
- Chỉ sửa CSS. `?d=` của `css/ui.css` → `20261209-tag1`. JS không đổi.

## 09/12/2026 · gtab3: nút ✕ popup bị bóp thành ellipse trên iPhone + đẩy hình học sinh sang phải
- Sensei báo nút đóng popup `#gmx` trên iPhone Safari **không tròn mà thành ellipse dọc**. Đo bằng WebKit thật (Playwright, viewport 430×932 = iPhone 14 Pro Max) mới ra nguyên nhân thật: nút bị **bóp bề ngang 32 → 26,4px** (chiều cao vẫn 32) — hàng tab `.gtabs` chật, `.seg` chiếm gần hết, mà `#gmx` để `flex-shrink` mặc định = 1 nên WebKit được quyền bóp nó; `border-radius:50%` trên hộp 26×32 thành ellipse dọc. Chrome không bóp (rãnh vừa khung ở đó) nên đo trên Chrome/Mac luôn thấy tròn — **đo hình học phải đo ở engine đích**.
- **Đã sửa (chỉ CSS, khối gtab3 cuối `ui.css`):** `.gtabs #gmx{flex:none!important}` — cấm co giãn, nút giữ đúng 32×32. Kiểm chứng lại trên WebKit thật ở 430×932: **32×32 ở cả theme sáng và tối**; hồi quy gtab1 (jsdom 14) vẫn đạt.
- Kèm yêu cầu của Sensei: **hình học sinh trong popup bị chữ + vũ khí đè lên mặt** → ở ≤760px đẩy ảnh sang phải: `.gbox .gpor{right:-16%}` (trước −6%; ở khung 430px tương đương dịch phải ~43px), mặt tránh khỏi khối tên/sao/vũ khí bên trái. Bản máy tính không đổi.
- **Bẫy:** phần tử kích thước cố định nằm trong hàng flex phải khai `flex:none` (hoặc `flex-shrink:0`), nhất là khi hàng có nguy cơ chật — engine sẽ bóp nó trước khi cho tràn. Chuẩn đo từ nay: viewport **430×932 (iPhone 14 Pro Max)**, thấp hơn cỡ Galaxy Quantum2 (~412×915) cũng phải ổn.
- Chỉ sửa CSS. `?d=` của `css/ui.css` → `20261209-gtab3`. JS không đổi.

## 09/12/2026 · gtab2: tab “Meta & Raid” bị cắt khỏi popup trên điện thoại — rãnh tab popup cho xuống hàng ở ≤900px
- Sensei chụp trên iPhone Safari (bản live): popup học sinh hiện 2 tab đầu, tab thứ ba **“Meta & Raid” bị cắt mất phần lớn ở mép phải**, nút ✕ đè lên. Nguyên nhân: rãnh tab `.gtabs .seg` là flex một hàng, nút cấm xuống hàng (`white-space:nowrap`, padding 0 16px, chữ 13.5px) — hồi chỉ có 2 tab thì vừa, gtab1 thêm tab thứ ba là tổng bề ngang vượt khung popup điện thoại (~395px cần so với ~322px có). Rule nén ở ≤420px (chữ 12.5px, padding 0 10px) cũng viết cho thời 2 tab nên không cứu nổi.
- **Đã sửa (chỉ CSS, khối gtab2 cuối `ui.css`):** ở ≤900px, `.gtabs .seg{flex-wrap:wrap}` và `.gtabs .seg button{flex:1 1 auto}` — tab tự xuống hàng 2 + 1, mỗi hàng chia đều bề ngang rãnh, không tab nào bị cắt; nút ✕ giữ nguyên ở hàng đầu. Bản máy tính (>900px) giữ nguyên một hàng như cũ. `.seg` vốn đã có `min-width:0` nên co đúng khung.
- **Bẫy:** thêm tab vào một rãnh flex `nowrap` thì phải tính lại tổng bề ngang ở màn hẹp nhất — hoặc cho rãnh xuống hàng ngay từ đầu. Các rãnh khác đã an toàn: `.ttabs` có `flex-wrap:wrap` sẵn, `.useg` chỉ 2 nút ngắn.
- Kiểm chứng: hồi quy gtab1 (jsdom 14/14) vẫn đạt; phần xuống hàng là tính chất cấu trúc của flex-wrap nên không tràn được — chờ Sensei xác nhận trực quan trên iPhone sau khi push.
- Chỉ sửa CSS. `?d=` của `css/ui.css` → `20261209-gtab2`. JS không đổi.

## 09/12/2026 · use6: bo góc 6px cho tab đang chọn ở mọi rãnh tab + bỏ dòng “Hot:” khỏi thẻ học sinh
- Sensei báo từ chiều mà chưa hết: **khung tab đang chọn không có góc bo**. Đo computed style thì rõ: tab tier (`.ttabs`) và tab popup (`.gtabs .seg`) có sẵn `border-radius:6px` nhờ rule nghiêng chung, nhưng **nút gạt chế độ `.useg` bị thiếu trong danh sách rule đó → 0px, góc vuông hẳn** — đó là chỗ mắt nhìn thấy rõ nhất. **Đã sửa ở cấp hệ thống:** thêm `.useg button` vào danh sách rule nghiêng (khối BA DESIGN LANGUAGE) và ghi thẳng `border-radius:6px!important` vào rule nút-trong-rãnh `:is(.ttabs,.gtabs .seg,.useg) button` — từ nay mọi rãnh tab đều bo 6px ở cả nút đang chọn lẫn chưa chọn, không phụ thuộc danh sách rule khác. Đo lại: cả 3 rãnh đều 6px.
- Sensei chốt **bỏ hẳn dòng chữ nhỏ “Hot: Hod · Light 100,4%” trên thẻ học sinh** ở tab Raid (mục Học sinh). Đã gỡ `<span class="uhot">` khỏi `ugCards` và gỡ luôn dữ liệu `hot` ở cả hai nhánh dựng thẻ của `uRender` (không để code chết). Số % không mất: vẫn xem được trong popup từng học sinh (tab Meta & Raid) và theo nhóm Trụ cột / Thường dùng / Ngách khi chọn boss.
- Vì dòng Hot không còn, khối use4 (nâng tên/sao/đĩa theo `--hh`) được **rút lại** bằng khối use6 cuối `ui.css`: thẻ sử dụng trở về đúng số đo của thẻ sức mạnh (tên `bottom:0`, sao `calc(var(--nh) + 3px)`, đĩa `calc(var(--nh) + 2px)`). Các rule `.uhot` của use3/use4 thành code chết vô hại (không còn phần tử nào mang class đó) — **đừng dựng lại dòng chữ nào trong thẻ `.scard` nữa** (xem bẫy ở mục use4).
- Kiểm chứng jsdom: 3 rãnh tab đều bo 6px; chế độ sử dụng không còn `.uhot` nào; số đo thẻ sử dụng khớp thẻ sức mạnh; popup vẫn còn số sử dụng raid; hồi quy use1 (21) + gtab1 (14) + use5 (5) vẫn đạt.
- `?d=` của `css/ui.css` → `20261209-use6`; `?v=` của `app.js` thêm `-use6`.

## 09/12/2026 · use5: sửa lỗi FSEL làm chết script khi nạp lại trang ở chế độ sử dụng — đây cũng là thủ phạm vụ “localhost không load Spine”
- Sensei chụp console: `Uncaught ReferenceError: Cannot access 'FSEL' before initialization` (tại `applyFilter` ← `setStuMode` ← dòng khôi phục chế độ lúc nạp trang). Chuỗi nguyên nhân: trình duyệt đã lưu `ba_stumode='u'` từ lần test trước → khi nạp lại trang, dòng `if(UM.m==='u')setStuMode('u')` chạy **ngay trong lúc script đang nạp**, `setStuMode` gọi `applyFilter()`, mà `applyFilter` đọc `FSEL` — một `const` khai báo ở **gần cuối file** (dòng ~2090) → lỗi TDZ làm **toàn bộ `app.js` chết tại đó**: mọi khối nằm dưới dòng khôi phục (hệ thống nhân vật/cast, BGM, **bộ máy Spine**, Changelog, hòm thư…) không bao giờ chạy. Đó là lý do localhost “không load được Spine học sinh” trong khi phần còn lại của trang trông bình thường; ở chế độ Sức mạnh thì không sao vì dòng khôi phục không chạy. Đã tái hiện đúng lỗi này trong jsdom (nạp lại với `ba_stumode='u'`) trước khi sửa.
- **Đã sửa (chỉ `js/app.js`):** khôi phục chế độ đã lưu được hoãn tới `DOMContentLoaded` — thời điểm toàn bộ script đã nạp xong, `FSEL` đã tồn tại: `if(UM.m==='u')document.addEventListener('DOMContentLoaded',()=>setStuMode('u'))`.
- **Bẫy (tổng quát, quan trọng):** mã chạy *lúc nạp trang* không được gọi hàm nào đụng tới `const`/`let` khai báo ở phía sau trong file — bấm nút sau khi trang nạp xong thì không lỗi nên **test bằng cách bấm sẽ không bao giờ bắt được**; phải test thêm đường **nạp lại trang với trạng thái đã lưu** (đây là cùng họ bẫy TDZ với `OWN` ở use3). Kiểm chứng sau sửa: jsdom nạp lại với `ba_stumode='u'` — không còn lỗi nào, chế độ sử dụng được khôi phục đủ 4 nhóm, script chạy tới cuối (hòm thư xuất hiện); hồi quy use1 (21) + gtab1 (14) + use4 (10) vẫn đạt.
- Hai dòng còn lại trong ảnh console của Sensei là vô hại: thông báo `[Intervention] Images loaded lazily…` của Edge và cảnh báo meta `apple-mobile-web-app-capable` deprecated — không phải lỗi.
- `?v=` của `app.js` thêm `-use5`. CSS không đổi.

## 09/12/2026 · use4: thẻ ở chế độ sử dụng về đúng hộp của thẻ sức mạnh (hết lỗi “không bo” + icon bị cao + chữ Hot biến mất)
- Sensei chụp màn hình báo 2 lỗi ở thẻ chế độ Mức sử dụng raid: (1) thẻ **không bo góc giống thẻ bên Sức mạnh**, (2) **sao và đĩa giáp/đạn bị cao quá mức** so với bình thường (đối chiếu thẻ SS+). Cộng thêm lỗi đã báo trước đó: dòng “Hot: …” **không hiện chữ**, chỉ còn khoảng trắng. **Cả 3 cùng một gốc:** dòng `.uhot` là phần tử *in-flow* duy nhất trong thẻ `.scard` — nó làm thẻ cao thêm ~37px trong khi mọi thứ còn lại của thẻ neo theo cơ chế overlay tuyệt đối:
  - Tên học sinh (`<b>`, `bottom:0` theo **thẻ**) tụt xuống dải trắng của dòng Hot → sao/đĩa (neo theo **ảnh** `.ph`) ở lại phía trên → trông như icon bị đẩy lên cao.
  - Ảnh `.ph` kết thúc giữa thẻ, góc dưới của ảnh thành góc vuông nằm giữa thẻ → mắt đọc là “thẻ không bo” (bo góc + `overflow:hidden` chỉ nằm ở vỏ thẻ).
  - Lớp mờ `.scard::after` (z-index 1, cao 50% **của thẻ**) phủ lên dải Hot (không z-index) → chữ Hot bị che mất.
- **Đã sửa (chỉ CSS, khối use4 cuối `ui.css`):** dòng Hot rời khỏi flow, vào chung hệ overlay của ảnh như bên sức mạnh — `.uhot` tuyệt đối ở đáy thẻ (z-index 2, cao `--hh` = đúng 2 dòng như use3 đã khoá); tên `<b>` nâng lên `bottom:var(--hh)`; sao `.us` nâng lên `calc(var(--nh) + var(--hh) + 3px)`; đĩa giáp/đạn nâng lên `calc(var(--nh) + var(--hh) + 2px)`. Hộp thẻ giờ **bằng đúng hộp thẻ sức mạnh**, ảnh phủ trọn thẻ nên bo góc trở lại.
- **Bẫy 1:** rule sao của sti1 (dòng ~1997) đặt `bottom:calc(var(--nh) + 3px)!important` — override sao cho thẻ sử dụng **phải có `!important`** và cộng thêm đúng `+3px` đó, thiếu là sao lệch 3px so với bên sức mạnh.
- **Bẫy 2 (tổng quát):** đừng bao giờ chèn phần tử in-flow vào `.scard` — thẻ này được thiết kế như một overlay tuyệt đối trên ảnh (tên/sao/đĩa/lớp mờ đều neo theo thẻ hoặc theo ảnh). Muốn thêm dòng chữ vào thẻ thì cho nó vào hệ overlay (absolute + z-index 2 như `<b>`) và nâng các neo còn lại theo.
- Kiểm chứng jsdom: số đo computed khớp tuyệt đối — tên 36,7px (= --hh), sao 66,7px, đĩa 65,7px, Hot absolute z-index 2 có chữ; hồi quy use1 (21) + gtab1 (14) vẫn đạt.
- Chỉ sửa CSS. `?d=`: `css/ui.css` → `20261209-use4`. JS không đổi.

## 09/12/2026 · lock0: bỏ hẳn tính năng khoá site (locked.html)
- Sensei phát hiện tab ẩn danh vẫn vào thẳng `schalerp.pages.dev` bình thường, nghi là lỗi. Kiểm chứng: đúng là khoá không hề hoạt động — dòng script `SITE LOCK` **chưa từng có trong `index.html`** (tìm trong cả repo lẫn lịch sử git đều không có; chỉ có file `locked.html` được tạo ở commit `2838658`), nên không ai bị chuyển sang màn hình mật khẩu cả, ẩn danh hay không đều vào thẳng.
- Sensei chốt **bỏ hẳn tính năng này**: Sensei tự xoá `locked.html` trong repo. Phía code không còn gì để xoá (script khoá vốn đã vắng mặt trong `index.html` / `js` / `css`); mục khoá site ở dưới (06/12/2026) và ghi chú “site hiện đang có SITE LOCK” ở mục điều khoản chỉ còn là lịch sử, **đừng làm theo nữa**.

## 09/12/2026 · use3: nút gạt 2 chế độ về đúng hệ thống tab DESIGN + sao trên thẻ ở chế độ sử dụng
- Sensei báo 2 lỗi ở mục Học sinh: (1) nút gạt `[Sức mạnh | Mức sử dụng raid]` không đúng DESIGN; (2) thẻ học sinh ở chế độ sử dụng dùng sai sao vàng / sao xanh UE, và hình thẻ bị ảnh hưởng theo độ dài nhãn (“Dùng rất nhiều” / dòng Hot). Đã kiểm chứng trên trang live (Chrome của Sensei, 1920px): nút gạt là pill bo tròn tô `--sky`, không nghiêng; thẻ raid hiện sao vàng trong khi thẻ sức mạnh của học sinh có UE hiện sao xanh UE.
- **Tab:** nguyên nhân là `.useg` / `.uchips` của use1 tự đặt pill 999px + màu riêng, đứng ngoài hệ thống “BUTTONS & TABS · one system”. Đã đưa cả hai vào hệ thống chung trong `css/ui.css`: `.useg` vào nhóm rãnh tab (cả rãnh nghiêng −12°, nút 34px trong rãnh 3px = 40px, đang chọn `--btn-on` navy / tím Plana), `.uchips button` vào nhóm nút đứng riêng (nghiêng −12°, bo 6px, kính `--btn-bg`, đang chọn `--btn-on`). Khối use1 chỉ còn rule bố cục (`.useg` margin chừa mép nghiêng, `.uchips` flex). **Bẫy:** thêm điều khiển chọn chế độ / lọc mới thì đưa vào các list `:is(...)` của khối BUTTONS & TABS, đừng tự đặt màu + bo góc riêng.
- **Sao trên thẻ sử dụng:** `ugCards` tự in ký tự `★` vàng theo số UE, còn khối sti1 (icon `rp-star.png` vàng = sao học sinh, `rp-star-ue.png` xanh = sao UE; có UE hiện sao xanh, chưa UE hiện sao vàng) chỉ chạy **một lần lúc tải trang** nên thẻ sử dụng dựng lại sau đó (chuyển chế độ / chọn boss / chọn giáp) không được vẽ lại. Đã thêm `uStars(f,u)` ngay trong use1: `ugCards` in thẳng HTML sao icon giống hệt sti1 (số sao UE lấy từ chính dòng roster `UROW`, số sao học sinh lấy từ `rget(fBase(f)).s` — không dùng `OWN` vì `OWN` khai báo **sau** khối use1, gọi lúc mode đã lưu là `u` sẽ chết TDZ). `.us` của thẻ sử dụng mang sẵn class `usi` như sau khi sti1 xử lý.
- **Hình thẻ theo độ dài nhãn:** dòng `.uhot` dưới tên có độ dài thay đổi theo boss / nhóm làm chiều cao thẻ (và lớp kính mờ `::after` cao 50% thẻ) thay đổi theo. Đã khóa `.uhot` ở **đúng 2 dòng cố định** (height cố định, cắt sau 2 dòng): mọi thẻ sử dụng cao bằng nhau bất kể nhãn dài ngắn, icon sao / đĩa giáp / đĩa đạn giữ nguyên cỡ cố định của chế độ sức mạnh (sao 13px, đĩa 18px).
- Kiểm chứng jsdom 21/22: rãnh `.useg` computed `skewX(-12deg)`; qua chế độ sử dụng dựng 217 thẻ — 86 thẻ có UE hiện icon xanh `rp-star-ue`, 131 thẻ chưa UE hiện icon vàng `rp-star`, **0 thẻ** còn ký tự ★ thô, không thẻ nào lẫn 2 màu sao; bấm chip boss dựng lại thẻ thì sao vẫn là icon. Check còn lại (sao icon ở thẻ chế độ sức mạnh trong jsdom) là giới hạn của môi trường thử: khối sti1 nằm cuối `app.js` không chạy hết dưới jsdom (thiếu API trình duyệt thật) — trên trang live thẻ sức mạnh vốn đã hiện sao xanh đúng (đo trong Chrome của Sensei cùng buổi), và use3 không đụng vào sti1 / `gridCards`.
- Version: `css/ui.css?d=` → `20261209-use3`; `js/app.js` thêm `-use3`. (`data/usage.js` không đổi.)

## 09/12/2026 · gtab1: popup học sinh thêm tab “Meta & Raid”
- Sensei chốt tách nội dung đánh giá khỏi “Thông tin cơ bản”: popup `#gm` thêm tab thứ ba **Meta & Raid** (`data-t="meta"`, nút `#gtMeta`). Chuyển sang tab này: khối **“Vì sao mạnh · Game8 JP”**, khối **“Mức sử dụng raid gần đây · top rank JP”** (use1) và dòng 🎯 boss tiêu biểu (`bkLine`). “Thông tin cơ bản” chỉ còn: hàng tier/UE, bảng Type · Role · ATK · DEF · Position, dòng banner, tiểu sử (+ `uePick`).
- Cách làm: hàm mới `metaInfo(f)` dựng 3 khối trên (logic “Vì sao mạnh” bê nguyên từ `stuInfo`, gồm cả fallback lấy lý do banner khi không có WHY); `stuInfo` bỏ hẳn 3 khối + 2 biến `why`/`d` (không để code chết). `openStu` thêm pane `.gp-meta` và **ẩn nút tab khi `metaInfo` rỗng**. CSS gtab1 nối tiếp rule ẩn pane có sẵn (`.gbox[data-t=...]`), không sửa rule gốc. `uInfo` thêm chốt: học sinh toàn 0% thì không sinh khối.
- **Bẫy:** hiện tại **mọi** học sinh đã biết đều có ít nhất 1 khối meta (WHY / lý do banner / BK / số sử dụng) nên nút tab luôn hiện — chốt ẩn nút chỉ là phòng thủ cho học sinh tương lai chưa có dữ liệu nào, đừng tưởng lỗi nếu chưa thấy nó ẩn. Dòng 🎯 khi lên trang được bộ thay emoji của trang đổi thành icon `rp-boss.png` (alt="🎯") — kiểm nội dung thì tìm `.bk`, đừng tìm ký tự 🎯 trong text.
- Kiểm chứng jsdom 14/14: 3 tab chuyển qua lại đúng, info hết WHY/số liệu/dòng boss, meta đủ 3 khối, tab Kỹ năng & trang bị không đổi.
- Version: `css/ui.css?d=` → `20261209-gtab1`; `js/app.js` thêm `-gtab1`. (`data/usage.js` không đổi.)

## 09/12/2026 · use2: chế độ Mức sử dụng raid giữ lại bảng “Phân bố tier × UE”
- use1 ẩn luôn bảng biểu đồ `#tchart` khi qua chế độ sử dụng — Sensei báo mất bảng. **Đã sửa:** bỏ `#tchart` khỏi rule ẩn của `#tier.umode`; giờ chỉ ẩn 5 khối tier + `#ttabs` khi ở chế độ sử dụng, biểu đồ roster giữ nguyên ở cả 2 chế độ (nó là thông tin roster của bạn, không thuộc riêng mode nào). **Bẫy:** khi thêm chế độ xem mới, chỉ ẩn đúng phần đặc thù của chế độ cũ — phần thông tin chung của mục thì giữ lại.
- Chỉ sửa CSS. `?d=`: `css/ui.css` → `20261209-use2`. JS không đổi.

## 09/12/2026 · use1: mục Học sinh thêm chế độ “Mức sử dụng raid” (chạy song song tier sức mạnh)
- Sensei chốt chạy **song song 2 chế độ, chỉ thêm không đập cũ**: nút gạt `[Sức mạnh | Mức sử dụng raid]` (`#stumode`, lưu `ba_stumode` qua helper `LS`) ở đầu khối `.tools` của `#tier`. Chế độ sức mạnh giữ nguyên 100% hành vi.
- Chế độ sử dụng: mặc định chia 4 nhóm theo “điểm hot” 6 tháng (Dùng rất nhiều ≥2,5 · Dùng thường ≥1 · Ít dùng ≥0,25 · Hầu như không dùng) + nhãn `Hot: <boss> <%>` trên thẻ; chọn 1 boss thì xếp theo kỳ gần nhất của boss đó (Trụ cột ≥60% · Thường dùng 25–60% · Ngách 5–25%, dưới 5% gộp 1 dòng tổng), boss GA có thêm hàng chip hệ giáp (mặc định gộp = lấy % cao nhất trong 3 giáp). Popup học sinh thêm mục “Mức sử dụng raid gần đây” (hạng + từng kỳ: % tổng / tự có / mượn) ở **cả 2 chế độ**. Tìm kiếm + bộ lọc thuộc tính dùng chung cho cả 2 chế độ (`applyFilter` chọn khối theo mode). Dòng ghi chú bắt buộc dưới nút gạt: chỉ tính TA/GA, số liệu top rank JP, không phải xếp hạng sức mạnh.
- Dữ liệu: `data/usage.js` do `scripts/extract_usage.py` sinh từ feed text của YuzuTrends (số gốc Plana Stats, mẫu 20.000 top rank JP) — **không sửa tay**. Workflow `.github/workflows/usage-update.yml` chạy thứ Ba 09:30 VN (sau pyro 30 phút), chỉ commit khi số đổi thật (bỏ qua mỗi dấu ngày `"u"`), có bump `data/usage.js?v=`. Lần đầu: 282 học sinh, 10 boss, 20 kỳ.
- **Bẫy 1 — phạm vi feed:** feed theo học sinh chỉ chứa **~20 kỳ raid gần nhất (~6 tháng)** → boss lâu chưa tái xuất (Chesed, Kaiten, Hovercraft, Yesod, Kurokage…) **chưa có số**, chip boss chỉ hiện boss có kỳ trong cửa sổ này. **FRR (Chokmah/Set/Tiphareth) không có trong feed** (Plana Stats chỉ phủ TA/GA) → không có chip, giữ ghi chú tay như cũ.
- **Bẫy 2 — % có thể >100%:** own+borrowed tính gộp nhiều đội trong mẫu nên tổng vượt 100% là bình thường (Aris (Armed) ở Shiro & Kuro tới 185,6%) — đừng “sửa” số này.
- **Bẫy 3 — map tên theo Id:** tên học sinh lấy từ feed map sang tên trang qua `Icons/weapons/weapons.csv` theo **Id SchaleDB**, không map theo tên feed (tên feed khác tên trang ở vài em). Feed còn viết sai tên boss `Perorozilla` (thiếu chữ d) — script có bảng `BOSSDISP` sửa lại (`Perorodzilla`, `Shiro & Kuro`, `Hod`).
- **Bẫy 4 — localStorage phải qua `LS`:** đọc/ghi trần `localStorage.getItem` làm chết script ở môi trường origin mờ (file://) — luôn dùng `LS.get/LS.set` như `ba_bxview`.
- **Bẫy 5 — ngưỡng là ước lệ hiển thị:** 60/25/5 (theo boss) và 2,5/1/0,25 (tổng hợp) rút từ phân bố thật 09/12/2026; số % thật luôn hiện kèm trên thẻ để người đọc tự判断, đừng coi ngưỡng là “chuẩn game”.
- Kiểm chứng jsdom 21/21: bật/tắt mode, 4 nhóm tổng hợp, chip boss + chip giáp GA, tìm kiếm trong mode sử dụng, popup có mục sử dụng, quay lại mode sức mạnh nguyên vẹn.
- `?d=`: `css/ui.css` → `20261209-use1`; `js/app.js` thêm `-use1`; `data/usage.js?v=20261209-use1`.

## Việc sắp làm · 10/12/2026: sửa mục PvP
- Sensei hẹn **ngày mai 10/12/2026** sửa mục PvP (`#s-pvp`, Tactical Challenge) — chưa chốt sửa gì cụ thể, mai Sensei nói rõ khi bắt đầu. Trước khi sửa vẫn như thường lệ: đọc `DESIGN.md`, `HANDOFF.md`, `CODEMAP.md` + mục team notes liên quan trước.

## Việc sắp làm · 10/12/2026: xử lý Issue #7 “Nhận góp ý và sửa lại thông tin”
- Issue: https://github.com/d9beee/schale-report/issues/7 (mở 08/12/2026, đang open). Người góp ý nói một số thông tin trên web — nhất là **đánh giá sơ bộ** — chưa chính xác, đôi khi sai; đề xuất mở rộng người giám sát nội dung **hoặc thêm nút report ở từng hạng mục/nội dung** để ghi nhận góp ý rồi cải thiện. Sensei đã trả lời công khai trong issue: “mình sẽ fix liền nha” — mai phải xử lý.
- Ví dụ cụ thể người góp ý chỉ ra — câu đánh giá banner **Kokoro** hiện tại: “Buffer Mystic ở slot Striker: buff EX và giảm ATK boss. Banner mở ngay trước Perorodzilla (15/12, giáp Special) nên dùng được luôn.” Ba điểm bị bắt:
  1. **Thừa:** gọi “Buffer Mystic” — buffer thì không cần quan tâm màu đạn, trừ khi là buffer efficient.
  2. **Thiếu:** Kokoro còn **buff sát thương đòn đánh thường** — phần quan trọng không kém trong bộ kỹ năng mà câu đánh giá không nhắc.
  3. **Sai/tranh cãi:** Perorodzilla là đạn Mystic (xanh) — gợi ý mang Kokoro vào Peroro bị cho là **lỗi sai nghiêm trọng ở các độ khó cao hơn**, không phải “dùng được luôn”.
- Mai làm: sửa câu đánh giá Kokoro (và rà các câu đánh giá banner tương tự nếu Sensei chốt), cân nhắc đề xuất nút report — phần này Sensei quyết làm hay không khi bắt đầu.

## 09/12/2026 · bar3: riêng ở sảnh, thanh bar nhuộm xanh trời và trong hơn
- Sensei chỉ ra: **sảnh không có cuộn** — không có gì chạy qua dưới thanh bar để blur làm nhòe, phía sau bar lại là nền trang phẳng, nên dù đã dùng kính `--lg-bg` (bar2) thì ở sảnh bar vẫn trông **đặc như bình thường** và vẫn nuốt icon info.
- **Đã sửa:** thêm rule riêng theo màn hình đang mở — `html[data-theme=light] body:has(#home.on) .topbar` — khi sảnh là màn đang hiện (theme sáng), bar dùng gradient **xanh trời trong hơn** (`.62/.48/.56`) thay cho `--lg-bg`, để tự nó đọc ra chất kính ngay cả khi không có gì cuộn bên dưới. Các mục khác giữ nguyên bar2; theme tối không đổi (Sensei chỉ chê màu sáng).
- **Bẫy:** hiệu ứng blur của topbar chỉ “có tác dụng nhìn thấy” ở màn có cuộn; màn tĩnh như sảnh muốn thấy kính phải dựa vào độ trong + sắc nhuộm của chính nền bar, đừng chỉ trông vào blur.
- `?d=`: `css/ui.css` đổi `20261209-bar2` → `20261209-bar3` (chuỗi `?v=` thêm `-bar3`). JS không đổi.

## 09/12/2026 · bar2: thanh bar dùng chung chất kính --lg-bg với mọi mục
- Sensei xem ở sảnh: nền trắng phẳng .78 của bar1 vẫn sáng quá, làm **chìm mất icon info** (`rp-info.png` tông sáng) trên thanh bar. Sensei yêu cầu giảm độ đặc và “làm blur giống mọi mục khác”.
- **Đã sửa:** `.topbar` bỏ nền phẳng, chuyển sang dùng đúng công thức kính chung của trang — `background:var(--lg-bg)` (gradient trắng .66/.48/.58 ở theme sáng, navy .82/.74/.80 ở theme tối) + `backdrop-filter:var(--lg-blur)` — giống hệt `.live` và `.dock`. Cả 2 theme đều đổi (rule tối trước đây cũng là nền phẳng .82 đè lên).
- bar2 thay thế cách chỉnh của bar1; độ mờ tổng thể giờ ngang các khung kính khác nên icon và chữ trên bar nổi lại. **Bẫy:** đừng quay lại nền trắng phẳng cho topbar — tông sáng của icon info sẽ chìm trên nền trắng sáng, nhất là ở sảnh nền phòng sáng.
- `?d=`: `css/ui.css` đổi `20261209-bar1` → `20261209-bar2` (chuỗi `?v=` thêm `-bar2`). JS không đổi.

## 09/12/2026 · bar1: thanh bar trên cùng chuyển sang kính mờ
- Sensei yêu cầu thanh bar (`.topbar`) có độ mờ. Trước đó bar1 nền gần như đặc (trắng .92 / tối .94 — chủ ý cũ để bar không bị ám màu hình phòng phía sau). Nay hạ nền xuống **trắng .78 (sáng) / navy .82 (tối)** trong khối `.topbar` ở `css/ui.css`; blur giữ nguyên `--lg-blur` (20px, điện thoại 14px) nên chữ trên bar vẫn rõ khi nội dung cuộn qua dưới.
- Đây là **lệch có chủ ý khỏi DESIGN §5** (ghi topbar trắng 92% cố định) theo yêu cầu trực tiếp của Sensei — nếu sau này thấy bar bị ám màu phòng quá tay thì tăng lại độ đặc, đừng bỏ blur.
- `?d=`: `css/ui.css` đổi `20261209-mbx3` → `20261209-bar1` (kèm `-bar1` cuối chuỗi `?v=`). JS không đổi.

## 09/12/2026 · mbx3: thẻ Hòm thư góp ý bấm xuyên xuống nhân vật, form không mở
- Sensei báo: bấm “Viết góp ý / báo lỗi” trong thẻ Hòm thư (mbx1) thì **không mở tab Google Form** — thẻ chỉ đóng lại và Arona ở dưới đổi câu thoại. Muse kiểm chứng trên trang live: liên kết bị một lớp che, cú bấm rơi trúng lớp nhân vật.
- **Nguyên nhân:** `.cast` đặt `pointer-events:none` (để bấm xuyên qua vùng trống của khung nhân vật) và thuộc tính này **kế thừa** xuống con cháu. Nút hòm thư có bật lại nhờ class `.rpn` (`pointer-events:auto`) nên mở thẻ được, nhưng thẻ `.mbx-pop` không khai báo gì → kế thừa `none` → bấm xuyên qua thẻ xuống lớp Live2D (vốn `pointer-events:auto`), đồng thời handler bấm-ra-ngoài của thẻ thấy target không nằm trong `#mbx` nên đóng thẻ. z-index không liên quan: phần tử `pointer-events:none` bị bỏ qua hoàn toàn khi xác định điểm bấm.
- **Đã sửa:** thêm `pointer-events:auto` cho `#mbx .mbx-pop` trong `css/ui.css` (khối mbx3). JS không đổi. **Bẫy:** bất kỳ phần tử tương tác nào đặt bên trong `.cast` đều phải tự bật `pointer-events:auto`, nếu không sẽ bấm xuyên xuống nhân vật.
- `?d=`: `css/ui.css` đổi `20261209-mbx2` → `20261209-mbx3`.

## 09/12/2026 · info2: icon rp-info nhỏ lại một nửa
- Sensei xem bản info1 thấy icon `rp-info.png` **to quá mức cần thiết** → ảnh trong cả 3 chỗ (topbar, `details.qh`, `.bxq`) giảm còn **50%** kích thước nút, canh giữa như cũ; vùng bấm giữ nguyên nên bấm không khó hơn. Chỉ sửa CSS (khối info1 cuối `css/ui.css`), `app.js` không đổi.
- `?v=`: `css/ui.css` thêm hậu tố `-info2`.

## 09/12/2026 · info1 + rf1 + pop1: icon rp-info thay nút “?”, xóa Refresh TA/GA, popup nào cũng có thanh kéo + vuốt xuống để đóng
- **info1:** cả 5 nút “?” (topbar `#tbHelp` + 4 `details.qh` cạnh tiêu đề TA/GA, FRR, Banner, Boss) thay bằng icon `Icons/badge/rp-info.png`, bỏ vòng tròn viền navy/nền trắng; icon vẫn đứng cùng hàng với chữ bên cạnh (`.hrow` vốn flex canh giữa), trạng thái đang mở = nền tròn mềm `--sky-soft` sau icon thay cho nền navy cũ. Các nút “?” nhỏ `.bxq` ở “Thẻ mở đầu” từng boss (9 nút, sinh từ `app.js`) cũng thay luôn cho đồng bộ. CSS: khối info1 cuối `css/ui.css` (có ghi đè cả rule theme tối cũ của `.tb-help`/`.qh` ở khoảng dòng 332).
- **rf1:** xóa nút `#lrf` “🔄 Refresh: tìm boss hôm nay” ở mục TA/GA + dòng gắn sự kiện bấm trong `app.js`, vì trang đã tự cập nhật. **Bẫy:** đừng xóa `renderLive()` — hàm vẫn tự chạy khi nạp trang và mỗi giây khi màn TA/GA đang mở; nút cũ chỉ là gọi tay trùng việc. Đã dọn kèm 3 chỗ chữ còn nhắc Refresh (panel nguồn TA/GA, `HELP['s-raid']`, tips của Rin). Nút `#prf` “Refresh đồng hồ” ở mục PvP giữ nguyên (ngoài yêu cầu).
- **pop1:** theo mẫu popup học sinh `#gm` (vốn đã có sẵn thanh kéo + engine vuốt riêng — không đụng vào): `#apop` thêm thanh `.grab` vào `.apb` + engine kéo trong `app.js` (kéo thanh, hoặc kéo nội dung từ đỉnh xuống → popup trượt xuống đóng, nền mờ theo tay; Enter/Space trên thanh cũng đóng). `#apop .apb` đổi thành flex cột để thanh ghim ở trên cùng, phần cuộn chuyển vào `#apC`. `#clog` cũng thêm thanh kéo (nằm trên thanh tiêu đề xanh, viên thuốc trắng) nhưng chỉ nhận diện cú vuốt rồi bấm hộ nút × — giữ nguyên animation thu vào loa của riêng nó. Esc đóng popup ở máy tính vốn đã có sẵn ở cả ba popup, giữ nguyên. `#hpop` là panel nhỏ thả xuống từ thanh bar và `#tos` là cổng điều khoản khóa Esc có chủ ý — không thêm thanh kéo.
- Đã kiểm chứng bằng jsdom: đủ icon ở 5 nút + 9 `.bxq`, `#lrf` biến mất, `#prf` còn nguyên, `#apop`/`#clog` mở được + có thanh kéo + Esc đóng được, `#gm` không đổi.
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-info1`.

## 09/12/2026 · pyro6: icon Pyroxene hết nghiêng 45°, điện thoại chuyển lên dưới thanh bar
- Sensei chốt: icon Pyroxene ở Banner Global **không nghiêng 45° nữa, về 0°** nhưng giữ nguyên lắc lư; bản điện thoại cho icon **ra khỏi góc khung, nằm góc phải trên ngay dưới thanh bar**.
- **Đã làm:** khối `pyro6` cuối `css/ui.css` — `.pyro-ico` về `rotate(0deg)`, định nghĩa lại `@keyframes pyroSway` quanh 0° (`-7° → 7°`, biên độ 14° và nhịp 2,8s như cũ). Media ≤900px: `#banners` thêm dải trống `margin-top:60px`, nút treo vào dải đó (`top:-56px;right:10px`) — vừa hết đè tiêu đề khung, vừa đúng vị trí dưới topbar.
- **Bẫy:** KHÔNG dùng `position:fixed` cho nút này — `.live` có `backdrop-filter` nên phần tử fixed sẽ neo theo khung `#banners` thay vì viewport, vị trí tính theo topbar sẽ sai hẳn.
- `?v=`: `css/ui.css` thêm hậu tố `-pyro6` (JS không đổi).
## 09/12/2026 · scroll1: thanh cuộn mảnh theo theme cho toàn trang
- Sensei chê thanh cuộn mặc định của Windows trong các popup/phần mới làm **to và xấu**. Kiểm tra: trang gần như chưa style scrollbar (chỉ ẩn ở `.tb-res` và dải chọn boss), còn lại toàn thanh mặc định của hệ điều hành.
- **Đã làm:** thêm khối `scroll1` cuối `css/ui.css` áp **toàn trang một thể**: gutter 10px, track trong suốt, thumb dạng viên thuốc nổi (viền trong suốt 3px + `background-clip:padding-box`), màu lấy từ `--ink` dạng trong suốt nên tự theo theme sáng/tối (biến `--sb-t`/`--sb-t-h`, rê chuột thì đậm lên); Firefox dùng `scrollbar-width:thin` + `scrollbar-color`. Các chỗ chủ ý ẩn thanh cuộn (`.tb-res`, hàng chọn boss) có rule riêng specificity cao hơn nên vẫn ẩn như cũ.
- `?v=`: `css/ui.css` thêm hậu tố `-scroll1` (JS không đổi).
## 09/12/2026 · shiro1: cẩm nang Shiro & Kuro đầy đủ + bản Đơn giản như Perorodzilla
- Nguồn nội dung: file cẩm nang Sensei gửi (`Chi_n_Thu_t_Shiro___Kuro.docx`) + file bổ sung `b__sung.txt` (phần mới thật: xu hướng dùng học sinh theo YuzuTrends — chỉ ghi định tính, nguồn không có % kiểm chứng nên KHÔNG đưa số % lên web). Đối chiếu thêm trang Fandom Shiro and Kuro/Guide để khớp tên chiêu ↔ icon: EX1 Dokkaan (rải bom), EX2 Roll and Roll (lăn bóng), EX3 It’s a Rush (đoàn xe), EX4 Lethargy, Passive 1 Horror of Slumpia (REC −80%).
- **Đã làm:** thẻ chiêu của Shiro & Kuro trong `BOSSES3` viết lại thành **10 thẻ** (Rải bom · Lăn bóng · Vật cản & ngưỡng bật bóng · Bom băng · Bom vàng dính · Đoàn xe · Lethargy & đàn quạ · Mẹo Airi · Horror of Slumpia & thông số · Vùng an toàn & xếp vị trí), mỗi thẻ có bản chi tiết + bản đơn giản (`sk[i][5]/[6]`, dùng chung nút gạt Chi tiết/Đơn giản của pero1 — không sửa code popup). `BXI.Shiro` sắp lại khớp thứ tự thẻ mới (gắn nốt PASSIVESKILL01 cho thẻ Horror, icon hiệu ứng `e:Debuff_MoveSpeed` cho thẻ Bom băng). Cập nhật `ph`, `k` (thêm Kei), `s` (thêm Airi) và `GUIDE.Shiro` (fl 6 dòng + ro 8 vai trò).
- **Bẫy:** Lunatic của boss này **chưa ra mắt** — không có số liệu, đừng bổ sung suy đoán. Số cứng phải giữ khi sửa nội dung: bóng đánh vật cản 300% Insane / 200% Torment, ngưỡng bật kép ≥96.000 Cover HP (A.Hoshino full đầu tư chỉ 93.479), xe tăng Iroha KHÔNG bật được bóng, Kuro tự đâm xe + làm chậm = 600.000/1.000.000 sát thương chuẩn.
- `?v=`: `js/app.js` thêm hậu tố `-shiro1` (CSS không đổi).
## 09/12/2026 · pero2: script tải icon Perorodzilla (đủ mọi độ khó) + gắn nốt 2 icon còn thiếu vào thẻ
- **Đã làm:** kèm script `get_pero_icons.ps1` (đặt ở gốc repo, KHÔNG push — thuộc nhóm *.ps1): tải 8 icon từ Blue Archive Wiki (Fandom) về `Icons/boss/Perorodzilla/` — 5 EX Skill + 1 Passive Skill (đủ các bảng Normal–Extreme / Insane / Torment / Lunatic) + 2 icon boss (`Perorodzilla_Icon.webp` bản Normal–Extreme, `Perorodzilla_Icon_2.webp` bản Insane–Lunatic). CDN của Fandom trả **WebP thật** cho các file này (đã kiểm chứng header RIFF/WEBP + dung lượng khớp bộ icon sẵn có trong repo). Script có log (`get_pero_icons.log`), file sẵn có mà hợp lệ thì bỏ qua, file hỏng thì chuyển vào `_old/pero_icons/` chứ không xóa.
- Kèm sửa code: `BXI.Peroodzilla` gắn nốt **EXSKILL04** cho thẻ Groggy (chiêu Hấp thụ sinh ra choáng) và **PASSIVESKILL01** cho thẻ Burning — trước đó 2 icon này có trong repo nhưng chưa thẻ nào dùng. `?v=` của `js/app.js` thêm hậu tố `-pero2`.
- **Bẫy:** đừng lấy icon boss từ schale.gg bằng đường dẫn đoán — trang đó trả HTML (SPA fallback) cho mọi đường dẫn lạ, tải về sẽ là file HTML đội lốt .webp. Muốn chắc chắn thì kiểm tra 12 byte đầu phải là `RIFF....WEBP` như script đã làm.
## 09/12/2026 · pero1: cẩm nang Perorodzilla đầy đủ + nút gạt Chi tiết / Đơn giản trong popup chiêu
- Nguồn nội dung: file cẩm nang Sensei gửi (`H__ng_D_n_Boss_Perorodzilla.docx`, bản chính) gộp với 3 chi tiết kỹ thuật của bản NamuWiki (`Perorodzilla_Mechanics_Full_V2_VN.docx`): Shiny nổ 350.000 ở Lunatic, Aqua Ball Lunatic kèm −9.999 DEF, cơ chế ẩn Concentrated Attack + đẩy lùi.
- **Đã làm:** thẻ chiêu của Perorodzilla trong `BOSSES3` viết lại thành **9 thẻ** (Laser · Triệu hồi & Hút · Truyền sát thương/Minion bất tử · Shiny · Aqua Ball · Groggy · Tia nhiệt · Burning · Địa hình & đội hình), mỗi thẻ có đủ mô tả chi tiết + Cách xử lý + **bản Đơn giản** (phần tử `sk[i][5]` và `sk[i][6]`). `BXI.Peroodzilla` sắp lại khớp thứ tự thẻ mới (chỉ 4 chiêu có icon thật EXSKILL01/03/02/05, còn lại để trống → tự dùng icon boss, loại "Cơ chế"). Cập nhật `ph` và `GUIDE.Peroodzilla` (fl 6 dòng chiến thuật + thêm ro Mari/Reisa/Hifumi). `bxSkill()` thêm nút gạt **Chi tiết / Đơn giản** (`.bxseg`) chỉ hiện ở thẻ có bản đơn giản; lựa chọn lưu ở `localStorage ba_bxview` và giữ nguyên khi bấm ‹ › qua thẻ khác. CSS: khối **pero1** cuối `css/ui.css`.
- **Bẫy:** đừng đoán thêm mã icon SKILLICON cho các thẻ cơ chế — để trống là đúng thiết kế (fallback icon boss). Boss khác không có `sk[i][5]` thì popup giữ nguyên, đừng "tiện tay" thêm nút gạt toàn cục. Muốn boss khác có bản đơn giản thì chỉ cần thêm phần tử [5]/[6] vào thẻ của nó.
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-pero1`.
## 08/12/2026 · bgm1: nhạc nền riêng cho mục Cơ Chế Boss
- Thêm vào bảng `TR` của engine BGM trong `js/app.js`: `'s-boss':'BGM/Track_370_KARUT_Sublimation.ogg.mp3'`. Trước đó `#s-boss` không có track riêng nên vào mục này nhạc cứ giữ bài của màn trước (fallback của `trackFor`).
- **Điều kiện:** repo phải có file `BGM/Track_370_KARUT_Sublimation.ogg.mp3` — đúng tên từng ký tự, không khoảng trắng (bẫy cũ: khoảng trắng làm hỏng Track_11/Track_107 ở bản preview). Thiếu file thì chỉ có cảnh báo trong Console, trang không lỗi.
- `?v=`: `js/app.js` thêm hậu tố `-bgm1` (CSS không đổi).
## 08/12/2026 · gha1: Pyroxene tự cập nhật bằng GitHub Actions
- Thêm `.github/workflows/pyro-update.yml` + `scripts/extract_pyro.py` (bản sao của script trích ở máy Muse, chỉ cần openpyxl). Mỗi thứ Ba 09:00 giờ VN, Actions tự tải export của sheet Pyroxene Planner 3.0, sinh lại `data/pyro.js`, và **chỉ commit khi dự báo thật sự đổi** (so sánh đã bỏ qua ngày đóng dấu `u`); khi commit có bump `data/pyro.js?v=<YYYYMMDD>-pyro1` trong `index.html`. Chạy tay được qua tab Actions → Run workflow.
- **Bẫy:** lịch của Muse (`schale-pyro-update`) vẫn bật làm dự phòng cho tới khi thấy commit tự động đầu tiên trên GitHub — xác nhận xong thì tắt để khỏi trùng. Nếu repo không có hoạt động ~60 ngày, GitHub có thể tạm dừng workflow theo lịch; vào tab Actions bật lại. Script trong repo là bản sao độc lập: sửa logic trích thì sửa cả hai nơi (hoặc bỏ bản ở máy Muse khi Actions đã ổn định).
## 08/12/2026 · star1: cập nhật sao hiếm mặc định (RSTAR) theo roster Sensei
- Sensei báo nâng sao, đã sửa thẳng vào chuỗi `RSTAR` trong `js/app.js`: Chiaki (Swimsuit) 1→3★, Renge (Swimsuit) 2→3★, Wakamo (Swimsuit) 3→4★, Chinatsu (Hot Spring) 3→4★, Karin 3→4★, Erika 3→4★, Juri 4→5★, Asuna 4→5★, Kirino 4→5★.
- **Bẫy:** sửa `RSTAR` phải khớp đúng token `Tên:số` — các bản khác như Karin (School), Kirino (Swimsuit), Juri (Part-Timer) là học sinh khác, không được đổi theo. `RSTAR` là sao **mặc định** cho roster mới/reset; roster đã lưu trong localStorage của trình duyệt không tự đổi theo.
- `?v=`: `js/app.js` thêm hậu tố `-star1` (CSS không đổi).
## 08/12/2026 · pyro5: hàng dự báo trong popup hết "chìm" + highlight banner gần nhất
- **Nguyên nhân:** hàng `.ls` dùng lại style lịch TA/GA có nền trắng cứng `#fbfdff` không theo theme — theme tối chữ lật sang màu sáng nằm trên nền trắng nên chìm (tên banner gần như biến mất).
- **Đã làm:** khối **pyro5** cuối `css/ui.css`, chỉ scope trong popup pyro: `.ls` nền `var(--paper)` (theo theme), dòng ngày/số tuần `.ld` đổi sang màu chữ chính đậm 600; hàng đầu tiên (banner gần nhất) thêm class `.next` trong `pyroPop()`: nền `--sky-soft` + viền trái vàng `#ffd84a`.
- **Bẫy:** đừng sửa `.lsched .ls` gốc để "tiện" — lịch TA/GA/FRR dùng chung, sẽ đổi theo. Cần khác biệt cho popup thì scope `#apop .pyrow`.
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-pyro5`.

## 08/12/2026 · stu3: nhãn STRIKER/SPECIAL ở đầu popup học sinh có màu
- **Vấn đề:** nhãn loại ở hàng sao đầu popup học sinh (`#gstar`, do `starHTML()` dựng) dùng class `.slot` chung — chữ xám viền mảnh, không màu; trong khi thẻ học sinh và ô Type trong bảng thông tin đã có pill đỏ/xanh.
- **Đã làm:** `starHTML()` thêm class `st`/`sp` theo loại; khối **stu3** cuối `css/ui.css` cho `.gstar .slot.st` nền đỏ `#BB302E`, `.sp` nền xanh `#2D69F6`, chữ trắng đậm 800 bo pill — đúng bộ màu của `.scard .sl` và `.sf .ty`.
- **Bẫy:** chỉ scope `.gstar` — `.slot` còn dùng ở thẻ roster và hàng banner, đừng nhuộm toàn cục. Tên class `sl2` đã có chủ (dấu `/` ngăn cách trong ô Role), đừng lấy lại.
- `?v=`: chung hậu tố `-pyro5` với mục trên.
## 08/12/2026 · pyro4: popup Pyroxene to ra theo màn hình + bỏ emoji, dùng icon repo
- **Vấn đề:** popup `#apop` mặc định chỉ rộng 400px nên popup pyro trên PC bị nhỏ; tiêu đề "Pyroxene theo event" còn dùng emoji 🎪 mặc định.
- **Đã làm:** nội dung popup bọc trong `.pyrow` (marker như `.bxmtx` của bx9); khối **pyro4** cuối `css/ui.css`: PC ≥901px popup rộng `min(880px,100%)`, cao tối đa `min(92vh,900px)`, tiêu đề `--fs-xl`, hàng banner 2 cột; ≥1400px rộng `min(1060px,100%)`, 3 cột; điện thoại ≤900px popup gần full màn (`max-height:94dvh`, padding gọn), 1 cột. Emoji 🎪 thay bằng icon thật `Icons/badge/rp-event.png` (`.pyro-ev-ic` 22px) — file **có sẵn trong repo**, không cần thêm icon nào.
- **Bẫy:** popup dùng chung `#apop` chỉ được phóng to qua `#apop:has(.pyrow)` — đừng sửa `.apb` gốc, các popup khác (khắc hệ, thẻ boss...) sẽ vỡ theo. `.lsg` trong popup phải có `!important` vì cuối file có rule `.lsg` 1 cột kèm `!important` cho màn hình khác.
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-pyro4`.
## 08/12/2026 · pyro3: icon Pyroxene nằm TRONG khung Upcoming Global Banners, bấm mở popup (Sensei sửa lại pyro1/pyro2)
- **Sensei chốt lại thiết kế:** KHÔNG làm khung riêng cho pyro nữa. Icon `Icons/badge/rp-pyroxene.png` nằm ở **góc phải bên trong** khung `#banners` ("Upcoming Global Banners"), nghiêng 45°, lắc lư nhẹ, nhãn vàng hiện câu "Banner sau sẽ có bao nhiêu Pyroxene?" theo chu kỳ 9s + khi rê/focus. **Bấm vào icon → mở popup** chứa toàn bộ dự báo.
- **Đã làm:** xóa hẳn section `#pyro` (pyro1) và khối nổi của pyro2. `#banners` thêm nút `#pyroBtn` (`.pyro-flo`); `renderPyro()` thay bằng `pyroPop(from)` dùng chung popup `#apop` qua `apOpen()` đúng mẫu DESIGN §8: đầu popup có icon + tiêu đề, dưới là 10 hàng banner (`.lsched` như cũ) + bảng Pyroxene theo event + dòng nguồn. CSS: bỏ 2 khối pyro1/pyro2, thêm khối **pyro3** cuối `css/ui.css` (icon/nhãn scoped `#banners`, `.pcum` scoped `#apop`, `.live-top` của `#banners` chừa 60px bên phải cho icon). `data/pyro.js` không đổi.
- **Bẫy:** đừng tạo section riêng cho pyro nữa — Sensei đã bác 2 lần. Popup dùng chung `#apop`: đừng sửa `apOpen`/`apClose`. Repo phải có `Icons/badge/rp-pyroxene.png` (cả icon ở nút lẫn đầu popup đều dùng file này).
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-pyro3` (bản pyro2 coi như bỏ, chưa từng lên GitHub).
## 08/12/2026 · pyro2: icon Pyroxene nổi thay tiêu đề lớn ở mục pyro
- **Đã làm:** bỏ hẳn hàng tiêu đề lớn "💎 Banner sau sẽ có bao nhiêu Pyroxene?" trong `#pyro`. Thay bằng icon `Icons/badge/rp-pyroxene.png` nổi ở góc phải trên của khung (nhô ra ngoài mép 16px), nghiêng 45°, lắc lư nhẹ 38°↔52° (2,8s). Nhãn vàng `#ffd84a` có đuôi hiện dòng chữ "Banner sau sẽ có bao nhiêu Pyroxene?" theo chu kỳ 9s (hiện khoảng 3s), rê chuột / focus vào icon thì hiện ngay. Dòng mô tả nhỏ và nút `?` nguồn giữ nguyên; section có `aria-label` là câu hỏi đó. CSS chỉ thêm khối **pyro2** cuối `css/ui.css`; `js/app.js` và `data/pyro.js` không đổi.
- **Bẫy:** repo phải có file `Icons/badge/rp-pyroxene.png` (Sensei thêm từ máy; lúc làm pyro2 file chưa có trên GitHub) — thiếu file là icon vỡ. Khung `.live` không có `overflow:hidden` nên icon mới nhô ra được: đừng thêm `overflow:hidden` cho `#pyro`. Máy bật giảm chuyển động thì icon đứng yên ở 45° và nhãn chỉ hiện khi rê/focus, không tự bật theo chu kỳ.
- `?v=`: `css/ui.css` thêm hậu tố `-pyro2`.
## 08/12/2026 · pyro1: mục "Banner sau sẽ có bao nhiêu Pyroxene?" trong Banner Global
- **Đã làm:** thêm mục `#pyro` trong `#s-banner`, ngay dưới `#banners`: 10 tuần có banner dự đoán gần nhất (tên banner, ngày dd/mm → dd/mm, +Pyroxene tuần đó, ≈ cộng dồn), dùng lại khối `.lsched` / `.lsg` / `.ls` của lịch TA/GA. "Xem nhanh" (`details.lqk`) chứa bảng Pyroxene theo event. Phần bồi thường (Notice) **ẩn** theo quyết định của Sensei 08/12: tab `Notice` của sheet gốc dừng ở 08/2023 nên toàn dữ kiện cũ — dữ liệu vẫn trích vào `PYRO.notices` trong `data/pyro.js` nhưng `renderPyro` không hiển thị; khi nào sheet cập nhật lại tab đó thì bật lên sau. Nút `?` cạnh tiêu đề ghi nguồn, cách tính và ngày cập nhật (JS điền từ `PYRO.u`). CSS chỉ thêm khối **pyro1** cuối `css/ui.css` (số cộng dồn `.pcum` + tiêu đề trong "Xem nhanh").
- **Dữ liệu:** `data/pyro.js` sinh từ Google Sheet cộng đồng "Pyroxene Planner 3.0" (export xlsx), **không sửa tay**. Sinh lại ~2 tuần/lần: tải export mới của sheet → chạy `extract_pyro.py` (lưu ngoài repo, cạnh các file xlsx trong thư mục pyro) ghi đè `data/pyro.js` → bump `?v=` + ghi mục mới ở đây.
- **Bẫy:** cột D (Banner) của tab `Event` trong sheet gốc lỗi `#REF!` nên script bỏ hẳn cột D. Số cộng dồn `cum` tính từ số dư 0, giả định không chi gì (chưa trừ chiêu mộ, chưa tính gói tháng) — nút `?` đã ghi rõ. Tab `Notice` của sheet gốc dừng ở 08/2023 nên phần bồi thường chỉ có dữ kiện cũ; cột E viết cả 2 kiểu "Pyroxene x600" và "Pyroxene x 720" nên regex trích số phải chấp nhận khoảng trắng sau chữ x. `renderPyro` không dùng `fmt()` vì hàm đó khai báo ở phía dưới chỗ gọi (TDZ) — format số tại chỗ bằng `toLocaleString('vi-VN')`.
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-pyro1`; thêm `data/pyro.js?v=20261208-pyro1`.

## 08/12/2026 · bx10: icon boss ở 2 danh sách lịch lệch trái sau khi scale 1:1
- **Vấn đề:** icon boss nhỏ trước tên boss trong hàng lịch "Lịch TA / GA Global sắp tới" (`#s-raid`) và "Lịch FRR Global sắp tới" (`#s-frr`) bị kéo sang trái khỏi cột chữ của thẻ, từ khi chủ trang scale `Boss_Icon` thành 1:1.
- **Nguyên nhân:** cả 2 danh sách đều dùng chung markup `bossImg(k,'Icon','bsi')` trong `.lsched .ls b`; rule gốc `.bsi` (ui.css dòng 63) còn giữ `margin:-3px 6px 0 -4px` — khoản bù từ thời icon còn rộng ngang. Icon vuông rồi thì `-4px` trái / `-3px` trên chỉ còn tác dụng kéo lệch (dải chọn boss ở `#teams` đã được canh giữa tương tự ở bxc1, nhưng rule của dải đó có scope riêng nên không chạm tới hàng lịch).
- **Đã làm:** khối **bx10** cuối `css/ui.css`: `.lsched .ls b .bsi{margin:0 6px 0 0}` — bỏ lệch trái/trên, mép trái icon thẳng với dòng mode ở trên và dòng ngày ở dưới, giữ khoảng 6px trước tên boss. Chỉ áp cho hàng lịch; dải boss `#teams`, thẻ chính `.lci` và popup không đổi. `js/app.js`, `js/bossfit.js`, `css/base.css` không sửa.
- `?v=`: chỉ `css/ui.css` thêm `-bx10` (đuôi mới `…-bx9-weap1-bx10`).
- **Kiểm tra:** diff bản sửa chỉ gồm khối bx10 + dòng `?v=`; specificity của selector mới (3 class + 1 element) thắng rule gốc `.bsi`. Chưa kiểm tra hình ảnh trực tiếp trên repo gốc — cần mở localhost 2 màn `#s-raid` / `#s-frr` xem icon thẳng cột ở cả desktop, mobile và 2 theme.

## 08/12/2026 · Vũ khí trong hồ sơ học sinh (weap2)
- **weap2:** hồ sơ học sinh (`#gm`) hiện **vũ khí** ở đầu trang, **dưới tên và dưới hàng sao vàng / sao UE xanh**: ảnh vũ khí đầy đủ + 1 dòng chú thích (icon nhỏ + tên vũ khí + loại). Khối mới `#gwep` trong `.gid` của `index.html`; `openStu` điền bằng `wepHTML(n)` với **tên card** (không phải tên đã `fBase`), nên 2 form Hoshino (Armed) hiện đúng 2 vũ khí khác nhau.
- **Dữ liệu:** `data/weapons.js` (`window.WEAPONS`) sinh từ `Icons/weapons/weapons.csv` bằng script, **đừng sửa tay** — sửa CSV rồi sinh lại. Cấu trúc: `byId` = Id → `[WeaponName, WeaponType, WeaponImg, File]`; `byStudent` = tên (khớp `STAT`) → Id; `byForm` = tên card → Id. Nạp **trước** `js/app.js` trong `index.html`.
- **Tra cứu `wepOf(f)`:** `byForm` → `byStudent[f]` (tên chính xác) → `byStudent[fBase(f)]`. Biến thể có dòng riêng trong CSV (VD Azusa (Swimsuit) Id 10021) nên dùng **ảnh `File` của chính biến thể**, còn icon `WeaponImg` trỏ về vũ khí gốc theo SchaleDB.
- **Hoshino (Armed):** Tank → `10098` "Eye of Horus" (icon `weapon_icon_10005`); Dealer và tên gốc → `10099` "Eye of Horus + Backup Pistol" (icon `weapon_icon_ch0258_01`). `byStudent['Hoshino (Armed)']` cố ý gán `10099`. **Bẫy:** đừng sinh lại `byStudent` thuần từ CSV mà quên gán đè này — dòng 10098 sẽ thắng và tên gốc hiện sai vũ khí.
- **CSS:** khối `weap1` cuối `css/ui.css` (đặt tên khối theo nhãn việc weap1 trong kế hoạch; mã tích hợp là weap2). Ảnh cao tối đa 88px desktop / 48px mobile, `object-fit: contain`, canh trái; điện thoại khối vũ khí **co theo `--sh`** cùng `.gstar` khi cuộn. Chữ dùng token `--fs-sm` / `--fs-xs`, không cỡ lẻ. Không có dữ liệu / ảnh lỗi → khối tự rỗng, không để khoảng trống (`:empty` + `onerror` xóa khối).
- **`?v=`:** `css/ui.css` và `js/app.js` thêm `-weap1`; `data/weapons.js?v=20261208-weap1`.
- **Đã kiểm tra:** `node --check` cả 2 file JS; chạy thử `wepOf` thật: **282/282 tên trong `STAT` tra được vũ khí**, Hoshino Tank/Dealer/base đúng Id, `Shiroko*Terror` và `Reijo` đúng, tên lạ trả rỗng. Chưa kiểm tra hình ảnh trực tiếp trên localhost (làm trên bản chép file, không phải repo gốc) — cần mở thử 1 học sinh thường + 2 form Hoshino (Armed) sau khi chép vào repo.

## 08/12/2026 · bx9: popup "Đạn nào khắc giáp nào" to hơn trên PC + icon thẳng hàng
- **Vấn đề:** popup dùng thẻ `#apop` chung rộng 400px, 5 cặp "đạn ➜ giáp" dồn 1 cột, mỗi dòng tự wrap nên các icon lệch hàng.
- **Đã làm:** `bxInfo` (`js/app.js`) thêm class `bxmtx` cho wrapper của popup "Khắc hệ" (popup "Thẻ mở màn" giữ nguyên 400px). Khối **bx9** cuối `css/ui.css`, chỉ trong `@media (min-width:901px)`: thẻ rộng `min(940px,100%)`, cao tối đa `min(92vh,900px)`, padding 22/26; tiêu đề `--fs-xl`; `.pairs` **2 cột** (từ 1000px: **3 cột**); mỗi `.pair .big` đổi thành grid `1fr auto 1fr` nên icon đạn – mũi tên – icon giáp xếp thành cột thẳng; chip `--fs-md`, đĩa icon 30px, mũi tên `--fs-lg`, ghi chú/bảng `--fs-sm`. Điện thoại giữ nguyên (sheet dưới, 1 cột, chip 11px / đĩa 24px).
- **Bẫy:** `.pairs` có `!important` toàn cục (ui.css ~dòng 584, `minmax(min(100%,150px),1fr)`) nên phải override bằng `#apop .bxmtx`. Đừng dùng `auto-fit` min 260px: ở cửa sổ 901–1000 thẻ chỉ ~888px, chip "Corrosive ➜ Composite" (14.5px + đĩa 30px) tràn ô. Vì vậy chốt 2 cột dưới 1000px, 3 cột từ 1000px (thẻ đã đạt 940px).
- **Kiểm tra (browse, emulate viewport):** 390 (mobile), 920, 1000, 1440 (PC), cả 2 theme; `scrollWidth` không tràn; tâm đĩa/mũi tên cùng y trong từng dòng; "Thẻ mở màn" vẫn 399px.
- `?v=`: `css/ui.css` và `js/app.js` thêm hậu tố `-bx9`.

## 08/12/2026 · Kho vũ khí (weap1): đối chiếu 282 em + Hoshino (Armed)
- **Đã kiểm tra, chưa sửa code:** `Icons/weapons/` có 447 tệp = 283 ảnh `{Id}_{Tên}.webp` + 163 icon vũ khí + `weapons.csv`. Icon có 2 kiểu tên: `weapon_icon_<số>` (dùng lại vũ khí gốc cho biến thể) và `weapon_icon_ch<mã>` (mã nhân vật), thêm vài tên riêng (`weapon_icon_reizyo`, `_ibuki`, `_nagisa`…). `weapons.csv` 6 cột: `Id, Student, WeaponName, WeaponType, WeaponImg, File`.
- **Kết quả:** 283 dòng / 282 em (Hoshino (Armed) 2 dòng). Khớp **100%** tên `STAT`; khớp **100%** SchaleDB EN theo `Id` (tên, `WeaponImg`, `WeaponType` đều 0 lệch); 0 ảnh/icon tham chiếu bị thiếu, 0 icon thừa, mọi WebP hợp lệ; tiền tố số của `File` = `Id` = mã học sinh. Không cần sửa dữ liệu.
- **Hoshino (Armed) — 2 dòng chính thức, gắn theo form:** `10098` = Tanker, "Eye of Horus", icon `weapon_icon_10005`; `10099` = DamageDealer, "Eye of Horus + Backup Pistol", icon `weapon_icon_ch0258_01`. Tên gốc `Hoshino (Armed)` (banner/đội hình) dùng **10099** cho khớp ảnh Dealer của `PORF`. Key form đúng là `'Hoshino (Armed) · Tank'` / `'Hoshino (Armed) · Dealer'` (dấu `·` U+00B7, có khoảng trắng hai bên).
- **Bẫy:** không `Object.fromEntries(rows.map(r=>[r.Student,r]))` — trùng `Student` sẽ mất 1 dòng Hoshino; phải index theo `Id` rồi map form → Id. Icon `weapon_icon_10005` của Tank trùng icon Hoshino gốc là **đúng** theo SchaleDB, đừng "sửa". Không cần thêm `Portrait_Full/Hoshino_Armed.webp`: `PORF`/`porFile` đã lo 2 ảnh Tanker/Dealer.
- **Hướng làm tối 08/12 (chưa bắt đầu):** sinh `data/weapons.js` từ `weapons.csv` (`byId`, `byStudent`, `byForm`), nạp trước `js/app.js`; thêm `wepOf(n)` = form → id → gốc (`fBase`); hiện icon `Icons/weapons/<WeaponImg>.webp` + `WeaponName` + `WeaponType` trong popup "Thông tin cơ bản" (`stuInfo`), cân nhắc thêm ở card/banner sau. Khi hiện ở card phải truyền tên form, không dùng tên đã `fBase`.
- **Chờ làm (đã chốt 08/12, chưa sửa):** màn Học sinh hiện đủ **284 em** (kể cả chưa sở hữu) + điền **27 hồ sơ BIO** và các chỗ còn thiếu "Vì sao mạnh" (147 gap: 81 em B–C + 66 em JP chưa sở hữu; ưu tiên nhóm sắp ra mắt). Sẽ làm sau khi chốt bố cục.
- **Bẫy:** `Icons/weapons/` lúc này vẫn **untracked** (chưa `git add`) — nhớ add cả thư mục khi push, không thì web thiếu icon/ảnh vũ khí dù code đúng.
- `?v=`: chưa đổi (chưa sửa code).

## 09/12/2026 · Dia: Issue #7 sửa đánh giá banner, cách đổi ?v= của Dia, ảnh xem trước link (iss7, og1)
- **Issue #7:** câu đánh giá banner (`BAN`) của **Kokoro** viết lại theo góp ý: bỏ "Buffer Mystic" (buffer không buff theo hệ đạn thì không gọi theo màu đạn), thêm dạng thứ 2 của EX (tăng damage đòn thường / Normal / Sub), bỏ gợi ý mang vào Perorodzilla và thêm cảnh báo: em giáp Special, boss đánh Mystic. Vẫn "Nên quay" (chủ trang chốt). Rà cùng 3 lỗi đó, sửa thêm: Kasumi (Swimsuit) (câu cũ coi Himari / Fuuka (New Year) là "đội Piercing", thật ra chính Kasumi mới buff hiệu quả Piercing), Tomoe (Qipao) (bỏ "đội Mystic"), Azusa (Racing) ("Buffer Special" → "Buffer ở slot Special"), `UEP` Kokoro ("Striker buffer Mystic") và Kotone (ghi "Tank Sonic" trong khi em đánh Explosive). Số liệu skill đối chiếu Blue Archive Wiki (bluearchive.wiki + Fandom) 09/12. Nút report góp ý: chủ trang hẹn bàn sau khi xong Issue #7.
- **Bẫy (quy tắc viết đánh giá):** chỉ gọi "Buffer + hệ đạn" khi em đó buff **hiệu quả của hệ đạn đó** (Kayoko (New Year) Mystic, Hikari Sonic, Kasumi (Swimsuit) Piercing). Gợi ý raid phải xét cả **giáp của học sinh** với **đạn boss**, không chỉ đạn học sinh với giáp boss: Striker giáp Special vào boss đánh Mystic (như Perorodzilla) là bị khắc.
- **?v= của Dia (sửa lỗi của Dia):** `index.html.patch` cũ thay **nguyên** chuỗi `?v=…` bằng chữ cố định của Dia, nên mỗi lần sync xoá mất đuôi người khác thêm sau đó (-pyro6, -info2…) và trả lại URL cũ mà trình duyệt có thể còn giữ bản cache. Từ nay Dia chỉ chèn khoá riêng `d=` trước `v=`, ví dụ `css/ui.css?d=20261209-iss7&v=…`, **không đụng tới `v=`**. Người khác cứ sửa `v=` như cũ.
- **Nhà mới + og1 (08/12):** trang chạy thêm trên **Cloudflare Pages: `schalerp.pages.dev`** (tự đăng lại mỗi lần push `main`, không có bước build). `index.html` có thẻ `og:` / `twitter:` + `description` để link share trên Messenger / Facebook / Zalo / Discord hiện tiêu đề, mô tả và **logo web** (`Icons/brand/apple-touch-icon-white.png`, nền trắng đặc nên không thành ô trống; ảnh 1200x630 tự vẽ bị chủ trang chê, đã bỏ). **Bẫy:** URL trong thẻ `og:` phải tuyệt đối và trỏ `schalerp.pages.dev`; đổi tên miền thì sửa cả 3 chỗ. Facebook giữ bản xem trước cũ, sửa xong phải bấm "Scrape Again" ở Sharing Debugger. Chuyển người dùng từ `github.io` sang (mang theo dữ liệu localStorage) **chưa làm**, chờ chủ trang lên bài thông báo.
- **mbx1 (09/12):** **Hòm thư góp ý** ở góc sảnh (`#lobbyCast`, chỉ ở sảnh theo chủ trang), icon `Icons/badge/rp-mailbox.png`. Changelog bản mới chưa đọc thì loa vẫn ở đó; đọc xong (đóng popup) loa mờ đi, hòm thư trượt lên thế chỗ, lắc như đang xốc đồ và hiện nhãn "Hòm thư góp ý ở đây" vài giây; chưa mở lần nào thì 30 giây lắc nhẹ một lần. Bấm = thẻ nhỏ: "Viết góp ý / báo lỗi" mở **Google Form** (tab mới; ô "Phiên bản trang" `entry.483045716` tự điền bản changelog + tên miền) và "Xem changelog" (gọi lại loa). Móc vào code changelog bằng 1 dòng: `close()` gọi `window.__clogSeen`. localStorage `ba_mbx_open` = đã mở hòm thư. Máy bật giảm chuyển động: không trượt / lắc. **Bẫy:** đổi Google Form thì sửa hằng `FORM` trong khối mbx1 (app.js). **mbx2:** nút loa `.rpn` được ghim tuyệt đối ở góc, nên nút hòm thư (cùng class) từng thoát khỏi `#mbx` làm nhãn nằm trên còn icon nằm dưới; giờ `#mbx` chép vị trí của loa, nút đứng yên trong `#mbx`.
- **?v= lần 2 (09/12):** `index.html.patch` giờ dùng `### CUT` từ `css/ui.css?` tới chữ `v=` đầu tiên, chạy được cả khi chưa có `d=` lẫn khi đã có `d=` cũ. Đổi cache-bust thì chỉ sửa giá trị `d=` trong 3 dòng WITH.
- **Dọn sau:** mục 07/12 bên dưới còn sót mấy dòng gr2 / frr1 / inv2 / inv3 trùng với mục 08/12 (lần sync cũ dán thừa), xoá khi tiện.

## 08/12/2026 · Dia (gr1–2, frr1, inv2–3, rp1): Roster gear, FRR, Kế hoạch Đầu tư, đổi tên icon badge
- **rp1:** mọi tệp trong `Icons/badge/` giờ đều bắt đầu bằng `rp-` (chủ trang muốn đồng bộ). 19 tệp đổi tên bằng `_local/rename_badge.ps1`, kèm sửa code: sao học sinh (Star Icon) → `rp-star`, sao UE (Star 2 Icon) → `rp-star-ue`, 3 icon địa hình (City / Desert / Indoor Icon) → `rp-tr-city` / `rp-tr-desert` / `rp-tr-indoor` (thêm `tr-` vì `rp-indoor` đã có, là hình khác), Battle Icon → `rp-battle`, st-buff / st-heal → `rp-st-buff` / `rp-st-heal`, home → `rp-home`, information → `rp-info`, see more → `rp-see-more`, load2 → `rp-load`, re-check0 → `rp-recheck`, còn lại chỉ thêm `rp-` (clock, list, mute, note, swap, volume). Code đã sửa: `icons.js` (🏠 💚 ✨), `app.js` sti1. **Bẫy:** icon mới đặt vào `badge/` cũng phải tên `rp-…`; đổi tên tệp nào thì sửa cả bản vá trong `_patch`, không thì sync dán lại khối dùng tên cũ.
- **gr1–2:** Roster có 3 ô **bậc gear** (– / T1–T10) cho mỗi học sinh, cạnh 4 ô skill, trong 2 khung có nhãn màu SKILL (xanh) / GEAR (cam), chia đôi đều bằng grid (điện thoại xếp dọc), cùng viền 1,5px, cùng chiều cao; màu đặt bằng `--gc`. Tên ô gear lấy từ `GROW` / `G2` khi có. Lưu riêng ở `localStorage['ba_gear']` = {tên: [t1,t2,t3]} (0 = chưa nhập), `window.GEAR` để đọc; đi theo Lưu / Xuất file (`students[n].g`) / Nhập file / Bắt đầu lại.
- **frr1:** thẻ FRR ở sảnh luôn mở như thẻ Joint Firing Drill (trước đây khoá giữa 2 mùa); giữa mùa vẫn ghi "mở sau … ngày".
- **inv2:** "Kế hoạch UE" đổi tên **"Kế hoạch Đầu tư"** (ô sảnh + tiêu đề màn). Khối `#invest` đầu màn, **gói trong 1 khung** (chủ trang không thích trang dài, chọn bố cục theo mock-up AntiGravity): ô Eligma (ghi thẳng vào `#eli` của máy tính cũ), 3 tab UE / Skill / Gear, chip Raid sắp tới (mặc định) / SS+ / SS / S / Tất cả, 1 dòng tóm tắt, danh sách 2 dòng mỗi em cuộn **trong khung**, dòng "Đạt mốc ✓". Bấm 1 em → cửa sổ `<dialog>` có WHY, raid, đủ UE + skill + gear, nút Mở hồ sơ / Sửa ở Roster. Dấu ✓ tab UE = Eligma đủ trả, tính lần lượt từ trên xuống. Thứ tự: em trong đội gợi ý (`BOSSES3` team + k + op) của raid sắp tới (TA, GA, FRR; đang mở trước, rồi theo ngày) → em còn lại tier SS+ → S. Mốc: UE = `UEP[n][0]`; skill = ưu tiên Game8 qua `SKLV`; gear = ưu tiên ô `GROW` qua `EQLV`, `G2` không xếp ô thì T9. Hai mục cũ `#ue` (bảng giá, quy tắc, điểm dừng) và `#steps` (máy tính Eligma + Pyroxene, các bước) **không xoá**, được dời vào ô gập "Xem thêm" dưới khung. **Bẫy:** đừng đặt lại `#ue` / `#steps` ra ngoài `.inv-more`, trang sẽ dài lại.
- **inv3:** vào màn luôn ở **đầu trang**, "Xem thêm" luôn **thu gọn**. Nguyên nhân: ô sảnh trỏ `#ue`, thanh trên trỏ `#calc`, mà 2 mục này giờ nằm trong `<details>`; trình duyệt tự mở `<details>` chứa đích link rồi cuộn xuống "Đầu tư UE thế nào cho đúng". Giờ chỉ cú bấm thật vào dòng "Xem thêm" mới mở được; mỗi lần vào màn thì đóng lại và cuộn về đầu.
- **Sửa thông tin cũ:** dữ liệu địa hình theo học sinh **đã có**: `JTR` (bảng wiki, 3 chữ = Đô thị · Ngoài trời · Trong nhà), nên icon `rp-tr-*` gắn được.
- **cl12:** Changelog **bản 1.2** (08/12/2026) trong `CLOG` của app.js, gồm mọi thay đổi người dùng thấy được từ sau bản 1.1 (07–08/12). Chữ "đang bán" cho banner đã bỏ: Recruit = **tuyển dụng / chiêu mộ** học sinh bằng Pyroxene (chủ trang dặn), thoại Sora giờ là "Banner đang tuyển dụng: … Còn x ngày để chiêu mộ các em ấy về Schale ạ."; câu shop Eleph đổi thành "tháng này có eleph của học sinh nào". **Bẫy:** không dùng "bán / mua" cho banner học sinh.
- `?v=`: ui.css `20261207-bx8-uep1-myue1-dedup1-bxc1-scd1-sti2-gr2-inv2`, app.js `20261207-ue2-tos4-bio1-sti1-por2-gr1-frr1-inv3-rp1-cl12`, icons.js `20261208-rp1`.
- Chưa chốt: `DESIGN.md` §13 vẫn ghi popup cơ chế "luôn nền tối ở cả 2 theme", không còn khớp với popup Liquid Glass mới.

## 07/12/2026 · Dia: popup boss bị đè, icon boss, card Học sinh, Hoshino (Armed) (dedup1, bxc1, scd1, sti1–2, por1–2, bio1)
- **dedup1:** popup cơ chế Liquid Glass của AntiGravity (ebe204a) không hiện, cả local lẫn site. Nguyên nhân: một khối `### APPEND` cũ của Dia (CƠ CHẾ BOSS + bx4 + bx5) không còn khớp sau khi AntiGravity sửa chữ bên trong, nên sync dán lại **bản cũ** xuống cuối `ui.css` (sau khối INTRO / TERMS) và đè lên. Bản vá `### CUT` xoá đoạn trùng đó.
- **Bẫy:** APPEND chỉ bỏ qua khi khối còn y nguyên từng ký tự. Muốn sửa CSS người khác đã chạm vào thì dùng `### CUT` (chữ WITH không được chứa mốc đầu, để chạy lại thì tự bỏ qua) hoặc thêm khối mới tên riêng.
- **bxc1:** icon boss (file đã scale 1:1) canh giữa ô dải chọn boss, vuông 44px (điện thoại 40px), `object-fit:contain`, bỏ mọi `position` / `margin` / `transform` cũ. Icon cạnh tên boss 34px.
- **scd1 + sti2:** đĩa giáp / đạn trên card Học sinh 26 → 18px; hàng sao cao 18px, cùng đáy với 2 đĩa (cách tên 3px), chừa 46px bên phải.
- **sti1:** sao vẽ bằng icon game: `Icons/badge/rp-star.png` = sao học sinh, `rp-star-ue.png` = sao UE. Card: có UE thì hiện sao UE, chưa thì sao học sinh (như danh sách trong game, nên chữ "Chưa UE" không còn). Hồ sơ (`#gstar`): cả hai. Thiếu file thì về ★. `rp-tr-city.png` / `rp-tr-desert.png` / `rp-tr-indoor.png` **chưa dùng**: chưa có dữ liệu thích ứng địa hình theo học sinh, chờ chủ trang chọn chỗ dùng.
- **por1–2:** Hoshino (Armed) có 2 ảnh lớn: Tank → `Portrait_Full/Hoshino_Armed_Tanker.webp`, Dealer và tên chung → `Hoshino_Armed_Dealer.webp` (bảng `PORF`, hàm `porFile`), dùng cho cả card (`porImg`) lẫn popup hồ sơ (`openStu` → `#gpor`). Thiếu file thì thử `Hoshino_Armed.webp` một lần rồi ẩn.
- **bio1:** hồ sơ (`BIO`) + "Vì sao mạnh" (`WHY`) cho học sinh banner Global 24/11/2026 → 03/2027, chỉ điền khóa còn trống. Marina (Qipao), Miyo, Kanoe, Reijo, các bản Swimsuit chưa kiểm tra `WHY`.
- **Nhép miệng theo voice:** bản đoán khẩu hình theo chiều cao hình trong atlas đã **bỏ** (ảnh atlas là UV unwrap, không biết hình nào là miệng đang nói). Chủ trang đánh dấu tay bằng `_local/mouth_pick.html` (chỉ mở qua `preview.ps1`, `sync_out.ps1` bỏ qua thư mục `_local`), rồi Dia viết bản nhép dùng đúng các hình đó.
- `preview.ps1` giờ kiểm tra mọi bản vá ngay khi khởi động và in `OK` / `ERROR`; trước đây bản vá lỗi thì trang lặng lẽ nhận tệp gốc. `index.html.patch` thay nguyên chuỗi `?v=` nên không phụ thuộc đuôi cũ.
- `?v=`: ui.css `20261207-bx8-uep1-myue1-dedup1-bxc1-scd1-sti2-gr2-inv2`, app.js `20261207-ue2-tos4-bio1-sti1-por2-gr1-frr1-inv3`.
- **gr2 (08/12):** hai khung SKILL / GEAR trong Roster chia đôi đều bằng grid (điện thoại xếp dọc), cùng viền 1,5px, cùng chiều cao, nhãn cùng rộng; màu đặt bằng `--gc`.
- **frr1 (08/12):** thẻ FRR ở sảnh luôn mở như thẻ Joint Firing Drill (trước đây khoá giữa 2 mùa); giữa mùa vẫn ghi "mở sau … ngày".
- **inv2 (08/12):** "Kế hoạch UE" đổi tên **"Kế hoạch Đầu tư"** (ô sảnh + tiêu đề màn). Khối `#invest` đầu màn, **gói trong 1 khung** (chủ trang không thích trang dài, chọn bố cục theo mock-up AntiGravity; bản inv1 liệt kê dài đã bỏ trước khi sync): ô Eligma (ghi thẳng vào `#eli` của máy tính cũ), 3 tab UE / Skill / Gear, chip Raid sắp tới (mặc định) / SS+ / SS / S / Tất cả, 1 dòng tóm tắt, danh sách 2 dòng mỗi em cuộn **trong khung**, dòng "Đạt mốc ✓". Bấm 1 em → cửa sổ `<dialog>` có WHY, raid, đủ UE + skill + gear, nút Mở hồ sơ / Sửa ở Roster. Dấu ✓ tab UE = Eligma đủ trả, tính lần lượt từ trên xuống. Thứ tự: em trong đội gợi ý (`BOSSES3` team + k + op) của raid sắp tới (TA, GA, FRR; đang mở trước, rồi theo ngày) → em còn lại tier SS+ → S. Mốc: UE = `UEP[n][0]`; skill = ưu tiên Game8 qua `SKLV`; gear = ưu tiên ô `GROW` qua `EQLV`, `G2` không xếp ô thì T9. Hai mục cũ `#ue` (bảng giá, quy tắc, điểm dừng) và `#steps` (máy tính Eligma + Pyroxene, các bước) **không xoá**, được dời vào ô gập "Xem thêm" dưới khung. **Bẫy:** đừng đặt lại `#ue` / `#steps` ra ngoài `.inv-more`, trang sẽ dài lại.
- **inv3 (08/12):** vào màn luôn ở **đầu trang** (khung Kế hoạch Đầu tư), "Xem thêm" luôn **thu gọn**. Nguyên nhân: ô sảnh trỏ `#ue`, thanh trên trỏ `#calc`, mà 2 mục này giờ nằm trong `<details>`; trình duyệt tự mở `<details>` chứa đích link rồi cuộn xuống "Đầu tư UE thế nào cho đúng". Giờ chỉ cú bấm thật vào dòng "Xem thêm" mới mở được; mỗi lần vào màn thì đóng lại và cuộn về đầu.
- **Sửa thông tin cũ:** dữ liệu địa hình theo học sinh **đã có**: `JTR` (bảng wiki, 3 chữ = Đô thị · Ngoài trời · Trong nhà). Icon City / Desert / Indoor gắn được. Roster có 3 ô **bậc gear** (– / T1–T10) cho mỗi học sinh, cạnh 4 ô skill. Hai nhóm có nhãn màu: SKILL (xanh) và GEAR (cam); tên ô gear lấy từ `GROW` / `G2` khi có. Lưu riêng ở `localStorage['ba_gear']` = {tên: [t1,t2,t3]} (0 = chưa nhập), `window.GEAR` để đọc; đi theo Lưu / Xuất file (`students[n].g`) / Nhập file / Bắt đầu lại. Chuẩn bị cho mục "Kế hoạch UE" → **"Kế hoạch Đầu tư"** (gợi ý cả UE, skill, gear; chưa viết).
- Chưa chốt: `DESIGN.md` §13 vẫn ghi popup cơ chế "luôn nền tối ở cả 2 theme", không còn khớp với popup Liquid Glass mới.

## 08/12/2026 · Kế hoạch làm tiếp: gộp màn Kế hoạch UE thành "Kế hoạch Đầu tư" (đã duyệt ý tưởng)
- **Mục tiêu:** Màn `#s-ue` hiện tại quá dài; đổi tên thành **Kế hoạch Đầu tư** *(hoặc **Phân bổ Tài nguyên**)*, gộp **UE (Eligma) + Skill + Trang bị (Gear)** vào phần `.pane` bên phải và **giữ nguyên cột `.cast` bên trái cho Oki Aoi đứng**.
- **Bố cục UI/UX đã duyệt:**
  1. Thanh tài nguyên gọn trên đầu (nhập `Eligma` & `Pyro` trên 1 hàng).
  2. 3 tab nghiêng `-12°` (chuẩn `DESIGN.md` §6): `UE (Eligma)` · `Skill` · `Trang bị (Gear)`.
  3. Hàng lọc theo tier: `SS+` · `SS` · `S` · `Tất cả` (**mặc định mở `SS+`** để gọn 1 màn, hạn chế cuộn).
  4. Mỗi học sinh 1 dòng gọn (bên phải đổi theo tab: mốc UE/Eligma, chuỗi ưu tiên `EX → SS → ES → BS`, hoặc thứ tự gear `T10`); bấm dòng mở popup học sinh (`growBody` + `ueBlock`).

## 07/12/2026 · Màn Giới thiệu + Điều khoản lần đầu (tos1, bản nháp)
- Sửa 08/12/2026 (BGM): lần chèn khối INTRO/TERMS trước đã **ghi đè mất toàn bộ khối BGM** trong `js/app.js` (nhạc nền biến mất sau commit `Giới thiệu & Điều khoản`). Đã khôi phục nguyên khối BGM từ commit trước và đặt khối INTRO/TERMS lên trước nó. Thêm cơ chế `__bgmHold`: khi màn điều khoản đang mở, nhạc vẫn `play()` ở volume 0 (để lần chạm đầu vẫn mở khóa autoplay, không bị kẹt im lặng) và tự fade-in về âm lượng đã lưu khi trượt xong. `?v=`: app.js `20261207-ue2-tos4` (ui.css giữ `-tos3`).
- Sửa 08/12/2026 (font): các chuỗi tiếng Việt trong markup `#tos` và nhãn động trong JS bị lưu thành ký tự lỗi (`?`) khi ghi file trước đó; đã viết lại toàn bộ block HTML bằng escape Unicode và sửa các chuỗi nhãn (`đã đọc hết...`, `đang vào sảnh...`, `Tick đồng ý...`) nên hiển thị đúng dấu. Slide đã căn giữa trong hộp (đo 170/170). Chính mục ghi chú này cũng từng bị lỗi font và đã được viết lại. `?v=`: ui.css `-tos3`, app.js `20261207-ue2-tos3`.
- Thêm màn `#tos` (index.html) hiện 1 lần trước khi vào sảnh: giới thiệu fan-made cho cộng đồng BA Việt Nam, lưu ý web đồng hành cùng AI nên có thể sai sót (coi là nguồn tham khảo thứ 2), bản quyền (code/tiếng Việt/UI-UX thuộc d9beee; tài nguyên game thuộc NEXON Games/Yostar), nguồn tham khảo tổng hợp (chi tiết bổ sung sau), điều khoản dạng tóm tắt.
- Cổng bắt buộc: phải cuộn hết nội dung (`#tosBody`) mới bật ô tick đồng ý; đã tick mới kéo được "Slide to unlock"; trượt đủ ngưỡng mới vào sảnh. Lưu `localStorage` key `ba_terms_v1` nên chỉ hiện 1 lần/trình duyệt. Có chặn Esc/focus rời gate; có hỗ trợ bàn phím (Enter/Space) khi đã mở khóa để không kẹt accessibility.
- CSS ở cuối `css/ui.css` (khối "INTRO / TERMS"), dùng token có sẵn (glass/`--r-*`/`--fs-*`/màu theme), có dark mode + mobile. `?v=`: ui.css `-tos1`, app.js `20261207-ue2-tos1`.
- Lưu ý: site hiện đang có `SITE LOCK` trong `index.html` (chuyển sang `locked.html` trước). Màn điều khoản sẽ thấy sau khi qua lock/mở lại site; khi preview local cần đặt `sr_unlock` hoặc tạm bỏ lock. **[Đã hết hiệu lực 09/12/2026: tính năng khoá bị bỏ hẳn, xem mục lock0 trên cùng.]**
- Chưa chốt với chủ trang: có cần nút "Xem lại điều khoản" ở `?`/Credits; khi đổi điều khoản có tăng version (`v2`) để hiện lại không; có muốn bỏ fallback bàn phím để bắt buộc chỉ trượt.

## Sửa lỗi điện thoại (04–05/12, nz2–nz5, jmap9–12, pf1–pf3, lite1)
- Chống phóng to: viewport `user-scalable=no`, `touch-action:pan-x pan-y`; `boot.js` chặn gesture Safari và thao tác 2 ngón.
- JFD iPhone: card rộng theo màn, bản đồ cao `--rbh`, chặn kéo trang khi JFD mở (trừ vùng cuộn được), popup `overscroll-behavior:contain`. Dock bỏ bóng trên điện thoại.
- JFD trượt từ trên xuống: `scrollTo` dùng `behavior:'instant'` (vì `html{scroll-behavior:smooth}`).
- Android lag: `pointer:coarse` → `*{background-attachment:scroll!important}`. **Bẫy: không dùng `background-attachment:fixed` trên điện thoại.**
- Chế độ nhẹ: màn cảm ứng, 2 mẫu cuộn liên tiếp < 45 fps → `html.lite` (tắt kính mờ, dùng kiểu dự phòng). Nhớ trong sessionStorage `ba_lite`; `?lite=1` / `?lite=0` để thử. Người dùng: "ổn".

## Tier Game8: giữ tạm (04/12)
- Điều khoản Game8 cấm sao chép. Người dùng **giữ** job tier, đang xin phép, **chốt ~11/12**.
- **Bẫy:** Dia từng tự bỏ Game8 rồi phải hoàn tác. Bỏ một nguồn dữ liệu: hỏi trước.
- `data/tier.js` chứa tier mọi em ghép được tên. Chưa ghép được: シュエリン（水着）, シュン（水着）.

## Bản quyền + Credits (04/12, `-lic1`)
- "Code và chữ tiếng Việt © 2026 d9beee"; hình / dữ liệu game thuộc NEXON / Yostar. Thẻ `#credits` ở màn Học sinh. Icon pack ghi chung là "icon cộng đồng".

## Roster cho người khác · vòng 1 (04/12, `-rst1`)
- `RBASE` (`ba_rbase` = `demo` / `empty`), popup chọn lần đầu dùng `#apop`; nút "Có hết" / "Bỏ hết" / "Bắt đầu lại"; sảnh hiện `.notice.rhint` khi roster trống; Eligma chỉ tính em có trong `OWN`.
- **Bẫy:** bản `-rst1` đầu bị mất do robocopy Documents → thư mục Dia đè cả thư mục.

## Quy tắc giao diện (01–02/12)
- Thông tin gói trong 1 màn, chi tiết để popup / "Xem nhanh" / nút ?. Icon thay chữ khi đủ nghĩa (tên ở nhãn vàng + `aria-label`).
- Khung cạnh nhau luôn cao bằng nhau (`align-items:stretch`, nút đáy `margin-top:auto`). Expander đóng mặc định. Nguồn để trong `details.qh`.

## Đủ 282 học sinh JP (04/12, `-all1`)
- `get_students.ps1` lấy danh sách SchaleDB + tải ảnh vào `_src/new/`. Thêm 66 em (`RNEW`, UE 0, mặc định "Chưa có" qua `rOwn0`), `STAT` + vị trí từ `new_stat.txt`.
- Hoshino (Armed) có 2 Id SchaleDB. `IsReleased` = [JP, Global, CN].
- **Bẫy:** `commit` Roster phải lưu `o` khi khác mặc định của chính em đó, không chỉ `o:0`.

## Học sinh trong ghi chú boss (04/12, `-chi8`, `-pos1`)
- Câu "Cách xử lý" + checklist giữ chữ, tên không bấm được (`.nostu`), một hàng chip `noteKeys` ngay dưới, nằm ngoài `.sf`.
- **Bẫy:** đừng chèn chip giữa câu (lệch đạn/giáp, đã thử chi3/chi7). `const` trùng tên hàm có sẵn (`stuRow`) = SyntaxError cả `app.js`, sảnh trắng → **tra CODEMAP trước khi đặt tên mới**.
- Popup học sinh: ô Position chỉ còn ảnh.

## Thư mục Icons chia thư mục con (04/12, `-icf1`)
- `Icons/brand/`, `badge/` (icon thay emoji của `icons.js`), `game/`, `jfd/wiki/`. Đồ thừa trong `_old/Icons/`.
- **Bẫy:** không đặt file lẻ ở gốc `Icons/`; sửa code + chạy script chuyển file phải đi cùng một lần push. Không đặt tên hàm PowerShell trùng alias (`mv`, `cp`, `rm`, `ls`…), dùng dạng `Move-Safe`. Dò file dùng bằng `icon_refs.ps1`, không tin `icon_inventory.ps1`.

## JFD (03–04/12, `-jfo1`, `-jmap1` → `-jmap8`, `-apcd1`)
- Card JFD luôn mở. Màn JFD là bản đồ đầy màn với 3 thẻ địa điểm, nút Thông tin `.go` mở `#apop`; giao diện theo ngôn ngữ của web, ảnh game chỉ lấy nội dung.
- `get_jfd_assets.ps1` tải icon từ `static.wikitide.net` (wiki trả 403 cho PowerShell); web dùng thẳng tên wiki trong `Icons/jfd/wiki/`, chỉ push file đang dùng.
- **Bẫy:** đổi `display` một màn thì ghi `.screen.on`, đừng ghi `.screen` (jmap6). Chỗ mới dùng `whenHTML` phải có người cho `.cd` chạy. Thẻ trên bản đồ kẹp vào dải đang thấy (jmap7).

## Sảnh (03/12, `-spn1`, `-rot1`, `-pA2`, `-rbh1`, `-lk*`, `-esc2`)
- Loading chờ Spine vẽ xong (`lobbyready`), còn mốc an toàn 30 giây — **đừng xoá**. Bỏ video loading.
- Chặn xoay ngang trên điện thoại bằng lớp `#rot`.
- Bố cục điện thoại A: card có mặt là dải ngang, mặt không bao giờ bị chữ che; xen kẽ trái / phải. **Bẫy:** hàng điện thoại giữ 124px (`--sc`), `grid-auto-rows` dùng `minmax`.
- `--rbh`: chỉ máy cảm ứng lấy cạnh dài, máy chuột lấy `innerHeight`.
- Esc chỉ kiểm tra `#gm.on`, `#hpop.on`, `#apop`, `details.qh[open]`. **Thêm popup mới thì thêm selector vào đây.**

## Học sinh (02–03/12, `-form1`, `-bdg1`, `-sf*`, `-sht3`)
- Hoshino (Armed) có 2 thẻ Tank / Dealer (`FORM`, `fBase`), vẫn là 1 học sinh trong roster.
- Hồ sơ: hàng ô cố định Type · Role · ATK · DEF · Position. Striker `#BB302E`, Special `#2D69F6`.
- Huy hiệu `stuBd` / `rDisc`: vai trò màu giáp (T.S màu đạn), đạn màu đạn.
- Popup học sinh chỉ một mức full, kéo xuống > 60px là đóng; tốc độ vuốt đo trên 100ms cuối.
- **Bẫy:** thẻ học sinh trên điện thoại không dùng `backdrop-filter` (hơn 200 lớp blur làm giật).

## Tier tự cập nhật từ Game8 JP (03/12, `-tier1`)
- `scripts/watch_tier.mjs` đọc cả bảng SS+ → C, ghép tên JP qua API Joe's, ghi `data/tier.js` và mở PR nhánh `tier-watch`. Dưới 5 em / hạng hoặc dưới 100 em → báo lỗi, không ghi.

## Rà soát code vòng 1–3 (02–03/12, `-aud1` → `-aud3c`)
- Dọn CSS / JS chết, cỡ chữ / bo góc / viền về token, gộp hàm trùng (`dshort`, `LS`), bỏ lưới vùng chạm.
- **Bẫy:** xoá một phần tử phải đọc hết mọi chỗ gọi trong `app.js` (lỗi 3a làm ban ngày ra Plana).

## TA/GA, FRR, popup khắc hệ (01–02/12)
- Thẻ boss gọn, icon giáp / đạn bấm mở `#apop` (`armorPop` / `ammoPop`). Dùng chung `pills`, `whenHTML`, `stOf`; một listener `.lpill` ở capture.
- Màn FRR riêng (Plana), cơ chế Chokmah / Tiphareth từ Game8 JP, thoại `NP0035_MultiFloorRaid_*`. `update_live.mjs` chưa lấy lịch FRR.
- `.avo`: danh sách chỉ avatar. **Bẫy:** đổi lề thẻ `.lc` qua `--lpy` / `--lpx`, đừng đặt `padding`. Bộ bắt click link boss phải lọc `[data-k]`.

## iOS Safari + BGM (28/11–02/12)
- `#roomBg` dùng absolute + `--rbh` + mask; nút BGM nằm trong topbar. **Bẫy:** iOS 26 cắt lớp `position:fixed` theo viewport nhỏ.
- Âm lượng iOS qua Web Audio `GainNode`, mọi chỗ đi qua `setV` / `getV`.
- **Bẫy:** tên file nhạc có dấu cách không tải được trong bản xem trước Dia.
- Thanh Safari đen ~0,5 giây khi chuyển màn: đã thử ẩn `#zdim`, bỏ blur Dock (đều FAIL), đã có `?dbg=nozoom` / `?dbg=cover`, **chưa có kết luận**.

## Thiết kế, icon, bản quyền (02–03/12)
- `DESIGN.md` là ngôn ngữ thiết kế đầy đủ. Màu đạn / giáp chung `--exp --pie --mys --son --cor`; icon SchaleDB.
- Icon tab vẽ từ `schale.png` / `schale2.png` theo theme (trắng đen); iPhone dùng `apple-touch-icon-white.png`.
- Dấu bản quyền d9beee (README, `<meta>`, `/*!`, `SR_ID`): **không bao giờ xoá**, không thêm LICENSE.
- **Bẫy:** không dùng 🌙 / ☀ để nói về theme (đã thuộc địa hình JFD). Thêm emoji mới vào chữ thì thêm vào `MAP` của `icons.js`.

## Nguồn dữ liệu game (01/12)
- Thứ tự: JP (Game8) → wiki / SchaleDB → Global. Ghi nguồn + ngày; chưa kiểm chứng thì nói rõ. Học sinh mới phải tra ngay, không tin nhãn script.

## Theme + loading (28/11)
- Theme theo ca giờ VN (06–18 Arona sáng, còn lại Plana tối); nút chỉ đổi ca hiện tại. Chart.js tải lười. Spine chỉ tải khi chạm / mở màn.

## Bài học đồng bộ file
- Trước khi sửa: đối chiếu `?v=` trong `index.html` với `main` trên GitHub; lệch thì nhờ người dùng chép repo vào.
- Không robocopy Documents → thư mục Dia cả thư mục khi Dia còn file chưa đưa về (đã mất bản sửa 04/12).

## 06/12/2026 · Nút ẩn giao diện sảnh ẩn hết HUD (hud2)
- Trước: nút "<" ở sảnh chỉ ẩn khung ô (`#home .pane`); khung thoại, loa changelog (`.rpn`) và thanh trên cùng vẫn hiện.
- Giờ `body.hud-off` ẩn thêm `#topbar`, `#dock`, `.hpop`, khung thoại sảnh (`#home .cast.lobby .dlg`) và `.rpn`; đặt `--tb:0px` để sảnh cao hết cửa sổ. Nút "<" (`.hud-tg`) vẫn còn để bật lại.
- CSS ở cuối `css/ui.css` (khối "LOBBY HUD HIDE = EVERYTHING"), `?v=` của ui.css thêm `-hud2`.
- Cách sửa mới: tệp lớn (ui.css, index.html, app.js) Dia sửa bằng bản vá trong `_patch\<đường dẫn>.patch` (### APPEND / ### REPLACE + ### WITH). `preview.ps1` áp bản vá khi xem trước, `sync_out.ps1` ghi vào repo (chạy lại không bị lặp).

## 06/12/2026 · Làm lại trang Cơ chế boss (bx1)
- Chủ trang chọn: lưới thẻ icon, bấm mới xem chữ; 15 boss TA/GA + 3 boss FRR; giữ nguyên chữ cơ chế đã viết (`BOSSES3[].sk`), chỉ gắn icon.
- **Bố cục:** thanh trên = tab `Tất cả / TA · GA / FRR` (`#bf`, BF = `all|ta|frr`, FRR = boss có `v:1`) + dải icon boss (`#bsel`) + ‹ › + nút popup "Khắc hệ", "Thẻ mở màn" và **?** (cách đọc + nguồn). Mỗi boss một `.bpage`: `.bxh` boss (ảnh, giáp / đạn bấm được, địa hình, giờ, câu phase) · `.bxm` thẻ cơ chế chia Bắt buộc / Cẩn thận / Mẹo · `.bxt` đội gợi ý dạng avatar (có = sáng, chưa có = xám viền nét đứt), thẻ mở đầu đánh số, chìa khóa thêm, nút "Diễn biến trận" và "Thiếu N em · gợi ý thay".
- Máy tính: boss + đội bên trái, thẻ bên phải, 2 cột cao bằng nhau, chỉ khung thẻ cuộn bên trong. ≤900px: boss → thẻ → đội (dải avatar cuộn ngang).
- **Popup** (dùng `#apop`): thẻ cơ chế = icon, tên EN/JP, mô tả, "Cách xử lý" + chip học sinh, ‹ › hoặc phím mũi tên qua thẻ khác; "Diễn biến trận" = khắc hệ 2 chiều + `GUIDE[].fl`; "gợi ý thay" = `altLine`; "Khắc hệ" / "Thẻ mở màn" = các thẻ cũ giữ trong `#bInfo` (ẩn) ở `index.html`. Phím ← → ngoài popup = boss trước / sau.
- **Icon skill:** bảng `BXI` trong `js/app.js`, cùng thứ tự với `b.sk` (`'X'` = `Icons/boss/<key>/SKILLICON_X.webp`, `'e:X'` = `Icons/boss/effects/X.webp`, `''` = icon boss). Ghép từ SchaleDB + Blue Archive Wiki; Tiphareth, Chokmah và vài mục khác ghép theo thứ tự nên có thể lệch, thấy sai hình thì sửa `BXI`. Icon thiếu file thì tự thay bằng icon boss.
- **Video / gif cho cơ chế:** thêm phần tử thứ 5 vào mục `sk`, ví dụ `['must','Tên','mô tả','cách xử lý','Video/boss/Hod_cc.mp4']`. `.mp4` / `.webm` = video tắt tiếng chạy lặp, `.gif` / `.webp` / `.png` = ảnh. Chỉ tải khi mở popup, thẻ có thêm dấu ▶, đóng popup thì video dừng.
- Bỏ: hàm `guide()` (cột chữ dài bên phải), bộ lọc theo giáp, danh sách nút tên boss, dòng "Theo mollulog…". Giữ tên `showBoss`, `CUR`, `BF`, `keyOf`, `visible`, `renderSel`, `step` vì các màn khác gọi (nút "Xem cơ chế" ở TA/GA, lịch).
- Bộ vá có thêm kiểu `### CUT` (2 dòng: mốc đầu, mốc cuối, chữ ASCII) + `### WITH`: thay cả đoạn giữa 2 mốc, dùng khi đoạn cần sửa có nhiều chữ tiếng Việt.
- `?v=`: ui.css thêm `-bx1`, app.js = `20261206-bx1`. Thẻ sảnh "Cơ chế boss" ghi "18 boss". Nhớ chạy lại `make_map.ps1` cho CODEMAP.
- Chỉnh sau góp ý (06/12): dải icon boss xuống hàng riêng, icon căn giữa ô (bx2–bx3). **bx4:** bỏ chia nhóm Bắt buộc / Cẩn thận / Mẹo, mọi thẻ cơ chế nằm chung một lưới (thứ tự vẫn must → warn → tip), loại nhận biết bằng chấm tròn nhỏ góc dưới phải + chú thích phía trên. Popup cơ chế (`.bxpop`) làm theo ảnh mẫu của chủ trang: thanh tiêu đề navy [ô icon | "Tên - EX Skill"], khung video lớn viền màu theo loại, dải chữ bên dưới. Loại skill (EX / Passive / Normal / Hiệu ứng) đoán từ tên icon trong `BXI` (`bxKind`). Chưa có video thì khung hiện ảnh boss mờ + "Chưa có video minh họa". app.js `?v=20261206-bx2`.
- Bộ vá: dòng mốc đầu của `### CUT` cho phép nhiều lựa chọn, cách nhau bằng ` ||| ` (lấy cái tìm thấy trước). Nhờ vậy một bản vá chạy được cả trên tệp gốc lẫn trên tệp đã có bản vá cũ. **Đừng sửa lại khối `### APPEND` đã sync:** thêm khối mới, nếu không sync sẽ chép trùng.
- **bx5 (06/12):** popup cơ chế bị dồn sang trái, mất nền mờ: dòng `.apop:has(.bxpop){width:...}` của bx4 đặt kích thước cho lớp phủ toàn màn hình (`#apop`), không phải cho khung popup. Khối CSS mới ở cuối `ui.css` trả lớp phủ về như cũ (padding 16px, điện thoại 0) và chuyển kích thước sang `.apb` (rộng tối đa 920px, nền tối, nút × màu trắng). Ghi nhớ: muốn chỉnh cỡ popup thì sửa `.apb`, đừng sửa `.apop`. ui.css `?v=` thêm `-bx5`.
- **bx6 (06/12):** dưới lưới thẻ cơ chế có thêm khối **Hồ sơ boss** (`.bxlore`): phe phái, "Nguồn gốc", "Sức mạnh" và link tới trang Blue Archive Wiki (Fandom) đã dùng làm nguồn. Dữ liệu ở bảng `BXL` trong `js/app.js` (`[phe, nguồn gốc, sức mạnh, tên trang Fandom]`, khóa = `keyOf`), chỉ ghi những gì wiki nêu (giới thiệu trong game + phân tích SPTF). Boss "Nightmare Express" đổi tên đúng thành **Nightmare Train** (悪夢急行; "Nightmare Express" là tên bài nhạc nền), khóa vẫn là `Nightmare`. ui.css `-bx6`, app.js `?v=20261206-bx3`.
- **bx7 (06/12):** nhãn vàng khi rê chuột lên avatar học sinh (`.bxa:hover::before`) không còn bị cắt "…": rộng theo chữ tới 300px, dài hơn thì xuống dòng. ui.css `-bx7`.

## 06/12/2026 · Quy tắc xưng hô (chủ trang chốt)
- Học sinh nói với Sensei: **xưng "em", gọi "thầy"**. Chỉ nhân vật thù địch hoặc không có thiện cảm với Sensei mới xưng "tôi". Giọng trang trọng, lạnh lùng thì thể hiện bằng cách chọn từ (xin, báo cáo, biên bản…), không bằng "tôi".
- Đã sửa thoại của Rin (màn TA/GA) và Aoi (Kế hoạch UE) trong `js/app.js` (`stageTalk`): trước đó hai bạn xưng "tôi" với Sensei, bị người dùng góp ý là sai vai vế. app.js `?v=20261206-bx4`.
- Các nhân vật khác (Arona, Plana, Hina, Ayumu, Sora, Momoka…) vẫn gọi "Sensei"; thoại viết mới nên theo quy tắc trên.

## 06/12/2026 · Bản 1.1
- Changelog trong game có mục **Bản 1.1 (06/12/2026)**, thêm vào đầu mảng `CLOG` trong `js/app.js` (khối "CHANGELOG"). Vì `CLOG[0].v` đổi thành `1.1`, loa ở sảnh lại hiện chấm đỏ cho mọi người cho tới khi mở xem.
- Nội dung: trang Cơ chế boss làm lại, thẻ cơ chế có icon + popup skill, đội gợi ý dạng avatar, Hồ sơ boss, Khắc hệ / Thẻ mở màn thành popup, nút "<" ẩn toàn bộ giao diện sảnh, sửa tên Nightmare Train, xưng hô Rin / Aoi.
- Chữ trong `CLOG` được chèn dưới dạng HTML: ký tự `<` phải viết `&lt;`. app.js `?v=20261206-v11`.
- **bx8 (06/12):** trên điện thoại khung ngoài của trang boss dừng giữa chừng, thẻ cơ chế / Hồ sơ boss / Đội gợi ý tràn ra ngoài. Nguyên nhân: dòng `max-height` (giới hạn trang boss vừa 1 màn hình) của bx2 nằm ngoài `@media` và đứng sau quy tắc điện thoại nên đè lên `max-height:none`. Khối mới ở cuối `ui.css` bỏ giới hạn trên ≤900px; máy tính giữ nguyên. Ghi nhớ: quy tắc chung viết sau khối điện thoại sẽ đè lên nó, cần thêm lại bản điện thoại ngay sau. ui.css `-bx8`.

## 06/12/2026 · Khoá trang (chủ trang)
- Chủ trang tạm đóng site với người chơi khác. Dòng `<script>` "SITE LOCK" ở đầu `<head>` của `index.html` chuyển mọi người sang `locked.html` (màn hình khoá + ô mật khẩu), trừ trình duyệt đã nhập đúng mật khẩu một lần (localStorage `sr_unlock`).
- Không phải bảo mật thật: code công khai, chỉ là màn hình chắn. `locked.html` có `noindex` để Google bỏ dần trang cũ.
- **Mở lại site:** xoá dòng "SITE LOCK" trong `index.html` (có thể giữ hoặc xoá `locked.html`). **Đổi mật khẩu:** thay chuỗi base64 ở cả 2 chỗ (`index.html` và `V` trong `locked.html`); trên máy, mở console gõ `btoa('matkhaumoi')` để lấy chuỗi mới.

## 06/12/2026 · Banner Global: bỏ banner đã qua (ban1)
- Trước: màn Banner hiện mọi đợt trong `BAN`, đợt đã kết thúc chỉ bị làm mờ (`.past`), nên Ibuki / Iroha (Swimsuit) vẫn nằm đó.
- Giờ `banPrune(now)` trong `js/app.js` xoá khỏi `BAN` mọi đợt có `E < now`: chạy một lần ngay sau khi gộp lịch `data/live.js` (nên ô sảnh, thanh trên, PvP "có banner Global…" cũng chỉ thấy đợt còn mở / sắp mở) và mỗi lần `renderBan()`; đợt nào hết hạn lúc đang mở trang thì mất khi đồng hồ đếm về 0. Hết sạch lịch thì hiện "Chưa có lịch banner mới".
- Dữ liệu các đợt cũ vẫn nằm trong code, không cần xoá tay. app.js `?v=20261206-ban1`.

## 06/12/2026 · Kỹ năng + gear cho học sinh banner sắp ra (ban2)
- Chủ trang nhắc: bấm vào học sinh trong lịch banner mà không thấy ưu tiên skill / gear. Đã thêm 20 em vào `G2` (trước dòng `//G2B-END`) và `SKD` (đầu bảng): Kotone, Ritsu, Kasumi (Swimsuit), Moe (Swimsuit), Kokoro, Urara, Manami, Hifumi (Racing), Azusa (Racing), Fuyu, Tsumugi, Anna, Erina, Fubuki (Swimsuit), Marina (Qipao), Kanna, Hasumi (Swimsuit), Eri, Niya, Nagusa.
- Nguồn: trang riêng từng học sinh trên Game8 JP (cập nhật 25/11/2026): sao skill, 3 ô gear, 星上げ優先度 (ghi thành lời khuyên UE), boss mạnh nhất; số skill lấy ở Lv tối đa, làm tròn như các mục cũ. Kokoro và Kotone: Game8 không ghi cost EX nên phần EX không có số cost.
- Bản nháp gốc (tiếng Anh, chưa làm tròn) ở `_patch\_ban_skill_notes.txt`, không sync lên site. app.js `?v=20261206-ban2`.

## 06/12/2026 · Kế hoạch UE theo tier, bước 1: SS+ (ue1)
- Chủ trang yêu cầu: cập nhật UE cho tier SS+ → S, mỗi em phải đối chiếu nhiều nguồn và đọc skill để biết vì sao đáng tốn Eleph / Eligma. Làm từng tier, sync xong mới làm tier tiếp.
- Bước 1 (xong): 16 em SS+ theo `data/tier.js` 04/12/2026, trong bảng `UEP` của js/app.js (ngay trước `function grow2`). Popup nâng cấp của các em này có thêm khối "UE nên lên mấy sao": mốc chốt, số Eleph / Eligma / credit còn thiếu so với UE bạn đang có, UE 2★ làm gì, tỉ lệ top 20.000 JP mang đi raid, và chỗ các nguồn lệch nhau.
- Nguồn: Game8 (trang riêng, bảng UE 4★ game8.jp/blue-archive/706922), yuzutrends.app (feed chữ `/txt/en/students/{id}.txt`: skill từ SchaleDB + tỉ lệ dùng từ Plana Stats). Chi phí: UE 2★ 120 Eleph, 3★ 180, 4★ 200 (Game8 quy ra 600 / 900 / 1000 Eligma khi mua từ đầu).
- Chỗ mình chốt khác Game8: Hanako (Swimsuit) 2★ (top JP gần như không mang đi raid), Hoshino (Swimsuit) 1★, Kei 1★ (UE 2★ chỉ tăng chỉ số bản thân hoặc HP, không làm buff mạnh hơn), Michiru (Dress) 1★.
- Bước tiếp: tier SS (22 em), rồi S. Thêm em vào `UEP` cùng định dạng. app.js `?v=20261206-ue1`, ui.css `-uep1`.
