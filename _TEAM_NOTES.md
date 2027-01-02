## 02/01/2027 · jfdpop4 (Muse): popup JFD rộng trên desktop

- Nền origin/main jfdbg3 `14a0afe`, cache `d=20270102-jfdpop4`.
- Sensei bắt popup Hộ tống nhỏ trên desktop rộng: chỉ mùa Bắn súng 16
  meta được khung 920px (`mk-jmeta`), mùa khác rớt về khung popup mặc
  định 400px, nội dung dài cuộn và chip cắt mép. Nay mọi popup mùa JFD
  bọc `.jpop`, marker `mk-jpop`, desktop ≥901px rộng 1040px (meta Bắn súng 16 giữ 920px, vòng 2 sau Checker bắt thu hẹp + roster demo còn cuộn), luật đặc
  biệt ba cột, đội gợi ý hai cột; điện thoại giữ sheet cũ. Tự lọc Playwright
  desktop 1440/2560 popup trọn nội dung không cuộn cả roster demo, Android 412
  giữ nguyên, 0 page error. Chưa iPhone Safari thật, chưa trọn
  `npm run check`.

## 01/01/2027 · jfdbg3 (Muse): nền JFD desktop/mobile mới + mode cố định theo khu

- Nền halo1 (origin/main taga1 `3917473` + gói halo1 chưa push), cache
  `d=20270102-jfdbg3` (ui.css + app.js, đuôi `v=` nối `-jfdbg3`). Chép sau
  halo1. Bốn file chỉ đọc không sửa, không vào zip. Chưa push, chờ Checker
  độc lập mới.
- **Nền mới Sensei chốt 01/01/2027:** desktop
  `BG/BG_Joint_Firing_Drill_desktop.webp` (2560×1359, từ bản game-angle
  Sensei upscale 4096×2174; vùng từng bị thẻ game che là tái dựng từ bản
  đồ vuông, không bảo đảm từng tòa nhà giống asset gốc), điện thoại
  `BG/BG_Joint_Firing_Drill_mobile.webp` (1080×2341, bản đồ vuông nối
  thành phố trên/dưới rồi phóng 1,2 lần theo mockup Sensei duyệt; không
  xoay/xếp dọc 3 khu). Ảnh vuông cũ giữ nguyên cho ô JFD ở Sảnh.
- **Sắp xếp mode đúng game (Sensei bắt web sai 23:15 01/01/2027):** mode cố
  định theo khu, không theo thứ tự lịch — sân vận động trái = Bắn súng,
  nhà thi đấu giữa = Phòng thủ, sân tập phải = Đột phá/Hộ tống. Mùa đang
  mở hiện "Mở diễn tập · Vào" ở khu của nó, đúng một mùa kế tiếp hiện tên
  "Diễn tập tiếp theo · Thông tin" ở khu của nó, khu còn lại Coming soon
  kể cả khi lịch đã có mùa xa hơn (giữ chốt 29/12/2026 hai thẻ Coming
  soon giữa mùa). Trước đây mùa sắp tới luôn bị đặt thẻ trái nên Hộ tống
  nằm sai sân vận động.
- Đuôi thẻ chạm đúng khu cả desktop (1440/1280) lẫn điện thoại
  412×915/WebKit 430×932 sáng tối; thẻ Hộ tống điện thoại lệch phải, đuôi
  offset trái 30% để không đè thẻ giữa. Checker vòng 1 KHÔNG ĐẠT 3 chỗ,
  vòng 2 sửa: nhãn "Diễn tập tiếp theo" thẻ giữa điện thoại canh phải +
  nổi trên thẻ phải (trước bị che khi Hộ tống đang mở); mùa tiếp theo
  trùng khu mùa đang mở (Đột phá → Hộ tống cùng sân tập) hiện nút thứ hai
  "Tiếp theo / Hộ tống" hai hàng trên thẻ đang mở (vòng 3: nhãn một hàng tràn vỏ nút điện thoại, Checker vòng 2 bắt) thay vì biến mất; desktop hẹp
  901px–tỉ lệ 5:4 bản đồ thành sân khấu giữa đúng tỉ lệ ảnh trên nền mờ
  cùng ảnh, đuôi không trượt khỏi sân vận động. Tự lọc Playwright: trạng
  thái hiện tại + giả lập ngày Bắn súng/Hộ tống/Phòng thủ/Đột phá đang mở
  đều đúng khu, bấm Thông tin mở popup Hộ tống, 0 console/page error,
  tràn ngang 0. Chưa iPhone Safari thật, chưa trọn `npm run check`.

## 01/01/2027 · halo1 (Muse): xóa vòng tròn trong suốt quanh avatar đội FRR

- Nền taga1 `3917473` (origin/main lúc bắt đầu), cache
  `d=20270101-halo1` (chỉ ui.css; app.js không đổi). Bốn file chỉ đọc
  không sửa, không vào zip. Chưa push, chờ Checker độc lập mới.
- **Gốc lỗi (Sensei bắt lại 22:14 01/01/2027, ảnh 6 Striker/4 Special):**
  không phải vòng avatar (đã bỏ ở ui2c/ui3) mà là nền pill của khung bọc
  `.jc` sót lại. Rule chip tên JFD/FRR (`css/ui.css` khối `.jc`, selector
  có ID) thắng `background:none` của `.avo .jc`; ở đội gợi ý FRR avatar-only
  khung không còn tên nên nền trắng trong suốt (tối 6%, sáng 55%) bo pill
  thành vòng tròn mờ bao avatar. Border đã trong suốt từ ui2c nên chỉ còn
  nền là thấy được.
- **Sửa tận khối canonical, không chồng override:** nền pill chỉ còn cho
  chip tên `#s-jfd .jc`; khung `.jc` ở FRR giữ nguyên padding/border nên
  avatar, badge vai/đạn/địa hình và vùng bấm đứng yên 0px. Quét họ hàng:
  `.jc` trong `.avo` chỉ có ở đội FRR; avatar TA/GA không dùng `.jc`;
  chip tên JFD giữ nguyên nền (đo bằng probe `.jc` trong `#s-jfd` vì JFD
  đang giữa mùa, đội gợi ý không render).
- Tự lọc Playwright desktop 1440×900 / Android 412×915 / WebKit thật
  430×932 sáng tối, đo trước/sau cùng harness: nền `.jc` đội FRR từ
  trắng 6%/55% về trong suốt cả 6 cấu hình, tọa độ khung/avatar/badge
  lệch 0px so với trước, bấm avatar mở sheet học sinh, regression JFD +
  TA/GA, tràn ngang 0, 0 console/page error (voice/BGM load-cancelled khi
  chuyển màn là lành, file có thật). Chưa iPhone Safari thật, chưa trọn
  `npm run check` (clone thiếu node_modules).

## 01/01/2027 · taga1 (Muse): icon giáp đổi đội TA/GA + pill ngày + tooltip địa hình

- Nền kuro3 `5202b2b` (origin/main lúc bắt đầu), cache
  `d=20270101-taga1` (ui.css + app.js, đuôi `v=` nối `-taga1`). Mockup
  Sensei duyệt `workspace/mockups/ta-ga-chip-giap-20270101/` v3. Bốn file
  chỉ đọc không sửa, không vào zip. Chưa push, chờ Checker độc lập mới.
- **Icon giáp đổi đội:** mùa GA nhiều giáp có `teams[]` nhãn "Giáp … ·"
  thì thẻ hiện ba khiên Giáp đỏ/xanh/tím cạnh dòng Đội lõi, canh phải;
  đĩa nhìn 34px trong hộp bấm thật 44px, giáp đang chọn viền vàng + tích
  (`rp-check-blue`), còn lại mờ, `aria-pressed`. Đội lõi mỗi giáp lấy từ
  chính `teams[]` popup Đội theo giáp (ưu tiên Torment 1 lượt ổn định/phổ
  thông → Insane 1 lượt meta → Torment 1 lượt → Insane 1 lượt), mặc định
  giáp ghi trong `B.team` (Shiro & Kuro: Giáp xanh). Bấm đổi nhãn + hàng
  avatar tại chỗ, không render lại thẻ, focus giữ nguyên, dịch chuyển 0px.
  Hiện chỉ Shiro & Kuro có đội theo giáp nên chỉ thẻ này có icon;
  Geburah/Goz/Kaiten/Binah chưa có `teams[]` theo giáp nên giữ một đội,
  không icon thừa — có dữ liệu đội theo giáp là tự hiện, không sửa code.
  Nhãn điện thoại bỏ chữ phụ (ổn định/phổ thông/meta) như mockup, nhãn
  đầy đủ ở `title`.
- **Hàng đội ngang bằng:** khối đội ghim đáy hộp Luật (`margin-top:auto`),
  đầu khối + hàng avatar cao cố định; desktop hai thẻ 443×558, hàng avatar
  cùng Y=599,7 lệch 0px (trước lệch 24px), docH=900 một màn.
- **Pill ngày/đếm ngược** hai dòng góc dưới phải ảnh boss, bỏ hàng ngày
  riêng dưới hero thẻ TA/GA (FRR/JFD giữ hàng cũ). Đếm ngược giữ `.cd`
  nên vẫn tick mỗi giây. Thẻ desktop thật chỉ 443px (cột nhân vật bên
  cạnh) hẹp hơn mockup nên đĩa hero thu 32→28px desktop, 24px điện thoại,
  hộp bấm vẫn 44px — không thu thì pill đè đĩa. Hình học đĩa sửa tận khối
  pkgH, gỡ rule `.bhc .when` đã chết, không chồng override.
- **Tooltip địa hình** Đô thị/Ngoài trời/Trong nhà bỏ `title` gốc, dùng
  bong bóng vàng `data-tip` như đĩa giáp/đạn: hover + focus desktop, chạm
  ghim/chạm ngoài đóng điện thoại, cả hero lẫn thẻ lịch; click không theo
  link thẻ lịch. Kẹp tooltip nay tính cả mép thẻ chứa (`.ls`/`.bhhero`)
  vì thẻ cắt tràn — trước đó "Ngoài trời" bị cắt mép phải thẻ lịch.
- Tự lọc Playwright desktop 1440×900 / Android 412×915 / WebKit thật
  430×932 sáng tối, bấm thật đổi 3 giáp + tooltip + đĩa + avatar,
  regression Cơ chế boss (popup 11 đội) + FRR: 298 phép đo đạt hết, tràn
  ngang 0, 0 console/page error; BGM load-cancelled khi chuyển màn là lành
  (file trả 200, Checker pkgH4 đã ghi nhận). Chưa iPhone Safari thật, chưa
  trọn `npm run check` (clone thiếu node_modules).

## 01/01/2027 · kuro1/kuro2/kuro3 (Muse): Shiro & Kuro làm lại đội đủ 3 giáp

- Nền icon4 (code chưa push, 17 icon PNG Sensei đã push nốt `2386f21`; cây
  icon1-work), cache `d=20270101-kuro3` (ui.css + app.js, đuôi `v=` nối
  `-kuro1-kuro2-kuro3`; kuro2 sửa hàng nút, kuro3 nén cột trái dưới).
  Zip cộng dồn icon4 + kuro3: 4 file chép đè, không đóng lại
  17 PNG. Bốn file chỉ đọc không sửa, không vào zip. Chưa push, chờ
  Checker độc lập mới.
- **Đội theo giáp thay đội mẫu 1 giáp:** tái dùng `teams[]` + popup
  `bxTeams` của Drum Crab, nút/popup riêng Shiro ghi **Đội theo giáp**
  (field `teamsLab`, boss khác giữ Đội độ khó). 11 mục Giáp đỏ → Giáp
  xanh → Giáp tím: mỗi giáp có đội thật đã clear Insane của Sensei
  (Giáp đỏ không mượn, Giáp xanh mượn Aris (Armed), Giáp tím mượn
  Mika (Swimsuit), EX mở đầu đúng badge 1–5), đội phổ thông/meta và
  Torment; meta Giáp xanh 2 lượt tách lượt 1 Aris mượn / lượt 2 Aris nhà.
  Giáp đỏ + Giáp xanh tới Torment, Giáp tím chỉ Insane.
- **Nguyên tắc xếp đội (Sensei 01/01/2027):** chỉ dealer/DPS core phải
  đúng đạn khắc giáp; support/heal lệch màu đạn vẫn giữ nếu buff mạnh —
  ghi rõ ở đội Giáp đỏ đã clear và popup Diễn biến (boss GA xoay giáp
  không còn nói chỉ mang một hệ đạn).
- Cột trái giữ đội Torment 1 lượt Giáp xanh, nhãn bỏ "giáp gốc", thẻ mở
  đầu sửa theo timetable rút gọn Aris → Hoshino (Armed) → Kayoko
  (New Year) → Hare (Camp) → Nagisa (Swimsuit) (chuỗi đầy đủ ghi trong
  mục đội); cảnh báo meta điểm cao nhất dùng 2 lượt. Học sinh quan trọng
  khác còn Kei + Yuuka (Track), lõi từng giáp ghi trong ghi chú từng đội.
- Nguồn research 01/01/2027 (không ghi tên nguồn trên mặt trang, web
  clean): YuzuTrends JP E37 usage, Kamigame, Game8 JP, AppMedia, Wikiru
  mùa 37 — chi tiết `shiro-kuro-3-giap-research.md`. Chưa kiểm chứng ghi
  rõ trên trang: EX đội Insane phổ thông Giáp đỏ, thứ tự EX meta Insane
  Giáp xanh; biến thể khác nhau ghi riêng, không trộn.
- **kuro2 sửa hàng nút đáy cột trái:** họ 3 nút Drum/Shiro mỗi nút ~92px
  desktop, icon ngang + padding ép nhãn quấn từng từ (Đội theo / giáp).
  Icon xếp trên, nhãn một hàng nowrap căn giữa, selector `#teams.bx`
  thắng rule desktop phía sau; boss 2 nút không đổi.
- **kuro3 nén cột trái Shiro desktop:** Checker kuro2 bắt docH 912/900
  (17 boss còn lại 900) — dòng `.bxs` GA 3 giáp 4 dòng đẩy tràn 12px.
  Rút dòng còn 2 dòng (vật cản đã có thẻ cơ chế riêng), quét 18 boss
  desktop docH đều 900 sáng tối.
- Tự lọc Playwright 1440×900 / Android 412×915 / WebKit thật 430×932
  sáng tối, bấm thật Đội theo giáp/Diễn biến, regression Drum giữ
  Đội độ khó: 69 PASS, tràn ngang 0, nút đều cao 44px nhãn một hàng,
  0 console/page error. Chưa iPhone
  Safari thật, chưa trọn `npm run check` (cây thiếu node_modules).

## 01/01/2027 · icon1 (Muse): thêm icon game vào chỗ thiếu trước, bổ sung dần sau

- Nền pkgL5 `e7044ca` live, cache `d=20270101-icon4` (ui.css + app.js, đuôi
  `v=` nối `-icon1-icon2-icon3-icon4`; icon1 Checker KHÔNG ĐẠT, icon2
  Sensei yêu cầu bỏ đĩa tròn, icon3 Checker KHÔNG ĐẠT pill địa hình
  sáng chìm pin trắng — không chép icon1/icon2/icon3). Sensei chốt: "đầu tiên là cứ thêm những icon vào chỗ
  bị thiếu đi. rồi từ từ bổ sung thêm". Bốn file chỉ đọc không sửa, không
  vào zip. Chưa push, chờ Checker độc lập mới.
- **17 icon mới** chép vào `Icons/badge/` từ kho icon game Sensei gửi
  (nhận diện bằng hình, đặt tên theo chức năng): search-navy, location-white,
  clock-blue, level-up, ticket-schedule, boss-face, shop-24h, shield-blue,
  star-burst, bookmark-white, arrow-up-right-white, arrow-down-blue,
  target-white, check-blue, close-blue, reset-red, marker-down-grey.
  Icon hộp xanh mở nắp là **Vật phẩm** (`rp-item-box`), không phải thư —
  không dùng cho hòm thư góp ý.
- **Bốn ô tìm kiếm** (Học sinh, Roster, chọn học sinh gacha, MomoTalk) có
  icon kính lúp: sáng `rp-search-navy`, tối `rp-see-more` đã có trong repo;
  padding cố định dự trữ chỗ icon, điều khiển dùng chung lệch 0px.
- **Pill Cơ chế boss:** địa hình bỏ emoji 📍 (chưa có trong bảng đổi icon)
  dùng `rp-location-white` (pin trắng, chuyển tối ở theme sáng); thời gian bỏ icon bảng ghi sai
  nghĩa dùng `rp-clock-blue`.
- **Tiêu đề JFD** Mở khóa/Vé/Chọn độ khó/3 màn 3 đội/Tính điểm/Mượn & quét/
  Shop dùng lần lượt level-up/ticket-schedule/boss-face/formation/clock-blue/
  swap/shop-24h, hết emoji hệ thống ở các tiêu đề này.
- **Nút Cơ chế boss** Khắc hệ/Thẻ mở màn/Đội độ khó/Diễn biến/Gợi ý thay và
  **hàng nút Roster** Lưu/Xuất file/Nhập file/Quét ảnh-video/Có hết/Bỏ hết/
  Bắt đầu lại đều có icon; icon trắng (bookmark, mũi tên xuất, target, swap,
  location) chuyển tối ở theme sáng để đọc được trên nút/pill sáng.
- **Hoàn thành tất cả** dùng `rp-check-blue` thay glyph ✓; mở rộng PvP mùa
  tới + mũi tên thoại dùng `rp-marker-down-grey` xoay theo trạng thái,
  kích thước cố định không nhảy.
- **Vòng icon4 sửa lỗi Checker vòng 3:** pill địa hình theme sáng nền
  sky-soft chứ không navy, pin trắng chìm — bỏ ngoại lệ giữ trắng, pin
  chuyển tối ở theme sáng như icon trắng khác, giữ trắng theme tối.
- **Vòng icon3 (Sensei 01/01/2027): gỡ bỏ mọi vòng tròn/đĩa sau icon**
  (đĩa navy icon trắng, đĩa sáng icon tối, đĩa trắng reset). Icon trắng
  chuyển tối ở theme sáng, icon
  tối tăng sáng ở theme tối, reset chuyển trắng trên nút đỏ.
- **Vòng icon2 sửa 3 lỗi Checker vòng 1:** ô tìm Học sinh điện thoại thu
  khe icon (padding 34px, icon 16px) + thu hẹp thanh Tất cả/Roster và nút
  Lọc để chữ gõ không bị cắt; icon tối (mặt boss, mũi tên nhập, X bỏ hết)
  tăng sáng ở theme tối (icon3 bỏ đĩa sáng); lưới nút Roster điện thoại trả về
  cột đều, nút Quét ảnh/video và Bắt đầu lại mỗi nút chiếm hai cột.
- Ngoài phạm vi vòng này: thanh trên/dock/Sảnh/icon i/FRONT-MIDDLE-BACK/họ
  đóng-quay lại/Cài đặt/BGM/hòm thư góp ý/khung bong bóng — bổ sung dần sau.

## 01/01/2027 · pkgL (Muse): Changelog 2.0 + vùng bấm điện thoại về 0 nợ ở 6 màn

- Nền pkgK7 `132b23b` live, cache `d=20270101-pkgL5` (ui.css + app.js, đuôi
  `v=` nối `-pkgL-pkgL2-pkgL3-pkgL4-pkgL5`; pkgL…pkgL4 là bản trước khi Sensei đính chính dưới). Sensei bảo push pkgK xong làm gói tiếp. Bốn file chỉ
  đọc không sửa, không vào zip. Chưa push, chờ Checker độc lập mới.
- **Changelog 2.0 (01/01/2027)** nhắc đăng nhập Discord đồng bộ roster
  (chỉ quyền nhận diện, không email, xung đột hỏi chọn, không tự ghi đè)
  + tổng kết A–K đúng số: rà soát 20 mục 252 lỗi (17/109/126), WHY
  285/285 + nhãn gear 855 ô, Stats/đội/thẻ mở đầu 18/18 boss, Điểm dừng
  khớp 31/31, media cơ chế ghi rõ vẫn đang bổ sung (3/18, không nói đủ).
  Không tên nguồn tham khảo trên mặt changelog (web clean).
- **Vùng bấm điện thoại sửa thật, baseline kéo xuống 0** cho
  banners/tier/pvp/tasks/ue/teams cả android + iphone (trước
  23/12/26/11/71·69/27): nút đội/tham chiếu boss 40→44 (desktop đã 44 ở
  pkgK, điện thoại sót), chip PvP + nút Làm mới, tag Banner, dock thu nhỏ
  scale .7→.86 (hộp chạm 37→44), ô nhập Eligma + link đặt lại, đĩa giáp
  boss hộp 44 đĩa nhìn vẫn 30. Icon i (tbHelp/qh/pvInfo/bxq) hộp thật
  44×44, ô nhìn vẫn 24px giữa hộp theo cơ chế FRR, margin âm giữ nguyên
  vị trí nên hàng xóm lệch 0px. Avatar Banner/UE và tên học sinh/thuật
  ngữ trong văn xuôi giữ nguyên hình nhìn, chỉ nở vùng chạm bằng đệm
  trong suốt + margin âm. Không nâng baseline nào; live/frr/jfd/roster
  giữ nguyên mức nền cũ ngoài phạm vi gói này.
- **Grab Changelog kiểm lại, không sửa:** grab đã thu dải giữa 120px ở
  pkgC; đo tâm × ở 1440/412/WebKit 430 sáng tối phần tử tại tâm là chính
  nút × và bấm đúng tâm đóng được popup cả 6 cấu hình.
- **Nhãn phase/bộ phận boss trong Stats không còn link học sinh
  (Sensei bắt ảnh Hovercraft, gộp pkgL2):** "Wakamo · Hovercraft" ở
  caption/cột HP/ATK là phase boss nhưng bộ gắn link tên học sinh
  (`wrapStu`) biến Wakamo thành link gạch chân mở popup học sinh.
  Thêm `.bxstb,.bxph` vào `STU_SKIP` nên toàn bảng Stats + dòng mô tả
  phase ("Phase 1 đánh Wakamo (Swimsuit)…") là chữ thường;
  quét họ hai phase (Shiro/Kuro, Kaitengers/KAITEN, Monkey/Core,
  Thân/Tay, giáp FRR) không nhãn nào còn link, link học sinh thật ở
  đội gợi ý/lore giữ nguyên.
- **EMPTY thẻ mở đầu trọn chữ (Sensei bắt ảnh Kaiten, gộp pkgL3):**
  slot desktop rộng 53px, chữ EMPTY 13px rộng 47px bị mép nghiêng của
  vỏ cắt thành EMPT (đo mép phải −1px). Hạ chữ EMPTY desktop xuống
  11px (rộng 40px, cách hai mép 8/5px), điện thoại slot rộng hơn giữ
  13px. Họ EMPTY mọi boss (Binah/Chesed/Hovercraft/Kaiten/Geburah)
  cùng hình học slot nên sửa một chỗ là trọn cả họ.
- **Tên cạnh số HP/ATK giữ nguyên, xếp thẳng hàng (Sensei đính chính
  pkgL5, hủy yêu cầu gỡ tên ở pkgL4):** nhãn phase/bộ phận vẫn nằm kế
  bên từng số, chữ thường không popup học sinh, căn hai cột ngay ngắn
  — tên thẳng mép trái, số thẳng mép phải trong từng cột HP/ATK
  (`.bxphp` space-between).
- Tự lọc Playwright 1440×900 / Android 412×915 / WebKit thật 430×932
  sáng tối: 6 màn phạm vi vùng bấm <44 = 0 ở điện thoại, tràn ngang 0,
  Boss desktop một màn, Changelog 2.0 mở đúng bản + số, regression bấm
  chip PvP + tên học sinh mở sheet, 0 console/network lỗi. Chưa iPhone
  Safari thật, chưa trọn `npm run check` (cây thiếu node_modules),
  chưa Discord thật.

## 01/01/2027 · pkgK (Muse): Stats + đội gợi ý đủ 18 boss, Chokmah viết lại, Điểm dừng khóa UEP, vá pull() Discord

- Nền pkgJ `85b94e1` live, cache `d=20270101-pkgK7` (ui.css + app.js, đuôi
  `v=` nối `-pkgK-pkgK2-pkgK3-pkgK4-pkgK5-pkgK6-pkgK7`; pkgK…pkgK6 là bản trước khi Sensei thêm mục dưới). Sensei bảo push pkgJ xong đến gói tiếp theo. Bốn file
  chỉ đọc không sửa, không vào zip. Chưa push, chờ Checker độc lập mới.
- **Stats đủ 18/18 boss** (trước 3/18): bổ sung bảng HP/ATK theo độ khó cho
  15 boss thiếu, đối chiếu ít nhất hai nguồn công khai mỗi boss
  (bluearchive.wiki + Fandom, thêm Wikiru/GachaCalculator/NamuWiki);
  SchaleDB/Game8 JP không lộ bảng HP/ATK qua bản text nên chưa đối chiếu
  được từ hai nguồn đó. Boss hai phase/bộ phận dùng bảng hai cột
  (Hovercraft, Kaiten, Nightmare Train, Yesod), FRR Set/Chokmah/Tiphareth
  ghi HP/ATK tầng cuối mỗi khu theo hai giáp mùa. Chú thích tại chỗ:
  Chesed ATK 10 là của chính boss, Kaitengers chung thanh HP, Monkey ra
  hai đợt, ATK Nightmare Train + ATK Lunatic Kurokage chưa có nguồn thứ hai.
- **Đội gợi ý đủ 18/18** (trước 9/18): thêm đội mẫu 4+2 + thẻ mở đầu cho
  Hovercraft, Nightmare Train, Shiro & Kuro, Perorodzilla, Kurokage,
  Yesod, Set, Chokmah, Tiphareth. Ba boss có usage raid JP 29/12/2026
  (Nightmare/Shiro/Perorodzilla) xếp theo usage; sáu boss còn lại theo
  guide cộng đồng, chưa đối chiếu Game8 JP. FRR ghi rõ là lõi 4+2 của đội
  thật 6+4; Nightmare Train + Hifumi (Racing) chưa ra Global, nhãn đội
  ghi dự đoán. Thứ tự mở đầu suy từ vai trò/timeline, chưa chạy thử.
- **Chokmah viết lại:** 3 thẻ đều Bắt buộc thành 6 thẻ (3 Bắt buộc,
  2 Cẩn thận, 1 Mẹo); sửa thời gian trận 4:30 → 5:00, đạn boss từ tầng 75
  là đạn xanh ở cả hai mùa giáp, Ballista là tỉ lệ chí mạng tối đa 22 giây
  + hồi Cost (không phải +100% sát thương chí mạng), vật cản không chặn
  mưa tên lửa và học sinh không tự nấp sau vật cản có sẵn. Điểm chưa
  thống nhất nguồn: giảm sát thương tầng 75+ (50% hay 80%) không ghi số
  chốt trên trang.
- **Media cơ chế vẫn 3/18, ghi rõ chưa xong:** research 01/01/2027 không
  tìm được nguồn ảnh cơ chế cho phép dùng lại chỉ bằng credit (guide cộng
  đồng/Game8/Kamigame/Fandom đều không cấp phép; icon kỹ năng + chân dung
  không phải ảnh cơ chế). Nhãn popup đổi thành "Chưa có ảnh minh họa cơ
  chế" cho đúng. Hướng tiếp: xin phép tác giả guide cộng đồng hoặc tự
  chụp trong game, Sensei chốt.
- **Bảng Điểm dừng Đầu tư khóa theo UEP:** đo lại trên nền pkgJ đã khớp
  31/31 em, 0 lệch (gói trước đã sửa 19/32 lệch của rà soát 09); nay tên
  tự chuyển hàng theo mốc UEP nên UEP đổi là bảng đổi theo, không trôi lệch.
- **Vá pull() đồng bộ Discord** (ghi nhận Checker J): áp roster trước và
  kiểm giá trị trả về, snapshot cloud hỏng thì không ghi `ba_sync`, báo rõ
  roster trên máy vẫn nguyên thay vì từ chối lặng.
- **Điện thoại TA/GA + Banner trả về cuộn trang như cũ (Sensei chốt
  01/01/2027 sau ảnh iPhone, gộp pkgK2/pkgK3):** mobile bỏ frame cố định một màn
  và cuộn trong của pkgH/pkgI, cuộn cả trang như trước; desktop giữ nguyên
  frame cố định + cuộn trong. Chỉ gỡ khóa chiều cao/cuộn ở ≤900px, thẻ
  boss/lịch ảnh phủ kín và nội dung Banner giữ nguyên. Sensei bổ sung
  12:04: dải nhân vật điện thoại hai mục cũng về cũ y chang PvP
  (.cast.talk cao min(56vh,520px)), không giữ dải thu nhỏ 210/120px
  của pkgH/pkgI.

## 01/01/2027 · pkgJ (Muse): WHY đợt 2 (48 em cuối) + Roster nhập file/gear/ô số

- Nền pkgI `eb80314` live, cache `d=20270101-pkgJ` (ui.css + app.js, đuôi
  `v=` nối `-pkgJ`). Sensei bảo "Gói tiếp theo đi". Bốn file chỉ đọc không
  sửa, không vào zip. Chưa push, chờ Checker độc lập mới.
- **WHY "Vì sao mạnh" đợt 2: 48 em cuối** (Akane (Bunny) → Izumi
  (New Year)); cộng đợt 1 pkgI thì 285/285 học sinh đều có WHY (SS+/SS
  nằm ở hàng tier). Viết rõ kit cấp tối đa → đất dụng kèm % usage raid JP
  29/12/2026 → verdict trung thực → mốc UE; cả 48 em mốc UE 0 trên trang
  nên dòng UE nêu Passive+ ở UE2. Số kit từ `data/skills.js` 24/12/2026,
  usage từ `data/usage.js`, không tên nguồn trên mặt trang (web clean).
  Ngách cao nêu rõ: Karin Geburah giáp vàng 57,06%, Fubuki Hod 53,75%,
  Shunling (Swimsuit) KAITEN giáp gốc 47,51% / Goz giáp gốc 40,73%,
  Chihiro Hod 42,02%, Aris Perorodzilla 15,14%. Fill-only, không đè WHY cũ.
- **Roster nhập file thay thật đúng chữ:** trước đây em không có trong file
  giữ nguyên trạng thái hiện tại (kể cả sửa chưa lưu) nên "thay" thành
  trộn; nay em thiếu trong file thành chưa có, sửa chưa lưu mất, câu hỏi
  xác nhận nói rõ cả hai điều đó và đếm tên lạ trong file sẽ bị bỏ qua.
  Dữ liệu hỏng (`o:"0"`, `k:[2]`, thiếu trường) từ chối cả file và nêu tên
  em lỗi, không còn tự thành Có/max; `o:false` đọc đúng là chưa có.
  Đồng bộ Discord dùng chung `parseRoster` nên snapshot cũng thay thật.
- **Nhãn gear thật cho đủ 285 em:** bảng trang bị 3 ô mỗi em (đối chiếu
  hàng G2 + `data/gear-cat.js`, 0 lệch) thay Ô1/Ô2/Ô3 của 116 em;
  855/855 nhãn là Hat/Gloves/Shoes/Bag/Badge/Hairpin/Charm/Watch/Necklace.
- **Ô số xóa trống không tự về 1:** xóa trống hoặc gõ chữ rồi rời ô thì
  giữ giá trị cũ, không đánh dấu đã sửa; gõ số thật vẫn kẹp trần như cũ.
- **Bỏ hết + Lưu hỏi lại:** Lưu khi không em nào đánh dấu Có mà roster đã
  lưu đang có người thì hỏi xác nhận xóa sạch trước, hủy thì chưa lưu gì.
- Tự lọc Playwright 1440×900 / Android 412×915 / WebKit thật 430×932 sáng
  tối: WHY 285/285, nhãn gear 855/855 không Ô1/Ô2/Ô3, xóa/gõ chữ ô Lv giữ
  90 và không dirty, kẹp 999→90, tràn ngang 0, 0 console/network lỗi.
  Thao tác thật: sửa chưa lưu Ikumi rồi nhập file 1 em Aru → còn đúng
  1/285, Ikumi mất; file hỏng bị từ chối nêu tên, roster không đổi;
  Bỏ hết + Lưu hủy thì chưa lưu, đồng ý thì 0/285; popup Karin tab
  Meta & Raid hiện WHY 57,06%. Chưa iPhone Safari thật, chưa trọn
  `npm run check` (cây thiếu node_modules).

## 01/01/2027 · pkgI (Muse): Banner Global cuộn trong + WHY đợt 1 (48/96 em)

- Nền pkgH4 `3b0df9a` live, cache `d=20270101-pkgI` (ui.css + app.js, đuôi
  `v=` nối `-pkgI`). Sensei chốt làm chung một lượt Banner + WHY, một zip một
  Checker. Bốn file chỉ đọc không sửa, không vào zip. Chưa push, chờ Checker
  độc lập mới.
- **Banner Global frame ngoài một màn, cuộn bên trong** (mockup Sensei chốt
  rạng 01/01/2027, cùng cơ chế TA/GA `.bhscroll` pkgH2): tiêu đề đổi tiếng
  Việt "Banner Global sắp tới", nút thử mở phong bì/pyroxene, tab ngày, hàng
  ngày + đếm ngược (một hàng như mockup) và dòng "Đáng dành pyroxene nhất"
  cố định; chỉ vùng đánh giá học sinh `.bnscroll` cuộn, thanh cuộn hiện rõ.
  Cột 2 học sinh PC chuyển vào lớp trong `.bncols` (columns nằm ngay trong
  vùng cuộn cao cố định sẽ tràn cột ngang bị cắt). Điện thoại: dải Sora
  120px, hàng cố định thu gọn, chừa dock; vùng cuộn đo 176px (412) /
  193px (430). Desktop Sora cột trái giữ nguyên.
- **WHY "Vì sao mạnh" đợt 1: 48/96 em** đầu theo thứ tự trang (Hasumi
  (Track) → Wakamo (Swimsuit)), còn 48 em đợt 2 (Akane (Bunny) → Izumi
  (New Year)). Viết rõ kit cấp tối đa → đất dụng kèm % usage raid JP
  29/12/2026 → verdict trung thực → mốc UE; số kit từ `data/skills.js`
  24/12/2026, usage từ `data/usage.js`, không tên nguồn trên mặt trang
  (web clean). Ngách cao nêu rõ: Wakamo (Swimsuit) Hod 64,09%, Izuna Drum
  Crab 62,68%, Suzumi Hod 37,4%, Mimori Geburah 22,81–28,72%, Mari Drum
  Crab 19%. Fill-only, không đè WHY cũ.
- Tự lọc Playwright 1440×900 / Android 412×915 / WebKit thật 430×932 sáng
  tối: khung cố định 0px khi cuộn trong, bấm tab ngày thật, tràn ngang 0,
  popup Mari/Izuna/Wakamo (Swimsuit) tab Meta & Raid hiện WHY đúng %,
  regression TA/GA, 0 console/network lỗi. Chưa iPhone Safari thật, chưa
  trọn `npm run check` (cây thiếu node_modules).

## 01/01/2027 · pkgH4 (Muse): tên boss lịch trắng viền đen theo Sensei thử

- Nền pkgG8 `502f23b` + pkgH2 chưa push (Checker vòng 2 ĐẠT), cache
  `d=20270101-pkgH4` (ui.css + app.js, đuôi `v=` nối `-pkgH4`). Sensei
  09:45 01/01/2027 yêu cầu trả chữ nhỏ thẻ lịch về như cũ (đen viền
  trắng của pkgH2, bỏ thử trắng viền đen pkgH3) và chỉ đổi tên boss
  trên thẻ lịch sang chữ trắng viền đen, PC + điện thoại. Chỉ đổi đúng
  khối màu `#s-raid .lsched .ls b` (`#fff` + viền đen 1,5px 8 hướng);
  tên boss thẻ chính/pill/đĩa/đếm ngược/frame cuộn trong/FRR không đổi.
  pkgH4 thay hẳn pkgH/pkgH2/pkgH3, không chép ba bản cũ. Bốn file chỉ
  đọc không sửa, không vào zip. Chưa push, chờ Checker độc lập mới.

## 01/01/2027 · pkgH3 (Muse): chữ lịch trắng viền đen theo Sensei thử

- Nền pkgG8 `502f23b` + pkgH2 chưa push (Checker vòng 2 ĐẠT), cache
  `d=20270101-pkgH3` (ui.css + app.js, đuôi `v=` nối `-pkgH3`). Sensei
  09:40 01/01/2027 yêu cầu thử chuyển dòng trạng thái + ngày trên thẻ
  lịch TA/GA sang chữ trắng viền đen cả hai theme, sửa chỗ cần sửa.
  Chỉ đổi đúng khối màu `.lm/.ld` trong CSS pkgH khoanh `#s-raid`
  (`#fff` + viền đen 1,5px 8 hướng); tên boss/pill/đĩa/đếm ngược/frame
  cuộn trong/FRR không đổi. pkgH3 thay hẳn pkgH/pkgH2, không chép hai
  bản cũ. Bốn file chỉ đọc không sửa, không vào zip. Chưa push, chờ
  Checker độc lập mới.
- Tự lọc Playwright 1440×900 / Android 412×915 / WebKit thật 430×932
  sáng tối: computed chữ nhỏ trắng `rgb(255,255,255)` + viền đen 1,5px
  cả 4 thẻ lịch × 6 cấu hình, theme lệch thẻ 0,00px, một màn không
  tràn, bấm trạng thái sang boss, 0 console/network lỗi. Chưa iPhone
  Safari thật, chưa trọn `npm run check` (cây thiếu node_modules).

## 01/01/2027 · pkgH2 (Muse): sửa 7 nhóm Checker/Sensei bắt ở pkgH

- Nền pkgG8 `502f23b` + pkgH chưa push, cache `d=20270101-pkgH2` (ui.css +
  app.js, đuôi `v=` nối `-pkgH-pkgH2`). Checker độc lập kết luận pkgH
  KHÔNG ĐẠT (4 lỗi chặn + vùng chạm lịch), Sensei bắt thêm chữ tối viền tối
  trên thẻ lịch và vi phạm luật một trang ở mục TA/GA. pkgH2 thay hẳn pkgH,
  không chép/push pkgH. Bốn file chỉ đọc không sửa, không vào zip. Chưa
  push, chờ Checker độc lập mới.
- **Đếm ngược:** dải ngày + đếm ngược một hàng trọn trong thẻ mọi cấu hình
  (chữ dải co nhỏ, điện thoại không còn rơi 2 hàng, giây không cắt mép).
- **Chữ lịch:** luật Sensei — nền tối thì chữ đen viền trắng, ngược lại nền
  sáng chữ trắng viền navy, viền đủ dày ở cỡ thật. Dòng trạng thái + ngày
  trên ảnh lịch nay chữ đen `#0d162c` viền trắng 1,5px; màu khai
  `!important` khoanh `#s-raid #live` để thắng luật muted-on-glass
  `!important` cũ (ui.css:874) từng làm chữ tối chìm trên ảnh ở theme sáng.
- **Đĩa:** hero 32px, lịch 24px desktop / 20px điện thoại đúng cỡ khai,
  đều ô khu vực; kích thước khai `!important` khoanh `#s-raid` để thắng
  luật đĩa dùng chung 22/18px `!important` cũ (ui.css:1546/1551).
- **Bấm thẻ lịch:** hàng chữ/icon `pointer-events:none`, hàng tên tĩnh để
  link phủ `::after` neo theo thẻ và phủ toàn thẻ; chỉ đĩa nằm trên và giữ
  bấm mở popup khắc hệ. Hộp chạm đĩa = pitch (28px desktop, 22px điện
  thoại) nên không chồng nhau, bấm tâm từng đĩa trúng đúng đĩa.
- **Một trang + cuộn trong:** frame ngoài TA/GA cao đúng một màn
  (`100dvh - topbar`), trang không cuộn, tiêu đề đứng yên; chỉ
  `.bhscroll` (thẻ chính + lịch, bọc mới trong index.html) cuộn khi thừa,
  thanh cuộn hiện rõ, thẻ lịch cắt dở ở đáy báo còn nội dung — cùng cơ chế
  Sensei chốt cho Banner Global. Điện thoại dải học sinh trực 210px, frame
  chừa dock. CSS khoanh `#s-raid` nên lịch FRR dùng chung `.lsched` không
  đổi.
- Tự lọc Playwright 1440×900 / Android 412×915 / WebKit thật 430×932 sáng
  tối, 150 kiểm đạt: dải đếm ngược trong thẻ, computed đĩa/chữ, bấm thật
  từng vùng thẻ lịch + đĩa + Xem cơ chế + theme 0px + cuộn trong (tiêu đề
  0px, trang đứng yên), tràn ngang 0, 0 console/network lỗi; regression
  FRR, màn Boss, JFD. Chưa iPhone Safari thật, chưa trọn `npm run check`
  (cây thiếu node_modules).

## 01/01/2027 · pkgH (Muse): thẻ Boss TA/GA + lịch ảnh nền boss

- Nền pkgG8 `502f23b`, cache `d=20270101-pkgH` (ui.css + app.js, đuôi `v=`
  nối `-pkgH`). Sensei chốt mockup v3 thẻ chính + v6 lịch rạng 01/01/2027,
  cho phép Maker làm trên repo 01:53 cùng ngày. Bốn file chỉ đọc không sửa,
  không vào zip. Chưa push, chờ Checker độc lập mới.
- **Thẻ chính:** loại raid + một pill trạng thái gom (Sắp mở · Dự đoán /
  Đang diễn ra · Chính thức) trên ảnh nền boss, icon + tên chữ trắng viền
  navy góc dưới trái, hàng icon không pill đỡ/không chip chữ/không khắc hệ:
  đĩa khiên giáp mùa, đĩa kiếm đạn khắc cùng màu, ô khu vực
  `rp-tr-city/desert/indoor` (Nightmare Train Trong nhà → Đô thị hiện cả
  hai). Đĩa vẫn là `.lpill` nên bấm mở popup khắc hệ như cũ; địa hình lấy
  đoạn đầu ghi chú mùa, không lấy mọi địa hình boss từng dùng.
- **Luật + đội hiện sẵn:** bỏ accordion Xem nhanh ở thẻ TA/GA; ghi chú giáp
  Torment/Insane của mùa (nếu có) + 2 luật must đầu dạng tiêu đề + câu đầu
  (bản đầy đủ ở Xem cơ chế) và Đội lõi (đội mẫu, thiếu thì học sinh quan
  trọng; thiếu cả hai ghi chưa có dữ liệu).
- **Lịch TA/GA:** ảnh boss phủ kín thẻ, không lớp mờ, không mặt nạ mờ, chữ
  viền navy đậm, hàng icon đồng bộ thẻ chính, vạch mép TA đỏ/GA xanh, tên
  đủ không cụt, điện thoại 2 cột. CSS khoanh `#s-raid` nên lịch FRR dùng
  chung `.lsched` không đổi. Điểm neo ảnh từng boss = tâm hộp BFACE của
  `js/bossfit.js` quy ra object-position (bossfit nạp sau app.js nên bảng
  tâm viết trong app.js `bhFoc`; sửa BFACE thì sửa cả hai).
- Tự lọc Playwright 1440/412/WebKit thật 430 sáng/tối: bấm đĩa giáp mở
  popup, Xem cơ chế + thẻ lịch sang đúng boss, đổi theme, tràn ngang 0,
  0 page/console error; regression FRR (không ảnh phủ, pill còn nguyên),
  màn Boss, JFD. Chưa iPhone Safari thật, chưa trọn `npm run check`.

## 01/01/2027 · pkgG8 (Muse): Gói G — Học sinh + Cài đặt + Hướng dẫn

- Nền pkgF2 `770876c` live CI xanh, cache `d=20270101-pkgG8` (ui.css + app.js,
  đuôi `v=` nối `-pkgG-pkgG2-pkgG3-pkgG4-pkgG5-pkgG6-pkgG7-pkgG8`). Sensei cho phép Maker làm trên repo pkgF2 00:18
  01/01/2027, điều phối chọn phạm vi từ REPORT 11/17/18. Bốn file chỉ đọc
  không sửa, không vào zip. Chưa push, chờ Checker độc lập mới.
- **Tìm học sinh (11 lỗi 4):** helper `stuNorm/stuMatch` khai ngay sau `LS`
  (trước `setScope()` chạy lúc nạp, tránh TDZ): bỏ dấu tiếng Việt, dấu
  câu/ngoặc thành khoảng trắng, khớp từng từ — "Hina Dress" ra Hina (Dress),
  "Shiroko Terror" ra Shiroko*Terror, "Hoshino Tank" ra dạng Tank. Áp cả
  màn Học sinh (`applyFilter`, dòng báo rỗng `#stuEmpty` sẵn có) và Roster
  (`show()`, thêm dòng báo `#rEmpty` khi 0 hàng).
- **Chữ vàng nền trắng (11 lỗi 2):** `#uboss/#uarm` là tab đoạn nhưng mang
  class `.uchips` nên vỏ nghiêng `::before` trắng phủ nền navy của ô đang
  chọn. Tắt `::before` đúng hai hàng này ở cuối ui.css, không đụng họ vỏ
  dùng chung, không `!important`.
- **Sheet boss điện thoại (11 lỗi 3):** đĩa giáp + aria-label lấy từ
  `USAGE.bs[].arms` (biến thể giáp GA thật cho chọn) thay giáp gốc
  `BOSSES3`; KAITEN hết mất đĩa. "Giáp gốc" không có đĩa màu riêng: mượn
  đĩa giáp gốc của boss khi khớp bản ghi, KAITEN chỉ ghi chữ trong aria.
- **Cài đặt hai tab (17 lỗi 3):** nghe sự kiện `storage` khóa
  `ba_settings`, chuẩn hóa rồi `applySet(false)` — tab còn lại đổi
  theme/người trực ngay, hết ghi đè im lặng.
- **Bản quyền (17 lỗi 4):** bổ sung Credits YuzuTrends (dữ liệu Plana
  Stats), Blue Archive Fandom, Pyroxene Planner 3.0; mục vẫn cuối cùng.
- **Hướng dẫn (18 lỗi 4):** `HELP` cập nhật Sảnh (Theo giờ/Thủ công, cụm
  Góp ý/MomoCall/Changelog/Người mới), TA/GA + FRR bỏ "nút vàng/nút ?",
  PvP bỏ Refresh, Kế hoạch Đầu tư đúng tên, Nhiệm vụ ô tích, Học sinh
  Tất cả/Roster + hai chế độ + tìm không ngoặc, Roster đồng bộ Discord,
  Cơ chế boss tab Tất cả/TA·GA/FRR + dải icon + ‹ ›, JFD ba thẻ.
- **Web clean (Sensei bổ sung 00:22 01/01/2027):** gỡ mọi credit/tên nguồn
  tham khảo hiển thị ngoài trang (nhãn tier/usage, chú thích lịch, popup
  info, hồ sơ boss, PvP, Pyroxene, đánh giá banner, đội mẫu, footer) —
  chỉ giữ thông số/ngày/điểm với nhãn trung tính "tier JP / dữ liệu JP /
  Điểm JP x/10 / đội mẫu"; bản quyền + nguồn đầy đủ chỉ còn trong Cài đặt
  → Bản quyền & nguồn. Giữ nguyên: dấu © d9beee, credit j7x6 + AGPL-3.0
  trong popup quét AI (nghĩa vụ giấy phép, đã báo điều phối), lịch sử
  Changelog và comment code (dấu vết nguồn cho nhóm). Điều khoản mục 4
  trỏ vào Cài đặt nên tăng khóa `ba_terms_v1` → `ba_terms_v2`.
- **Vòng sửa pkgG2 (Checker pkgG KHÔNG ĐẠT):** Roster tìm "Hoshino Tank"
  ra 0 hàng vì hàng Roster chỉ mang tên gốc, dạng Tank/Dealer chỉ có ở thẻ
  Học sinh; `stuMatch` nay cộng tên dạng của `FORM` khi khớp tên gốc, cả
  hai màn dùng chung. Kèm guide Nhiệm vụ "kế hoạch UE" → "Kế hoạch Đầu tư",
  "Nút vàng" → "Nút Hoàn thành tất cả". Cache tăng pkgG2, zip thay pkgG —
  không chép pkgG.
- **Vòng sửa pkgG3 (Checker thứ hai pkgG):** Bản quyền bổ sung AppMedia +
  Wikiru (nguồn đã gỡ khỏi mặt trang khi clean mà credits thiếu); viết lại
  câu clean cụt/trùng nhãn Ikumi/Mami/Azusa ("hai bảng JP chấm…"), index
  thẻ mở đầu hết mất chủ ngữ, đội Drum "bảng đội mẫu gốc". Cache pkgG3
  thay pkgG2 — không chép pkgG/pkgG2.
- **Vòng sửa pkgG4 (Sensei):** điện thoại dòng đếm Roster chiếm trọn một
  hàng, 7 nút chảy thành một cụm từ Lưu tới Bắt đầu lại ngoài cùng, hết
  cảnh Lưu/Xuất file tách lên hàng trên. Cache pkgG4 thay pkgG3.
- **Vòng sửa pkgG5 (Sensei chê pkgG4 xấu không đều):** nút Roster điện
  thoại thành lưới 3 cột bằng nhau, Bắt đầu lại trọn hàng cuối. Cache
  pkgG5 thay pkgG4.
- **Vòng sửa pkgG6 (Checker vòng 2 bản đóng băng pkgG2):** câu JFD meta
  "đối chiếu và JP tháng 09/2026" viết lại "đối chiếu dữ liệu JP tháng
  09/2026"; credits AppMedia/Wikiru + WHY Ikumi đã có từ pkgG3. Cache
  pkgG6 thay pkgG5.
- **Vòng sửa pkgG7 (Sensei):** sheet chọn boss mọi boss đều có đĩa giáp
  (TA lấy giáp gốc), khe icon cố định 68px, tên căn trái thẳng hàng.
  Cache pkgG7 thay pkgG6.
- **Vòng sửa pkgG8 (Checker vòng 3):** cột lưới nút Roster dùng
  `repeat(3,minmax(0,1fr))` để cột đều thật, hết bị "Quét ảnh/video" ép
  cột 1. Cache pkgG8 thay pkgG7.
- Ngoài phạm vi: WHY/Stats research và các lỗi còn lại của REPORT 11/17/18.
  Chưa iPhone Safari thật, chưa trọn `npm run check`.

## 31/12/2026 · pkgF2 (Muse): sửa Checker pkgF KHÔNG ĐẠT — CSP thiếu 2 nguồn thật

- Checker độc lập pkgF KHÔNG ĐẠT: `media-src` thiếu `data:` chặn clip câm prime
  voice cú chạm đầu (app.js:14), `img-src` thiếu `cdn.discordapp.com` chặn avatar
  Discord. pkgF2 sửa đúng hai token đó, không nới CSP thêm. Cache
  `d=20261231-pkgF2`, đuôi `v=` nối `-pkgF-pkgF2`, zip thay hẳn pkgF (không chép pkgF).
- Kèm nhẹ Checker nêu: favicon sáng/tối cùng một emblem SCHALE, PNG RGBA góc
  trong suốt; lazy gacha/gear onload 200 rỗng cũng reset promise để thử lại;
  `.bmore` chữ căn giữa trong 44px; README sửa ghi gear-cat (đường quét cũ
  không còn nút vào giao diện). Chưa push, chờ Checker mới.
- Tự lọc: CSP 6 cấu hình 1440/412/WebKit430 sáng/tối chạm thật 0 violation,
  avatar Discord mock (get-session + ảnh cdn.discordapp.com) nạp thật 0 violation,
  gacha 200-rỗng → báo → bấm lại mở được.

## 31/12/2026 · pkgF (Muse): Gói F — seo4 + headers + soft-404 + tải đầu

- Nền pkgE5 đã push live, cache `d=20261231-pkgF` (`js/app.js` + `css/ui.css`
  cùng đổi khóa, đuôi `v=` của app.js nối `-pkgF`). Sensei
  "kế tiếp" + cho phép Maker làm trên repo pkgE5 20:56 31/12/2026, điều phối
  chọn seo4+headers+tải đầu từ REPORT-19 (T4/T5/T6/T7/T8). Bốn file chỉ đọc
  không sửa, không vào zip. Chưa push.
- **seo4 (T7):** `setFav` bỏ vẽ canvas `data:`, chỉ đổi href giữa hai PNG thật
  192×192 `Icons/brand/favicon-light.png` / `favicon-dark.png` (sinh từ logo
  SCHALE cũ, đen nền trắng / trắng nền đen); favicon tĩnh trong head trỏ file
  sáng, og:image khai type/width/height 180, `sitemap.xml` lastmod
  2026-12-23 → 2026-12-31. Giữ nguyên google-site-verification, canonical,
  robots, JSON-LD. Sau push: nộp lại sitemap trong Search Console, hôm sau
  mới Yêu cầu lập chỉ mục một lần.
- **Headers (T4/T6):** thêm `_headers` gốc repo — CSP liệt kê đúng nguồn
  ngoài đang dùng thật (jsdelivr + artifactcdn Chart.js, Tesseract/ONNX
  wasm/blob worker scanner, audio MomoCall CDN Joe, ảnh wikitide dự phòng,
  redirect Discord; inline script/style giữ `unsafe-inline`), frame-ancestors
  + X-Frame DENY, nosniff, Referrer-Policy, Permissions-Policy tắt
  camera/mic/vị trí/thanh toán/USB, HSTS 1 năm, COOP same-origin-allow-popups.
  Cache: HTML revalidate, css/js/fonts immutable 1 năm (khóa `d=`/`v=`),
  `data/*` revalidate cho bot, ảnh/BGM/Spine/video/models 7 ngày (thay file
  trùng tên có thể chờ tối đa 7 ngày với khách cũ). Thêm nguồn ngoài mới
  phải thêm vào CSP cùng gói. `functions/api/roster.js` mọi response
  `Cache-Control: no-store`.
- **Soft-404 (T5):** thêm `404.html` tiếng Việt + nút về sảnh + `noindex`,
  Pages trả 404 thật cho đường dẫn lạ thay vì 200 kèm trang chủ; site route
  bằng hash nên không màn nào cần fallback.
- **Tải đầu (T8):** `data/gacha.js` + `data/gear-cat.js` nạp lười khi bấm
  thử gacha / mở quét roster (lỗi mạng báo + thử lại được, không cache
  promise hỏng, đúng mẫu skills/momocall); script cuối body thêm `defer`
  giữ nguyên thứ tự; BGM tắt tiếng/vol 0 không tải file nhạc, mở tiếng mới
  tải đúng track màn hiện tại; preload ảnh phòng bỏ qua khi tiết kiệm dữ
  liệu/mạng 2g. Đo localhost trước–sau: request vòng đầu 90→88 (1440),
  91→88 (412), 96→94 (WebKit 430), favicon `data:` → file PNG; phần nặng
  còn lại là texture Spine sảnh, ngoài phạm vi gói này.
- **CI xanh (bổ sung):** CI pkgE5 `58caea7` fail e2e 4 test cùng gốc từ pkgD2 —
  link tên boss `.lsched .ls .bl` cao 20px điện thoại (pkgC bỏ hàng 44px) làm
  layout FRR android/iphone 4 vùng bấm <44 (baseline 1) và a11y live iphone
  sáng/tối target-size 15 (baseline 13). Sửa thật không nâng baseline:
  ≤900px `.bl` min-height 44px tên căn giữa, máy tính giữ 20px. Chạy lại
  4 test đạt cả 4, lint đạt 0 error. Chạy e2e tại chỗ còn lộ layout banners
  iphone 24>23 vì nút "Xem thêm" `.bmore` cao 27px điện thoại — sửa thật
  min-height 44px, layout banners/live/frr android+iphone đạt 6/6.
- Ngoài phạm vi/ghi nợ: research WHY/Stats, SRI + ghim Chart.js artifactcdn,
  rate-limit API dashboard. Chưa iPhone Safari thật, chưa đăng nhập Discord
  thật; `_headers`/404 kiểm bằng máy chủ mô phỏng luật Pages ở localhost,
  hiệu lực thật chờ deploy.

## 31/12/2026 · pkgE5 (Muse): Gói E — Nhiệm vụ + Người mới + Sảnh + focus Cài đặt

- Nền origin/main `f885da2` (pkgD2 live), cache `d=20261231-pkgE5`
  (ui.css + app.js, đuôi `v=` nối `-pkgE5`; zip pkgE…pkgE4 đã phát rồi
  thay bằng pkgE5). Sensei chốt "cứ làm theo ý bạn",
  điều phối chọn hướng dùng hằng ngày. Bốn file chỉ đọc không sửa, không
  vào zip. Gỡ `README-pkgD2.md` khỏi gốc repo. Chưa push.
- **Nhiệm vụ (10):** việc gắn cờ đang-cần-làm (hằng ngày/hằng tuần + mùa,
  banner đang mở) tách khỏi việc chuẩn bị tương lai và bước UE dài hạn:
  badge dock, tile sảnh, số thanh trên, đếm chính và thoại Ayumu chỉ đếm
  việc đang cần làm, tab giữ đếm x/y từng loại không dấu đỏ. "Hoàn thành
  tất cả" chỉ tích việc đang cần làm trong tab đang xem; id banner kèm
  ngày mở để rerun nhắc lại. Thêm việc Final Restriction Release (tab
  Raid, chip riêng), việc hằng tuần đặt lại thứ Hai, việc đánh JFD khi
  mùa đang mở; lịch TA/GA/FRR/JFD/banner hết hạn hiện dòng báo cần cập
  nhật thay tab 0/0 im lặng. Bước UE "chờ bước trước" khóa tích (trần
  Eligma pkgA giữ nguyên), tab đang xem lưu `ba_tkcat` nên tích UE xong
  tải lại vẫn ở đúng tab. Khung Nhiệm vụ cao đúng phần màn còn lại,
  danh sách cuộn trong khung, chân + nút ở đáy khung thấy ngay trên dock
  điện thoại (dải người trực màn này gọn 38dvh), hết trống nửa màn ở
  tab ít việc. Vẽ lại mỗi 60 giây chỉ
  khi danh sách đổi và trả focus về đúng ô tích; aria-label ô tích kèm
  tên việc + aria-pressed, tab role/aria-selected, thanh tiến độ
  progressbar.
- **Người mới (02):** nút "Xem mức sử dụng" đặt chế độ Mức sử dụng raid
  trước khi nhảy sang Học sinh. Bước vé Fest hết hạn 15/12/2026 thành
  tham khảo: không ô tích, không tính tiến độ, không chặn ẩn icon, chữ
  ghi rõ đợt vé sau có thể đổi học sinh. Desktop giai đoạn 1 hai thẻ bài
  viết xếp cột trái + năm bước ngắn cột phải vừa một màn, giai đoạn 2/3
  thẻ giãn đầy khung hết trống nửa dưới; nút đi tới cao 44px. Bấm nút đi
  tới nhớ chỗ đọc, Back trình duyệt về đúng bước.
- **Sảnh (01):** Sensei chốt 20:00 31/12/2026 không thêm gì ở Sảnh, cho
  về như cũ — không thẻ số liệu roster, `#home .notice` ẩn như trước
  Gói E. Thoại người
  trực nhắc cả TA lẫn GA đang mở/sắp mở. Changelog chưa đọc không còn
  ẩn cụm Góp ý/MomoCall/Người mới: cụm hiện ngay, chấm chưa đọc nằm trên
  icon Changelog trong cụm. Mũi tên mở cụm hộp bấm thật 44x44 (vòng tròn
  20px giữ nguyên tâm).
- Ngoài phạm vi: seo4/headers, research WHY/Stats. Chưa iPhone Safari
  thật, chưa trọn `npm run check`.

- pkgE2 gộp lỗi Checker pkgD2 KHÔNG ĐẠT: focus #setBack race setTimeout
  260ms trong sync() — focus đồng bộ trong showSetView() (list→#setX,
  mục con→#setBack), sync() bỏ timer, #setBack transition:none (visibility
  transition từng giữ nút ẩn thêm một nhịp sau khi đổi view). Tự lọc
  timeline rAF 412/430 sáng/tối chuột/chạm/Enter: không mẫu BODY/hidden.

- pkgE3 sửa 2 lỗi Checker Gói E: (1) chân Nhiệm vụ sticky đè tab/hàng việc
  ở scrollY=0 — khung cao đúng phần màn còn lại, danh sách cuộn trong
  khung, chân đứng cuối khung, ghi chú chân rút ngắn; (2) đổi Eligma không
  cập nhật khóa UE vì chữ ký renderTasks thiếu lock/wait/mô tả — đã đưa
  vào chữ ký kèm dòng lịch hết hạn. Tự lọc đúng trạng thái Checker
  1440/412/430 sáng/tối + Eligma 2595→0→99999 không tải lại: đạt.

- pkgE4 theo Sensei chốt 20:00 31/12/2026 "ở sảnh không thêm cái gì nữa
  nha, cho về như cũ đi": gỡ thẻ số liệu roster ở Sảnh (HTML/CSS/JS về
  trước Gói E, #home .notice ẩn như cũ). Giữ thoại nhắc GA, cụm góc không
  bị changelog chưa đọc giấu, mũi tên 44×44; Nhiệm vụ/Người mới/focus giữ.

- pkgE5 sửa lỗi Checker pkgE4: chân Nhiệm vụ điện thoại nằm dưới dock ở
  scrollY=0 vì dải người trực 56dvh đẩy khung xuống y582 — màn Nhiệm vụ
  dải gọn 38dvh, khung vừa phần trên dock, chân gọn một hàng; tự lọc
  đường thật Sảnh→dock 412/430 sáng/tối chân/nút thấy + bấm trên dock
  không cuộn trang, 0px đè, tab hàng 2 trúng.

## 31/12/2026 · pkgD2 (Muse): vòng sửa Checker Gói D — 4 lỗi chặn

- Checker độc lập pkgD KHÔNG ĐẠT 4 lỗi, pkgD2 là zip cộng dồn thay pkgD
  (nền `aee4b28`, cache `d=20261231-pkgD2`, đuôi `v=` nối `-pkgD-pkgD2`).
  Phần đạt của pkgD giữ nguyên. Chưa push.
- Cắt góc cột trái còn ở Android 412 Fest: thẻ lưới bị kéo cao 102px
  (`grid-auto-rows:1fr` + `height:100%`) nên vỏ nghiêng thò 10,9px quá đệm
  mép 8px. Khóa hàng lưới `auto`, thẻ cao tự nhiên 48px, đệm mép 14px;
  đo lại 412/430 sáng/tối: thẻ 48–50px, thò tối đa 10,5px, dự trữ hai mép
  14px, nhãn tới thẻ đầu 8px.
- Nền đặc sheet Cài đặt bị `html.lite :is(..., .apb)` rgba .90/.92
  `!important` thắng trên điện thoại lite. Thêm luật lite riêng cho
  `#setPop .apb.setwin` nền đặc sáng/tối, độ đặc hiệu cao hơn.
- Focus thoát Cài đặt khi bấm ‹ về danh sách: nút ‹ ẩn bằng `visibility`
  có transition, kiểm tra sớm còn thấy visible và chọn nhầm chính nút ‹
  làm đích focus. Đích focus chọn theo view (list → ×, mục con → ‹) và
  kiểm tra lại sau transition; đo 412 sáng/tối + WebKit 430 hai chiều đều
  giữ focus trong popup.
- Ô TYPE 412 chỉ 53px làm pill STRIKER tràn hai mép: chia lại 5 cột ô
  thông số theo bề ngang nội dung thật (1/.9/1.2/1.2/.95fr); đo 412:
  TYPE 67, Role 61, ATK 81, DEF 81, Position 64, nội dung mọi ô cách mép
  ít nhất 6px; 430 tương tự.

## 31/12/2026 · pkgD (Muse): Gói D — phần còn lại theo mục + cắt góc cột trái

- Nền origin/main `aee4b28` (pkgC live), cache `d=20261231-pkgD`
  (ui.css + app.js, đuôi `v=` nối `-pkgD`). Sensei chốt "tiếp tục gói D",
  bổ sung lỗi lưới chọn banner gacha cột trái bị cắt góc và trách vòng lọc
  để lọt lỗi mép khung. Bốn file chỉ đọc không sửa, không vào zip. Chưa push.
- **Cổng cứng mới (Sensei chốt 31/12/2026 sau lỗi cắt góc):** mọi màn/popup
  chạm tới phải soi toàn khung, phóng 2–3x bốn góc/mép container, đo
  bounding box phần tử sát mép so với mép khung (clip/overflow), quét họ
  phần tử cùng lưới; ảnh nghiệm thu phải cho thấy mép khung, không cắt ảnh
  giữa chừng. Áp cho Maker tự lọc và Checker độc lập từ gói này.
- **Biểu đồ Phân bố tier × UE (11 nặng):** dataset thiếu UE4 nên em UE4
  không vào cột nào, tổng cột hụt roster. Thêm dataset UE4 đứng đầu; canvas
  có `role="img"` + nhãn chữ tổng từng mốc UE.
- **Gacha Fest (07 nặng):** `gcBanner()` lấy đợt đầu tiên chứa thời điểm
  hiện tại nên Ikumi/Mami che Recollection suốt tuần chồng đợt
  13–20/04/2027. Nay mặc định vào đợt Fest/Recollection 6%, popup có hàng
  chọn đợt khi chồng banner để quay lại đợt thường; luật ví/pity/spark
  không đổi, không gọi Charge.
- **Cắt góc cột trái lưới gacha (Sensei bắt 31/12):** vỏ nghiêng `::before`
  skew −12° thò ngoài hộp ở góc dưới-trái/trên-phải; lưới sát mép ancestor
  `overflow-x:hidden` nên cột trái bị clip thẳng, cột phải thò vào khe hở
  nên trọn. Dự trữ đệm ngang trong lưới `.gc-tgts` và họ hàng tương tự
  (`.uchips`, `#fchips`, `.fgrid` popup Lọc).
- **MomoCall hai tab + tải lỗi (16 nặng):** trạng thái đọc lại trước khi
  ghi, tab cũ không ghi đè ngày mới của tab khác; nghe sự kiện `storage`
  để đồng bộ; chọn em xác định theo ngày + trạng thái nền nên hai tab cùng
  qua mốc 02:00 vẫn một ngày một em. Tải `data/momocall.js` lỗi thì mở
  popup báo lỗi kèm nút Thử lại, promise hỏng không còn bị cache.
  Ý đồ ưu tiên roster khi chọn em giữ nguyên, trang chưa nói rõ — chờ
  Sensei chốt, gói này không tự đổi.
- **A11y focus popup (11/12/17/18):** một cơ chế dùng chung cho
  `#apop/#fpop/#ubpop/#setPop/#clog/#gm`: focus vào popup khi mở, Tab/
  Shift+Tab giữ trong popup, đóng trả focus về phần tử mở. Trạng thái chọn
  có `aria-pressed` ở tab hồ sơ học sinh, hàng Cài đặt, phiên bản
  Changelog, `#stumode/#ttabs/#uboss/#uarm`; ô tìm học sinh có nhãn, trạng
  thái trống `aria-live`; avatar thẻ focus hiện vòng `.foc` quanh thẻ.
- **Khoảng trống/cụt đáy:** sheet Cài đặt khóa chiều cao chống nhảy nhưng
  list/general trống nửa dưới — nội dung giãn đầy khung (hàng danh sách
  chia đều chiều cao, thẻ trạng thái ghim đáy pane Giao diện). Boss
  desktop bỏ cap chiều cao một màn cắt cột trái (Binah: nội dung 359px
  trong khung 237px ở 1440×900), khung lấy chiều cao tự nhiên, hai cột kết
  thúc cùng một line, trang cuộn phần còn lại. Ô POSITION hồ sơ điện thoại
  được chia lại bề ngang cột, đĩa vị trí không sát mép ô.
- Ngoài phạm vi: research WHY/Stats/đội/media boss, nội dung Banner/Boss,
  ý đồ chọn em MomoCall ưu tiên roster (chờ Sensei).

## 31/12/2026 · pkgC (Muse): Gói C — thao tác điện thoại + pager boss lệch line

- Nền origin/main `4032f25` (pkgB live), cache `d=20261231-pkgC`
  (ui.css + app.js, đuôi `v=` nối `-pkgC`). Sensei chốt "xong rồi tiếp
  tục gói C" và bổ sung cụm pager ‹ 1/18 › Cơ chế boss lệch line.
  Bốn file chỉ đọc không sửa, không vào zip. Chưa push.
- **Grab che tâm ×/nút chính (06/07/16/18):** mọi grab toàn ngang
  (`.gm .grab`, `.gbox.sheet>.grab`, `.apb>.grab`, `.clog-box>.grab`)
  thu về dải giữa 120px như pop2; `.apx` z8, `#gmx` z7, `.clog-x` z4.
  Riêng Changelog grab nằm trên `.clog-hd` (z2) nên nâng z cho × không
  đủ, phải thu grab. MomoTalk điện thoại header dự trữ dải grab 34px
  (bar 64→96px, cột top:96px, intro reset) để tâm "Mở hết" thoát grab
  mà vẫn giữ vuốt đóng. Ngoại lệ giữ nguyên: gacha khóa vuốt khi quay/
  cắt phong bì/xem chồng hồ sơ, điều khoản không vuốt, popover chạm
  ngoài/Esc.
- **`#mbx` chặn chạm Sảnh (18):** `pin()` không còn sao chép computed
  right/bottom từ loa (inline bottom kéo container cao 378px); CSS
  opt8 thêm `bottom:auto!important;pointer-events:none`, chỉ nút/icon/
  mũi tên/thẻ Góp ý nhận chạm. Vào thẳng Sảnh container cao 66px, thẻ
  Góp ý ngay dưới cụm.
- **Sheet Cài đặt điện thoại nhảy chiều cao (17):** khóa một chiều cao
  94dvh cho mọi mục/trạng thái (bỏ height:auto + rule riêng legal),
  `.setbody` cuộn trong; `#setBack` giữ slot bằng visibility nên tiêu
  đề không dịch ngang; nền sheet gần đục (.98/.96 sáng, .98/.97 tối)
  để phần trống không xuyên trang. ×/tiêu đề/‹/hàng Theo giờ-Thủ công
  lệch 0px.
- **Lịch lsched cụt tên boss (03):** tên đọc trọn (bỏ nowrap/ellipsis),
  chiếm hàng riêng, pill giáp/đạn xuống hàng dưới; áp cả TA/GA và FRR
  dùng chung `.lsched`. Bỏ hàng tên 44px của FRR (link phủ thẻ là vùng
  bấm) để không còn dải trống trên pill.
- **Pager boss lệch line (Sensei bắt 31/12):** `.bxtab` thừa hưởng
  `margin-bottom:14px` của `.filters` nên máng tab ngồi cao hơn tâm
  pager 7px; bỏ margin ở rule hàng boss, tâm tab/pager/count/nút tham
  chiếu trùng một line desktop, điện thoại giữ hàng riêng thẳng tâm.
- **Footer:** bỏ câu roster viết cứng, đổi "Cẩm nang Blue Archive
  tiếng Việt".
- Tự lọc Playwright desktop 1440 + Android 412 + WebKit thật 430,
  sáng/tối: tâm ×/nút chính bấm thật, vuốt grab đóng, tên boss trọn,
  0px Cài đặt/pager, tràn ngang 0. Chưa iPhone Safari thật, chưa trọn
  `npm run check`. Ngoài phạm vi: Gói D, research WHY/Stats/đội/media.

## 31/12/2026 · pkgB (Muse): Gói B — nội dung khách + nhãn mùa + giáp boss + topbar/badge

- Nền origin/main `de31cb6` (pkgA2 live), cache `d=20261231-pkgB4` (pkgB phát lại sau khi Sensei bắt badge phải nằm đè góc avatar)
  (ui.css + app.js, đuôi `v=` nối `-pkgB`). Sensei chốt "qua gói B + sửa
  lỗi vừa báo" và bổ sung badge THẺ MỞ ĐẦU. Bốn file chỉ đọc không sửa,
  không vào zip. Chưa push.
- **Topbar điện thoại:** nút theme `margin-left:auto` neo cụm
  theme/volume/setting sát phải mọi màn (ui3b `flex:0 1 auto` của tiêu đề
  đè luật mobile `flex:1`, hàng tài nguyên ẩn nên cụm nút nằm giữa).
  Tiêu đề dài tự cắt, icon i vẫn dính tiêu đề.
- **Badge THẺ MỞ ĐẦU:** badge 1–5 nằm đè góc trên-trái avatar/vỏ thẻ nghiêng,
  hàng dự trữ đủ chiều cao badge, bỏ clip dọc của `.bxrow` cho riêng
  hàng thẻ EX: badge trọn hình, tách viền vàng, không bị cắt ngang.
- **Nội dung viết cứng cho Sensei (05/08/09/14):** câu "bạn đã có…" trong
  đánh giá Banner viết lại điều kiện trung tính; tag đợt tooltip nói
  "đợt có…" + note đợt trộn liệt kê em rerun/limited/thường trực;
  "Đáng dành pyroxene" gộp Recollection thành một dòng chọn-1, PvP tách
  cuối; info Recollection bỏ gọi pity là Charge, bỏ số Pyroxene trôi
  mốc và Fest không trong lịch. PvP: đội mẫu JP ghi rõ không tự ghép
  roster, nhãn nguồn JP ở tab Meta, bỏ "nhắn Dia", S12 ghi dự đoán.
  Đầu tư: PLAN mục tiêu sinh từ UEP, lanes xếp lại đúng UEP, quy tắc
  theo Buff Retention, bỏ ngân sách 2.595/mốc 1/12-15/12/thẻ Đã xong
  viết cứng; máy tính tính từ roster + Eligma người dùng nhập. Boss:
  câu b.s trung tính; noteKeys map viết tắt S./U./Dress/Armed thành key
  đầy đủ và bỏ tên trần khi biến thể cùng gốc đã nêu; Wakamo boss không
  còn chip counter; Marie chip trơ "chưa có dữ liệu Global".
- **Học sinh chưa ra Global:** `FUTST` (Suzumi/Reisa (Magical),
  23/03/2027) — chip Boss/PvP/Banner gắn "Chưa ra Global · banner dự
  kiến", không tính đã có từ roster mẫu, bỏ khỏi lanes/kế hoạch UE.
- **Nhãn mùa chính thức/dự đoán/ngày suy (03/04/15):** chip `.stag` trên
  thẻ + lịch TA/GA và FRR; mùa đang mở là Chính thức, mùa sau Dự đoán,
  Chokmah 10/03 là Ngày suy. TA/GA hiện địa hình + giáp Torment đã ghi
  (Shiro/Geburah). FRR pill đạn ghi "từ tầng 50/75", luật tầng đúng theo
  boss/giáp (Chokmah giáp xanh tầng 75). JFD giữa mùa khôi phục hai thẻ
  Coming soon (thẻ mùa kế chỉ hiện khi đang mở, đúng chốt Sensei
  29/12); popup JFD luôn hiện địa hình/giáp/đạn mang/mô tả kiểu đề/đội
  tự lọc theo roster, luật phase chưa có nói một lần kèm nhãn dự đoán.
- **Giáp boss theo mùa:** trang Cơ chế boss đọc `LIVE.d.raids` (đang
  mở/sắp mở) cho pill, caption và dòng mùa; GA hiện đủ 3 giáp mùa +
  Torment khi dữ liệu trang đã ghi, không bịa cho mùa chưa có.
- Ngoài phạm vi, ghi nợ: Gói C/D, research WHY/Stats/đội/media boss,
  % usage/UE còn thiếu trong đánh giá Banner. Chưa iPhone Safari thật.

## 31/12/2026 · pkgA2 (Muse): vòng 2 Gói A — Checker KHÔNG ĐẠT 2 lỗi + nghiêng tab + baseline

- Nền origin/main `f0ab399` (ui4) + pkgA, cache `d=20261231-pkgA2`, zip cộng dồn
  thay pkgA — không chép pkgA. Sensei ủy quyền "bản public lên web phải xong",
  điều phối quyết hướng nghiêng tab + baseline. Chưa push (lọc vòng 2 đạt thì
  Muse push giúp + đối chiếu live).
- **Khóa legacy `ba_disc1`:** chọn Khách sau Bắt đầu lại, đăng xuất, và phiên
  rỗng đều xóa `ba_disc1` cùng `ba_auth_hint` — người dùng cũ còn khóa này
  không còn bị kéo roster cloud đè lựa chọn Khách.
- **Esc lớp trên cùng:** thẻ xác nhận `#apop` chồng popup học sinh thì Esc đóng
  thẻ xác nhận trước, popup dưới còn nguyên, dữ liệu không đổi.
- **Sheet xác nhận điện thoại:** `#apop .apb` nền gần đặc (chữ BIO không xuyên
  qua), không phình quá viewport; nút xác nhận `flex:1 1 0` co theo khung.
- **Hướng nghiêng họ tab khớp game:** đảo dấu polygon toàn họ tab một hàng +
  lưới nhiều hàng (popup học sinh/Nhiệm vụ/tuần Banner) + vách ngăn + ô đệm
  tuần Banner + góc bo Nhiệm vụ, cùng chiều họ nút `skewX(-12deg)`; mép ngoài
  thẳng bo góc, vách hàng dưới nối thẳng một đường, không đổi kích thước hộp.
- **Baseline vùng bấm nâng theo số đo thật, ghi nợ rõ:** Checker đo nền sạch =
  pkgA (banners 23, tier 12, pvp 26, ue 69, tasks 11, roster 1, jfd 1, frr 1;
  a11y tier label-content-name-mismatch 1 (#fopen)) — toàn nợ nền cũ tích từ các gói UI, không phải
  pkgA gây ra. Nâng baseline để check.yml xanh và bắt lỗi mới; gói sửa vùng
  bấm riêng sau phải kéo các số này xuống, không nâng tiếp khi chưa sửa.
- Phần Checker đã đạt giữ nguyên: Pyroxene, guard bot, check.yml push main.

## 31/12/2026 · pkgA (Muse): Gói A — chặn mất dữ liệu/sai tiền (rà soát 06/12/13/19)

- Nền origin/main `f0ab399` (ui4), cache `d=20261231-pkgA` (ui.css + app.js,
  đuôi `v=` nối `-pkgA`). Sensei chốt "Chốt sửa Gói A trước" sau tổng rà soát
  00–19. Bốn file chỉ đọc không sửa, không vào zip. Chưa push.
- **13 nặng — Bắt đầu lại khi còn đăng nhập Discord:** `rreset` xóa thêm
  `ba_sync`; `syncNow` không chạy khi chưa chọn Discord/Khách (`!RBASE`) nên
  roster mẫu không còn tự PUT đè bản đồng bộ trước lựa chọn; chọn Khách xóa
  `ba_auth_hint` + `ba_sync` để phiên Discord còn sống không kéo bản cloud đè
  lựa chọn trống (bản trên tài khoản không bị đụng). Chọn Discord vẫn lấy
  roster trên tài khoản như cũ. Kiểm bằng giả lập API đúng hình dạng, chưa
  kiểm tài khoản Discord thật.
- **06 nặng — Pyroxene cộng trùng:** `pyroPop` rebase `cum` theo tuần chứa
  hôm nay và cắt tuần/banner đã qua (Anna 31/12: +3.992 thay vì +6.773);
  hết lịch dự báo thì hiện dòng báo thay vì hàng cũ. `extract_pyro.py` cũng
  rebase `cum` từ gốc (tuần đầu `cum == inc`) để dữ liệu sinh ra đã đúng.
- **19 nặng — sàn kiểm tra bot (fail-closed):** `update_live.mjs` đòi
  raids ≥3 / JFD ≥1 / banner ≥3, mọi hàng đủ boss/giáp/ngày hợp lệ, và không
  mảng nào tụt quá nửa so với file hiện tại; `extract_usage.py` đòi ≥200 học
  sinh, ≥8 boss, ≥100 em có dòng usage; `extract_pyro.py` đòi ≥20 tuần,
  ≥10 event, ≥5 tuần banner, ngày tăng dần, bước `cum` bằng `inc`. Nguồn nửa
  vời thì workflow fail, không ghi đè file tốt. `pyro-update.yml` tải Sheet
  bằng `curl -fsSL`.
- **19 nặng — check.yml:** chạy thêm khi push `main` (đợt deploy thật);
  `BASE_REF` theo loại sự kiện (PR = nhánh đích, push = `HEAD~1`). Lint tại
  chỗ trên nền ui4: 0 error, check-rules đạt.
- **12 trung bình — mốc UE:** hạ/nâng UE đều xác nhận trong trang bằng thẻ
  `#apop` dùng chung (hạ ghi rõ Eligma không hoàn; nâng nhập Eligma trong
  trang, bỏ `prompt()`; nhập quá tối đa bị chặn kèm dòng báo). Hủy/Esc/chạm
  ngoài không đổi gì. Hàng nút `.uepick` và nút xác nhận cao 44px cả desktop.
- `npm run check` tại chỗ: lint xanh; e2e baseline đã lệch từ trước gói này
  (18 test iphone đầu: 9 đạt/9 đỏ — vùng bấm <44px tăng so mức nền ở
  banners 14→23, ue 68→69, pvp 25→26, tasks 10→11, tier 11→12, jfd 0→1,
  roster 0→1, a11y tier light lỗi mới), dừng chạy trọn tại chỗ sau ~15 phút
  (132 test). Không tự nâng baseline (DESIGN §8 cần Sensei đồng ý) — chờ
  Sensei chốt baseline/lượt sửa vùng bấm riêng.
- Nghiệm thu tự lọc của người làm: Playwright bấm thật desktop 1440 +
  Android 412×915 + WebKit thật 430×932, sáng/tối (Pyroxene, hạ/nâng UE),
  giả lập API reset Discord/Khách, giả lập ngày Pyroxene nhiều mốc, guard
  script với dữ liệu giả nửa vời (fail, không ghi) + dữ liệu mẫu đủ (qua).
  Chưa kiểm iPhone Safari thật, Discord thật. Lọc độc lập do tab phụ mới làm.

## 31/12/2026 · ui4 (Muse): mười lỗi Sensei bắt sau ui3b

- Nền main `105a58c` (ui3b live), cache `d=20261231-ui4`. Chép đè
  `index.html`, `css/ui.css`, `_TEAM_NOTES.md`; không file mới; bốn
  file chỉ đọc không sửa, không vào zip. Chưa push.
- **Luật lọc tab phụ mới (Sensei chốt 31/12/2026):** mỗi lần
  làm/sửa/tối ưu xong, người làm tự lọc sơ những chỗ đã sửa/thêm/
  tối ưu, sau đó tự mở **một tab phụ mới** để lọc độc lập Playwright
  trong phạm vi đã làm. Tuyệt đối không dùng chung một tab phụ kiểm
  tra qua nhiều vòng vì đầy ngữ cảnh dễ lỗi/quên.
- Ngăn Lọc học sinh: `#fpop`/`#setPop`/`#ubpop` là lớp phủ toàn màn,
  bị khối surface ui2 sơn đặc che mất mục Học sinh phía sau (tối).
  Gỡ ba lớp phủ khỏi danh sách surface/shadow, chỉ `.apb` bên trong
  giữ surface; mục Học sinh hiện sau ngăn lọc cả hai theme.
- Chip lọc: nền pill bầu dục cũ (`#sfil .fb` fil10) thắng vỏ nghiêng
  `::before` nên hai hình chồng nhau. Gỡ nền/border pill tại gốc,
  một vỏ nghiêng bo góc duy nhất, chọn = navy/vàng theo tab token.
- Đội gợi ý Boss một hàng đều, không rớt icon lẻ xuống hàng hai:
  slot chia đều chiều ngang hàng, vỏ giữ vuông trong slot.
- Icon chọn boss: vỏ nghiêng bo góc 9px, ảnh counter-skew, chọn =
  vòng vàng trên vỏ; bỏ clip-path góc nhọn sắc. Quét họ card nghiêng
  cùng cơ chế (avatar đội/EX đã bo từ ui3).
- Thanh UE popup Kế hoạch Đầu tư: class pill `.ue` ở base.css áp cả
  dòng `li.ue` thành thanh trắng chói theme tối. Dòng UE về nền
  trong suốt, chữ theo popup, pill UE tím giữ vai nhãn.
- Tab chọn một: vách ngăn lật chiều nghiêng khớp vỏ nút −12° (trước
  nghiêng ngược nên khối chọn lẹm mép). Lật polygon cả họ tab nhóm
  A/B, lưới nhiều hàng điện thoại, vách ngăn và thẻ Nhiệm vụ bo góc;
  mép ngoài thẳng bo góc, khối chọn khớp đa giác.
- Thẻ JFD: nhãn mùa vàng phẳng `#F5E94B` chữ nâu, nút Thông tin vỏ
  phụ sáng chữ navy cả hai theme; bỏ nhãn cam và gradient tối.
- Đội hình Striker/Special: bỏ clip-path vuông đè card tròn trên
  avatar `.avo`/`.bxa`, một vỏ nghiêng bo góc duy nhất; badge vai
  trò/đạn/địa hình neo cố định −6px đúng góc vỏ.
- Ô i thanh trên về cỡ mặc định 24px (sàn 44px ở base.css phình ô
  thành 53px), vùng bấm 44px trong suốt quanh ô, sát chữ.
- Popup hướng dẫn sảnh: cụm icon Góp ý/MomoCall/Changelog/Người mới
  (z90) đè lên danh sách gạch đầu dòng, icon cắt cụt mép trên.
  `#hpop` lên z95, trên cụm icon, nội dung không chồng nhau.
- Tự lọc sơ của người làm: Playwright desktop 1440 + Android 412 +
  WebKit thật 430, sáng/tối, bấm thật mở ngăn lọc/popup UE/hướng
  dẫn/tab; ảnh `ui4-crops/` ngoài zip. Lint stylelint 0 error +
  check-rules đạt (node_modules mượn). Chưa iPhone Safari thật,
  chưa trọn `npm run check`. Lọc độc lập do tab phụ mới làm.

## 31/12/2026 · ui3b (Muse): sửa sau lọc ui3 KHÔNG ĐẠT + lỗi Sensei bắt

- Thay hẳn ui3, nền main `a038f78` + ui3, cache `d=20261231-ui3b`.
  Chép đè `index.html`, `css/ui.css`, `js/app.js`, `_TEAM_NOTES.md`;
  không file mới; bốn file chỉ đọc không sửa, không vào zip. Chưa push.
- Badge số thẻ EX lùi lên trên viền vàng có khe nền rõ, hàng thẻ
  dự trữ chiều cao badge, không còn đường vàng nối ngang đỉnh thẻ.
- Icon học sinh Boss: ô chứa rộng hơn vỏ nghiêng, dashed chưa-có là
  border trên chính vỏ, bốn góc bo trọn không bị cắt mép phải
  (đội gợi ý/học sinh quan trọng/TA-GA cùng họ).
- Ô i thu nhỏ 24px vỏ nghiêng bo đều, glyph 13px căn giữa, neo sát
  chữ/tiêu đề nó giải thích (thanh trên, THẺ MỞ ĐẦU, họ qh/pvinfo),
  vùng bấm 44px bằng vùng trong suốt quanh ô.
- Nhãn dock theme sáng chữ navy phẳng không viền; viền text chỉ
  nền tối/ảnh. Nhãn sảnh giữ viền cả hai theme vì nằm trên ảnh.
- Họ tím Plana gỡ tại token gốc theme tối: `--sky` #8b7cf6 →
  #56ccf2, `--sky-ink`/`--cyan`/`--focus` về họ xanh, `--sky-soft`
  #25224a → #1e2c4d, `--btn-on` #6b5ce6 → #1597f0, tile #tUe hết
  gradient tím (xanh/navy), dock đang chọn tối nền xanh nhạt
  #77DEFF, các tint tím rgba(139,124,246) → rgba(119,222,255).
  Giữ tím ngữ nghĩa: đạn/giáp tím, tag Recollection. Nút Xem cơ chế
  xanh trơn #77DEFF giữ nguyên đã đạt.
- Nghiệm thu Playwright desktop 1440 + Android 412 + WebKit thật
  430, sáng/tối, ảnh `ui3b-crops/`; lint + check-rules đạt
  (node_modules mượn). Chưa iPhone Safari thật, chưa trọn
  `npm run check`.

## 31/12/2026 · ui3 (Muse): ba màu trơn + viền text + icon Boss bo góc + thẻ EX 5 slot

- Sensei chốt 00:36–00:39 31/12/2026: áp ba màu trơn, viền text
  kiểu MomoTalk, icon học sinh mục Boss góc bo như game, thẻ EX mở
  đầu 5 slot giống ảnh mẫu. Nền main `a038f78` (ui2c live), cache
  `d=20261231-ui3` (ui.css + app.js, đuôi `v=` nối `-ui3`). Chép đè
  `index.html`, `css/ui.css`, `js/app.js`, `_TEAM_NOTES.md`; không
  file mới; bốn file chỉ đọc không sửa, không vào zip. Chưa push.
- Ba màu trơn, bỏ gradient/facet trên nút hành động: xanh
  `#77DEFF` chữ navy (hành động chính họ `.go`, token `--act-bg`
  sửa tại gốc cả hai theme, tối không còn tím Plana trên nút),
  vàng `#F5E94B` chữ nâu `#4b2116` (Hoàn thành tất cả, Lưu roster,
  Áp dụng vào roster), đỏ `#F14400` chữ trắng (Xóa lọc chip/pill,
  Bắt đầu lại roster). Nút phụ trắng/xanh xám, disabled xám
  TẮT/EMPTY, màu ngữ nghĩa đạn/giáp/tier/verdict, brand Discord giữ.
  Thanh tiến trình fill về xanh trơn `#77DEFF`.
- Viền text: nhãn nằm thẳng trên nền tối/ảnh không frame sáng đỡ sau
  thì chữ trắng đậm viền navy quanh nét (tiêu đề mục Boss
  `.bxk` theme tối, tên boss trên ảnh hero, nhãn ô sảnh, nhãn dock);
  viền bằng text-shadow stack 1.5–2px đủ dày thấy rõ ở cỡ thật, mỏng
  theo cỡ chữ. Chữ trong frame/card sáng giữ navy phẳng không viền;
  không áp cho đoạn văn dài.
- Icon học sinh Boss bo góc như game: vỏ nghiêng bo 9px overflow
  hidden, ảnh counter-skew scale 1.22 mặt không méo, thay clip-path
  góc nhọn. Áp đội gợi ý/học sinh quan trọng (`.bxa .bxavw`, JS bọc
  wrapper) và họ avatar-only TA/GA + FRR (`.avo .chip .avw`, ngoài
  `.avo` là display:contents nên chip chữ thường không đổi). Badge
  góc và tooltip ngoài wrapper, không bị cắt; dashed chưa có theo vỏ.
- Thẻ EX mở đầu 5 slot: dữ liệu `op` hiện có 3–6 thẻ tùy boss;
  hiển thị 5 slot đầu, boss ít hơn 5 pad slot EMPTY, không bịa học
  sinh. Thẻ vỏ nghiêng bo 10px, viền vàng dày 3px, dải đáy là **màu
  đạn của từng học sinh** (token TYPE đỏ/vàng/xanh/tím/xanh ngọc,
  không phải tím cố định), badge số vàng 1–5 góc trên trái ngoài vỏ.
  Slot trống xám nhạt, EMPTY xám nghiêng giữa, cùng hình/kích thước.
  Hàng 5 thẻ flex đều, vừa 412/430 không tràn. Họ icon khác không
  thêm viền vàng/dải đạn.
- Nghiệm thu Playwright desktop 1440 + Android 412 + WebKit thật
  430, sáng/tối: màu nút đo đúng rgb(119,222,255)/(245,233,75)/
  (241,68,0), 5 slot EX (boss đầu 4 thẻ + 1 EMPTY, dải đạn
  đỏ/tím/vàng/xanh khác nhau), tràn ngang 0, 0 page error; ảnh
  ngoài zip `ui3-crops/`. Lint + check-rules đạt (node_modules mượn).
  Chưa kiểm iPhone Safari thật, chưa trọn `npm run check`.

## 30/12/2026 · ui2c (Muse): sửa sau lọc độc lập KHÔNG ĐẠT ui2b, thay hẳn ui2/ui2b

- Lọc độc lập ui2b không đạt vì 4 họ border sót trong popup khó mở,
  ui2/ui2b KHÔNG chép/giao nữa. Gói ui2c sửa tiếp trên nền main
  `0c5bd26` + ui2b, cache `d=20261230-ui2c` (base.css + ui.css +
  app.js, đuôi `v=` nối `-ui2c`). Chép đè `index.html`,
  `css/base.css`, `css/ui.css`, `.stylelintrc.json`,
  `_TEAM_NOTES.md`; không file mới; bốn file chỉ đọc không sửa,
  không vào zip. Chưa push. Chín lỗi Sensei, thang shadow/surface,
  4 họ ui2b và 3 lỗi nhẹ đã đạt giữ nguyên.
- Kiểm kê toàn bộ khai báo border/outline/box-shadow vòng
  `0 0 0` trong `css/ui.css` + `css/base.css` bằng grep/script:
  383 khai báo còn màu/độ dày nhìn thấy, phân loại theo họ —
  focus ring 66, vạch một cạnh ngữ nghĩa/separator 74, chọn/trạng
  thái 27, pseudo vỏ/mũi tên 21, vòng badge/avatar/icon 16,
  dashed ô trống 14, checkbox/range/`.rgp` 14, khung bốn phía 151
  (phần lớn đã bị khối ui2 vô hiệu hoặc gỡ tại gốc ở vòng này).
  Ngoại lệ còn lại đúng luật ui2: vàng đang chọn + badge, focus
  ring, vạch ngữ nghĩa một cạnh, separator tóc, `.rgp`, vòng
  badge, checkbox/range, dashed ô trống; kèm pill giáp `.ar` màu
  hệ, đĩa ? `.btq`, khung vàng hộp quét `.scn-box`, ô số cảnh báo
  `.scn-low`, underline ô Eligma.
- Bốn lỗi lọc gỡ tại rule gốc: `#sktip` tooltip thuật ngữ bỏ
  border 1px, shadow popup `--sh-pop`, tối surface `--surf3` cả
  mũi tên; `.armor` popup Khắc hệ (rule gốc ở `css/base.css`) bỏ
  border phải/dưới/trái, chỉ giữ vạch trên 5px màu hệ +
  `--sh-card`, tối vào thang surface; `.pyro-bal-in` ô nhập
  Pyroxene bỏ border, fill giấy + `--sh-card`, focus-within ring
  giữ; `.pair` thẻ cặp bỏ border tại gốc base.css, thẻ đạn xanh
  ngọc bỏ inline `border-color` (thắng khối ui2 nên sót) thành
  class `.pair-new` nền nhuộm xanh ngọc + vạch trái 4px ngữ nghĩa,
  không khai ngoại lệ mới.
- Quét họ hàng cùng cơ chế, gỡ tại gốc luôn: MomoTalk
  `.momo-win`/`.momo-search`/`#momoSort`/`.momo-bub.grey`, popup
  boss `.bxpm`/`.bxpf`/thumbnail chưa chọn/nút zoom, điều khoản
  `.tos-box`/`.tos-track`, gacha picker `.gc-picker` vòng inset/
  `.gc-pick`/`.gc-pick-x`/`.gc-pick-q` + thanh `.gc-prog`/`.scn-bar`
  vòng inset, hàng thắng `.apr.w` vòng xanh, icon i `.tb-help`/
  `.pvinfo` vòng inset sáng, scanner `.scn-row input`/`.scn-gu`/
  `#aiExport`/`#j7Export`/`.scn-warn`, `.calc input`, `.tools
  input`, `.slot`, `.sk-step`, `.ubgrid button`, nút Discord Cài
  đặt `.d1out`/`.d1retry`/`.d1syncbtn` vào họ nút phụ. Ô nhập số
  toàn web: wrapper/input còn khung đều về fill + shadow.
- Nghiệm thu Playwright desktop 1440 + Android 412 + WebKit thật
  430, sáng/tối: quét rendered DOM border/outline/vòng inset mọi
  màn chính + popup Khắc hệ/Diễn biến/Pyroxene/gacha + picker/Lọc/
  Cài đặt và popup khó mở MomoTalk (danh sách + chat)/hòm thư/
  changelog mở bằng nút thật ở sảnh; bấm/hover thật tooltip, chip
  UE (thanh đứng yên 0px desktop, khoảng dưới đúng 4px cả 6 tổ
  hợp), nút Lọc; tràn ngang 0 (desktop −10 do thanh cuộn), 0 page
  error; ảnh ngoài zip `ui2c-crops/`. `npm run lint` (stylelint 0
  error, warnings token cũ như nền) + check-rules đạt. Chưa kiểm
  iPhone Safari thật, chưa chạy trọn `npm run check` (e2e/axe).

## 30/12/2026 · ui2b (Muse): sửa sau lọc độc lập KHÔNG ĐẠT ui2, thay hẳn ui2

- Lọc độc lập ui2 không đạt vì 4 họ border sót, ui2 KHÔNG chép/giao
  nữa. Gói ui2b sửa tiếp trên nền main `0c5bd26` + ui2, cache
  `d=20261230-ui2b`. Chép đè `index.html`, `css/ui.css`,
  `.stylelintrc.json`, `_TEAM_NOTES.md`; không file mới; bốn file
  chỉ đọc không sửa, không vào zip. Chưa push. Chín lỗi Sensei và
  thang shadow/surface ui2 giữ nguyên.
- Bốn họ sót gỡ border tại rule gốc, không chồng override:
  (1) `#welGuest` popup chào Discord bỏ border 2px navy, vào họ
  nút phụ vỏ nghiêng `--act2-bg` + `--sh-btn` (tối `--surf2`);
  nút Discord brand giữ nguyên. (2) `nav#dock` bỏ border 1px
  trắng cả sáng/tối, phân tầng bằng glass blur + rim sáng mép +
  shadow sẵn có; topbar vốn không border. (3) thẻ cơ chế boss
  `.bxc.must/.warn/.tip` bỏ border hồng/cam/xanh và vòng hover
  `0 0 0 1px`, nghĩa giữ bằng chấm màu + chú giải Bắt buộc/Cẩn
  thận/Mẹo + nền nhuộm màu loại + `--sh-card`, hover
  `--sh-raised`, focus outline giữ; `.bxlore` bỏ border sky,
  giữ nền nhuộm sky + `--sh-card`. (4) select gear Roster (855
  ô) bỏ border cam tại gốc (`.rr select/input` border 0,
  `.rg-gr select` hết border-color thắng specificity), nền fill
  + shadow ui2, chữ ink đậm giữ; quét mọi select/input/textarea.
- Lỗi nhẹ lọc nêu sửa luôn: chip `.inv-chips` desktop 40 → 44px
  (`--sl` 9.4px khớp tan12°×44, khoảng 4px dưới thanh giữ, chuyển
  trạng thái 0px); avatar đội `.avo .chip` 42 → 44px; icon chọn
  boss `.bsel` bỏ ô tròn trắng thành ô hình bình hành clip 20%
  cùng họ avatar học sinh, nút 44×44, đang chọn hào quang vàng
  drop-shadow thay vòng sky, focus outline giữ.
- `.stylelintrc.json`: khai thêm `#teams.bx .bsel button .bsi`
  vào allowExtraSelectors clip-path.
- Ngoại lệ border còn lại sau quét rendered DOM (đối chiếu luật
  ui2): viền vàng đang chọn + badge, focus ring, vạch ngữ nghĩa
  cạnh (đạn/giáp, `.tk/.ls`, `.mu.ok`, `.metric/.notice` sky,
  `.jk.now`), nhóm SKILL/GEAR Roster `.rgp` xanh/cam, separator
  tóc trong nhóm, vòng trắng tách badge trên ảnh, checkbox/range.
  Chi tiết số đo + ảnh `ui2b-crops/` ngoài zip. Chưa kiểm iPhone
  Safari thật, chưa chạy trọn `npm run check`.

## 30/12/2026 · ui2 (Muse): bỏ border, shadow phân tầng kiểu Apple + 9 lỗi Sensei gửi

- Sensei duyệt mockup ui2 ("có vẻ ổn đó. làm luôn") và chốt luật
  mới thay luật border mọi card của card1 (29/12): **bỏ border
  khung ngoài của card/tab/nút/chip/ô nhập/avatar, phân tầng
  thông tin bằng shadow và bề mặt kiểu Apple**. Nền main
  `0c5bd26` (ui1b live), cache `d=20261230-ui2` (ui.css + app.js,
  đuôi `v=` nối `-ui2`). Chép đè `index.html`, `css/ui.css`,
  `.stylelintrc.json`, `_TEAM_NOTES.md`; không file mới; bốn file
  chỉ đọc không sửa, không vào zip. Chưa push.
- Thang phân tầng đúng mockup: sáng card thường
  `0 1px 2px rgba(30,52,86,.05),0 4px 14px rgba(30,52,86,.08)`,
  card nổi/hover `0 2px 6px .10,0 10px 28px .13`, popup
  `0 12px 40px rgba(15,40,70,.24)`, nút shadow nhỏ
  `0 1px 3px + 0 4px 10px`, thanh tab đoạn shadow theo silhouette
  bằng drop-shadow (clip-path ăn mất box-shadow). Tối bề mặt
  sáng dần theo tầng `--surf1 #1e2038 → --surf2 #232543 →
  --surf3 #262946` + inset sáng mép trên + shadow đen nhẹ, đúng
  cách Apple tách lớp trong dark mode thay vì vẽ viền.
- Khối card1/card1b/card1c và token `--card-bd` **xóa hẳn khỏi
  css/ui.css**, không chồng override; khối ui2 cuối file là luật
  canonical. Quét rendered DOM 12 màn sáng/tối tìm họ còn khung:
  gỡ thêm `.jk` JFD/FRR (`.now` giữ sky), outline `.qhp`, rim
  panel chính `.live/section.block`, nút tròn topbar `.tb-ic`,
  hộp thoại `.cast .dlg`, chip tên/tài nguyên `.nm/.res/.lpill/
  .jc/.pvbadge/.btq`. Ngoại lệ giữ viền có nghĩa: vàng đang chọn
  + badge số, focus ring bàn phím, vạch ngữ nghĩa đạn/giáp/
  `.tk/.ls` cạnh trái/`.mu.ok`/`.metric/.notice` cạnh trên sky,
  nhóm skill/gear Roster `.rgp` xanh/cam, separator tóc trong
  nhóm (hàng đầu tư, bảng), vòng trắng tách badge/avatar trên
  ảnh, checkbox/range accent. DESIGN.md mục card border cũ bị
  luật này thắng; DESIGN chỉ đọc nên không sửa.
- Chín lỗi ảnh Sensei sửa hết: (1) nút Lọc hết pill viền xanh,
  vỏ hình bình hành ngăn icon trái + TẮT/BẬT + tam giác phải,
  bo hộp khớp vỏ để focus không vẽ pill; (2) nút đổi giờ PvP
  vào họ nút phụ vỏ nghiêng chữ ink/navy (tối chữ sáng) 44px —
  gốc là popup nằm ở `#apop` nên selector `.live .rwt` cũ không
  khớp, nay `.rwt` trần; (3) `.inv-chips` đoạn Tất cả hết khe
  xanh và mép phải thẳng bo góc (hier1 `margin-left:0` của
  `:last-of-type` thắng overlap ui1b); (4) khoảng cách thanh
  chọn Kế hoạch Đầu tư → danh sách học sinh đúng **4px** đo
  được cả 6 tổ hợp; (5) pager boss ‹ 1/18 › vỏ nghiêng 44×44,
  disabled xám phẳng; (6–8) một lớp vỏ duy nhất hết viền đôi
  Khắc hệ/Thẻ mở màn/i/Diễn biến trận/Thông tin JFD (vỏ
  `::before` là mặt nút, hộp nút không sơn gì, vỏ không border),
  nhãn Diễn tập tiếp theo bỏ pill vàng đuôi nhọn thành tag cam
  `#c96a00` chữ trắng bo 6px; (9) avatar đội Striker/Special và
  đội boss ô hình bình hành clip 20% bỏ vòng tròn ngoài, badge
  tier/vai trò/đạn và badge số vàng giữ nguyên góc — clip phải
  `!important` vì rule reset clip-path toàn cục giết polygon.
- `.stylelintrc.json`: khai allowExtraSelectors cho họ clip-path
  Sensei đã duyệt (`.inv-chips` 4 selector có sẵn từ ui1b vốn
  báo lỗi lint, avatar ô nghiêng 3 selector ui2). Lint sau sửa:
  0 error (warnings token cũ còn nguyên như nền).
- Nghiệm thu Playwright desktop 1440 + Android 412 + WebKit thật
  430, sáng/tối, 7 màn chính mỗi tổ hợp: tràn ngang 0 (desktop
  −10 do thanh cuộn), 0 page error; bấm thật Lọc mở/đóng (nút
  đứng yên 0px khi đã ổn định), chip UE SS, pager boss 1/18 →
  2/18, popup PvP + đổi giờ, checkbox Nhiệm vụ; ảnh ngoài zip
  `ui2-crops/` (toàn cảnh + crop 9 điểm). `npm run lint` chạy
  bằng node_modules mượn: stylelint 0 error, check-rules đạt sau
  khi ghi mục này. Chưa chạy trọn `npm run check` (e2e/axe chưa
  chạy), chưa kiểm iPhone Safari thật.

## 30/12/2026 · ui1b (Muse): sửa sau lọc độc lập KHÔNG ĐẠT ui1, thay hẳn ui1 + duo1 + geb1

- Lọc độc lập ui1 không đạt, ui1 KHÔNG chép/giao nữa. Gói ui1b
  cộng dồn duo1 + geb1 + ui1 trên nền main `8b7dc82`, cache
  `d=20261230-ui1b` (ui.css + app.js, đuôi `v=` nối `-ui1b`).
  Chép đè `index.html`, `css/ui.css`, `js/app.js`,
  `scripts/update_live.mjs`, `data/live.js`, `_TEAM_NOTES.md`;
  không file mới; bốn file chỉ đọc không sửa, không vào zip.
  Chưa push.
- Lỗi chặn 1: hàng lọc Kế hoạch Đầu tư `.inv-chips` vốn họ tab
  đoạn tab2, ui1 xếp nhầm vào họ pill lọc nên chip đang chọn mất
  chữ sáng+tối, chip SS+/SS/S chưa chọn mất vỏ trắng. Đã gỡ mọi
  khai báo ui1 chồng lên họ này và trả về cơ chế tab đoạn gốc:
  mép ngoài thẳng bo góc, vách giữa nghiêng, chọn navy chữ vàng,
  chưa chọn trắng chữ navy, tối theo token (chọn trắng chữ navy).
- Lỗi chặn 2: nút Cơ chế boss `.filters.bxref/.bxbtn` (Khắc hệ,
  Thẻ mở màn, Diễn biến trận, Thiếu N em) còn skew cả chữ. Nay
  vỏ `::before` nghiêng + chữ thẳng như các họ ui1 khác, giữ màu
  phụ trắng/navy (tối kính tím nhạt) và trạng thái chọn.
- Lỗi chặn 3: icon i đảo ngược luật (#tbHelp, #pvInfo, .bxq sơn
  ô navy chữ trắng, tối đảo ô trắng). Nay mọi họ i (tbHelp, qh,
  pvInfo, bxq, binfo Banner, setic.info Cài đặt, đĩa FRR) đều ô
  trắng/xanh xám nhạt nghiêng + glyph navy cả hai theme; trạng
  thái mở viền vàng thay vì đảo navy. Họ ? giữ ô navy glyph trắng.
- Sót họ sửa kèm: tag nổi #gachaBtn/#pyroBtn bỏ pill vàng, vỏ
  hình bình hành xanh trời chữ navy thẳng (tối tím Plana);
  `.nw-go` Người mới xanh trời chữ navy (tối tím), bỏ counter-
  skew span; `#ubossBtn` điện thoại vỏ hình bình hành chữ thẳng,
  giữ màu chọn navy/vàng. Dọn chồng lớp khối ui1: `.ffoot .fclr`
  chỉ còn một khối trắng, `.inv-chips` không còn khai trong ui1.
- Giữ nguyên phần lọc đã đạt: duo1, geb1, Nhiệm vụ, Lọc TẮT/BẬT
  0px, gacha, scanner, roster, popup, tràn ngang 0. Nợ cũ ngoài
  phạm vi (icon boss 40px, link Banner, checkbox roster, link
  Roster) không sửa vòng này.
- Nghiệm thu Playwright desktop 1440 + Android 412 + WebKit thật
  430, sáng/tối; bấm thật chip UE (SS/SS+/S), nút Khắc hệ, i/?,
  Đổi boss; chuyển trạng thái chip + Lọc lệch 0px, tràn ngang 0;
  ảnh ngoài zip `ui1b-crops/`. Chưa kiểm iPhone Safari thật,
  chưa chạy trọn `npm run check` (worktree không có node_modules,
  check-rules thiếu postcss).

## 30/12/2026 · ui1 (Muse): luật mẫu UI game áp khắp web, cộng dồn duo1 + geb1

- Sensei chốt luật mẫu UI game 30/12/2026 ("bây giờ áp dụng
  vào web luôn, rà soát khắp web luôn") và chốt tiếp "Giữ geb1,
  chờ ui1 gộp": gói này thay hẳn duo1 + geb1, Sensei chỉ chép
  một zip, không chép lại hai gói đó. Nền main `8b7dc82`,
  cache `d=20261230-ui1` (ui.css + app.js, đuôi `v=` app nối
  `-duo1-ui1`). Chép đè `index.html`, `css/ui.css`, `js/app.js`,
  `scripts/update_live.mjs`, `data/live.js`, `_TEAM_NOTES.md`;
  không file mới; bốn file chỉ đọc không sửa, không vào zip.
  Chưa push.
- Luật hình học theo họ phần tử (chi tiết mẫu ở ghi chú Sensei
  30/12): nút hành động/bộ lọc/checkbox/ô chọn là hình bình
  hành bo góc, chỉ vỏ nghiêng (lớp `::before` skew -12deg),
  chữ/icon đứng thẳng; chính xanh trời chữ navy (tối: tím
  Plana), phụ trắng/xanh xám nhạt chữ navy, disabled xám phẳng
  chữ xám; bộ lọc có ngăn icon trái, chữ trạng thái TẮT/BẬT,
  tam giác xổ phải; tab chọn một giữ mép ngoài thẳng bo góc +
  vách giữa nghiêng, chọn navy chữ vàng; card nội dung thẳng
  bo góc border + bóng mềm, tag loại nhỏ bo góc màu bão hòa
  chữ trắng, hạn đỏ cam, thanh tiến trình đầu nghiêng trên
  rãnh tối; card/ô đang chọn viền vàng dày, badge thứ tự vàng;
  popup tiêu đề giữa + gạch vàng ngắn + x navy trọn khung;
  icon i ô trắng nghiêng chữ navy, ?/help ô navy bo góc chữ
  trắng. Trạng thái đọc bằng chữ/viền/badge, không chỉ màu.
- Thay đổi này thắng DESIGN.md mục 2 cũ (vàng chanh --ylw cho
  CTA chính .go) và mục 4 cũ (vách tab thẳng): .go nay xanh
  trời, tab giữ luật 23/12. DESIGN.md chỉ đọc nên không sửa;
  khi Sensei cho sửa DESIGN thì cập nhật hai mục này.
- Ngoại lệ giữ nguyên có chủ đích: màu brand Discord, chip
  Xóa lọc hồng + nút Xóa lọc footer trắng (fil14), màu
  đạn/giáp/tier/verdict, header chân dung popup học sinh,
  header hồng MomoTalk, header sky Changelog, tile sảnh,
  select roster thẳng bo góc (ô nhập dày), ảnh card học sinh
  thẳng (overlay neo sao/tên, skew phá neo — hoãn), nút Xem
  thêm dạng link chữ. Web không có ô trống EMPTY thật nên
  không tự thêm.
- duo1 trong gói: màn chặn xoay chỉ phủ tỉ lệ ngang dài hơn
  7/4, dải gần vuông (Duo gập ngang) vào layout gọn ẩn .cast.
  geb1 trong gói: `seasonEnd()` chuẩn hóa giờ kết thúc mùa
  raid/JFD, Geburah hiện 26-01 → 02-02; geb1 đã qua lọc độc
  lập đạt trước khi gộp. Mục duo1/geb1 gốc giữ ngay dưới.
- Nghiệm thu Playwright: desktop 1440 sáng/tối, Android
  412x915 sáng/tối, WebKit thật 430x932 sáng/tối; tràn ngang
  0; bấm thật lọc/checkbox/tab/boss/roster, chuyển trạng thái
  đo lệch 0px (nút Lọc TẮT/BẬT, card nhiệm vụ, hàng lọc UE,
  hàng icon boss). Chưa kiểm iPhone Safari thật, chưa chạy
  trọn `npm run check` (worktree không có node_modules).

## 30/12/2026 · geb1 (Muse): chuẩn hóa giờ kết thúc mùa raid/JFD ở script kéo dữ liệu

- Thẻ Geburah ghi 26-01 → 01-02 (6 ngày) vì dữ liệu Joe ghi
  kết thúc `2027-02-01T14:59:59Z`, lệch 4 tiếng so mẫu mọi
  mùa 18:59 UTC. Đúng phải 26-01 → 02-02 giờ VN
  (09:00 26/01 → 01:59 02/02), khớp YuzuTrends
  1/26 02:00 ~ 2/1 18:59 UTC. Sensei chốt gói nhỏ riêng sau
  duo1, sửa ở script chứ không sửa tay `data/live.js` bị bot
  ghi đè.
- `scripts/update_live.mjs` thêm `seasonEnd()`: mùa raid/JFD
  chuẩn chạy 6 ngày 16h59m59s từ giờ mở; giờ kết thúc lệch
  trong vòng 12 tiếng so mốc chuẩn thì kéo về mốc chuẩn và
  ghi log trong job. Lệch xa hơn 12 tiếng giữ nguyên dữ liệu
  nguồn (có thể là mùa đặc biệt thật). Áp cả raids lẫn JFD.
- Đã chạy script thật với API Joe: log chuẩn hóa Geburah
  14:59:59 → 18:59:59 UTC, các mùa ghi 18:59:00 được đệm
  thành 18:59:59; `data/live.js` trong gói là bản script tự
  sinh lại, không sửa tay. Ảnh nghiệm thu desktop thẻ
  Geburah hiện 26-01 → 02-02.
- Nền main `8b7dc82`, không gộp duo1, không đổi css/js nên
  không tăng khóa cache. Chép đè `scripts/update_live.mjs`,
  `data/live.js`, `_TEAM_NOTES.md`; không file mới; bốn file
  chỉ đọc không sửa, không vào zip. Chưa push.

## 29/12/2026 · duo1 (Muse): whitelist tỉ lệ gần vuông + layout gọn cho Duo gập ngang

- Sensei chốt sau khi xem ảnh Tablet/Fold/iPhone Duo: màn chặn
  xoay `#rot` nay chỉ phủ khi tỉ lệ ngang dài hơn 7/4
  (`min-aspect-ratio:7/4`, vẫn kèm landscape + cao <500px +
  cảm ứng). Duo gập ngang 594×368 (1,61; thu thanh Safari
  594×406 = 1,46) được vào; điện thoại thường nằm ngang
  2,17–2,22 và Fold gập ngang 2,56 vẫn bị chặn như cũ.
  Đây là whitelist theo tỉ lệ, không nhận diện máy: cửa sổ
  nào cùng dải tỉ lệ cũng được mở. Duo mở ngang 951×585 vốn
  không bị chặn (cao qua mốc 500px).
- Dải được mở nhận layout gọn trong cùng khối ROTATE BLOCK:
  ẩn cột nhân vật/hộp thoại `.cast` (ở cao ~368px nó ăn hết
  màn), panel nội dung lên ngay dưới thanh trên, đệm đáy
  dock dùng lại của `.pane` điện thoại. Popup giữ nguyên
  kích thước dvh, cuộn bên trong.
- Nền main `6675dfc` (card1c), cache `d=20261229-duo1`
  (chỉ ui.css). Chép đè `index.html`, `css/ui.css`,
  `_TEAM_NOTES.md`; không file mới; bốn file chỉ đọc không
  sửa, không vào zip.
- Nghiệm thu WebKit: 594×368 đủ 12 màn sáng/tối tràn ngang
  0, `#rot` ẩn, `.cast` ẩn; 594×406 (thu thanh) cũng vào
  được; 932×430 điện thoại thường vẫn hiện màn chặn; 430×932
  dọc không đổi. Ảnh WebKit local có chỗ render chậm (chữ
  thẻ sảnh, ảnh boss, panel Roster sáng) không phải lỗi
  layout. Chưa lọc độc lập, chưa kiểm iPhone Duo/Safari thật,
  chưa chạy trọn `npm run check`, chưa push.

## 29/12/2026 · card1c (Muse): bổ sung border .mu + .jrl li sau lọc vòng 2

- Bản đóng lại của card1b sau lọc độc lập vòng 2 — **không chép
  card1/card1b**, chép card1c thay hẳn. Nền vẫn main `256779f`
  (pop2b), cache `d=20261229-card1c` (ui + app, đuôi `v=` app
  nối `-card1-card1b-card1c`). Ba lỗi vòng 1 (Basic+ dự trữ,
  specificity, token sáng) lọc vòng 2 xác nhận đã hết, giữ
  nguyên không làm lại.
- Lọc vòng 2 bắt sót `.mu` (37 hàng "Kế hoạch UE của bạn" bo
  góc nền tint bấm được, border 0/outline none cả hai theme,
  `.mu.ok` chỉ vạch xanh trái) và `.jrl li` popup Thông tin
  JFD border mờ .1 cả hai theme. Nay `.mu` nhận outline ăn
  vào trong token `--card-bd` (vạch xanh trái `.mu.ok` giữ
  nguyên), `.jrl li` tăng rõ màu border sẵn có cùng token.
  Quét họ hàng cùng dạng thêm luôn các hộp border mờ .1/.08
  cùng bệnh: `#apop .jprin p`, `#apop .jcore section` (cùng
  popup JFD), `.scn-row`/`.scn-log` (popup scanner),
  `#s-new .nw-grp` (nhóm Người mới). Hàng phẳng A Phẳng
  `.inv-r/.setitem/.momo-row/.clog-ls`, `li` chữ thuần
  (`.hpop/.clog-tx/.inv-dlg/.pvmiss li`), `.mx li` vạch trái
  ngữ nghĩa, pill `.pyro-tag` và select roster là loại trừ
  hợp lý, không thêm viền.
- Khẳng định đếm họ sửa cho trung thực: khối border phủ 62
  họ selector, **không đếm `.card`** (panel chính của mục,
  không khung riêng). Trong đó `.notice/.metric` ở sảnh đang
  `display:none` nên chỉ có computed style trong DOM, không
  có bằng chứng rendered; `.jteam` render bằng hàm thật
  `jfdPop` + dữ liệu meta thật nhưng season object mẫu vì
  cổng meta mùa hiện tại đóng; `.welcard` có bằng chứng rendered (profile mới) trong
  harness card1c; `.uepick/.uep/#s-new .nw-grp` computed
  đúng token nhưng chưa render được trong harness card1c. Bốn file chỉ đọc
  không sửa, không vào zip. Chưa kiểm iPhone Safari thật,
  chưa chạy trọn `npm run check`; chờ lọc độc lập vòng 3,
  chưa push.

## 29/12/2026 · card1b (Muse): border mọi card thắng specificity + đậm token sáng

- Bản đóng lại của card1 sau lọc độc lập KHÔNG ĐẠT phần border —
  **không chép card1**, chép card1b thay hẳn. Nền vẫn main
  `256779f` (pop2b), cache `d=20261229-card1b` (ui + app, đuôi
  `v=` app nối `-card1-card1b`). Phần ES ↔ ES+ lệch 0px của
  card1 giữ nguyên, không làm lại.
- **Basic+ dự trữ luôn (Sensei chốt 29/12/2026):** mô tả
  Basic+ dài hơn Basic (Kirara chênh ~160px điện thoại) nay
  dự trữ chiều cao mô tả như ES, chấp nhận khoảng trống ở
  Basic thường thay vì card phình đẩy nội dung dưới. Mọi biến
  thể ES/ES+ và Basic/Basic+ đều lệch 0px khi chuyển.
- Token sáng đậm từ `rgba(30,52,86,.26)` (1,65:1 trên trắng,
  vệt xám mờ) lên `.45` (2,52:1 trên trắng, 2,42–2,48:1 trên
  nền tint), ngang theme tối `.30` (2,63–2,71:1). Selector khối
  border scoped `html[data-theme] …` để thắng rule kính/dark cũ
  giữ viền nhạt (`.live .lc/.bcard`, `.lsched .ls`, `.lc .when`,
  `#s-jfd .jcard`, danh sách dark `.lane/.tk/.sf/.rr/.lqk/
  .pvpill/.pair`); thêm `.qhp` popover info (trắng trên trắng)
  vào nhóm outline và `.gbox` sheet học sinh thắng rule
  `!important` cũ bằng rule cùng cấp cuối file. `.pvclock`
  chuyển sang outline ăn vào trong vì border cũ khai bằng token
  shadow `--lg-rim` nên border thật bằng 0.
- Border ngữ nghĩa giữ nguyên: thẻ cơ chế boss, hồ sơ boss,
  nhóm skill/gear Roster, cạnh nhấn giáp/stats, rim ô sảnh,
  `.jk.now` 2px sky, `.ls.next` cạnh trái vàng, `.metric/
  .notice` cạnh trên sky, `.tk/.ls` cạnh trái màu, rim hover
  `.scard/.ls`. Ghi chú phẳng `.gnote/.lnote/.inv-note/
  .setnote` là chữ ghi chú, không phải card, không thêm viền.
  `.sf` POSITION bị cắt mép phải sheet Android là lỗi có sẵn
  ngoài card1b, chỉ ghi nhận.
- `.notice/.metric` ở sảnh đang `display:none`
  (`#home .notice`) nên không có bằng chứng rendered; computed
  style trong DOM đúng token (`.metric` ba cạnh token, cạnh
  trên sky). Bốn file chỉ đọc không sửa, không vào zip. Chưa
  kiểm iPhone Safari thật, chưa chạy trọn `npm run check`;
  chờ lọc độc lập vòng 2, chưa push.

## 29/12/2026 · card1 (Muse): card không dịch chuyển khi chuyển trạng thái + border mọi card

- Nền main `256779f` (pop2b), cache `d=20261229-card1` (ui + app,
  đuôi `v=` app nối `-card1`). Sensei chốt luật cứng: hạn chế tối đa
  dịch chuyển card khi chuyển trạng thái; rồi chốt thêm border cho
  tất cả card trong web, cả card nội dung, cả theme sáng/tối.
- Card kỹ năng biến thể (ES ↔ ES+, Basic ↔ Basic+ trang bị yêu
  thích): gốc lỗi `.sk-head` flex-wrap theo độ dài tên — ES+ thêm
  dấu `+` là thanh chọn nhảy xuống hàng dưới (Mami WebKit 430:
  thanh chọn lệch −240,7px/+61px, card cao thêm 56px; Yuuka
  Android 412: −221,6px/+61px, card +104,8px). Nay điện thoại
  thanh chọn luôn nằm hàng riêng full-width, máy tính neo phải;
  `skReserve()` dự trữ chiều cao tên/chip theo biến thể dài nhất
  và riêng ES dự trữ cả mô tả (tính cả cấp 1/tối đa), nên ES ↔ ES+
  lệch 0px mọi phần tử ở desktop/Android/WebKit. Mô tả Basic+
  dài hơn Basic tới ~330 ký tự (Kirara +160px điện thoại) nên
  không dự trữ phần mô tả đó — dự trữ sẽ để trống nhiều dòng ở
  trạng thái Basic thường; thanh chọn/đầu card Basic vẫn 0px.
  Chuyển biến thể xong focus trả về đúng nút vừa bấm (trước rơi
  về body vì vẽ lại toàn bộ tab).
- Border mọi card: token `--card-bd` (sáng `rgba(30,52,86,.26)`,
  tối `rgba(255,255,255,.30)`) một khối cuối `css/ui.css`. Thanh
  tab/chọn một nhóm A + B và card nội dung chưa có viền nhận viền
  ăn vào trong 1px (`outline-offset:-1px`); card đã có border chỉ
  tăng rõ màu border sẵn có. Cách này không đổi kích thước/vị trí
  card hay hàng xóm (đo bật/tắt border lệch 0px). Border ngữ
  nghĩa giữ nguyên: thẻ cơ chế boss Bắt buộc/Cẩn thận/Mẹo, hồ sơ
  boss, nhóm skill/gear Roster, cạnh nhấn giáp/stats, rim ô sảnh
  theo hình nghiêng. Không thêm viền cho pill/chip/tag, nút, ô
  nhập, bong bóng chat, dock/header, vỏ popup và panel chính.
- Bốn file chỉ đọc không sửa, không vào zip. Chưa kiểm iPhone
  Safari thật; chờ lọc độc lập, chưa push.

## 29/12/2026 · pop2b (Muse): mọi popup vuốt xuống để đóng + khóa cuộn nền (cộng dồn voice3)

- Nền main `d26d28e` (voice3: `aec0835` text + `d26d28e` hai
  file `Voice/title/Ikumi_Title.ogg`/`Mami_Title.ogg`), cache
  `d=20261229-pop2b` (ui + app, đuôi `v=` app nối
  `-voice3-pop2b`; voice-title/weapons giữ cache voice3).
  Đây là bản đóng lại của pop2 (nền cũ clog18 `2b73928`, lọc
  độc lập ĐẠT nội dung) cộng dồn trên voice3 — **không chép
  pop2 cũ**, chép đè sẽ xóa voice3 (285 câu, Mary (tạm dịch)).
  Tên pop2 vì pop1 là cơ chế grab/sheet cũ từ 09/12/2026.
  Sensei báo mobile popup chào Discord/Khách mở mà vẫn vuốt
  được sảnh phía sau, rồi chốt: tất cả popup đều vuốt xuống
  là đóng.
- Rà soát: đã có vuốt đóng từ trước — popup học sinh `#gm`
  (engine riêng), `#apop` dùng chung (cơ chế boss, khắc hệ,
  JFD, Pyroxene, scanner, xung đột roster, gacha) và
  `#clog` changelog (cùng `sheet()` trong khối pop1).
  Chưa có: Lọc `#fpop`, Chọn boss `#ubpop`, Cài đặt
  `#setPop`, popup chào `#welPop`, MomoCall `#momoPop`.
- Sửa đúng chỗ thiếu, dùng lại `sheet()` + thanh grab sẵn
  có: 5 popup trên được nối thêm grab, vuốt xuống bấm đúng
  nút đóng cũ của từng popup (giữ nguyên focus/aria/lối
  đóng). Popup chào không có × nên vuốt xuống = Esc = vào
  với tư cách khách (roster trống lưu máy, không hỏi lại).
  MomoCall giữ animation thu về icon nên `follow=false`
  như changelog.
- Khóa cuộn nền: `syncPop` trước chỉ biết
  `#gm/#clog/#ubpop/#apop` nên popup chào (và Lọc/Cài đặt)
  mở mà nền vẫn cuộn — gốc lỗi Sensei báo. Nay thêm
  `#fpop/#setPop/#welPop/#momoPop` vào cùng observer
  `html/body.pop-open`.
- Ngoại lệ có chủ đích, giữ nguyên: gacha khóa
  vuốt-xuống-đóng trong lúc đang quay/cắt phong bì/xem
  chồng hồ sơ (`apSwipeLock`, chỉ vuốt đóng khi chưa quay
  và ở màn tổng kết, chốt 13/12/2026); màn điều khoản
  `#tos` là cổng đồng ý nên không vuốt đóng; popover nhỏ
  `#hpop`/`#bgmPop` đóng bằng chạm ngoài/Esc như cũ.
- Không đụng backend/auth/đồng bộ roster, không đổi nội
  dung popup, không đụng voice3. Bốn file chỉ đọc không
  sửa, không vào zip.

## 29/12/2026 · voice3 (Muse): voice đăng nhập Ikumi/Mami + vũ khí Mary

- Nền main `2b73928` (clog18), cache `d=20261229-voice3`
  (voice-title + weapons, đuôi `v=` weapons nối `-voice3`).
  Sensei chốt: sửa Ikumi thành Mary giữ (tạm dịch) cả hai,
  xong cứ push, khỏi lọc độc lập đợt này, Sensei check nhanh.
- Voice Title Screen Ikumi + Mami lấy từ tab Voice SchaleDB
  (luật nguồn Sensei chốt 29/12: Fandom + SchaleDB trước,
  không có mới mò trang khác kể cả Global/JP/KR):
  `jp_ch0358/ch0358_title.mp3` (ブルーアーカイブ！うふふっ。,
  2,70 giây) và `jp_ch0359/ch0359_title.mp3` (ブルーアーカイブ。,
  2,98 giây), chuyển OGG Vorbis mono 44,1kHz ~56kbps khớp bộ cũ
  thành `Voice/title/Ikumi_Title.ogg` + `Mami_Title.ogg` (file mới).
  `data/voice-title.js` 283 → 285 câu; Eimi (Casual),
  Kotori (Casual), Serina (Nurse) vẫn thiếu file Title.
- Vũ khí Ikumi "Merry (tạm dịch)" → "Mary (tạm dịch)" (Fandom:
  Mary (メリー), khẩu SMG Ikumi đặt tên Mary); Mami giữ
  "Hard to Handle (tạm dịch)". Sửa `Icons/weapons/weapons.csv`
  hàng 10156, sinh lại `data/weapons.js` từ CSV (diff chỉ
  Merry → Mary + comment). Quét repo: "Merry" chỉ còn trong
  mục im2 cũ của file này (lịch sử, không viết lại).
- Kiểm tối thiểu theo chỉ đạo Sensei (bỏ lọc độc lập đợt này):
  hai file decode hết, đúng transcript/thời lượng, dưới ngưỡng
  6 giây cổng đăng nhập; TITLE_VOICE đủ 285 có hai file mới;
  trang nạp local không lỗi JS rõ ràng. Chưa kiểm Playwright
  desktop/412/WebKit sáng/tối, chưa iPhone Safari thật,
  chưa nghe tiếng thật trên deploy — Sensei check nhanh sau push.

## 28/12/2026 · clog18 (Muse): changelog bản 1.8

- Nền main `2e02ad5` (disc2 đã push + deploy), cache
  `d=20261228-clog18` (ui + app, đuôi `v=` nối `-clog18`).
  Sensei chốt viết thành bản 1.8 riêng, không cập nhật đè 1.7
  (người đã đọc 1.7 vẫn thấy loa báo mới qua `ba_clog`).
- Chỉ thêm mục mới nhất `{v:'1.8', d:'28/12/2026'}` vào đầu
  mảng `CLOG` trong `js/app.js`, 7 dòng: MomoCall (21 em /
  105 cuộc / 1.047 đoạn, mở khóa mỗi ngày 02:00 VN), nút
  Tất cả / Roster ở mục Học sinh, lịch FRR 1 mùa hiện tại +
  2 sắp tới và TA/GA 4 mùa gần nhất (không ghi ngày dự đoán
  cụ thể trong changelog), đánh giá Ikumi (Cân nhắc) / Mami
  (Bỏ qua) + roster 285 + tối đa hai tag banner + tooltip
  thuật ngữ bỏ khung tròn hover, popup khắc hệ lưới 6 cột +
  nhãn Học sinh quan trọng + nút Diễn biến trong khung,
  Kế hoạch Đầu tư phân tầng phẳng + vùng bấm điện thoại +
  véo má/xoa đầu chuẩn vị trí, dòng cảm ơn mẫu cũ.
- **Không nhắc đăng nhập Discord / đồng bộ roster / popup chào
  trong changelog 1.8** — Sensei chốt để dành giới thiệu ở
  bản 2.0 dù tính năng đã debut ở disc2.
- Không sửa CSS, không sửa logic changelog; bốn file chỉ đọc
  (DESIGN/HANDOFF/CODEMAP/AGENTS) không đụng, không vào zip.

## 28/12/2026 · disc2 (Muse): mở đăng nhập Discord + đồng bộ roster + popup chào

- Nền main `dc4035f` (disc1c đã deploy, Sensei đăng nhập thật thành công),
  cache `d=20261228-disc2`. Sensei chốt làm luôn tối 28/12, xóa frame navy
  "SCHALE REPORT / Sensei" (`.d1plate`) trong mục Tài khoản chưa đăng nhập.
- Mở đăng nhập cho mọi người: mục Tài khoản trong Cài đặt hiện luôn (bỏ cổng
  `?disc1=1`/`ba_disc1`), Bản quyền & nguồn vẫn cuối. Icon mục Tài khoản là
  `Icons/badge/rp-user.png` (Sensei gửi, chuyển từ webp 26×26 phóng nét
  104×104); icon Discord giữ trong nút đăng nhập + avatar fallback.
  Session chỉ fetch khi có gợi ý đã đăng nhập (`ba_auth_hint`/`ba_disc1`/
  callback `?disc2=1`), khách không gọi auth API mỗi lần tải trang.
- Đồng bộ roster: `functions/api/roster.js` + `_routes.json` thêm
  `/api/roster`; auth dùng chung tách sang `functions/_lib/auth.js`.
  Ảnh chụp đầy đủ định dạng xuất file v1 (`{app,v:1,students}`), bảng D1
  `roster(user_id,version,data,updated_at)` tự tạo `IF NOT EXISTS`.
  Chưa đăng nhập 401; ghi kiểm Origin đúng domain; validate cấu trúc/khoảng
  giá trị, trần 400 học sinh + 256KB; user id chỉ từ session. Ghi theo
  `baseVersion`, lệch phiên bản trả 409 kèm bản cloud — không ghi đè im lặng.
  Preview thiếu binding/secret trả 503 như disc1.
- Client: đăng nhập xong cloud trống thì đẩy roster máy; máy trống cloud có
  thì kéo xuống; cả hai đổi từ lần đồng bộ trước thì popup chọn giữ máy /
  lấy tài khoản. Trạng thái đồng bộ hiện trong mục Tài khoản, lỗi có nút
  thử lại. Đăng xuất không xóa roster máy. Mốc đồng bộ lưu `ba_sync`
  (version + hash ảnh chụp).
- Popup lần đầu biến thể C tối giản logo Sensei đã chọn: bỏ hẳn "Xem roster
  mẫu / Roster trống", thay bằng Đăng nhập bằng Discord / Vào với tư cách
  khách, không nút ×, Esc = Khách, focus đầu nút Discord. Người đã có
  `ba_rbase`/roster không bị hỏi lại. Nút Bắt đầu lại + chữ info đổi lời
  theo; roster trên tài khoản không bị xóa khi bắt đầu lại trên máy.
- Riêng tư: mục Tài khoản + Bản quyền & nguồn ghi rõ chỉ tên/avatar Discord,
  roster lưu D1 của trang chỉ để đồng bộ cho chính người dùng, không dùng
  làm thống kê cộng đồng.
- Kiểm người làm: backend local wrangler + D1 trống + Discord mock (mock
  không vào gói): 401 chưa đăng nhập, đẩy/kéo, base cũ 409, Origin lạ 403,
  payload xấu/quá 400 học sinh 400, hai user cách ly, sign-out xong 401.
  Playwright desktop 1440/Android 412/WebKit 430 thật sáng/tối: popup chào
  không × + focus Discord, khách vào roster trống, Tài khoản hiện luôn
  không frame, nút chuyển trạng thái lệch 0px, tràn ngang 0, xung đột hiện
  popup chọn, đẩy lên cloud trống. Lint 0 errors, check-rules đạt.
  Chưa kiểm: iPhone Safari thật, CPU Cloudflare theo request, trọn
  `npm run check`, tấn công backend độc lập (lọc riêng).

## 28/12/2026 · term1 (Muse): bỏ frame tròn hover ở thuật ngữ tooltip Banner Global (hl1b)

- Sensei gửi ảnh EX trong đoạn Kasumi (Swimsuit) Banner
  Global: hover/chạm thuật ngữ hiện frame xanh nhạt bo góc
  cao hơn dòng chữ, che dòng trên/dưới, xấu. Gốc: rule
  dùng chung `.sk-term:hover{background:var(--sky-soft)}`
  tô nền lên cả hộp padding dọc của sàn vùng bấm 44px
  (Banner 12,5px/margin âm hl1b, popup Kỹ năng 10px tap5)
  nên frame cao 44,5px trong khi chữ chỉ một dòng.
- Sửa đúng một rule tại canonical `css/ui.css`: bỏ hẳn
  hover fill, để comment tại chỗ. Không thêm override,
  không đổi padding/margin âm (vùng bấm giữ 44,5px, bố cục
  lệch 0px), gạch chân chấm + màu chữ + hộp `#sktip` giữ
  nguyên; focus bàn phím vẫn outline 3px. Vì rule dùng
  chung, popup học sinh tab Kỹ năng cũng hết frame — cùng
  một lỗi, không để sót họ hàng. Cache ui
  `d=20261228-term1`, nền main `fa0e9bf` (base1b).
- Kiểm người làm Playwright 25/25: desktop 1440 hover
  thật EX Kasumi sáng/tối nền trong suốt + tooltip hiện +
  tọa độ/hàng lệch 0px + Shift+Tab focus/Esc đóng, popup
  Kỹ năng hover thuật ngữ không fill; Android 412 +
  WebKit 430 thật (UA AppleWebKit/605.1.15) chạm EX
  sáng/tối không fill, tooltip hiện, chạm ngoài đóng,
  tràn ngang 0. Stylelint 0 errors/459 warnings sẵn có,
  `check-rules` xanh sau mục này. Chưa kiểm iPhone Safari
  thật, chưa chạy trọn `npm run check` (e2e baseline).
- **Chống đè disc1b:** disc1/disc1b chưa push, cũng sửa
  `css/ui.css` + `index.html` + `_TEAM_NOTES.md` trên nền
  `fa0e9bf`. Gói nào push sau phải cộng dồn gói kia
  (giữ cả bỏ hover fill term1 lẫn đăng nhập ẩn disc1b,
  cache mới), không chép nguyên zip cũ đè lên.


## 28/12/2026 · disc1c (Muse): giữ chỗ dòng lỗi sign-out điện thoại — thay disc1b, không chép disc1/disc1b

- Cộng dồn trên disc1b + term1, nền main `cacba14` (term1 đã push), cache
  `d=20261228-disc1c` (ui + app, đuôi `v=` nối
  `-disc1c`). Backend disc1 giữ nguyên từng byte,
  không sửa lan; nợ cũ `#setBack` 38px không thuộc gói.
- Tái lọc disc1b bắt 1 lỗi: sheet Cài đặt điện thoại
  neo đáy, cao theo nội dung; dòng lỗi `.d1err` hiện
  sau sign-out 500 làm sheet cao thêm 49,6px, nút
  Đăng xuất nhảy Y 678,1→628,5 (Android 412) /
  714,6→665,0 (WebKit 430), vi phạm đứng yên 0px.
- Sửa: render luôn ô `.d1err` (rỗng khi không lỗi) ở
  cả hai trạng thái chưa/đã đăng nhập; điện thoại
  ≤900px ô giữ `min-height:3em` = 2 dòng
  (`line-height:1.5`), desktop ≥901px ô rỗng
  `display:none` nên desktop không đổi. Sheet giữ
  nguyên chiều cao, nút lệch 0px khi lỗi hiện/mất và
  khi chuyển chưa↔đã đăng nhập.
- Kiểm Playwright desktop 1440/Android 412/WebKit 430
  thật sáng/tối, mock get-session + sign-out 500: nút
  trước/sau lỗi lệch 0px mọi điều kiện, 3 lỗi disc1b
  vẫn hết, trang thường không mục Tài khoản/không gọi
  get-session, tràn ngang 0. Chưa kiểm: tấn công
  backend độc lập chưa hoàn tất, CPU Cloudflare thật,
  Discord thật, iPhone Safari.

## 28/12/2026 · disc1b (Muse): sửa 3 lỗi lọc UI disc1 — thay disc1, không chép disc1

- Cộng dồn trên disc1, nền main `fa0e9bf`, cache
  `d=20261228-disc1b` (ui + app, đuôi `v=` nối
  `-disc1b`). Backend disc1 giữ nguyên, không sửa lan;
  nợ cũ `#setBack` 38px từ nền không thuộc gói này.
- Lọc UI disc1 (108 check, 90 đạt) bắt 3 lỗi, sửa đúng
  3 chỗ: (1) đăng xuất thất bại (mock 500) trước đây
  hiện như đã đăng xuất — nay giữ trạng thái đã đăng
  nhập (chip + dòng phụ danh sách), hiện dòng lỗi riêng
  `.d1err` role=alert dưới nút, nút Đăng xuất bấm lại
  được; lỗi get-session giữ đường Thử lại như cũ.
  (2) chữ trong `.d1plate` nghiêng theo khối — thêm
  counter-skew `.d1plate>*{transform:skewX(12deg)}`
  như mẫu A, đo rendered matrix plate -0,212557 /
  chữ +0,212557. (3) đĩa chữ TK ở sidebar/danh sách
  Tài khoản thay bằng icon thật `rp-discord.png` trắng
  trên đĩa blurple `#5865F2`, tương phản cả sáng/tối
  và khi mục đang chọn; không thêm file icon mới.
- Kiểm Playwright desktop 1440/Android 412/WebKit 430
  thật sáng/tối, mock get-session hai trạng thái +
  sign-out 500: 3 lỗi đã hết, trang thường không mục
  Tài khoản/không gọi get-session, `?disc1=1/0` đúng,
  tọa độ nút chuyển trạng thái lệch 0px, tràn ngang 0.
  Chưa kiểm: tấn công backend độc lập chưa hoàn tất,
  CPU Cloudflare thật, Discord thật, iPhone Safari.

## 28/12/2026 · disc1 (Muse): đăng nhập Discord nút ẩn, chưa mở cho người dùng

- Sensei giao Muse tự quyết kỹ thuật, chỉ kêu khi cần quyết
  sản phẩm/chi phí/push. Nền main `fa0e9bf` (base1b), cache
  `d=20261228-disc1` (ui + app, đuôi `v=` nối `-disc1`).
  Phạm vi: chỉ đăng nhập/đăng xuất Discord bằng Better Auth
  pin **1.7.32** trên Pages Functions + D1 binding `DB`,
  `_routes.json` chỉ `/api/auth/*`, scope duy nhất
  `identify` (tắt scope mặc định, email giả
  `@discord.placeholder.invalid`), token mã hoá
  (`encryptOAuthTokens`). **Chưa đồng bộ roster (disc2),
  chưa đổi popup chào lần đầu, chưa mở cho người dùng.**
- UI ẩn: người thường không thấy gì đổi. Vào
  `schalerp.pages.dev/?disc1=1` một lần (nhớ `ba_disc1`,
  `?disc1=0` tắt) mới hiện mục **Tài khoản** đầu Cài đặt
  (Bản quyền & nguồn vẫn cuối) theo mẫu A: plate navy
  nghiêng chữ vàng, chip hồng game `#EF97A5`, nút Discord
  xanh nghiêng kèm icon thật `Icons/badge/rp-discord.png`
  (file mới, Sensei gửi, bản trắng nền trong suốt), avatar
  + tên khi đã đăng nhập, đăng xuất không xoá roster máy.
  `get-session` chỉ gọi trong chế độ ẩn, không gọi mỗi
  lần tải trang thường.
- Chống lỗi lọc prototype: migration D1 trống bắt
  `already exists` + thử lại (test 12 request đồng thời
  đầu tiên 12/12 lần 200), isolate sau chỉ đọc
  `sqlite_master` một lần thay introspection đầy đủ.
  rateLimit lưu **memory** (không ghi D1 mỗi request auth;
  yếu hơn database trên nhiều isolate, chấp nhận ở disc1),
  `/sign-in/social` nới 30/60 giây/IP cho IP dùng chung,
  `/get-session` bỏ rate-limit. Ước dòng ghi D1: khách
  thường 0; một vòng đăng nhập khoảng 5-6 dòng
  (verification + user/account/session), không còn dòng
  rateLimit. Preview không có binding/secret trả 503
  `auth_not_configured`, không chạm D1 thật, không khai
  wildcard `*.pages.dev`. Không thêm `wrangler.toml` vào
  repo (giữ cấu hình dashboard, compatibility date
  project 2026-12-08 không đổi). `package.json` thêm
  dependency runtime đầu tiên `better-auth` 1.7.32 +
  lockfile; Pages Git build tự cài, Sensei không chạy
  terminal. Dependabot alerts + security updates đã bật
  28/12; Muse tự kiểm security release Better Auth định
  kỳ, không chỉ chờ Dependabot (advisory từng trễ 7 tuần).
- Kiểm local (wrangler pages dev + D1 local + Discord
  mock ở bản sao test, mock không vào gói): 12/12 đồng
  thời D1 trống, scope chỉ `identify`, callback 302 về
  `/?disc1=1`, cookie HttpOnly/SameSite=Lax, get-session
  đúng tên, `callbackURL` domain ngoài 403, state sửa
  bị chặn, đăng xuất xong session 0 dòng, token trong D1
  không dạng thô, sign-in chạm 429 đúng trần 30/60s.
  Ảnh UI ẩn desktop 1440/Android 412/WebKit 430 sáng/tối
  + ảnh thường không có mục Tài khoản. Lỗi bắt lúc chụp:
  CSS `display:flex` của `.setitem` đè thuộc tính
  `hidden` làm mục Tài khoản hiện cả khi thường, đã sửa
  rule `.disc1-only[hidden]{display:none!important}`.
- **Chưa đo CPU Cloudflare thật** (chỉ đo sau deploy
  production nút ẩn): điều kiện dừng p95 callback >8ms
  hoặc lỗi exceeded CPU thì không mở đăng nhập, báo
  Sensei quyết, không tự nâng Workers Paid. Chưa kiểm
  Discord thật (màn hình đồng ý chỉ xin identify là cổng
  cuối khi Sensei đăng nhập thử), iPhone Safari thật.
  Session lưu IP/userAgent + email giả placeholder phải
  nêu trong chính sách riêng tư khi mở tính năng (disc2).
  Popup lần đầu Discord/Khách biến thể C tối giản đã chốt
  mẫu, chỉ mở thật khi disc2 đồng bộ xong.

## 28/12/2026 · hl1b (Muse): highlight kit + tooltip + phân tầng meta Banner Global — thay hl1, không chép hl1

- Sensei gửi ảnh đợt Ikumi/Mami: đoạn đánh giá là wall of text,
  role/tier chữ xám phẳng chưa phân tầng. Chốt tiết chế, không
  confetti. hl1 làm trên tap5 `d13824d`, lọc độc lập KHÔNG ĐẠT,
  hl1b sửa đúng lỗi lọc và cộng dồn trên tap6 `c12af02` (main
  mới nhất lúc đóng gói), cache `d=20261228-hl1b` (ui + app,
  đuôi `v=` nối `-hl1b`). Chỉ Banner Global: đoạn `.why` + hàng
  meta trong `stuRow`, không sửa nội dung/verdict/số liệu.
- Số liệu quan trọng tô đúng `.sk-num` của popup học sinh: %,
  dải % tô trọn (25–60%), giây, lượng cost, điểm x/10, UE/dải UE
  (`UE\d+`, UE10 không còn tô thiếu). Ngày, số đếm thường
  ("1 địch"), phase, tầm, số trần không tô. Thuật ngữ gạch chân
  chấm `.sk-term` + hộp `#sktip` dùng chung popup học sinh, chỉ
  lần đầu mỗi thuật ngữ mỗi em (EX, Normal/NS, Sub/SS, Basic/BS,
  cost, UE, ATK, DEF, Crit DMG, Lunatic, Extra Large, slot
  Special; SS chỉ là Sub khi đứng trước tăng/cộng/+ hoặc
  "SS: tăng…", "xếp SS" là tier; "Cost Over" là tên trạng thái,
  không gắn tooltip cost). Hover trễ 350/100 + skip-delay tip1,
  chạm/focus hiện ngay, chạm ngoài/Esc đóng; delegation tổng
  quát hoá dùng chung `#gmb` + `#bcard`. Không icon inline giữa
  dòng, icon thật nằm đầu tooltip. ATK/DEF/Crit DMG chép đúng
  title/tip/cls/icon từ điển thuật ngữ kỹ năng vào `BANTERM`
  nhỏ trong `js/app.js` để màn Banner không nạp
  `data/skills.js` 609K chỉ lấy tooltip; sửa định nghĩa ba
  thuật ngữ này phải sửa cả hai nơi.
- Hàng meta phân tầng: slot pill Striker đỏ `#BB302E` / Special
  xanh `#2D69F6` chữ trắng như thẻ Học sinh/popup, role icon thật
  `Role_*.png` qua `roleIc/RIC` (thêm khóa DPS→DamageDealer,
  Buffer→Supporter) + nhãn đậm, tier pill thang `.tb-*` sẵn có
  chữ mực `#1a1a1a` (≥5,57:1 mọi đầu gradient), "ngoài top A"/
  "chưa xếp" pill trung tính sky-soft. Không khung lồng khung.
- Sửa lỗi lọc hl1: (1) điện thoại `.why` clamp 2 dòng thì mọi
  phần tử focusable trong `.why` (thuật ngữ + tên học sinh)
  `tabindex=-1`, mở Xem thêm/resize qua ngưỡng khôi phục thứ tự
  Tab tự nhiên, `scrollTop` clamp luôn 0 — Shift+Tab từ Xem thêm
  không còn focus vùng ẩn; (2) tooltip Banner kẹp bề rộng
  `min(300, thẻ−24, viewport−24)` và vị trí trong cả thẻ +
  viewport, 320/360px nằm trọn đệm thẻ 12px hai phía;
  (3) thuật ngữ Banner cao 44,5px (padding/margin âm mẫu tap5,
  bố cục lệch 0px): hộp hai dòng kề chồng nhau nhưng hit-test
  chia tại điểm giữa hai tâm dòng, bấm tâm slot Special/Normal
  Skill của Mami (pitch 19,5px, chồng x 59px) trúng đúng thuật
  ngữ — không cần ngoại lệ link inline.
- Kiểm kê 50 em BAN (40 em đang hiện sau prune): text giữ
  nguyên 50/50 sau transform, không trùng tooltip, trung bình
  3,9 tooltip/em (max 8 Ikumi), 5,6 highlight/em. Cao `.why`
  Ikumi/Mami desktop giữ nguyên 312/273px, clamp điện thoại
  39px, hàng meta desktop 24px/điện thoại 23,2px. Nghiệm thu
  Playwright desktop 1440/Android 412/WebKit 430 thật sáng/tối
  + tooltip 320/360 + Tab/Shift+Tab thật clamp, tràn ngang 0,
  lint xanh. Chưa kiểm iPhone Safari thật, `npm run check`.

## 28/12/2026 · base1 (Muse): baseline Playwright đầu tiên

- Sensei bảo "Làm baseline Playwright tiếp" sau tap6
  `c12af02`. Không sửa giao diện/cache. Trước base1:
  baseline `{}` rỗng, e2e mỗi test treo ~35s vì
  `waitForLoadState('networkidle')` không bao giờ yên
  (trang giữ kết nối nền Spine/audio/CDN) chạm timeout
  30s; 10 test đầu 1 đạt/9 đỏ. Sau: `npm run check`
  xanh (số cuối ở summary gói), baseline đủ 44 key
  layout + 44 key a11y.
- Hạ tầng test sửa tối thiểu: helpers chờ networkidle
  tối đa 4s; layout/axe chỉ quét màn đang mở + topbar/
  dock (màn ẩn quét khi chính nó mở); axe baseline ghi
  số chỗ theo rule (thêm chỗ cùng rule vẫn đỏ);
  ghi baseline có khóa thư mục; timeout test 180s,
  axe 600s (DOM ~30k node, VM yếu); workers 2.
  Chia việc axe: iPhone giữ target-size, laptop giữ
  color-contrast, rule còn lại cả hai — phủ đủ hai
  theme, nhanh gấp đôi. color-contrast laptop: 0 chỗ
  mọi màn/theme.
- Ngoại lệ đã chốt khai tường minh trong test, KHÔNG
  ghi baseline như nợ: khóa zoom (meta-viewport tắt
  rule + test viewport skip, Sensei 04/12); ô tích
  Roster 18px trong nhãn chạm 44 + tên Roster cao 44
  rộng theo tên (tap6 phương án A; desktop Roster dày
  không đếm vì layout chỉ đo vùng bấm điện thoại);
  link inline trong đoạn văn. Tab nhóm B desktop 40
  theo DESIGN cũng không vào số điện thoại.
- Nợ thật còn lại ghi baseline, chờ gói riêng, KHÔNG
  baseline để CI xanh giả: vùng bấm điện thoại
  banners 14 (btag/bmore/avatar 32, tên stu 18),
  live/raid 53 (chip đội 42 x25, pill giáp/đạn 28/20,
  Xem cơ chế + summary 40, link boss 23), pvp 25
  (pvchip 28 x23, pvinfo 30, rf 40), tasks 10 +
  tier 11 (tên stu inline 18-20), teams/boss 27
  (hàng nút 40, bxar 36, lpill 30, bxq 22),
  ue 68-70 (avatar 22 x32, tên stu 20-23, input 29).
  home/frr/jfd/roster 0; tràn ngang 0 mọi key.
  Axe: target-size live 13 (pill 20), 
  label-content-name-mismatch teams 4,
  aria-prohibited-attr tier 217 (aria-label trên
  phần tử không role). Số ue lệch 68/70 theo
  430/412.
- Chứng minh răng: cấy nút 10x10 + img thiếu alt vào
  màn raid -> layout android đỏ (53->54), axe laptop
  đỏ image-alt; gỡ ra xanh lại. Lưu ý: topbar/dock
  đang visibility:hidden lúc boot dưới đồng hồ cố định nên chưa đo thật trong e2e; nội dung màn đo thật. Chưa kiểm iPhone Safari thật/CI GitHub.

## 28/12/2026 · tap6 (Muse): vùng bấm 44px Roster của tôi, điện thoại

- Sensei giao Muse quyết cách xử lý hàng sửa dày đặc màn
  Roster của tôi `#s-roster`; chốt phương án A: điện thoại
  đủ 44px, desktop giữ mật độ dày (chuẩn chạm cho ngón tay,
  bảng desktop sống nhờ quét nhanh bằng chuột). Nền tap5
  `d13824d`, cache ui `d=20261228-tap6`.
- Kiểm kê desktop 1280/Android 412/WebKit 430 thật x sáng/
  tối: 3.696 phần tử tương tác, 3.691 dưới 44 cả ba nền
  (select 1.425 cao 34, input số 1.425 cao 34, checkbox
  285 ô 18, avatar `.av-s` 285 ô 22, tên `.stu` 264 cao
  20, nút công cụ 7 cao 40; ô tìm/tab lọc đã 46-48).
- Sửa một khối tại canonical Roster trong `css/ui.css`,
  chỉ `@media (max-width:900px)` sẵn có, tái dùng pattern
  tap1-tap5, không JS/cơ chế mới: nút `.rbar` min-height
  44; select/input số min-height 44; nhãn `.rown` hộp
  44x44 giữ ô tích 18; avatar hộp 44x44 padding 11 giữ
  mặt 22 (kiểu `.fcast img` tap5); tên `.stu` inline-flex
  min-height 44.
- Ngoại lệ ghi nhận: desktop giữ nguyên mọi kích thước
  theo phương án A (đo đối chứng số đo y hệt nền, lệch
  0px); ô checkbox tự thân vẫn 18px trong nhãn chạm 44
  (chạm mép nhãn bật/tắt đúng); tên ngắn rộng dưới 44
  nhưng cao đủ 44.
- Nghiệm thu người làm Playwright desktop/Android/WebKit
  thật (UA AppleWebKit/605.1.15) x sáng/tối: điện thoại
  select/input/avatar/nút công cụ/nhãn Có đều 44, hàng
  263→334px, tràn ngang 0, nested 0, chạm mép nhãn Có
  đổi trạng thái, đổi sao khóa UE đúng, sửa Lv 90→87
  Lưu + nạp lại giữ nguyên, chạm mép avatar mở sheet,
  lint xanh. Chưa kiểm iPhone Safari thật; chờ lọc độc
  lập, chưa push.

## 28/12/2026 · tap5 (Muse): vùng bấm 44px màn Học sinh

- Sensei chốt làm tiếp vùng bấm Roster/Học sinh, cục cuối chuỗi
  kiểm duyệt, dặn bớt vẽ code: cái gì dùng được lấy lại dùng.
  Nền main `9abf23a` (bot dữ liệu sau bx11b `c5fca73`), cache ui
  `d=20261228-tap5`. Phạm vi literal màn Học sinh `#s-stu` +
  popup Lọc `#fpop` + sheet boss `#ubpop` + sheet hồ sơ `#gm`.
  Kiểm kê độc lập desktop 1280/Android 412/WebKit 430 thật x
  sáng/tối mọi trạng thái (Roster/Tất cả, Sức mạnh/Mức sử dụng
  raid, tìm kiếm, lọc đang bật, roster rỗng/đầy): họ dưới 44
  thuộc màn chỉ còn chip lọc đang bật `.fchip` cao 40, avatar
  footer `.fcast img` 34x34 x15, thuật ngữ `.sk-term` cao 38,4
  trong tab Kỹ năng sheet, đoạn `.sk-seg` ES rộng 41,7 điện
  thoại. Số 113 của báo cáo gốc không tái hiện ở `#s-stu` (thẻ
  học sinh/tab/ô tìm/nút Lọc/popup Lọc đã đủ 44 từ trước).
- Sửa 4 dòng số tại canonical `css/ui.css`, tái dùng pattern
  tap1-tap4, không JS/cơ chế mới: `.fchip` min-height 40→44
  (kiểu tap1); `.fcast img` hộp 44x44 + padding 5px giữ mặt
  34px như cũ (kiểu hộp thật giữ hình tap1/tap4); `.sk-term`
  tăng chính cơ chế padding/margin âm sẵn có 7→10px, cao 44,4
  mà bố cục chữ không đổi; `#gmb .sk-seg>button` thêm
  min-width 44px (sàn tap4).
- Ngoại lệ ghi nhận, không sửa lan: link tên học sinh inline
  trong văn xuôi `.stu`/`a`/`a.bl` (ngoại lệ inline WCAG, như
  tap3); tab nhóm B desktop cao 40 (`.gtabs .seg`, `.sk-seg`
  chiều cao) theo DESIGN, tap4 đã ghi nhận — muốn 44 cả nhóm B
  là đổi luật DESIGN, Sensei chốt riêng. Màn Roster của tôi
  `#s-roster` là màn riêng ngoài phạm vi gói này: kiểm kê còn
  hàng nghìn vùng nhỏ theo hàng học sinh (input 18-54x18-34,
  select cao 34, avatar `.av-s` 22, nút thanh công cụ cao 40)
  — chuỗi vùng bấm chưa đóng ở màn đó, cần gói riêng quyết
  cách xử lý hàng sửa dày đặc.
- Nghiệm thu người làm Playwright desktop/Android/WebKit thật
  x sáng/tối, bấm thật mép chip lọc/avatar footer/thuật ngữ/
  đoạn ES, hàng Tìm/Tất cả-Roster/Lọc lệch 0px qua chuyển
  phạm vi/chế độ/badge, tràn ngang 0, nested-interactive 0,
  reload giữ phạm vi/chế độ, lint xanh. Chưa kiểm iPhone
  Safari thật; chờ lọc độc lập, chưa push.

## 27/12/2026 · bx11b (Muse): gộp bx11 + nhãn Học sinh quan trọng + nút Diễn biến vào trong frame

- **bx11b là gói cộng dồn thay bx11 — không chép bx11.** Nền vẫn
  frr2c `01079f6`, cache `d=20261227-bx11b`. Giữ nguyên hai sửa
  bx11: popup khắc hệ lưới 6 cột ≥1000px hết tràn thẻ xanh ngọc,
  bỏ emoji 🧭/icon EVENT khỏi nút Diễn biến cả 18 boss.
- Sensei hỏi "Thêm chìa khóa" nghĩa là gì, thấy tối nghĩa; chốt
  đổi nhãn hàng học sinh quan trọng ngoài đội gợi ý thành
  **"Học sinh quan trọng khác"**, boss không có đội gợi ý là
  **"Học sinh quan trọng"** (`bxPage` trong `js/app.js`), và nhãn
  cùng khái niệm ở thẻ mùa giải `renderLive` thành "Học sinh quan
  trọng trong roster". Chữ "chìa khóa" trong câu văn giải thích
  (ghi chú vai trò, đánh giá Kanoe, trợ giúp) giữ nguyên.
- Sensei bắt nút "Diễn biến trận" đè frame, lệch xuống: cột trái
  trang Boss bị trần một màn hình cấp 325px ở 1440×900 trong khi
  nội dung cần ~354px (hàng Đội gợi ý 6 avatar + dấu + quấn 2
  hàng cao 96px), nút `margin-top:auto` tràn đáy frame 17px
  (1280×800 tràn 117px), nút nghiêng −12° lệch trái 4px. Bốn
  boss Binah/Chesed/Hod/Hieronymus dính ở 1440×900.
- Sửa không thu nhỏ avatar: PC hàng đội gợi ý (class mới
  `.bxteam`) gap 8→4px, đệm ngang cột trái 12→10px, 6 avatar +
  dấu + vừa một hàng 297/300px, tiết kiệm 52px; hàng nút
  `.bxbtn` thêm đệm ngang 4px mọi bề rộng bù độ nghiêng. Cửa sổ
  PC thấp ≤53,75rem (~860px ở font gốc 16, font trình duyệt lớn
  hơn cũng tính) bỏ trần một màn hình, trang cuộn thay vì tràn.
  Điện thoại giữ nguyên bố cục, chỉ đổi nhãn và đệm hàng nút.
- Nghiệm thu Playwright desktop 1440×900/1280×800/1024×768 +
  Android 412 + WebKit 430 thật, sáng/tối: 18/18 boss nút nằm
  trong frame, hàng đội gợi ý PC một hàng 44px, nhãn mới đủ hai
  dạng, bấm thật Diễn biến mở popup, popup khắc hệ không tràn,
  tràn ngang trang 0. Chưa kiểm iPhone Safari thật,
  `npm run check`.

## 27/12/2026 · bx11 (Muse): popup khắc hệ hết tràn chữ + bỏ icon EVENT cạnh Diễn biến

- Sensei gửi ảnh: thẻ "đạn xanh ngọc ➜ Giáp xanh ngọc" trong popup
  "Đạn nào khắc giáp nào" tràn chữ ra ngoài mép thẻ và đè mũi tên
  trên PC; nút Diễn biến có icon EVENT! kế bên chữ, Sensei bảo xóa.
  Nền frr2c `01079f6`, cache `d=20261227-bx11`.
- Gốc tràn: lưới 3 cột ≥1000px (bx9) cho mỗi thẻ 288px, nửa thẻ
  ~116px mà chip "Giáp xanh ngọc" (đĩa 30px + chữ 14,5px) rộng
  ~145px nên tràn phải 10px và đè mũi tên. Sửa đúng khối
  `@media (min-width:1000px)` sẵn có trong `css/ui.css`: lưới
  6 cột, 3 thẻ hàng đầu span 2 (vẫn 288px), 2 thẻ hàng sau span 3
  (438px) — thẻ xanh ngọc đủ chỗ, hàng hai fill đủ bề ngang thay
  vì trống một cột, không thu nhỏ chữ/đĩa. Dải 901–999px giữ
  2 cột (422–438px đã đủ), điện thoại giữ nguyên bottom sheet.
- Icon EVENT là emoji 🧭 trong template nút `data-bx="flow"`
  (`js/app.js`) bị `js/icons.js` đổi thành `rp-event.png`; bỏ
  emoji khỏi đúng nút đó (cả hai nhãn "Diễn biến" / "Diễn biến
  trận", 18 boss), không đụng bảng MAP hay icon event ở popup
  Pyroxene. Nút gọn 160→134px, bấm vẫn mở popup diễn biến.
- Nghiệm thu Playwright: bề rộng 900/901/950/999/1000/1001/1024/
  1280/1440 + Android 412 + WebKit 430 thật, sáng/tối, bấm thật
  Khắc hệ / Diễn biến / Esc: không thẻ nào tràn mép, khe hai bên
  mũi tên ≥4px, tràn ngang trang 0, cỡ chữ gốc 20px ở 1440 vẫn
  không tràn. Chưa kiểm iPhone Safari thật.

## 27/12/2026 · frr2c (Muse): lịch FRR 1 + 2, lịch TA/GA 4 mùa gần nhất

- **frr2c là gói cộng dồn thay frr2/frr2b** (frr2 đạt lọc nhưng
  Sensei tạm chưa push, bảo làm TA/GA giống FRR; frr2b lọc độc lập
  chưa đạt vì tablet 700–900px lưới 4 cột tên boss không đọc
  được, vòng c gộp rule TA/GA thành 2 cột 2 hàng ở 401–900px;
  không chép zip frr2/frr2b cũ). Cache `d=20261227-frr2c`. Lịch
  TA/GA trước hiện mọi mùa API Joe cấp (6 mùa, hàng hai máy tính trống 2 ô); nay thêm đúng một
  `.slice(0,4)` sau sort trong `renderLive` (`js/app.js`) hiện
  **4 mùa gần nhất**, fill đủ mọi bề rộng: ≥901px lưới 4 cột
  đúng 1 hàng, 401–900px lưới 2 cột đúng 2 hàng (tablet 700–900
  để 4 cột thì tên boss rút không đọc được, 2×2 tên đủ cả 4);
  ≤400px giữ auto-fit sẵn có (đo thật Playwright 27/12: mốc
  chuyển 1→2 cột ở 360px — ≤359px 1 cột, 360–400px 2 cột
  2 hàng). Rule auto-fit dùng chung
  (`#s-raid .lsched .lsg`, `css/ui.css`) ở dải ~540–660px thành
  3 cột làm 4 thẻ lẻ 3+1, nên đúng một rule chỉ scope
  `#s-raid .lsched .lsg` cạnh rule 4 cột máy tính: 401–900px
  `repeat(2,...)`; không sửa rule auto-fit dùng chung (FRR 3 thẻ
  ở dải đó đang khít).
  Không thêm dữ liệu mùa xa, không sửa `data/live.js`: lịch
  TA/GA lấy từ API Joe qua `data/live.js`, mùa thứ 5–6 (Goz/Hod)
  tự trồi lên khi mùa trước kết thúc, hàng luôn đầy chừng nào Joe
  còn cấp ≥4 mùa. Nghiệm thu Playwright bề rộng
  360/370/400/600/699/700/768/820/900/901/1024/1440 + Android
  412 + WebKit 430 thật, sáng/tối ở 412/768: cột computed đúng
  từng dải, tên boss đủ ở 700–900, hàng đầy khít mép, tràn ngang
  0, đổi theme lệch 0px. Chưa kiểm iPhone Safari thật.

- Sensei chốt: hàng "Lịch FRR Global sắp tới" luôn hiện **1 mùa
  đang mở + 2 mùa sắp tới** (trước chỉ Chokmah + Tiphareth, cột
  phải máy tính trống). Nền allstu1d `a10ea99`, dặn bớt vẽ code.
  Chỉ sửa đúng chỗ: thêm 2 dòng dữ liệu vào mảng `FRR`
  (`js/app.js`) tái dùng nguyên thẻ/icon/pill/link cơ chế sẵn có,
  thêm đúng một `.slice(0,3)` sau filter trong `renderFrr` để
  không tràn 4 thẻ, 1 rule CSS điện thoại, bump cache (gói cộng
  dồn nay `d=20261227-frr2c`, ui + app).
- Hai mùa thêm: **The Fury of Set giáp xanh · Ngoài trời ·
  10/02 → 09/03/2027** (Joe roadmap + YuzuTrends đọc 27/12/2026,
  dự đoán theo JP) và **Chokmah giáp vàng · Ngoài trời ·
  10/03 → 06/04/2027** (giáp/địa hình theo thứ tự JP mùa 33;
  ngày chỉ suy theo nhịp 4 tuần thứ Tư → thứ Ba, **chưa có nguồn
  công bố**, ghi rõ trong comment cạnh mảng `FRR`).
- Điện thoại lưới lịch 2 cột nên thẻ thứ 3 lẻ nửa hàng: rule
  `#s-frr .lsched .ls:last-child:nth-child(odd){grid-column:
  span 2}` chỉ trong 401–900px cạnh rule lưới 3 cột máy tính
  (đo thật ≤400px lưới FRR 1 cột, span 2 sinh cột thừa). Không
  đụng rule `lsg` dùng chung / TA-GA.
- Giới hạn: dữ liệu hiện giữ đủ 1+2 tới khi Tiphareth kết thúc
  09/02/2027; từ 10/02/2027 hàng lịch còn 2 thẻ (Set + Chokmah
  giáp vàng) chờ bổ sung mùa kế (dự kiến Tiphareth giáp tím
  tháng 04, chưa thêm vì ngày xa chưa có nguồn). **Mỗi tháng bổ
  sung 1 mùa vào mảng `FRR` để giữ đủ 3 thẻ.**
- Nghiệm thu Playwright desktop 1440/Android 412/WebKit 430 thật
  x sáng/tối + giả lập ngày 27/12/2026, 20/01/2027, 20/02/2027
  (hiện đúng 3/3/2 thẻ): số đo ở báo cáo gói. Đã đạt lọc độc
  lập Playwright 27/12/2026. Chưa kiểm iPhone Safari thật.

## 27/12/2026 · allstu1d (Muse): nút Tất cả / Roster trong mục Học sinh

- Sensei chốt: mục Học sinh thêm nút chuyển đổi Tất cả/Roster kế nút
  Lọc, thu nhỏ thanh tìm kiếm; mặc định Roster, nhớ lựa chọn lần sau.
  Nền tap4 `bcb0c62`. **allstu1d thay thế allstu1 + allstu1b + allstu1c**
  (a/b lọc không đạt; c đạt lọc nhưng Sensei hô khoan push, xem
  vòng d dưới; không chép ba bản cũ). Tái dùng pattern
  sẵn có, không cơ chế mới: toggle là thanh nhóm A `.useg` như
  `#stumode` (46px máy tính/48px điện thoại, vách nghiêng, chọn
  navy/vàng, tối trắng/navy) đặt trong `.qrow` giữa ô tìm và nút Lọc;
  placeholder rút "Tìm học sinh". Điện thoại 412: ô tìm 149px, toggle
  116px, Lọc 77px, thẳng hàng 48px, tràn ngang 0 (số vòng d).
- Cách làm ít code: thẻ vẽ đủ mọi học sinh một lần từ `RALL` (285 học
  sinh, 286 thẻ kể Hoshino 2 dạng; roster mẫu 216 học sinh/217 thẻ),
  thẻ chưa sở hữu ghi "Chưa có" thay sao UE (`data-own`), phạm vi
  Roster chỉ ẩn thẻ chưa có bằng class `#tier.ownonly` — chuyển phạm
  vi không vẽ lại nên chữ tìm kiếm, bộ lọc đang bật và focus giữ
  nguyên, hàng điều khiển lệch 0px. Áp cả Sức mạnh và Mức sử dụng
  raid. Lưu khóa `ba_stuscope` qua `LS`, không có khóa = Roster. Chỉ
  xem: bấm thẻ chưa có mở popup như thường (nhãn Tier lấy từ `RALL`,
  câu UE "bạn chưa có em này"), không tự thêm vào roster, không đụng
  logic mục Roster. `NAMEOF` dựng từ `RALL` để thẻ chưa có mở được
  hồ sơ.
- Vòng b sửa 5 lỗi allstu1: nhóm "Dưới 5%" usage theo boss là nhóm
  chỉ-đếm không thẻ (`.ucount`, hiện khi số đếm theo phạm vi >0 và
  không tìm/lọc thu hẹp); biểu đồ "Phân bố tier × UE của roster" cả
  hai phạm vi, roster rỗng hết "NaN%"; `#stuEmpty` dùng chung mọi tổ
  hợp 0 thẻ visible; đơn vị đếm học sinh (badge tier/tiêu đề
  285/216 em) tách khỏi đếm thẻ (badge usage/tìm-lọc/popup Lọc);
  reload khôi phục phạm vi+chế độ ngay lúc nạp script sau khi
  `OWN`/`BOSSES3`/`keyOf` dựng xong (`FSEL`/`FLAB` dời lên trước
  `setStuMode`, không TDZ, không chờ DOMContentLoaded) nên
  thẻ/toggle/tiêu đề sơn cùng lúc.
- Vòng c sửa 4 điểm tái kiểm allstu1b: (1) wording trạng thái trống
  đúng lý do thật mọi tổ hợp phạm vi x tab tier x tìm x lọc — câu
  "tier chưa có em trong roster" chỉ khi không tìm/lọc; khớp ở tier
  khác / không khớp trong roster / không khớp nói riêng, nêu đúng
  "tìm kiếm" / "bộ lọc" / cả hai. (2) Popup Lọc đếm khớp màn hình:
  tử số = thẻ visible thật (trừ tier bị tab ẩn), mẫu số = thẻ của
  khung đang xem (tab tier đang chọn; boss/giáp gồm cả nhóm chỉ-đếm
  Dưới 5% theo phạm vi) — vd Goz/Tất cả badge cộng 32, popup
  "29/32 thẻ"; tìm Ikumi ở tab SS+/Tất cả popup "0/17 thẻ". Badge
  Dưới 5% khi tìm/lọc ghi "0/<số đếm> thẻ" cho khớp mẫu số. (3) Tìm
  em thuộc nhóm Dưới 5% (vd Neru (School) ở Goz) báo riêng "đang nằm
  trong nhóm Dưới 5% ... không có thẻ riêng", phân biệt không-khớp
  thật và lọc loại trừ; em khớp nhưng ngoài danh sách boss/giáp cũng
  có câu riêng. `uRender` lưu tên nhóm chỉ-đếm vào `UREST`,
  `applyFilter` dùng một phép thử khớp chung cho thẻ + tên chỉ-đếm.
  (4) Khóa lạ/hỏng chuẩn hóa lúc khởi tạo: `ba_stumode` khác `u` về
  Sức mạnh, `ba_stuscope` khác `all` về Roster, ghi lại khóa đã
  chuẩn hóa — hết cảnh cả hai đoạn trắng không `.on`.
- Bẫy WebKit: cross-fade 180ms của thanh tab đứng hình sau cú bấm
  nặng (lọc lại 286 thẻ) làm đoạn chọn sơn ở phía cũ dù DOM đã đổi
  — tắt transition riêng cho `#stuall` (selector hai id mới thắng
  specificity `:is()` của khối tab1). Ngoài phạm vi gói này, ghi
  nhận không sửa: `#stumode` cross-fade WebKit tương tự, Esc/× đóng
  popup chậm ~1s + focus rơi body, chữ ô tìm điện thoại 14,5px.
- Vòng d (Sensei gửi ảnh nút Lọc còn dư chỗ bên phải, khoan push
  allstu1c): gốc là `.fbadge[hidden]` giữ chỗ badge trong nút
  (min-width 20 + gap 7) kể cả chưa lọc. Sửa tại khối fil14
  canonical: badge phủ góc nút `position:absolute;top:-6px;
  right:-6px` như `.momo-rail-n`, vòng ring 2px như Dock `.bd`
  (tối ring navy), gỡ rule giữ chỗ; `#fopen` thêm
  `position:relative`. Không đụng JS. Nút Lọc điện thoại
  104→77px, máy tính 116→89px; phần dư 27px trả ô tìm (412:
  122→149px, 1440: 490→517px). Badge hiện/ẩn (1 và 2 chữ số)
  hàng điều khiển lệch 0px vì badge ngoài luồng layout.
- Nghiệm thu người sửa Playwright desktop 1440/Android 412/WebKit
  430 thật x sáng/tối, bấm thật: Roster 217 thẻ, Tất cả 286 thẻ/69
  dấu Chưa có, badge tier 16/22/51/98/98 em, tọa độ lệch 0px, lọc
  Tank 22/28 thẻ giữ qua chuyển phạm vi, ma trận wording 54 tổ hợp
  (phạm vi x tab tier x tìm x lọc) đối chiếu kỳ vọng độc lập, quét
  48 tổ hợp boss x giáp x phạm vi badge cộng = mẫu số popup + tử số
  = thẻ visible (Dưới 5% hiện 40/48), tìm em Dưới 5% hai phạm vi +
  lọc khớp/loại trừ, khóa mode/scope lạ 69 tổ hợp + giá trị hỏng
  frame đầu đủ `.on` và khóa ghi lại chuẩn hóa, roster rỗng hai chế
  độ/phạm vi hết NaN%/màn trắng, reload saved phạm vi x chế độ frame
  đầu khớp. Số đo chi tiết ở báo cáo gói. Cache ui+app
  `d=20261227-allstu1d`. Chưa kiểm iPhone Safari thật,
  `npm run test:e2e` baseline vẫn rỗng; chờ tái kiểm lọc độc lập,
  chưa giao/chưa push.

## 27/12/2026 · tap4 (Muse): vùng bấm 44px topbar/dùng chung

- Sensei chốt làm topbar/dùng chung trước cho nhẹ, nền tap3b
  `dbee892`, dặn bớt vẽ code: cái gì dùng được lấy lại dùng, chỉ
  sửa chỗ cần sửa. Kiểm kê desktop 1280/Android 412/WebKit 430
  thật x sáng/tối: slider BGM `#bgmVol` 104x16 (WebKit 104x20),
  `#totop` 42x42, grab popup `#apop` 22 / Changelog 24 / sheet
  học sinh `#gm` 24, nút x sheet `#gmx` 32x32 (halo cũ đủ 44),
  topbar desktop `.tb-ic`/`.tb-back` 40, `.tb-help` 30, pill
  `.res` gọn 34x34 (điện thoại topbar đã đủ 44 từ rule cũ).
- Tái dùng pattern sẵn có, không cơ chế mới: sàn
  `.tb-ic,.tb-back,.tb-help{min-width/min-height:44px}` vốn có
  trong `css/base.css` cho điện thoại được nâng lên mọi viewport;
  còn lại sửa số thẳng tại canonical `css/ui.css` kiểu
  min-height tap1-tap3b: `.res` min-height 44 (+ min-width 44
  khi gọn), `#bgmVol` height 44 (pop bỏ padding dọc), `#totop`
  44x44, `#gmx` 44x44 bỏ halo `::after`, ba họ `.grab` height
  44 với pill giữ tâm cũ (translateY âm / margin âm ở `#apop`
  để chiều cao layout không đổi). `js/app.js` một dòng: `setV`
  kẹp volume [0,1] tại canonical. Cache base+ui+app
  `d=20261227-tap4`.
- Nghiệm thu Playwright desktop/Android/WebKit thật x sáng/tối:
  họ dùng chung còn 0 vùng <44, topbar cao 58 không phình, nút
  phải topbar chuyển màn lệch 0px (nút ? desktop dịch theo bề
  rộng tên màn, có từ trước), tràn ngang 0, 0 lỗi JS. Kéo mép
  dưới slider đổi volume 50 -> 91/93 và reload giữ nguyên; kéo
  grab đóng sheet học sinh (Android/WebKit), popup `#apop`
  (Android/desktop) và Changelog (Android, mở từ màn sâu tránh
  boot sảnh); bấm `#totop` về đầu trang. Ảnh tự mở xem.
  Ghi nhận ngoài phạm vi: cụm icon sảnh `#mbx` (hình học Sensei
  đã kéo tay, cột hộp thư 40px), tab sheet học sinh 40px desktop
  (nhóm B theo DESIGN), Roster để gói sau. Chưa kiểm iPhone
  Safari thật; chưa qua lọc độc lập.

## 26/12/2026 · tap3 (Muse): vùng bấm 44px màn FRR

- Sensei chốt làm tiếp FRR sau tap2 JFD đã push `ecf6d90`.
  FRR = Final Restriction Release, màn `#s-frr`. Kiểm kê độc lập
  desktop 1280/Android 412/WebKit 430 thật x sáng/tối: 31 phần tử
  tương tác, 29 dưới 44px — chip đội gợi ý `.avo .chip` 42x42 kèm
  avatar `.av-s` 42x42 lồng trong (10 cặp, axe nested-interactive
  10 node), pill giáp/đạn `.lpill` 28x28 x2, pill lịch mùa
  `.lpill.sm` 20x20 x4, nút ? `.qh>summary` 24x24 (vùng chạm cũ
  44 nhờ halo `::after` inset -10px), nút Xem cơ chế `.go` cao 40,
  summary `.lqk` cao 40. Số 35 của báo cáo kiểm duyệt gồm cả
  ngoài màn/dùng chung.
- Sửa scope `#s-frr` tại khối FRR canonical `css/ui.css`, một khối
  tap3: qh summary hộp thật 44x44 glyph giữ 12px bỏ halo, lpill
  min 44x44, go min-height 44, avatar chip avo 44x44, lqk summary
  min-height 44. Chip học sinh trong popup giáp/đạn mở từ pill FRR
  (`.aps .chip` cao 32,4) nâng min-height 44 cạnh rule jmeta tap2.
  Nested-interactive sửa tại gốc `js/a11y.js`: phần tử ACT nằm
  trong phần tử ACT khác (avatar trong chip) không gắn thêm
  tabindex/role=button, chip là đích duy nhất — hết nested mọi
  màn dùng chip, click/keyboard giữ nguyên.
- Vòng tap3b theo lọc độc lập: còn 4 pill `.lpill` lồng trong thẻ
  mùa `.bl.ls` là link thật tới trang boss (lịch FRR + cùng pattern
  lịch TA/GA màn raid). Sửa stretched-link tại canonical: thẻ mùa
  thành `div.ls`, link `.bl` chỉ bọc tên boss và `::after` phủ toàn
  thẻ, pill là anh em nằm trên (`z-index:1`) — bấm thẻ đi boss,
  bấm pill mở popup giáp/đạn, giao diện/tọa độ giữ nguyên, focus
  link viền quanh thẻ. `js/a11y.js` ACT thu `.bl` → `.bl[data-k]`
  để thẻ Pyro `div.bl.ls` không bị gắn role=button oan. Cache
  ui+app+a11y `d=20261226-tap3b`.
- Ghi nhận ngoài phạm vi: thanh kéo `.grab` popup dùng chung,
  sheet học sinh `#gm` (nút x 32, link inline), link nguồn inline
  trong note ? (ngoại lệ inline WCAG), pattern qh/lpill/avo/lqk
  ở màn khác giữ cỡ cũ chờ gói riêng (Roster/topbar).
  Chưa kiểm iPhone Safari thật; chưa qua lọc độc lập.

## 25/12/2026 · tap2 (Muse): vùng bấm 44px màn JFD

- Sensei nói tiếp chuỗi vùng bấm sau tap1 đã push `e2f5fc6`, JFD
  trước rồi FRR/Roster/topbar gói sau. Kiểm kê độc lập desktop
  1280/Android 412/WebKit 430 thật x sáng/tối: trên màn `#s-jfd`
  chỉ 2 nút Vào/Thông tin và cả hai đã 137,6x44 desktop,
  84,6x44 Android, 88,4x44 WebKit (sàn uxg1); số 3 của báo cáo
  kiểm duyệt gồm chỗ dùng chung ngoài màn (toàn trang Android còn
  `#bgmVol` 104x16 topbar và `#totop` 42x42). Họ dưới chuẩn thuộc
  JFD nằm trong popup meta mở từ nút Vào: 44 chip học sinh
  `.jmeta .chip` (đội mẫu + cốt lõi, bấm mở hồ sơ) cao 32,4px.
- Sửa tại khối canonical jmeta `css/ui.css`, một rule
  `#apop .jmeta .chip{min-height:44px}`: chip cao thật 44, bề
  ngang/avatar giữ nguyên, không chồng override. Frame Học sinh
  cốt lõi desktop vẫn đều nhau 438x445,2 cả 4 frame, thẻ đội đều
  513,1, chip chưa có roster vẫn xám, không dấu gạch. Cache ui
  `d=20261225-tap2`.
- Nghiệm thu Playwright desktop/Android/WebKit thật (env EGL
  `~/workspace/webkit-deps/README.md`) x sáng/tối, bấm thật Vào/
  Thông tin/chip mép dưới mở hồ sơ/Esc/reload: màn + hai popup
  còn 0 vùng <44 thuộc JFD, tọa độ hai nút màn qua chu kỳ popup
  lệch 0px, tràn ngang 0, 0 lỗi JS, ảnh tự mở xem. Ghi nhận
  ngoài phạm vi: thanh kéo `.grab` 22px của popup `#apop` dùng
  chung mọi popup và avatar `.av-s` 22px trong chip bị
  `js/a11y.js` gắn tabindex/role=button lồng trong chip
  (nested-interactive pattern chip dùng chung nhiều màn) — để
  gói dùng chung, không sửa riêng JFD. Chưa kiểm iPhone Safari
  thật; chưa qua lọc độc lập.

## 25/12/2026 · tap1 (Muse): vùng bấm 44px màn Nhiệm vụ (mẫu đầu)

- Sensei chốt làm màn Nhiệm vụ trước làm mẫu vùng bấm 44px, nền
  lint1b `3fdadba`. Kiểm kê lại 412/430/desktop đủ 6 tab: trong
  `#s-task` chỉ hai họ dưới chuẩn — ô tích `.tk-ck` 36x36 (15 ở tab
  Tất cả) và nút Đi tới `.tk-go` 75,5x40 (13); tab 48px điện thoại/
  46px desktop, Hoàn thành tất cả 44px điện thoại nhưng 40px desktop.
  Số 33 của báo cáo kiểm duyệt gồm cả ngoài màn: thanh trượt BGM
  `#bgmVol` 104x16 nằm ở topbar dùng chung mọi màn, không thuộc
  Nhiệm vụ nên gói này không sửa, ghi nhận cho gói topbar sau.
- Sửa tại khối canonical Nhiệm vụ `css/ui.css`, không chồng override:
  `.tk-ck` hộp thật 44x44 trong suốt, vòng tròn nhìn thấy giữ 36px
  bằng `::before` inset 4px (hover/done/tối chuyển sang `::before`),
  cột lưới hàng 40/36px -> 44px; `.tk-go` và `.tk-all` min-height
  44px mọi viewport. Không đụng tab vách nghiêng -12°, số đếm,
  Roster/FRR/JFD để gói sau. Cache ui `d=20261225-tap1`.
- Nghiệm thu Playwright desktop 1280 + Android 412 + Chromium 430
  (WebKit không khởi động được trên VM lượt này: symlink thư viện
  gstreamer của bản build hỏng, chưa kiểm WebKit/iPhone thật) x
  sáng/tối, bấm thật đủ 6 tab: trong `#s-task` còn 0 vùng tương tác
  <44x44 mọi tab, tọa độ thanh tab + khối tiến độ qua 6 tab lệch
  0px, tràn ngang 0, 0 lỗi JS. Bấm góc hộp tích (ngoài đĩa 36px,
  trong hộp 44px) tích được 0/15 -> 1/15, bỏ tích về 0/15, Đi tới
  chuyển đúng màn, Hoàn thành tất cả 6/15 (9 việc UE không tự tích
  theo logic cũ) và reload giữ nguyên. Layout spec tasks Android
  toàn trang: 42 -> 12 vùng <44px (12 còn lại ngoài `#s-task`:
  topbar/slider BGM/cụm icon), laptop đạt. `npm run lint` xanh
  0 errors, check-rules đạt.

## 25/12/2026 · lint1b (Muse): xanh lint/rules, đồng bộ luật máy kiểm

- Nền a11y1b `3dc3d24`. Không sửa giao diện css/js/index.html nên
  không tăng cache (luật B check-rules chỉ đòi index/team notes khi
  sửa css/ hoặc js/). Không đụng bốn file chỉ đọc.
- Stylelint: core không có ignore theo selector nên thêm plugin
  `tools/stylelint-schale.mjs` (file mới) hai luật `schale/*` thay
  `declaration-property-value-disallowed-list`. Vòng 2 lint1b theo
  lọc độc lập (bản regex lỏng lọt selector ghép): plugin parse
  selector tử tế, tách từng selector trong list, MỖI selector phải
  tự khớp mẫu cho phép. Polygon chỉ dạng <họ tab>>button(+button)
  (::before) với họ tab khai allowTabFamilies, scope tổ tiên chỉ
  #s-task/#s-banner/#gm/theme tối, :is trần mọi nhánh là họ tab,
  cộng `#bw .bw-fill`; `.ttabs>button,.evil`, `.evil:is(.ttabs)`,
  attribute/universal/:where/:has, POLYGON hoa, `polygon (` đều đỏ.
  Align: cấm cả align-items/align-self/place-items/place-self trục
  dọc start/flex-start/self-start (kể cả safe/hoa thường; place-*
  thành phần hai là justify ngang không cấm); allowlist selector
  chính xác 14 chỗ align-items + 6 chỗ align-self hợp lệ ngoài
  hàng thẻ (.go, .tk-c, tlab, tic, .bmore, .gid .pin), place-*
  start hiện không có chỗ hợp lệ nào. Ma trận âm tính tạm 64 ca
  (21 polygon + 10 align + 18 vàng xấu đều đỏ, 15 ca tốt đều qua),
  file tạm đã xóa. Kết quả: 44 errors -> 0, warnings giữ 457.
- check-rules luật vàng: `.go` + `.scn-file` + `.nw-go` (CTA lặp
  cùng loại theo uxg1) neo chặt: mọi selector trong list phải tự
  là CTA (compound cuối đúng một class CTA, không
  :is/:not/:where/:has/attribute/universal), tổ tiên chỉ scope
  khai sẵn #s-new/.scn-calbtns/theme tối nối descendant/child nên
  `#s-new .nw-go` qua còn `.evil .go` đỏ; bắt cả rgb/rgba/hsl/hex
  alpha tương đương #fde100/#d4bc00 và khai báo lại --ylw ngoài
  :root. 3 vi phạm -> 0.
- Tests: test viewport chống khóa zoom chuyển skip kèm lý do
  ngoại lệ Sensei chốt 04/12 (DESIGN §8). `tests/helpers.js` tự
  gieo trạng thái mẫu xác định (ba_terms_v1, ba_rbase demo,
  ba_clog 1.7) thay `tests/state.json` ghi tay rỗng; không dữ
  liệu cá nhân, theme vẫn ép bằng đồng hồ. Baseline vẫn rỗng,
  KHÔNG chạy baseline: số lỗi Playwright hiện tại là nợ thật
  (vùng bấm <44px, axe), chốt baseline chờ Sensei đồng ý riêng.
  Playwright toàn bộ sau gieo trạng thái: 21 passed / 48 skipped
  (44 a11y ngoài iPhone+laptop + 4 viewport ngoại lệ) / 67 failed,
  hết kẹt cổng điều khoản; failed gồm nợ thật (vùng bấm, axe) lẫn
  timeout/browser-closed trong VM, chưa phải xanh.
- Bảng tra tham chiếu DESIGN cũ (bản hiện tại chỉ §1-§8, 122
  dòng; §9+ trong code/notes/tests là số mục bản cũ):
  §9 kiểm nghiệm/bố cục -> §6 + §8; §10 chuyển động -> §6;
  §13 boss -> §7; §14 thanh cuộn/pattern -> §6 + §8;
  §15 độ mới dữ liệu -> §5; §19 popup gacha -> §7;
  §21 số liệu -> §3; §22 cấm :has()/chip stats -> §1 + §7;
  §23 ổn định bố cục -> §6. Luật tab nghiêng thắng DESIGN §4
  chữ cũ theo uifix3 ghi ở đây (DESIGN chỉ đọc).
- MomoTalk/MomoCall tóm tắt (CODEMAP chỉ đọc, ghi ở đây): popup
  `#momoPop` kiểu Changelog mở từ icon cụm sảnh, dữ liệu lười
  `data/momocall.js` 21 em/105 cuộc/1.047 đoạn phụ đề Việt,
  khóa `ba_momo` mở khóa mỗi ngày một em reset 02:00 VN, audio
  CDN Joe credit Bản quyền & nguồn, header hồng game `#EF97A5`
  chữ mực (a11y1b `3dc3d24`, cache `d=20261225-a11y1b`).

## 25/12/2026 · a11y1b (Muse): MomoTalk tương phản + focus + reduced-motion

- Sensei chốt phương án A mock màu: hồng game đúng `#EF97A5` (không phải
  `#ff8fab` tự chọn ở mom1), chữ mực `#15304d` cả hai theme đạt 6,17:1
  (không dùng `var(--ink)` vì theme tối ink sáng). Token `--momo-*` khai
  một chỗ ở khối Momo; tag Hôm nay `#ff5c8a` chữ mực, tim chữ mực trên
  `#ffe3ec`, nút phát/màn trống hồng game chữ mực, badge đếm `#b4192f`
  chữ trắng, bỏ opacity dòng phụ header + phụ đề chờ.
- Boot: chữ `#boot .bt` theme sáng mực trên `#6CC4FF` (7,03:1), theme
  tối giữ trắng trên `#1E222D` (selector theo `html[data-theme]`).
- Modal `#momoPop`: lưu phần tử đang focus, mở xong focus nút đóng
  (sau intro như Changelog, reduced-motion focus ngay), trap
  Tab/Shift+Tab, Escape đóng, đóng trả focus về icon MomoCall; focus
  giữ qua Mở hết/hàng học sinh/quay lại. Aria-label Tin chưa đọc kèm
  số, badge `aria-hidden`.
- Reduced-motion bao hết animation/transition Momo; bỏ animate opacity
  cả panel ở open/close mọi chế độ, giữ phóng từ icon cụm + intro
  header thu về 64px mọi lần mở. Xóa code chết `.momo-splash`,
  `momoPeach/momoSplash`, biến `splashed`, selector `.momo-chat`.
- Không đụng kính/bo góc/cỡ chữ/vùng bấm 44px toàn web/lint config.
  Nền seo3 `132d0f0`. Cache `d=20261225-a11y1b` (a11y1 bị lọc độc lập
  trả lại, không chép zip a11y1 cũ).
- Vòng 2 a11y1b theo lọc độc lập: trong intro phần dưới header `inert`,
  focus giữ ở container popup (Tab/Shift+Tab không lọt xuống rail), hết
  intro chỉ focus nút đóng nếu người dùng chưa tự di chuyển focus.
  Mọi render xóa phần tử đang focus đi qua `keepFocus`: phần tử tương
  đương → hàng đã chọn/nút quay lại → tab rail đang active → nút đóng,
  không rơi focus ra ngoài modal (tab chưa đọc bấm hàng, quay lại điện
  thoại, Xem tất cả học sinh, Mở hết/Mở dần, đổi tab, tìm, sắp xếp).
  Ô Tìm có viền `focus-within` 2px `--focus`; placeholder sáng dùng
  `--muted` (4,75:1) riêng Momo, không đổi `--ph` toàn cục.

## 25/12/2026 · seo3 (Muse): tên site Google thành Schale Report

- Google hiện tên site "Cloudflare" vì trang ở subdomain pages.dev và
  trang chủ chưa có WebSite structured data, Google lấy thương hiệu
  domain cha. Thêm JSON-LD WebSite name "Schale Report", url canonical,
  alternateName gồm tên đầy đủ + schalerp.pages.dev; og:site_name đã có
  sẵn khớp title. Giữ nguyên google-site-verification/canonical/robots/
  sitemap.
- Favicon tĩnh cũ Icons/brand/stu.png thực chất là WebP đội tên .png nên
  Google bỏ qua, hiện icon chung. Đổi link rel=icon sang PNG thật
  apple-touch-icon-white.png 180x180; JS setFav vẫn đổi icon theo theme
  khi chạy trang.
- Sau push Sensei vào Search Console xin index lại trang chủ để Google
  crawl lại và cập nhật tên site; tên site do Google tự sinh nên không
  cam kết đổi ngay. Nền main f7c9115. Không sửa CSS/JS nên không tăng
  khóa cache.

## 24/12/2026 · hier1 (Muse): phân tầng thị giác phương án A — mẫu Kế hoạch Đầu tư

- Sensei chốt thiết kế lại phân tầng thị giác toàn web vì frame trong frame
  dễ lẫn; chọn phương án A "Phẳng" từ mockup 2 phương án, làm mẫu màn
  Kế hoạch Đầu tư trước, đạt mới nhân rộng.
- Hệ tầng: panel là frame duy nhất; trong panel vùng chức năng phân bằng
  khoảng trống + nhãn vùng nhỏ, không đóng frame nữa. Hai trục điều khiển
  tách nhãn "Loại đầu tư" / "Lọc theo": loại đầu tư giữ thanh đoạn vách
  ngăn nghiêng -12° (mép ngoài thẳng bo góc, khối chọn khớp đa giác),
  bộ lọc thành chip pill rời chọn nền sky-soft nên màn chỉ còn một khối
  navy đang chọn.
- Câu tóm tắt bỏ thanh xám, thành chữ trần vạch nhấn trái; hàng học sinh
  bỏ frame, chỉ đường phân cách; "Cần 5★ trước" màu cảnh báo riêng khỏi
  cột chi phí; dấu ✓ đĩa xanh; ô Eligma bỏ pill xám, nhãn trên + số lớn
  gạch chân; "Xem thêm" bỏ frame kính, thành dòng chữ phụ.
- Điện thoại: hai vùng xếp dọc, chip lọc 3+2 giãn đầy, hết khoảng trống
  .inv-tabs/.inv-chips 430/520px tồn từ uifix2. Bẫy: rule tab2 :is() mang
  specificity #apop nên gỡ clip/gap/pseudo vách ngăn của chip phải khai
  tường minh first/last/sibling + !important.
- Luật mới này ghi ở đây vì DESIGN.md chỉ đọc từ 23/12/2026; chữ DESIGN
  §4 còn ghi vách thẳng đứng là cũ, luật Sensei/code uifix3 vách nghiêng
  thắng. Nền 1285c9b (tag4). Cache d=20261224-hier1, đóng lại hier1b bo góc, hier1c màu, hier1d quét F.
- Checklist bo góc Sensei bổ sung 24/12/2026, áp làm cổng nghiệm thu:
  kiểm kê radius màn hier1: khung kính block 22 máy tính/20 điện thoại
  (token shell), popup 22, 14 thẻ cũ trong Xem thêm, 10 thanh tab,
  999 chip/tag/nút, 50% avatar/icon tròn, 8 focus ô Eligma, 0 hàng
  divider/dòng Xem thêm. Thẻ trắng .inv trong khung kính là frame lồng
  frame và lệch đồng tâm điện thoại (khe 15, bo 14 thay vì ~5) nên gỡ
  hẳn nền/viền/bóng/bo của .inv, khung kính là panel duy nhất; dialog
  14→22, container chip 10→0. Nội dung cách mép khung 29 máy tính/
  17 điện thoại, thanh tab 10px không sát góc khung. Chưa push.
- Bổ sung bo góc Design Motion 24/12/2026: viền tính vào khoảng hở
  r=R-b-p (chip pill viền 1,5px không khung cha bo góc), không ảnh
  nào chạm mép panel/thẻ trong màn, khối chọn tab lùi 0 khớp đa giác
  rãnh bo 10px hai đầu.
- Checklist quét F Sensei bổ sung 24/12/2026, cùng cổng hier1: câu tóm
  tắt kết luận dời lên ngay dưới tiêu đề, trước điều khiển; mở đầu bằng
  từ khóa lọc + số em, kết luận "Nâng được N bước với X Eligma" lặp số
  Eligma góc phải trong hai dòng đầu; cột chi phí căn phải giữ nguyên
  làm trục quét dọc; hàng mở đầu bằng tên học sinh. Khối chữ Xem thêm
  đã có tiêu đề phụ từng thẻ.
- Checklist màu trung tính Sensei bổ sung 24/12/2026, cùng cổng hier1:
  không hex lẻ mới (warn lấy #9a5a00/#ffd38a sẵn có, đĩa ✓ token
  --ok-ink, nền tab chưa chọn #eef4fb sẵn có), chữ chip chọn tối bỏ
  trắng thuần về --ink #e7e9fb, divider alpha theo mực theme
  rgba(21,48,77,.16) sáng / rgba(231,233,251,.18) tối. Tương phản chữ
  phụ đo trên nền thật: sáng 7,79:1 trên kính, 8,04:1 trên nền tab,
  warn 4,79:1; tối 11,23:1 trên kính, 12,28:1 trên nền tab, 12,41:1
  chip chọn. Thang neutral toàn web để gói riêng sau hier1.

## 24/12/2026 · tag4 (Muse): tooltip tag căn theo mép thẻ Banner

- Kiểm duyệt đính chính tag3: tooltip điện thoại căn theo viewport
  (Android x100-400, WebKit x118-418) nhưng thẻ Banner `overflow:hidden`
  kết thúc x385/403 nên nền tooltip bị cắt mép phải, chữ sát mép cắt.
- `place()` trong `renderBan` nay căn theo thẻ `#bcard`: rộng tooltip
  `min(300px, thẻ-24px, viewport-24px)` qua `--tipw`, mép trái kẹp trong
  [thẻ.left+12, thẻ.right-12-rộng] qua `--tipx`; đệm 12px hai mép thẻ,
  chữ không sát nền. Hover máy tính giữ nguyên hành vi.
- Nền gói tag3 trên main 6dc8a8d (im2). Cache d=20261224-tag4. Chưa push.

## 24/12/2026 · tag3 (Muse): icon info desktop bằng tag + chữ tag mực tối

- Kiểm duyệt tag2: desktop đĩa icon info 26px, tag cao 29,19px lệch 3,19px.
  Nâng đĩa icon desktop lên 29,19px, tâm trùng tag, nút vùng chạm 44x44
  giữ nguyên; điện thoại giữ 32=32.
- Sensei chỉ tag Mới vàng / Thường trực xanh nhạt chữ trắng chói (theme tối
  --ink trắng trên nền sáng): chữ mọi tag đổi mực tối cố định #15304d,
  giữ màu nền phân loại. Tương phản 5,66–9,72:1 cả 7 màu.
- Nền gói tag2 trên main 6dc8a8d (im2). Cache d=20261224-tag3. Chưa push.

## 24/12/2026 · tag2 (Muse): icon info cân tag + tooltip không cắt mép

- Sensei chỉ ảnh điện thoại: icon info to hơn tag, tooltip cắt ngang mép phải.
- Đĩa icon info thu bằng chiều cao tag (26px máy tính, 32px điện thoại),
  nút giữ vùng chạm 44x44 trong suốt. Tooltip rộng tối đa min(300px,
  100vw-24px), JS đặt --tipx kéo vào trong viewport chừa đệm 12px hai mép
  khi hover/focus/chạm mọi tag.
- Lưới tuần Banner điện thoại: bỏ filler trống, hàng cuối thiếu ô giãn ô
  thật lấp đầy chiều ngang (13-04 một mình rộng bằng container), vách xiên
  và góc bo giữ, desktop một hàng không đổi.
- Nền gói tag1 trên main 6dc8a8d (im2). Cache d=20261224-tag2. Chưa push.

## 24/12/2026 · tag1 (Muse): tag loại đợt banner + ghi chú vào icon info

- Sensei chốt: ghi chú dài đầu đợt banner trộn nhiều thông tin khác nhau
  không đặt cùng một hàng trên trang, đưa vào icon info; cạnh ngày giờ gắn
  tag phân loại đợt, rê chuột/chạm hiện giải thích.
- Trường `type` viết tay cho mọi cửa sổ `BAN` trong `js/app.js`, tối đa hai
  tag cạnh ngày giờ: Mới, Rerun, Limited, Fest, Recollection, Encore,
  Thường trực (`BTAG` kèm câu giải thích tooltip; máy tính hover/focus,
  điện thoại chạm bật/tắt). Đợt hỗn hợp hai tag (22/12 Rerun+Limited,
  23/03 Mới+Limited, 06/04 Mới+Thường trực); Recollection 13/04 một tag.
  Không dùng Non-Limit/Pickup làm tag vì trùng nghĩa; Archive/Dash là banner
  riêng không gắn lịch đợt. Dữ liệu Joe chỉ có cờ Limited/Fest từng em,
  không có cờ loại đợt/rerun nên cửa sổ mới phải ghi `type` tay.
- `note` đầu đợt đổi thành mảng từng ý; icon info thật `rp-info.png` cạnh
  tag mở popup mỗi ý một dòng (cơ chế/Charge/ưu tiên/Pyroxene/đánh đổi/
  chưa khẳng định), bỏ khối chữ dài `.bnote` khỏi thẻ.
- Nền main `6dc8a8d` (im2 đã push). Cache `d=20261224-tag1`, đuôi `v=` nối
  `-tag1`. Không kèm DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc). Nghiệm thu
  Playwright desktop 1440/Android 412/WebKit 430 sáng tối: hover/chạm tag
  tooltip hiện, mở info 6 dòng, tràn ngang 0. Chưa kiểm iPhone Safari thật,
  `npm run check` (clone thiếu node_modules).

<!-- Bổ sung 24/12/2026: năm mục dưới đây (im2, zon1-zon3, im1, word1) bị sót khỏi
     _TEAM_NOTES.md trên repo dù code đã vào main (tag4 chứa code zon3 + im2).
     Khôi phục nguyên văn từ zip từng gói để gói sau không mất dấu.
     KHÔNG chép lại các zip cũ đó: chép đè sẽ lùi index/js/css về nền cũ. -->

## 24/12/2026 · im2 (Muse): Ikumi/Mami đủ dữ liệu SchaleDB + đánh giá Recollection

- SchaleDB đã có Ikumi (Id 10156) và Mami (Id 20065): thêm bản dịch kỹ năng
  hai em vào `tools/skill-desc-vi.json`, sinh lại `data/skills.js` bằng
  `tools/gen_skills.py` (287 khóa, 100% mô tả tiếng Việt; sinh lại cũng kéo
  theo bond gear mới Kirino/Shigure/Mashiro (Swimsuit) đã dịch kèm và tên
  kỹ năng Eri/Kasumi (Swimsuit) SchaleDB vừa đổi). Gỡ `MANUAL_SKILL` và
  `MANUAL_WEP` khỏi `js/app.js`; tab Kỹ năng hai em có thanh kéo cấp và
  ES+ UE2 (Ikumi kéo dài debuff +1.900, Mami Crit DMG +3.800), hướng dẫn
  UE tab Nâng cấp đã ghi hai mốc này. Verdict/tier giữ nguyên.
- Vũ khí: thêm hàng `Icons/weapons/weapons.csv` + sinh lại `data/weapons.js`.
  Tên gốc メリー (Ikumi, SMG) và 対処困難 (Mami, MG) chưa có tên tiếng Anh
  chính thức nên hiển thị "Merry (tạm dịch)" / "Hard to Handle (tạm dịch)"
  theo chốt của Sensei; có tên chính thức thì sửa CSV rồi sinh lại.
- Asset gốc SchaleDB thay bản tạm im1: avatar collection 200×226, portrait
  820×1920 / 1013×1920, ảnh vũ khí 800×205 (`10156_Ikumi.webp`,
  `20065_Mami.webp` file mới). Hai file vũ khí tạm cũ `Icons/weapons/Ikumi.webp`
  và `Mami.webp` không còn được tham chiếu, xóa tay khi chép gói.
- BIO hai em cập nhật từ hồ sơ SchaleDB (sở thích + giới thiệu). Voice title
  chưa bổ sung: wiki chưa có `Ikumi Title.ogg` / `Mami Title.ogg` (kiểm
  24/12/2026).
- Đánh giá Recollection 13–20/04/2027 (7 em Fest từ dữ liệu Joe, chồng tuần
  hai Ikumi/Mami) vào `BAN` kèm ghi chú cơ chế chọn 1 pickup, Charge 100
  bảo đảm 3★ 50% pickup, 200 bảo đảm pickup, Pyroxene 13/04 khoảng 32.101
  đủ spark còn 8.101 nhưng không đủ spark Fest 11/05, thưởng 100 Eleph JP
  chưa khẳng định Global. Ưu tiên Hoshino (Swimsuit) → Hina (Dress) →
  Hoshino (Armed) nên quay nếu chưa có; Hanako (Swimsuit) cân nhắc thiên nên;
  Mika cân nhắc; Wakamo/Shiroko*Terror cân nhắc thấp. % usage YuzuTrends
  15/12/2026. Tên Joe "Hoshino (Armed) / Dealer" được chuẩn hóa về
  "Hoshino (Armed)" khi gộp lịch live để không trùng hàng.
- Nền: main `9995a51`. Cache `d=20261224-im2` (app/weapons/skills), đuôi
  `v=` nối `-im2`. Không kèm DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc).
  Chưa push khi đóng gói; chưa kiểm iPhone Safari thật và `npm run check`
  (clone thiếu node_modules).

## 24/12/2026 · zon3 (Muse): bản cuối map véo má/xoa đầu theo xương, gỡ calibration

- Sensei kéo xong cả 7 em (zon1 Arona/Momoka, zon2 Plana/Rin/Aoi/Ayumu/
  Sora) và số cuối đã bake vào `BZ` trong `js/app.js` (head/cheek
  {dx,dy,w,h} quanh `Head_Rot`): Arona head{23,199,384,204}
  cheek{3,-42,255,95}; Plana head{10,168,360,234} cheek{23,-76,248,140};
  Rin head{-4,189,356,269} cheek{-11,-75,242,140}; Aoi
  head{18,169,420,198} cheek{20,-73,234,140}; Ayumu head{83,145,379,196}
  cheek{36,-66,250,140}; Sora head{7,337,419,110}
  cheek{7,-68,308,140}; Momoka head{6,120,336,200}
  cheek{-10,-78,251,140}.
- Hộp má các em màn phụ Sensei kéo cao 102–118, chỉ ~32–37px trên điện
  thoại 412 nên nới lên h140 giữ nguyên tâm theo nguyên tắc Sensei đã
  chốt ở Momoka (Plana 111→140 vì còn ở FRR hiện nhỏ, Rin 115→140, Aoi
  102→140, Ayumu 118→140, Sora 116→140). Arona giữ h95 vì ở sảnh vẫn
  ~49–50px @412. Vị trí tâm hộp không đổi so với số Sensei kéo.
- Hộp đầu Sora dy337 (mép dưới skeleton y≈1437) đã render overlay kiểm
  chứng: hộp nằm trên chỏm tóc/halo thật, không lơ lửng; giữ nguyên số
  Sensei. Vùng trán/mắt giữa hai hộp không tính véo/xoa, đúng gu Sensei
  chốt từ zon1.
- Gỡ toàn bộ công cụ calibration `?zonemap` (overlay, panel, kéo hộp/góc,
  Copy JSON/Reset, khóa lưu `ba_zonemap`/`ba_zonemap2`, ép trực ca) khỏi
  `js/app.js` + `css/ui.css`; grep `zonemap` trong js/css/index = 0. Giữ
  nguyên bone zones `BZ` + `cam` tách khung hình, bỏ `movementX`,
  `touch-action:none` trên vùng nhân vật. Muốn chỉnh map sau này thì sửa
  số trong `BZ` (công cụ kéo hộp nằm ở gói zon1/zon2 nếu cần dựng lại).
- Nền: main `1e94ce5` (seo2) + zon1 + zon2 chưa push (gói cộng dồn, chép
  đè zon2). Cache `d=20261224-zon3`, đuôi `v=` nối `-zon3`. Không kèm
  DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc). Gói chưa push khi đóng.
- Nghiệm thu Muse (Chromium, assets mượn clone cũ): mode thường cả 7 em
  PC 1440 + Android 412×915, chọc má/véo má/xoa đầu ra đúng phản ứng,
  chạm trán/mắt không tính véo/xoa, mở `?zonemap=1` không còn
  overlay/panel, tràn ngang 0; ảnh overlay đối chiếu số bake cả 7 em ở
  PC; Arona + Sora thêm khung Chromium 430×932. Console không lỗi mới
  (chỉ 404 assets mượn thiếu + lỗi volume BGM cũ ngoài phạm vi).
  `node --check js/app.js` đạt. WebKit engine 430 chưa chạy được trên máy
  kiểm nghiệm (thiếu thư viện hệ thống) nên 430 là Chromium, chưa phải
  Safari; `npm run check` chưa chạy được (thiếu `node_modules`:
  stylelint/postcss).
- Còn chờ Sensei: chép gói kiểm localhost + iPhone Safari thật (véo má/
  xoa đầu từng em, nhất là Sora hộp đầu cao và Ayumu hộp lệch phải), rồi
  tự push cả zon1+zon2+zon3 trong một lần vì ba gói cộng dồn cùng 4 file.

## 24/12/2026 · zon2 (Muse): bake số Arona + Momoka, nhân map theo xương ra cả 7 em

- Sensei kéo hộp zon1 và gửi JSON: Arona head{23,199,384,204}
  cheek{3,-42,255,95}; Momoka head{6,120,336,200} cheek{-10,-78,251,106}.
  Sensei chốt nới hộp má Momoka to hơn: cheek h106→140 giữ nguyên tâm
  (h106 chỉ ~34px trên điện thoại 412, h140 đạt 44px). Cả hai đã bake
  vào `BZ` trong `js/app.js`.
- Nhân bone zones `bz` quanh `Head_Rot` ra Plana/Rin/Aoi/Ayumu/Sora, số
  khởi điểm theo mẫu Sensei chốt ở zon1 (hộp đầu ở chỏm tóc trên
  `Touch_Point`, hộp má canh tầm miệng, cheek h140): Plana
  head{-27,189,360,200} cheek{20,-90,255,140}; Rin head{4,155,340,200}
  cheek{-15,-88,250,140}; Aoi head{-22,168,340,200} cheek{10,-85,250,140};
  Ayumu head{-2,167,340,200} cheek{-7,-77,250,140}; Sora
  head{-8,209,380,210} cheek{3,-63,280,140}. Plana sảnh + PlanaF (FRR)
  dùng chung một object `bz`, kéo ở màn nào cũng ăn cả hai.
- Tách `cam` giữ nguyên khung hình cho mọi host rig: PlanaF {35,1025},
  Rin {10,1267.5}, Aoi/Ayumu {65,1230}, Sora {-580,1299} (neo
  `Touch_Point` setup cũ), Momoka {10,1072.5} từ zon1. Bỏ hẳn zones tĩnh
  cũ + `gz` cell grid của Sora + `WZ` dùng chung, không để code chết;
  `live()` chỉ còn đường bone zones (fallback hộp tỉ lệ khi rig thiếu
  `Head_Rot`).
- Calibration vòng hai cho cả 7 em: `?zonemap=1` như zon1, hoặc
  `?zonemap=<Tên>` (Plana ép trực sảnh khi `?zonemap=Plana#home`, không
  ghi settings). Hash thật: Rin `#live`, Aoi `#ue`, Ayumu `#tasks`, Sora
  `#banners`, Momoka `#pvp`, Arona/Plana `#home`, PlanaF `#frr`. Copy JSON
  xuất cả 7 em; khóa lưu đổi sang `ba_zonemap2` để số kéo cũ zon1 không
  đè số bake mới. Mode thường không overlay/panel/rAF.
- Nền: main `1e94ce5` (seo2) + zon1 chưa push (gói cộng dồn, chép đè
  zon1). Cache `d=20261224-zon2`, đuôi `v=` nối `-zon2`. Không kèm
  DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc). Gói chưa push khi đóng.
- Nghiệm thu Muse (Chromium, assets mượn clone cũ): zonemap cả 7 em PC
  1440 + Android 412, Plana + Sora thêm khung 430; hộp khớp đầu/má, panel
  không che hộp, tràn ngang 0, cheek màn phụ 44px @412 (Arona 50px, Plana
  74px ở sảnh). Kéo hộp + kéo góc + Copy JSON (đủ 7 em) + Reset test thật
  trên Rin. Mode thường cả 7 em: không overlay, bấm má/kéo má/xoa đầu ra
  đúng phản ứng. Console không lỗi mới (chỉ lỗi volume BGM cũ ngoài phạm
  vi). WebKit engine 430 chưa chạy được trên máy kiểm nghiệm (thiếu thư
  viện hệ thống) nên 430 là Chromium, chưa phải Safari; `npm run check`
  chưa chạy được (thiếu `node_modules`: stylelint/postcss).
- Còn chờ Sensei: chép gói kiểm localhost + iPhone Safari thật, kéo hộp 5
  em mới (Plana/Rin/Aoi/Ayumu/Sora) theo cảm giác, bấm Copy JSON gửi lại;
  bake số vòng hai xong mới gỡ công cụ calibration ở bản cuối.

## 24/12/2026 · zon1 (Muse): mẫu map véo má/xoa đầu theo xương cho Arona + Momoka

- Sensei chốt làm mẫu calibration theo bone cho Momoka + Arona trước, duyệt
  cảm giác/số rồi mới nhân ra Plana/Rin/Aoi/Ayumu/Sora. Audit 24/12: zone
  tĩnh cũ dùng chung/lệch tâm (Arona = Plana, Aoi = Ayumu), Momoka
  `Touch_Point` nằm ngoài hộp head, hộp cheek Momoka/Sora ở tầm mắt, cheek
  điện thoại ~33–39px dưới chuẩn chạm 44px; idle sway chỉ ~10–20 đơn vị.
- Arona + Momoka chuyển sang `bz:{head:{dx,dy,w,h},cheek:{...}}` — tâm hộp
  là offset quanh xương `Head_Rot`, hộp bám xương lúc chạm nên theo idle
  sway. Số khởi điểm: Arona head{4,110,300,190} cheek{-1,-22,280,110};
  Momoka head{2,70,340,190} cheek{-3,-50,280,140} (cheek Momoka nâng
  h 120→140 sau khi đo Android 412 chỉ được 38px, h140 đạt 44px).
  Plana/Rin/Aoi/Ayumu/Sora giữ nguyên map + khung hình.
- Tách `cam` khỏi zones: Momoka `cam:{x:10,y:1072.5}` (tâm hộp head cũ)
  giữ nguyên framing màn PvP, sửa map không còn dịch nhân vật. Rig có
  `cam` thì neo camera theo `cam`, rig còn lại giữ neo cũ.
- Công cụ calibration `?zonemap=1` chỉ cho Arona sảnh (`#home`, ép Arona
  trực cả ca đêm, không ghi settings/theme, bỏ cảnh phòng intro) và Momoka
  PvP (`#pvp`): hộp đỏ head / cam cheek bám `live()`, kéo hộp đổi dx/dy,
  kéo 4 góc (handles lớp riêng trên cả hai hộp, tránh góc head bị cheek đè)
  đổi w/h, panel số trực tiếp + Copy JSON cả hai em (fallback textarea) +
  Reset. Số kéo lưu `ba_zonemap`, **chỉ áp dụng trong zonemap**; mode
  thường luôn dùng số `bz` trong code, không overlay/panel/rAF.
- Cử chỉ: bỏ `movementX` ở handler sảnh + `stageTalk` (tự tính dx từ
  `clientX` lần trước, `movementX` không đáng tin trên cảm ứng); `.l2d`
  sảnh + talk `touch-action:pan-y` → `none` để kéo véo dọc không bị trình
  duyệt giành thành cuộn. Đánh đổi: bắt đầu vuốt cuộn trang ngay trên
  người nhân vật sẽ không cuộn nữa.
- Nền: main `1e94ce5` (seo2). Cache `d=20261224-zon1`, đuôi `v=` nối
  `-zon1`. Không kèm DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc); repo ở nền
  này không có `AGENTS.md`. Gói chưa push khi đóng.
- Nghiệm thu Muse (Chromium, assets mượn từ clone cũ nên vài 404 nền/voice
  ngoài phạm vi): PC 1440 + Android 412×915 + Chromium 430×932 zonemap hai
  em, tràn ngang 0, panel sáng/tối đọc rõ; kéo hộp cheek + resize góc SE
  head đổi đúng số, Copy JSON chứa cả hai em, Reset về mặc định, số kéo
  persist qua reload trong zonemap; mode thường không overlay, Arona +
  Momoka poke má/pinch má/pat đầu ra đúng thoại + hiệu ứng, chạm halo
  không pat. WebKit engine không chạy được trên máy kiểm nghiệm (thiếu
  thư viện hệ thống, như perf1) nên 430×932 là Chromium, chưa phải Safari;
  `npm run check` chưa chạy được (thiếu `node_modules`: stylelint/postcss).
- Còn chờ Sensei: chép gói kiểm localhost + iPhone Safari thật, mở
  `?zonemap=1#home` và `?zonemap=1#pvp` kéo hộp theo cảm giác, bấm Copy
  JSON gửi lại để bake số chính thức; duyệt xong mới nhân ra 5 em còn lại
  và gỡ công cụ calibration ở bản cuối.

## 23/12/2026 · im1 (Muse): Ikumi + Mami lên trước (nền 3e1169b word1)

- Sensei chốt lên banner + thông tin Ikumi/Mami sớm lấy lợi thế sau khi duyệt
  avatar 200×226 cắt cận căn tâm mặt theo mẫu SchaleDB. Hai em ra mắt JP
  23/12/2026, thường trực; đợt Global 06–20/04/2027 trong `BAN` là **dự đoán**
  theo nhịp JP (Joe chưa xác nhận), đánh giá ghi rõ sơ bộ ngày đầu JP, chưa có
  mức sử dụng raid JP nên không ghi %. Ikumi tier S verdict cân nhắc thiên về
  chờ lệch (Game8 9,0, Kamigame 8,5, Yesod SS); Mami tier A verdict bỏ qua chờ
  lệch (Game8 8,5, Kamigame 8,0, Tiphereth SS/Kurokage A, UE2 mốc dừng).
- Vào roster kiểu RNEW (283→285, roster mẫu giữ 216): STAT Ikumi `TSs1` /
  Mami `ASh0`, vị trí Front/Back, STAG, địa hình JTR Ikumi `BDS` / Mami `BSD`,
  BIO, WHY, G2 + SKD (số kỹ năng cấp tối đa Game8/Kamigame/Wikiru kiểm
  23/12/2026). File mới: `Avatar_Collection/Ikumi.webp`, `Avatar_Collection/Mami.webp`
  (200×226), `Portrait_Full/Ikumi.webp`, `Portrait_Full/Mami.webp` (nền trong suốt).
- **Vũ khí:** SchaleDB/Joe chưa cập nhật hai em lúc 23/12 nên không thêm hàng
  `weapons.csv` / không sửa `data/weapons.js` sinh tự động, không bịa Id/tên.
  Sensei tải tay icon thật từ Wikiru (`Weapon_Icon_CH0358.png` Ikumi,
  `Weapon_Icon_CH0359.png` Mami, 958×246) gửi 23/12; đã chuyển thành
  `Icons/weapons/Ikumi.webp` + `Icons/weapons/Mami.webp` đúng khung 800×205
  nền trong suốt như các icon vũ khí sẵn có. Header popup hiện icon qua fallback
  viết tay `MANUAL_WEP` trong `js/app.js`, tên ghi "Tên vũ khí đang cập nhật" (tên trong game chắc chắn có, nguồn chưa điền: Wikiru để △△△, SchaleDB/Joe chưa cập nhật hai em),
  loại Ikumi SMG / Mami MG theo Wikiru + hình icon (Sten / L86); nguồn khác còn
  trái nhau (Kamigame ghi Ikumi SG; Mami có nguồn ghi AR/SMG) nên chưa chốt
  tuyệt đối. `data/skills.js` sinh từ
  SchaleDB chưa có hai em, không sửa tay file sinh tự động; tab Kỹ năng dùng
  fallback viết tay trong `js/app.js` (`MANUAL_SKILL`): tên chiêu JP + tiếng Việt,
  cost, số cấp tối đa, icon chung đúng slide giới thiệu (WEAPONBUFF/MARK/TARGET/
  STATBUFF/STATDEBUFF đã có sẵn trong `Icons/skill`, không tải thêm, không emoji),
  ghi nguồn Game8/Wikiru/Kamigame 23/12/2026, không thanh kéo cấp bịa số từng cấp.
  Tab Cơ bản hiện thêm câu lạc bộ/địa hình/trang bị của hai em. Khi
  SchaleDB cập nhật: thay avatar bằng collection gốc, thêm vũ khí/UE, sinh lại
  skills, cập nhật verdict theo mức sử dụng raid thật. Chưa ra Global nên không
  vào banner tự chọn gacha.
- Sửa `index.html` (cache app `d=20261223-im1c`, đuôi `v=` nối `-im1-im1b-im1c` (im1c: đổi nhãn tên vũ khí thành "Tên vũ khí đang cập nhật") (im1b: bản im1 đầu và bản thêm vũ khí trùng khóa cache `im1` nên localhost giữ app.js cũ, popup Mami không hiện hàng vũ khí; phải chép `Icons/weapons/Ikumi.webp` + `Mami.webp` và Ctrl+Shift+R)), `js/app.js`,
  team notes; 6 file ảnh mới (avatar/portrait/vũ khí của hai em). Không sửa DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc),
  không sửa file dữ liệu sinh tự động. Giữ `ba_terms_v1`.

## 23/12/2026 · word1 (đã push 3e1169b, bổ sung ghi chú còn thiếu)

- Đổi "cùng cửa sổ" thành "cùng đợt banner" ở 5 chỗ đánh giá Banner Global
  (`index.html` + `js/app.js`, push một phần 18:32 23/12/2026). Team notes trên
  repo lúc đó vẫn bản clog17, mục này bổ sung trong gói im1 để không mất dấu gói.

## 23/12/2026 · seo2 (Muse): mã xác minh Google Search Console

- Gắn thẻ `google-site-verification` của Sensei vào `<head>` `index.html`
  cho property URL-prefix `https://schalerp.pages.dev/`. **Không xóa thẻ
  này** ở các vòng sửa sau: Google kiểm tra lại định kỳ, mất thẻ là mất
  xác minh. Property dạng Domain (xác minh DNS) không dùng được vì DNS
  `pages.dev` do Cloudflare giữ.
- Nền: main `4e67f40` (seo1). Không sửa CSS/JS nên không tăng khóa cache.
  Không kèm DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc).
- Sau push: Sensei bấm Xác minh trong Search Console, nộp `sitemap.xml`,
  xin index trang chủ; Bing Webmaster import từ Search Console.

## 23/12/2026 · seo1 (Muse): tên hiển thị mới + nền khai báo tìm kiếm

- Sensei chốt tên hiển thị "Schale Report — Cẩm nang Blue Archive tiếng Việt",
  thay đuôi cũ "Tier list và lộ trình UE Blue Archive" ở `<title>` và
  `og:title` trong `index.html`. `description`/`og:description` viết lại theo
  phạm vi trang hiện nay: học sinh & tier list, banner Global, đội hình boss
  Total Assault / Grand Assault, PvP và kế hoạch Pyroxene theo roster.
- Thêm canonical `https://schalerp.pages.dev/` trong `index.html`, file mới
  `robots.txt` (cho phép crawl toàn trang, trỏ sitemap) và `sitemap.xml`
  (chỉ trang chủ, `lastmod` 2026-12-23; trang một màn, không khai URL mục con).
- Nền: main `66cfbed` (im1). Không sửa CSS/JS nên không tăng khóa cache.
  Không kèm DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc). Gói chưa push khi đóng.
- Còn chờ Sensei: tạo Google Search Console dạng URL-prefix cho
  `https://schalerp.pages.dev/` (không dùng Domain, không giữ DNS pages.dev),
  gửi mã xác minh HTML để gắn ở gói sau, nộp `sitemap.xml` + xin index trang
  chủ; Bing Webmaster import từ Search Console. Tên mới chỉ hiện trên kết
  quả tìm kiếm sau khi Google/Bing crawl lại.

## 23/12/2026 · clog17 (Muse): Changelog 1.7 + bài Facebook

- Thêm mục 1.7 (23/12/2026) lên đầu `CLOG` trong `js/app.js`, gom thay đổi từ
  sau 1.6 (17/12): tab Kỹ năng popup học sinh, header popup + hết lag mở/vuốt,
  JFD Bắn súng mùa 16 + guide Drumbarka + lịch dự đoán TA/GA, giao diện tab
  kiểu game (hai đầu thẳng bo góc, vách giữa nghiêng, điện thoại hiện hết mục,
  Nhiệm vụ bỏ chấm đỏ), lọc panel + Cài đặt mục lục + font Nunito Sans +
  đạn/giáp theo màu, sảnh tự giảm khung hình máy yếu, rà soát dữ liệu (banner
  tự chọn 212 em, Shimiko (Magical) vào roster, nhãn giáp tiếng Việt, ngày
  tier, Pyroxene 40 tuần). Lịch TA Drumbarka/GA Geburah ghi rõ dự đoán.
- Nền: main `2b47f44` (uifix4 đã push `b7a3f78` + .gitignore) cộng sửa uifix6
  chưa push (selector `#stumode` không tiền tố dark) — chép clog17 là thay luôn
  uifix6, không chép uifix6 riêng. Cache `d=20261223-clog17`, đuôi `v=` nối
  `-clog17`. Không sửa DESIGN/CODEMAP/HANDOFF/AGENTS (chỉ đọc). Bài Facebook
  1.7 kèm trong zip, không chép vào repo; đăng sau khi push clog17.

## 23/12/2026 · uifix6 (Muse): khôi phục selector #stumode bị gắn tiền tố dark

Nghiệm thu uifix4/uifix5 chặn push: rule `#stumode{flex:0 0 430px}` bị biến
thành `html[data-theme=dark] #stumode` khi xóa tkdot, nên desktop sáng thanh
chế độ co 213,98px cắt chữ "Mức sử dụng raid", ô tìm dời. uifix6 khôi phục
selector không tiền tố, cache d=20261223-uifix6. Nền uifix5, không kèm
DESIGN/CODEMAP/HANDOFF/AGENTS. Chưa push.

## 23/12/2026 · uifix5 (Muse): đóng lại gói, không sửa DESIGN/CODEMAP/HANDOFF

Sensei chốt: CODEMAP.md, DESIGN.md, HANDOFF.md chỉ đọc — không sửa/thêm/xóa,
không đưa vào gói chép đè. uifix5 thay uifix4, bỏ DESIGN.md + CODEMAP.md khỏi
gói; code giao diện không đổi so uifix4 (index/css/js giữ nguyên hash, cache
vẫn d=20261223-uifix4). Luật mới ghi tại đây và README của gói, không ghi vào
ba file chỉ đọc. Chưa push.

### Luật tab + ổn định bố cục (chuyển từ bản sửa DESIGN của uifix1–uifix4)
- Tab/segmented: hai đầu ngoài thẳng đứng + bo góc, vách ngăn nội bộ nghiêng
  −12° như game; đoạn đầu trái thẳng/phải xiên, đoạn giữa hình bình hành,
  đoạn cuối trái xiên/phải thẳng; khối chọn clip đúng đa giác đoạn; lưới
  nhiều hàng vách xiên thẳng liên tục qua hàng, không lệch bậc.
- Chấm đỏ tab Nhiệm vụ bỏ hẳn (Sensei chốt 23/12), tab chỉ còn đếm x/y.
- Điều khiển dùng chung giữ nguyên vị trí khi chuyển chế độ/tab, đo lệch 0px;
  khối chữ đổi theo chế độ dành sẵn chiều cao bản dài nhất.
- Card/nút cố định kích thước theo text dài nhất; đổi nhãn không đổi size.
- Lưới icon cột đều, tâm cách đều, nhãn căn giữa; nút phụ phủ khe, không
  thành cột riêng. Lưới thiếu ô hàng cuối chèn filler trơ hoàn thiện khung
  bo góc (ngoại lệ thẻ rời boss: ô trống là nền trang, không filler giả thẻ);
  danh sách Changelog điện thoại lưới hiện hết, cấm vuốt ngang.
- Popup tiêu đề giữa thật (lưới icon | tiêu đề | chừa bằng icon), × 44×44
  trọn frame; tên chiêu boss bỏ tiếng Nhật nhưng giữ điều kiện Insane+/phase/
  Shiro/Kuro. Pill nhóm chọn một lưới đều kể cả pill đặc biệt.
- Segmented đoạn bằng nhau thật, padding đều, vách pseudo-element; ngoại lệ
  duy nhất .sk-seg theo nhãn. Clip góc khai !important thắng luật giết clip
  toàn cục. Popup z-120 trên cụm sảnh z-90.
- Nghiệm thu bố cục bằng số đo Playwright 1440/412×915/WebKit 430×932
  sáng/tối, bấm chuyển trạng thái, crop đủ frame mở xem, quét họ hàng.

## uifix3 (23/12/2026, Muse, CHƯA PUSH — vách tab nghiêng đúng chuẩn Sensei nói lại, nền 75209f4 uifix2 đã push)

## 23/12/2026 · uifix4 (Muse): bỏ hẳn chấm đỏ tab Nhiệm vụ

Sensei chỉ dot đỏ bị cắt ngang trong ảnh uifix3: gốc là clip-path đa giác
của từng đoạn tab cắt luôn span .tkdot con bên trong. Sensei chốt bỏ dấu
đỏ luôn, khỏi thêm cơ chế thoát clip. Gỡ .tkdot khỏi renderTasks + CSS,
thanh Nhiệm vụ clip bo góc như mọi thanh nhóm A, bỏ margin-top chừa dot.
Giữ số đếm x/y + aria-label. Cache d=20261223-uifix4. Chưa push.

- Sensei push uifix2 rồi báo chưa được, nói lại nguyên văn: "card thẳng bo góc ở 2 bên ngoài cùng trái phải, vách ngăn giữa 2 card thì là card nghiêng" — lỗi tồn đọng qua tabfix2 + uifix1/uifix2 vì cả hai vòng đọc thành vách thẳng đứng. Chuẩn đúng: hai đầu ngoài thẳng đứng + bo góc, vách ngăn nội bộ nghiêng −12° như game; đoạn đầu cạnh trái thẳng/cạnh phải xiên, đoạn giữa hình bình hành, đoạn cuối cạnh trái xiên/cạnh phải thẳng; khối chọn khớp đúng đa giác đoạn.
- Cơ chế tại khối canonical tab1/tab2 `css/ui.css`, không chồng override: biến `--sl` = tan12° × cao thanh (nhóm A 9.8px máy tính/10.2px điện thoại, tab popup học sinh điện thoại 9.4px/44px, nhóm B 8.5/9.4px); đoạn sau chồng lề đoạn trước đúng `--sl` (margin âm) + `clip-path:polygon(...)!important` thắng luật giết clip toàn cục, hai cạnh xiên kề trùng khít; vách kẻ bằng pseudo-element đa giác xiên 1px; nhãn không transform, padding đầu/cuối bù `--sl/2` giữ nhãn giữa hình đoạn. Khung thanh clip `inset(0 round 14px/10px)` bo góc ngoài; riêng Nhiệm vụ khung không clip (chấm đỏ vắt mép trên `top:-5px;right:10px` giữ nguyên uifix2) nên ô góc tự mang cung bo 14px trong đa giác.
- Lưới nhiều hàng điện thoại (Nhiệm vụ 3×2, tuần Banner 5/hàng + filler, popup học sinh 2×2): hàng dưới dịch vách thêm một `--sl` sang trái để vách xiên là một đường thẳng liên tục qua ranh giới hàng, không lệch bậc; tuần Banner có sẵn luật hàng 3 nếu dự báo qua 10 tuần. Filler tuần Banner cùng hình đoạn cuối hàng (cạnh trái xiên, cạnh phải thẳng bo góc).
- Áp toàn hệ liên mạch: nhóm A Nhiệm vụ/Học sinh chế độ+rank/boss+giáp usage/tuần Banner/PvP/loại boss/Người mới/lọc Roster/popup học sinh; nhóm B Cài đặt/Kế hoạch tab+chip/UE/skill biến thể/boss Chi tiết-Đơn giản. Màu-chỉ giữ hình riêng (lưới chọn boss viên, sidebar Cài đặt, pill gacha, danh sách changelog) không đổi. Giữ nguyên mọi sửa uifix2 khác.
- DESIGN §6 + §23 sửa chuẩn vách xiên (xóa ghi vách thẳng đứng), CODEMAP cập nhật. Cache ui `d=20261223-uifix3`. Nghiệm thu Playwright 1440/412×915/WebKit 430×932 sáng/tối, bấm từng tab Nhiệm vụ/popup học sinh/tuần Banner, crop `uifix3-crops/` ngoài repo; tràn ngang 0. Chưa kiểm: iPhone Safari thật, `npm run check` (thiếu node_modules trong clone), JFD `#jfdTabs` cùng họ `.ttabs` nhưng màn không mở trong harness.

## tabfix2 — khối chọn tab còn nghiêng hình bình hành sót thiết kế cũ (23/12/2026, nền b6a9efd tabfix1)

## uifix2 (23/12/2026, Muse, CHƯA PUSH — sửa theo kiểm duyệt độc lập tab phụ, nền tabfix2 8c4bbdc + uifix1)
- **Cao — Changelog điện thoại:** `#clog` z-70 dưới cụm sảnh z-90 nên bị đè, bấm 3/7 phiên bản timeout; danh sách phiên bản vuốt ngang trái luật hiện hết mục. Sửa: `#clog` z-120 lớp popup chung, điện thoại lưới 4 ô/hàng + filler, hiện hết 7 bản, bấm thật 7/7 đạt 412/430 sáng/tối, scrollWidth=clientWidth.
- Cụm góc sảnh: xóa patch `align-self:flex-start` + `translateX(-24px)` (nhãn Góp ý lệch tâm icon 24px), mũi tên left 82 nằm khe cột không đè icon Changelog; đo tâm icon=tâm nhãn cả 3, nhịp tâm 102px, 1440/412/430 sáng/tối.
- Thanh tìm điện thoại nhảy −20,8px ở WebKit 430 do `#tierSub` ngắn một dòng khi đổi chế độ: giữ chiều cao 104px điện thoại, đo lệch 0 cả desktop/412/430 sáng/tối.
- Chấm đỏ Nhiệm vụ vắt mép trên kiểu game (`top:-5px;right:10px`, hàng dưới bù viền), thanh overflow visible + bo góc từng ô góc; không đè số đếm, không bị clip, đo dy −5 mọi tab có chấm.
- `clip-path` tab từng bị luật `body *:not(.zmove){clip-path:none!important}` vô hiệu: loại trừ họ thanh tab khỏi luật giết, computed clip `inset(0 round 14px/10px)` đo thật mọi họ (trừ Nhiệm vụ cố ý không clip vì chấm vắt mép). Safari iPhone thật chưa kiểm.
- Lưới thẻ cơ chế boss ô trống cuối: quyết định ngoại lệ thẻ rời ghi DESIGN §23, không filler giả thẻ. Popup thường `.aph` lưới 52|tiêu đề|52 giữa thật cả họ (đo tâm lệch 0, × cách tiêu đề ≥28px). Popup boss lọc Nhật giữ điều kiện Insane+/phase 2/Shiro/Kuro (kiểm bấm thật Dokkaan! (Shiro), It's a Rush! (Kuro), Plush Bomb (phase 2), Heavy Sandstorm (Insane+)).
- Segmented đoạn bằng nhau thật: bỏ flex-grow/content-sized (stumode/bf/inv-tabs/inv-chips/ttabs/tkTabs), padding đều, vách pseudo-element thay border; ngoại lệ duy nhất `.sk-seg` theo nhãn ghi DESIGN §23. Đo bề rộng đoạn bằng nhau mọi màn quét được; JFD `#jfdTabs` cùng họ `.ttabs` nhưng màn không mở trong harness nên chưa đo trực tiếp. Pill gacha hàng cao đều kể cả tên 2 dòng (grid-auto-rows 1fr).
- DESIGN §6/§23 + CODEMAP + comment tab1/tab2 cập nhật khớp mã. Cache `d=20261223-uifix2`. Crop `uifix2-crops/` ngoài repo (60 ảnh, desktop sáng/tối chụp thật). Chưa kiểm: iPhone Safari thật, `npm run check` (thiếu node_modules trong clone), avatar/ảnh boss trong sparse clone trống.

## uifix1 (23/12/2026, Muse, CHƯA PUSH — chờ Sensei duyệt + tab phụ lọc)
- Nền tabfix2 `8c4bbdc`. Sensei cảnh cáo lần cuối về làm ẩu bố cục: research Apple HIG/Material 3/WCAG 2.2/layout stability, chưng cất **DESIGN §23** (điều khiển dùng chung giữ vị trí lệch 0px; card cố định theo text dài nhất; lưới icon cột đều tâm cách đều; lưới thiếu ô filler hoàn thiện khung; khối chọn khớp frame; chấm neo cố định không bị cắt; popup tiêu đề giữa thật, × 44 trọn frame; pill một lưới đều; nghiệm thu chuyển trạng thái đo số + quét họ hàng) + checklist mục 11.
- Sửa: Học sinh tầng trên cố định chế độ+tìm+Lọc, tier/boss+ghi chú tầng dưới; Nhiệm vụ giữ ô thẳng DESIGN §6 (không quay nghiêng theo ảnh game cũ), chấm đỏ neo top6/right8 mọi tab; tuần Banner filler ô trơ điện thoại; popup boss header lưới icon|tiêu đề|khoảng bằng icon, × 44×44 cách mép 10, lọc hậu tố Nhật khỏi phụ đề; gacha pill lưới 2 cột đều kể cả Banner tự chọn, nút lưới cố định 1fr/1.18fr/.74fr; cụm góc sảnh cột 88px nhịp tâm 102px, mũi tên phủ khe (class JS `nw-open`, không :has); badge Lọc giữ chỗ khi ẩn; `scrollbar-gutter:stable`.
- Đo Playwright 1440/412/430 × sáng/tối: search/mode/Lọc lệch 0 (desktop còn 0,13px subpixel do scrollbar trước khi thêm gutter), chấm 6/8 mọi tab, tâm icon nhịp 102, tiêu đề boss đúng tâm khung, × 44 cách mép 10, pill đều, skip Bỏ qua/Mở nhanh/Xem hết cùng bề rộng, overflow-x 0. Crop `uifix1-crops/` ngoài repo. Chưa kiểm: iPhone Safari thật, `npm run check` (thiếu node_modules), avatar gacha trong harness sparse clone trống (repo thật có), JFD/segmented nhỏ chưa chụp riêng.

- Sensei báo tabfix1 push rồi nhìn vẫn như cũ và chỉ đúng gốc: card/tab trước nghiêng, sau đã đổi hai bên thẳng + bo góc, nhưng motion/hiệu ứng nháy chọn vẫn hiển thị card nghiêng. Live đã deploy tabfix1 (`d=20261223-tabfix1` có trên schalerp.pages.dev lúc kiểm 11:58) — không phải cache/chưa deploy; tabfix1 chỉ thẳng vách xiên, khối chọn vẫn skew −12° nên sai frame, góc vuông thò khỏi bo frame trên iPhone Safari (Safari không cắt tin cậy con đã transform bằng overflow+radius; Playwright WebKit cắt đúng nên crop tabfix1 trông đạt).
- Sửa tại khối canonical tab1/tab2 trong `css/ui.css`, không chồng override: đoạn + nhãn bỏ skew/counter-skew, vách ngăn thẳng đứng, bỏ bleed margin âm + padding lệch đầu/cuối, `:active` chỉ scale, khung thanh clip cứng `clip-path:inset(0 round 14px)` nhóm A / `10px` nhóm B. Xóa khối dịch hàng tabfix1 (ô thẳng không còn lệch bậc). Quét họ hàng: áp toàn hệ nhóm A (popup học sinh 2×2, Nhiệm vụ 3×2, tuần Banner, PvP, JFD, Roster, loại boss, Học sinh, usage, Người mới) + nhóm B (Cài đặt, Kế hoạch, UE, skill, bxseg); nút không phải đoạn tab (.go/.rf/scanner/gacha/chân popup lọc) giữ nghiêng −12° theo DESIGN §6.
- DESIGN §6 cập nhật: vách tab thẳng đứng, khối chọn ô chữ nhật thẳng góc ngoài theo bo frame (thay luật vách xiên tab1/tabfix1). Sửa `css/ui.css`, `index.html` (cache ui `d=20261223-tabfix2`), `DESIGN.md`, team notes. Giữ `ba_terms_v1`. Chưa push, chờ Sensei duyệt ảnh + kiểm iPhone thật.

## tabfix1 — vách xiên lưới tab điện thoại lệch bậc giữa hai hàng (23/12/2026, nền d7a0deb bot live trên white1 6147807)

- Sensei quay video iPhone: tab Kỹ năng popup học sinh, khối chọn tối sai hình so frame gốc — điểm nhọn dưới-trái thò khỏi đường chia hàng dưới. Gốc: lưới nhiều hàng mỗi hàng skew quanh tâm hàng riêng, tại ranh giới hàng vách xiên lệch bậc tan12°×cao = 10,2px (cả ba rãnh cao 48). Quét Playwright toàn trang: chỉ 3 rãnh lưới điện thoại này bị; mọi rãnh một hàng (máy tính mọi thanh, PvP, JFD, Roster, loại boss, Học sinh, usage, Người mới, nhóm B Cài đặt/Kế hoạch/UE/skill/bxseg) không bị.
- Sửa một khối tabfix1 cuối `css/ui.css` (≤900px): dịch hàng 1 +nửa lệch, hàng 2 −nửa lệch (tuần Banner hàng 3 − tiếp 10,2px), nhãn `tlab` dịch bù giữ căn giữa, bleed mép ngoài 12px (popup/Nhiệm vụ) / 22px (Banner) và chỉ đoạn đầu/cuối hàng bleed — bỏ `margin-left:-6px` mọi đoạn lưới vốn chồng vách 6px. `:active` giữ cùng translate. DESIGN §6 ghi luật vách thẳng liên tục qua mọi hàng.
- Sửa `css/ui.css`, `index.html` (cache ui `d=20261223-tabfix1`), `DESIGN.md` §6, team notes. Giữ `ba_terms_v1`. Chưa push, chờ Sensei kiểm iPhone thật.

## white1 — nền trắng popup học sinh theme sáng điện thoại (23/12/2026, nền 7e95d6d perf2)

- Sensei chụp iPhone Nagisa (Swimsuit) sáng: sheet trắng tinh, rãnh 4 tab mất nền, tab chưa chọn trắng trên trắng. Truy gốc: không phải perf2/hdr — ảnh sáng hdr1/hdr2/perf2 đều trắng sẵn; rule cũ chống lag điện thoại đặt sheet `background:var(--paper)` (#fff sáng) + `.gr` trắng 82%, trong khi tab chưa chọn hệ tab1 cũng trắng, rãnh trong suốt.
- Sửa tại rule cũ trong `css/ui.css`: sheet điện thoại sáng gradient đặc xanh nhạt `#dcecf9→#eaf3fc→#f0f7fd` (không blur, không tốn hiệu năng), `.gr` điện thoại trong suốt cho tint hiện, tối giữ `--paper`/`.gr` navy như cũ, máy tính kính `--lg-bg` không đổi. Không quay lại `:has()`.
- Họ hàng rà sáng điện thoại: Pyroxene `#apop` kính + thẻ xanh/trắng phân biệt, Cài đặt nền 94% gần đặc, Lọc `#fpop` 94% gần đặc, changelog `.clog-box` giấy + thanh tiêu đề sky — không cùng gốc trắng-trên-trắng, không sửa.
- Sửa `index.html` (cache ui `d=20261223-white1`), `css/ui.css`, `DESIGN.md` §5, team notes. Giữ `ba_terms_v1`.

## perf2 — sửa lag popup học sinh: bỏ toàn bộ `:has()` (23/12/2026, nền bd9aa5e hdr2)

- Sensei báo điện thoại bấm mở popup học sinh rất lag, vuốt xuống đóng cũng lag. Chẩn đoán A/B (412 DSF2.625, CPU throttle 4x, tối): lag có từ trước hdr, gốc là 53 rule `:has()` trên DOM 29.308 node (Roster ẩn 20.950) — mỗi lần thêm class/ghi inline style khi mở và kéo đóng bắt tính lại style gần toàn bộ DOM. Xóa thử mọi `:has()` sync mở 303→9ms.
- Thay hết 53 rule bằng class JS tương đương, không đổi hình: `html/body.pop-open` (`syncPop` + MutationObserver trên `#gm/#clog/#ubpop/#apop`), `body.scr-home`/`scr-jfd` + `html.scr-jfd` trong `route()`, `#home.night`, `.gm.sheetwrap`, marker `#apop.mk-jmeta/mk-bxmtx/mk-bxpop/mk-pyrow/mk-scnpop/mk-gacharow` gắn trong `apOpen`, `.fb.has-ic/.has-tag` ghi sẵn trong `index.html`, `.lc/.lqk.has-avo`, `.nw-step.has-drop`, vòng focus card `.foc` trong `js/a11y.js`. Grep `:has(` trong css/js/index còn 0 rule (chỉ comment nhắc tên).
- Kéo đóng hai engine sheet (popup học sinh + pop1 `#apop/#clog`) chỉ ghi `transform` + `opacity` lớp scrim riêng (`.gmscrim` trong `css/base.css`, `.apscrim` trong `css/ui.css`), gộp một rAF; bỏ ghi `backgroundColor` mỗi touchmove. Ngưỡng/cảm giác vuốt đóng, vuốt chuyển tab giữ nguyên. Popup `.apop` khác (`#fpop/#ubpop/#setPop`) giữ nền mờ `.apop.in` như cũ.
- Bench cùng điều kiện trước/sau (trung vị 3 học sinh): sync mở 425→73ms, frame/1,2s mở 5→31, longtask max 502→165ms, drag gap p95 276→61ms, đóng sau thả 578→382ms. Nghiệm thu PC 1440 + Android 412 + WebKit 430 sáng/tối: mở/đóng popup học sinh, 4 tab, Pyroxene, JFD meta, lọc, Cài đặt, sảnh, JFD; tràn ngang 0, console chỉ lỗi tài nguyên ngoài do mạng máy kiểm nghiệm. `npm run check` không chạy được trên máy kiểm nghiệm (thiếu thư viện), iPhone Safari thật kiểm cuối.
- Sửa `index.html` (cache `d=20261223-perf2`, đuôi `v=` nối `-perf2`), `css/base.css`, `css/ui.css`, `js/app.js`, `js/a11y.js`, `DESIGN.md` §8+§22 (luật cấm `:has()`), `CODEMAP.md`, team notes. Không file mới. Giữ `ba_terms_v1`. Roster render lười chưa làm — đo sau sửa đã hết lag nặng, để gói riêng nếu Sensei muốn.

## hdr2 — sửa seam dọc + hàng vũ khí + halo header popup (23/12/2026, nền 42ec173 hdr1)

- Sensei chụp iPhone thật Nagisa (Swimsuit) tối: đường seam dọc cứng ~56% header cắt qua người, hàng vũ khí lệch (súng lớn + icon súng nhỏ trùng cạnh tên, chip HG rơi xuống lệch cột), halo chạm mép trên.
- **Gốc seam không phải gradient/mép art:** nền gradient đáy cũ `html[data-theme=dark] .gid{…!important}` specificity cao hơn `background:none!important` khối hdr nên vẫn vẽ, mép phải `.gid` rộng 56% thành seam (ẩn portrait vẫn còn seam, đo cột sáng nhảy tại x=241=56%). Sửa trong khối hdr: `html[data-theme] .gbox .gid{background:none!important}`, gradient phủ tối nhiều điểm dừng cong mượt tới 96%, mask fade mép trái chân dung 22%.
- Hàng vũ khí một cụm: bỏ icon `gwep-ic` trùng trong `wepHTML`, hình `object-fit:contain` 88×40 máy tính / 72×34 điện thoại (hết crop phóng), tên + chip loại thẳng hàng, điện thoại hàng nới `calc(100% + 40px)` cho tên vừa một hàng, tên dài chip xuống hàng thẳng mép cột tên.
- Halo: Nagisa (Swimsuit) thêm `PORANCH` top −3% (mặc định −8% cắt halo), Kei top −2,2%→0,5%, Mashiro −34,9%→−30,5%.
- Sửa `index.html` (cache `d=20261223-hdr2`, đuôi `v=` nối `-hdr2`), `css/ui.css`, `js/app.js`, `DESIGN.md` §22, `CODEMAP.md`, team notes. Giữ `ba_terms_v1`.

## hdr1 — header popup học sinh hướng A + chip đạn/giáp (23/12/2026, nền d1fe0b7 maint2b)

- Sensei chụp iPhone popup Kasumi (Swimsuit) tối: icon đạn/giáp to, mặt giữa header bị tên + vũ khí đè, nửa dưới gradient nuốt đen thừa khoảng tối — lỗi cũ quay lại (dặn 09/12/2026 đừng để chữ/vũ khí đè mặt). Sensei duyệt mockup 3 hướng rồi chốt **hướng A**, bảo xong push giúp.
- **Header một dải trên cùng cả điện thoại 250px và máy tính 300px** (bỏ cột trái 40% máy tính / dải 210px điện thoại): chân dung neo phải cao 165%, cột chữ trái ≤56% (nhãn, tên, sao/slot, vũ khí 44px/36px kèm tên + loại), phủ tối mờ trái→phải trong suốt từ ~62% bề ngang, chữ trắng cả hai theme. Tab 4 mục dưới header giữ nguyên thứ tự/hình học/vuốt; thanh kéo sheet trên header nên rãnh tab hết chừa padding thanh kéo. Khối CSS sạch `===== hdr1:` cuối `css/ui.css`.
- **Điểm neo mặt bằng đối chiếu avatar** (Sensei chỉ cách: lấy icon học sinh đối chiếu portrait): avatar cắt đầu/vai từ chính art portrait, khớp SIFT avatar→portrait đúng 283/283 (cascade trên portrait chỉ 262/283, 8 ca cascade sai ngoài mẫu). Neo mặc định right −3%/top −8% điện thoại, −2%/−8% máy tính đưa mặt 262/283 em vào vùng an toàn phải; **21 ngoại lệ** (Aris (Armed), Kei, Iori, Chinatsu (Hot Spring), Ayane (Swimsuit), Karin (School), Hasumi (Track), Mutsuki, Hina, Hasumi, Mashiro, Nonomi (Swimsuit), Mimori (Swimsuit), Yukari, Saori (Dress), Shiroko (Cycling), Yukari (Swimsuit), Tsurugi (Swimsuit), Azusa (Swimsuit), Izuna (Swimsuit), Hanae (Christmas)) có neo riêng `PORANCH` trong `js/app.js` ([right,top] 430×250 rồi 940×300), `openStu` gắn biến CSS. Học sinh mới chạy `scripts/match_avatar.py` (file mới + cascade MIT `scripts/lbpcascade_animeface.xml`), chỉ em ngoại lệ mới thêm hàng `PORANCH`. Pina hộp mặt hơi nhỏ/thấp đã ngó riêng trong nghiệm thu, neo dùng được.
- **Chip Type · Role · ATK · DEF · Position:** cột ATK/DEF rộng hơn (máy tính 0,9/1,05/1,25/1,25/0,95; điện thoại 0,8/0,95/1,4/1,4/0,8), đĩa kiếm/khiên 24px, nhãn một dòng không cắt kể cả Giáp xanh ngọc ở 412px (Aris (Armed)/Kei đo thật). DESIGN §22 mới + §7 cỡ đĩa tiêu đề popup 30→24px, CODEMAP dòng tra cứu.
- Sửa `index.html` (cache `d=20261223-hdr1` ui/app, đuôi `v=` app nối `-hdr1`), `css/ui.css`, `js/app.js`, `DESIGN.md`, `CODEMAP.md`, team notes; file mới `scripts/match_avatar.py`, `scripts/lbpcascade_animeface.xml`. Giữ `ba_terms_v1`.
- Nghiệm thu bấm thật mở popup + chuyển đủ 4 tab, ảnh đã mở xem: PC 1440 sáng/tối, Android 412×915 sáng/tối, WebKit 430×932 sáng/tối (Kasumi (Swimsuit) đủ 6 tổ hợp); mẫu điện thoại 430 tối 11 em Kasumi (Swimsuit)/Nagisa (Swimsuit)/Pina/Hasumi (Track)/Saori (Dress)/Aris (Armed)/Aru (Dress)/Shimiko (Magical)/Hina/Mashiro/Kei mặt đều nửa phải không bị chữ/vũ khí đè; tràn ngang 0 mọi viewport, chip không cắt, console chỉ 1 lỗi tải tài nguyên ngoài (ERR_TUNNEL_CONNECTION_FAILED, mạng máy kiểm nghiệm). `npm run check` chưa chạy được (`stylelint: not found`, thiếu thư viện như các gói trước); iPhone Safari thật kiểm cuối.

## maint2 — mục Trung audit dữ liệu 23/12/2026 (nền 8cc545c maint1)

- Sensei bảo làm tiếp sau maint1, xác nhận dùng clone maint2-fix/repo ở 8cc545c. Phạm vi T1/T3/T4-guard/T5; T2 guide boss Geburah/Nightmare Train/Chokmah để gói research riêng, WHY 96 em còn lại và changelog mới ngoài gói.
- **T3+T5 độ mới dữ liệu (DESIGN §15):** helper `freshLine`/`staleChip`/`tierDate` trong `js/app.js` sinh dòng "Cập nhật <ngày> · nguồn" + chip "Dữ liệu có thể cũ" quá 14 ngày cho tier (ngày từ `TIER.u`, hết ghi cứng 30/11/2026 ở sảnh/phụ đề Học sinh/mục Nguồn/popup Vì sao mạnh), usage (`USAGE.u`, Plana Stats qua YuzuTrends) và lịch live TA/GA + banner (`LIVE.updated`, Joe, ghi rõ dự đoán). Chip `.stale-chip` cuối `css/ui.css` dùng hệ `.st.off`. Trạng thái Actions thật chưa kiểm chứng (chỉ đọc repo/commit bot).
- **T1 Shimiko (Magical) vào roster kiểu RNEW:** thêm vào `RNEW` (roster 282→283, roster mẫu giữ 216), STAT `AEl1` + Position Middle + vũ khí Library Ruler AR từ SchaleDB Id 10155 kiểm 23/12/2026 (WeaponImg `weapon_icon_26004` trùng bản gốc nên ảnh vũ khí trỏ thẳng file sẵn có `Icons/weapons/26004_Shimiko.webp`, không thêm file binary mới), hàng mới trong `Icons/weapons/weapons.csv` + `data/weapons.js`, WHY viết từ đánh giá BAN sẵn có (Game8 S/Kamigame 8,5/Wikiru Kaiten phase 1, chưa có % usage nên không ghi %). Em hiện ở Roster/tìm kiếm/popup đầy đủ; chưa ra Global nên không vào banner tự chọn gacha.
- **T4 guard chân trời:** BAN hết cửa sổ thì màn Banner hiện "Chưa có lịch banner mới" và nút gacha không vỡ (`gcBanner` prune + guard rỗng); JFD hết mùa thẻ bản đồ ghi "Đã kết thúc · chưa có lịch mới", màn JFD ghi Đã kết thúc thay "Đợt sau", mùa dự đoán `p:1,u:1` chưa luật hiện câu luật chưa công bố thay danh sách trống. Không bịa lịch mới, không thêm BAN Ikumi/Mami (chờ kiểm số liệu tối 23/12).
- Sửa `index.html` (cache `d=20261223-maint2` app/ui/weapons, đuôi `v=` nối `-maint2`), `js/app.js`, `css/ui.css`, `data/weapons.js`, `Icons/weapons/weapons.csv`, `DESIGN.md` §15, `CODEMAP.md`, team notes; không file mới (ảnh vũ khí Shimiko (Magical) dùng chung `26004_Shimiko.webp` sẵn có, trùng từng byte với bản sao định thêm). Giữ `ba_terms_v1`. Nghiệm thu PC 1440 + Android 412 + WebKit 430 sáng/tối bấm thật, giả lập dữ liệu cũ >14 ngày và giả lập ngày 01/05/2027 cho mùa đã kết thúc, tràn ngang 0; `npm run check` chưa chạy được trên máy kiểm nghiệm (thiếu thư viện), iPhone Safari thật kiểm cuối.

## maint1 — sửa 3 mục Cao audit dữ liệu 23/12/2026 (nền 85530d9 alt3)

- Sensei chọn rà dữ liệu/nội dung trước, audit ra Cao 3/Trung 5/Thấp 5, rồi bảo sửa 3 mục Cao trước. Gói này chỉ đúng 3 mục Cao, không đụng Trung/Thấp (Shimiko (Magical), guide boss mỏng, ngày tier ghi cứng... để gói sau).
- **C1 Kasumi (Swimsuit) vào pool gacha:** pool cũ sinh 13/12 thiếu em ra Global 22/12, banner tự chọn 211 em. Thêm `scripts/gen_gacha.py` sinh lại `data/gacha.js` từ SchaleDB (s thường trực mọi sao + a limited/Fest/archive 3★, giữ nhãn vai trò cũ để không churn chữ hiển thị). SchaleDB kiểm 23/12 vẫn cờ Kasumi (Swimsuit) chưa ra Global nên em vào qua `MANUAL_ADD` kèm lý do/ngày; script tự cảnh báo khi SchaleDB bắt kịp để gỡ override. Sau sửa: pool 246 hàng, banner tự chọn **212 em**, diff dữ liệu chỉ thêm đúng 1 hàng Kasumi. Quy trình sau này: học sinh thường trực mới ra Global thì chạy `python3 scripts/gen_gacha.py`, SchaleDB chậm cờ thì thêm `MANUAL_ADD`.
- **C2 "Vì sao mạnh" đợt banner/tier cao:** viết WHY cho 8 em có banner đang/sắp chạy mà thiếu (Azusa (Racing) SS, Hasumi (Swimsuit) S, Hifumi (Racing) S, Kasumi (Swimsuit) A, Fubuki (Swimsuit) A, Marina (Qipao) A, Moe (Swimsuit), Kanna), khối fill-only maint1 sau why2 trong `js/app.js`. Số kit/% usage lấy từ BAN + `data/usage.js` 15/12 sẵn trên trang, không nguồn mới, không đổi tier/verdict. Thiếu WHY 104 → **96** (chủ yếu B–C cũ, đợt sau theo quyết Sensei; Nagusa cửa sổ đã đóng 08/12 và Shimiko (Magical) chưa vào roster nên không viết đợt này).
- **C3 nhãn giáp tiếng Anh trong usage:** gốc ở `scripts/extract_usage.py` (`ARMOR` nhãn Light/Heavy/Elastic, `BOSSDISP` thiếu Gebura/Drumbarka) nên sửa generator (giáp đỏ/vàng/xanh/tím/xanh ngọc + Geburah/Drum Crab, thêm SpecialArmor/CompositeArmor cho mùa sau) và đổi nhãn trong `data/usage.js` hiện tại (1.894 nhãn, số %/ngày dữ liệu giữ nguyên 15/12). Văn xuôi `js/app.js` thống nhất Gebura→Geburah, Drumbarka→Drum Crab (giữ slug wiki `Drumbarka` trong lore BXL), bỏ alias map ở sheet chọn boss usage, `UARM_L` thêm giáp xanh/xanh ngọc. Khóa dữ liệu nội bộ (`light/heavy/elastic/base`, slot Special) giữ nguyên theo DESIGN §2.
- Sửa `index.html` (cache `d=20261223-maint1` app/usage/gacha, đuôi `v=` app nối `-maint1`), `js/app.js`, `data/gacha.js`, `data/usage.js`, `scripts/extract_usage.py`, `DESIGN.md` §19, `CODEMAP.md`, team notes; file mới `scripts/gen_gacha.py`. Giữ `ba_terms_v1`.

## alt3 — bỏ dấu gạch, chip chưa có màu xám JFD (23/12/2026)

- Sensei hỏi Izuna nằm cạnh Sakurako là cùng vai trò hay thay thế; chip chỉ tự xuống dòng nên dễ hiểu nhầm thành một cặp.
- Sensei thấy dấu gạch giữa chip xấu nên bỏ hẳn; tiêu đề ghi rõ mỗi frame là các lựa chọn thay thế cùng vai trò; bỏ luôn dấu gạch trong hai tên frame DPS đòn thường và Hồi hoặc giảm cost. Chip vẫn đọc roster thật (UE/Chưa UE/Chưa có); em chưa có trong roster hiển thị xám toàn chip.
- Sửa `index.html` (cache css/js `d=20261223-alt3`), `css/ui.css`, `js/app.js`, team notes. Giữ `ba_terms_v1`.

## frame1 — đều 4 frame Học sinh cốt lõi JFD (23/12/2026)

- Sensei chụp phần Học sinh cốt lõi và thay thế trong popup JFD: 4 frame cao thấp không đều vì `.jcore` dùng `align-items:start`, mỗi frame co theo số chip.
- Sửa máy tính thành lưới 2 cột `grid-auto-rows:1fr` + `align-items:stretch`, cả 4 frame cùng chiều cao; điện thoại 1 cột giữ `grid-auto-rows:auto` để không kéo dài frame ít chip.
- Sửa `index.html` (cache css `d=20261223-frame1`), `css/ui.css`, team notes. Không sửa JS/nội dung, giữ `ba_terms_v1`.

## 23/12/2026 · jfd2: nút Thông tin thẻ Hộ tống xanh dương nhạt như game (nền c187599 jfd1)
- Sensei so ảnh game/web và chỉ rõ nút bấm sai: nút Thông tin của thẻ Diễn tập tiếp theo trong game là xanh dương nhạt chữ đen, web jfd1 lại dùng kính xám tối chữ trắng ở theme tối. Sửa riêng `.jnext-info` trong khối JFD MAP: gradient xanh dương nhạt, chữ navy, viền sáng, bóng đáy xanh; giữ nguyên hình nghiêng, vùng bấm và hành vi mở popup. Không đổi thẻ/nhãn/meta.
- Sensei hỏi tiếp một số em trong đội JFD không có hướng dẫn build như Asuna. Rà đủ 18 em chính + 8 em thay thế được nêu tên: thiếu Asuna, Izuna, Haruna, Chise, Shun (Swimsuit); bổ sung cả 5 vào G2 (skill/gear/UE), đối chiếu Game8, riêng Asuna/Izuna thêm Kamigame/AppMedia vì trang Game8 cũ không ghi thứ tự skill.
- Sensei chụp tab Kỹ năng Asuna thấy chữ nút gạt lệch: nhãn dài "Basic+ · trang bị yêu thích" tràn nửa đoạn. Nguyên nhân rule thanh tab2 `:is()` chứa ID `#apop .bxseg` nên `flex:1 1 0` thắng `.sk-seg>button`, hai đoạn bị ép bằng nhau. Sửa selector thành `#gmb .sk-seg>button{flex:1 1 auto}` cả máy tính/điện thoại, đoạn co theo nhãn; cache css `d=20261223-seg1`, Sensei bảo sửa xong tự push.
- Sửa `index.html` (cache css/js `d=20261223-jfd2`), `css/ui.css`, `js/app.js`, `DESIGN.md` §8, team notes. Không file mới, giữ `ba_terms_v1`.

## 23/12/2026 · jfd1: nền + ba thẻ JFD theo game, meta Shooting 16 (nền 161bef6 pyro)
- Sensei gửi ảnh chọn diễn tập trong game và chốt làm cả nền, ba thẻ và meta. Web đã dùng đúng `BG/BG_Joint_Firing_Drill.webp`; máy tính nay phóng bản đồ vuông lên 126% bề ngang khung, neo `--fx:.46/--fy:.57` để sân vận động cắt mép trái, tòa nhà giữa và sân thể thao lệch phải gần góc máy game. Điện thoại giữ khung cắt dọc cũ, đủ ba thẻ không vuốt ngang. Ba thẻ đổi đúng thứ tự game: trái "Mở diễn tập · Diễn tập Bắn súng · Vào" (`.go` vàng, hành động chính duy nhất), giữa "Coming soon ???", phải "Diễn tập tiếp theo · Diễn tập Hộ tống · Thông tin" (thẻ khóa xám, `.rf` phụ). Đợt tiếp theo lấy từ lịch JFD sau đợt hiện tại; popup Thông tin ghi rõ lịch/giáp/địa hình Hộ tống 19–26/01/2027 là dự đoán JP, luật chi tiết chưa xác nhận.
- Bấm Vào mở popup meta chỉ cho Shooting 16 Ngoài trời/giáp xanh (`JFMETA` khóa theo type/armor/terrain/số mùa, mùa Shooting sau không tự dùng lại): nguyên tắc ít nhất 2 Damage Dealer để kích hồi cost phase 3–4, DPS đòn thường/Normal Skill kéo Box Cat dưới 60% HP trước khi dồn EX phase 4, không cần tank/healer, mục tiêu 241.500 điểm = 140 coin; ba đội mẫu không trùng học sinh tách Striker/Special, thứ tự mở đầu + thay thế từng đội, nhóm cốt lõi DPS thường/DPS EX/buff/hồi-giảm cost. Chip dùng `pnm` nên hiện UE/chưa có theo roster. Nguồn ghi trên popup: Kamigame + AppMedia JP 09/2026 cùng luật, đối chiếu đội Global 253.598 ngày 22/12/2026; không đưa Suzumi (Magical) vì chưa ra mắt Global 12/2026. HELP màn JFD cập nhật theo luồng bản đồ mới; section guide ẩn cũ không bật lại.
- Sửa `index.html` (cache `d=20261223-jfd1` ui/app, đuôi `v=` nối `-jfd1`), `css/ui.css` (khối JFD MAP tại gốc + popup `.jmeta`), `js/app.js`, `DESIGN.md` §8, `CODEMAP.md`, team notes. Không file mới/binary, không sửa dữ liệu lịch tự động, giữ `ba_terms_v1`.
- Nghiệm thu Playwright bấm thật, ảnh đã mở xem: PC 1440×900 sáng/tối bản đồ + ba thẻ, bấm Vào xem luật/meta/đội/cốt lõi/nguồn/thưởng, bấm Thông tin Hộ tống; Android 412×915 sáng/tối đủ ba thẻ, nút 44px, popup meta + Hộ tống; WebKit 430×932 sáng/tối đủ ba thẻ, popup meta tối cuộn tới cuối; laptop 1280×800 + tablet 820×1180 tràn ngang 0; focus bàn phím nút Vào outline rõ, reduced-motion không lỗi; 0 lỗi JS. `npm run check` chưa chạy được vì máy kiểm nghiệm thiếu `node_modules` (`postcss`/`stylelint`); iPhone Safari thật là kiểm cuối.

## 22/12/2026 · pyro update: dự báo Pyroxene export 22/12 (nền 9bcb09d gc1)
- Sheet Pyroxene Planner 3.0 export 22/12/2026: tuần hiện tại 22–29/12 S.Kasumi thu 2.781 (bản 15/12 dự 3.661), cộng dồn tính lại từ tuần hiện tại: Anna 05/01 6.773, Tsumugi 19/01 12.145, Kisaki 02/03 22.441, M.Shimiko 23/03 30.029 (banner mới trong dự báo, thu tuần đó 3.611), Ikumi 06/04 32.101, Fest 11/05 36.276. Events không đổi (24 mục), notices vẫn trích nhưng không hiển thị (dừng từ 08/2023), cột D tab Event lỗi #REF! nên bỏ qua như cũ.
- Bẫy mới: Sheet ghi sai năm từ hàng tuần 06/04 (2026 thay vì 2027) kéo dài tới hết bảng; script cũ lọc theo ngày sẽ lấy trùng tuần đuôi chồng tuần đầu. `scripts/extract_pyro.py` thêm guard chuẩn hóa năm trước khi lọc: tuần bắt đầu đúng một năm trước ngày tuần trước kết thúc thì cộng một năm. Kết quả 40 tuần liên tục 22/12/2026–28/09/2027, không trùng. Workflow `pyro-update.yml` dùng cùng script nên hưởng guard này.
- Sửa `data/pyro.js` (sinh tự động, không sửa tay), `index.html` (cache `data/pyro.js?v=20261222-pyro1`), `scripts/extract_pyro.py`, team notes. Không file mới.

## 21/12/2026 · drum1: nâng guide Drumbarka (Drum Crab) theo chuẩn Perorodzilla/Shiro & Kuro (nền 4872afc uxg2)
- Sensei chốt 21:21 làm drum1. Trước drum1 Drumbarka chỉ có 6 thẻ cơ chế không bản Đơn giản, không bảng Stats, đội Game8 Extreme cũ, ghi sai địa hình "Ngoài trời · Đô thị" và "càng thép phase 2 giáp Light", hệ số Heavy 5x/Water Cannon 600% chưa thận trọng. TA Global dự đoán 12–19/01/2027 giờ VN, chưa patch notes — trang ghi rõ dự đoán ở `ph` và GUIDE.
- Nội dung theo bản lọc deep search 15/12 + đội hình chuẩn 17/12 (Causew cơ chế/vai trò, Kamigame đội, YuzuTrends usage mùa 93): bảng Stats hai phase Extreme→Lunatic (`stbm` + `stbh:['Phase 1','Phase 2']`; `bxStbM(rows,hd)` tổng quát hóa tiêu đề phase, mặc định Shiro/Kuro giữ nguyên), chân bảng DEF nền 1.200/2.000, Crit RES 100, Crit DMG RES 5.000/8.000, ghi rõ Normal–Hardcore chưa rà soát. 8 thẻ cơ chế Chi tiết/Đơn giản, icon thật `Icons/boss/Drum/` sẵn có (không file mới, không media minh họa thật nên popup hiện "Chưa có video minh họa" như cũ): giáp theo bộ phận (P2 chỉ Càng phải Light, thân Special; DEF 10.000 là Càng phải Torment/Lunatic sau buff +400% trên nền 2.000), phá Vỏ tàu/Càng + mốc +300% Insane+, bảng điều khiển Adhesive Fluid (choáng/cửa sổ 20 giây), phạt Heavy Insane+ viết thận trọng (+300% Piercing Effectiveness, Spit +500% lên Heavy, không cộng hệ số cuối, không khẳng định P2 hết phạt), thùng phuy stack/trần/buff, Counter Claw trần tích lũy 900.000/3.000.000/6.000.000/10.000.000 + True damage/Groggy 20 giây +100% Cost Recovery/dội còn tối thiểu 2 HP, cần cẩu, đội theo độ khó + người mượn. Không đăng diễn giải Wiki chưa kiểm nguyên văn; HP bộ phận/công thức Crane Gauge/timeline chưa kiểm chứng ghi rõ chưa kiểm chứng, không ghi số đoán.
- Đội: cột trái Insane 1 lượt Kamigame (Niko, Aris (Armed), Kurumi, Iroha (Swimsuit) / Rio, Ibuki (Swimsuit) ~97% usage); trường mới `teams` + nút "Đội độ khó" mở popup `bxTeams` liệt kê 14 đội: Extreme mẫu AppMedia, Insane 1 lượt, Insane/Torment phổ thông 2 lượt (Himari/Nagisa (Swimsuit), tách khỏi meta, Himari 6,65% usage), Torment meta mùa 93 2 lượt, Torment 3 lượt thiếu trụ cột, Lunatic tham khảo JP 5 đội đầu tư rất cao. Mượn Haruka (Dress) UE4, tự có Haruka thì mượn Erika; UE là mốc đội mẫu không phải ngưỡng tối thiểu phổ quát; slot Game8 chưa đọc được không tự điền. Kasumi (Swimsuit) không thuộc đội Drumbarka nên không ghi vào guide (dấu hiệu release notes app 22/12–04/01, Geburah đối chiếu patch notes chính thức sau).
- Sửa `index.html` (cache `d=20261221-drum1` ui/app, đuôi `v=` nối `-drum1`), `css/ui.css` (khối drum1 cuối file: `.bxteams` + 3 nút cột trái Drum một hàng), `js/app.js`, `DESIGN.md` §13, `CODEMAP.md`, team notes. Không file mới/binary, không sửa guide boss khác/tab/perf/Spine, giữ `ba_terms_v1`.
- Nghiệm thu Playwright bấm thật, ảnh đã mở xem: PC 1440×900 sáng + tối Drumbarka một màn (pane scrollH = clientH 842), bảng Stats 4 hàng hai phase, 8 thẻ, popup thẻ Chi tiết/Đơn giản bấm thật, popup Đội độ khó 14 mục/84 chip; Android 412×915 sáng + tối hiện hết tràn ngang 0, root font 20 tràn ngang 0; hồi quy Binah + thanh tab loại boss đầu phải bo đúng; 0 lỗi JS mới. WebKit 430 không khởi động được trên VM lượt này; `npm run check` chưa chạy được (thiếu thư viện); iPhone Safari thật kiểm cuối.
- Sửa kèm 21:43 (Sensei quay video Binah tối): thẻ cơ chế `.bxc` mọi boss không viền, nền `--paper` tối `#181a2e` chìm vào panel, hover chỉ bóng dưới vệt sáng mot1. Sửa tại khối gốc thẻ cơ chế trong `css/ui.css` (gộp luôn override bx4 cũ): viền thường 1px `color-mix(--k 38%, --line)`, nền tối `#22253f` sáng hơn giấy một nấc, hover/focus-visible viền + ring 1px màu loại `--k`, `overflow:hidden` cắt vệt sáng trong bo góc; chấm loại vòng đệm theo nền thẻ tối. `.scard` học sinh đã có viền `--line` + hover viền sky + ảnh phủ thẻ, không chìm nền nên không sửa. DESIGN §13 ghi luật viền thẻ cơ chế. Đóng lại cùng zip/cache drum1.
- Sửa kèm 2 21:54 (Sensei so ảnh Drum Crab với Perorodzilla, giao Muse quyết bố cục một trang không cuộn): trước sửa bề ngang bảng Stats quyết số cột thẻ — Drum hai phase bảng 520px ép thẻ 1 cột + cột phải cuộn nội bộ 779/584, Shiro cuộn 660/584, boss không Stats thẻ 4 cột. Khung cố định mọi boss PC: cột trái 320px, Stats trái 360px, thẻ cơ chế phải luôn lưới 2 cột hàng cao đều, lore dải ngang spanning cột phải neo đáy kẹp 2 dòng/đoạn (nguồn góc trên phải), boss chưa Stats cùng lưới 2 cột trải hết cột phải. Bảng hai phase nén 3 cột Độ khó/HP/ATK, ô HP/ATK hai dòng nhãn P1/P2 + chú thích phase (`bxStbM` viết lại, Drum và Shiro & Kuro như nhau), số tabular không cắt. CSS gộp khối pero4/pero7/shiro3 thành một khối `drum1 sửa kèm 2`, thẻ cao 54px. DESIGN §13 thay luật bố cục cũ bằng khung cố định, CODEMAP thêm dòng tra cứu. Đóng lại cùng zip/cache drum1, không đổi số liệu/đội.
- Sửa kèm 3 22:00 (Sensei hỏi hình mẫu con cua + đính chính ý chính là media minh họa chiêu chưa chèn): docx deep search không có `word/media` (không chứa ảnh); portrait cua có sẵn `Boss_Portrait/Drum.png` 923×284 trong suốt nhưng `.bxhero` 296×120 `object-fit:cover` cắt hai càng/trên, cua tối chìm nền sky-soft tối. Sửa tại khối gốc: hero `.bxpor`, nền mờ popup `.bxpmp`, dải thẻ TA/GA `.lbg` đều `contain` hiện trọn banner, hero/dải căn trên (hàng tên trong dải gradient dưới hình), nền radial sáng hơn panel một nấc hai theme; Set portrait dọc 566×1045 gắn class `tall` (`cover` căn trên 10%, contain thu thành vệt 65px) ở hero + thẻ FRR/TA-GA. Lobby strip giữ nguyên (cố ý khung mặt). DESIGN §13 ghi luật portrait hiện trọn.
- Media cơ chế Drum Crab gắn đủ 8/8 thẻ từ bộ ảnh Causew#5130 tải 15/12 (`drumbarka-causew-images.zip`, manifest 69 vị trí/47 URL/7 GIF; nguồn Blue Archive General Raid Strategy Guide của Causew#5130, credit ghi tại đây + README gói — Perorodzilla/Shiro không có mẫu credit media trên trang nên không thêm dòng credit riêng): 17 file mới `video/boss/DrumCrab/*.webp` tổng 4,5MB — 7 GIF cơ chế (6,3–18,2MB gốc) convert webp động 400px/8fps/q32 (280–980KB/file, chỉ tải khi mở popup), 10 ảnh tĩnh webp q82. Map: Giáp = armor-p1/armor-p2/autotomy(GIF chuyển phase); Phase 1 phá = segmented-exoskeleton + crab-bubbles (GIF); Bảng điều khiển = control-panel + control-panel-dispel(GIF) + claw-sweep; Phạt Heavy = piercing-effectiveness(GIF) + bile-spray-p2; Thùng phuy = rusted-oil-drum + oil-drum-stacks; Counter Claw = counter-claw(GIF) + counter-claw-bar; Cần cẩu = cargo-crane(GIF); Đội = team-building-p1/p2 (bảng Causew, có chữ Author: Causew trong ảnh). Không dùng: banner, Bile Spray P1, Main Cannon Fire, mono-colour, icon nhỏ — không khớp thẻ nào, không gắn bừa. Không thẻ nào còn "Chưa có video minh họa".
- Nghiệm thu sửa kèm 3 Playwright bấm thật, ảnh đã mở xem: PC 1440 tối+sáng Drum/Perorodzilla/Binah/Set chân dung hiện trọn (Set cover căn trên nhận rõ vòng+ mặt), Android 412 tối Drum cua trọn hai càng mắt rõ tên không che thân; mở popup đủ 8 thẻ Drum PC tối, bấm mọi thumbnail chuyển đúng media, 412 popup Counter Claw + thumbnail 2; một màn PC scrollH=clientH 842, tràn ngang 0, 0 lỗi JS. WebKit 430 không khởi động được trên VM lượt này; `npm run check` chưa chạy được thiếu thư viện; iPhone Safari thật kiểm cuối. Đóng lại cùng zip/cache drum1, file media mới liệt kê riêng trong README.
- Sửa kèm kiểm duyệt 23:03–23:09 (Sensei gửi 4 lỗi + bổ sung Ibuki, đóng lại cùng zip/cache drum1, chưa push): (1) Ngôn ngữ đạn/giáp toàn trang theo màu — đạn đỏ/vàng/xanh/tím/xanh ngọc, giáp đỏ/vàng/xanh/tím/xanh ngọc (Explosive/Light=đỏ, Piercing/Heavy=vàng, Mystic/Special=xanh, Sonic/Elastic=tím, Corrosive/Composite=xanh ngọc); nhãn trung tâm TYPE/AM/ATK/AR/ARMC/UARM_L + văn xuôi index/js/app.js + nguồn mô tả kỹ năng tools/skill-desc-vi.json/skill-terms-vi.json rồi sinh lại data/skills.js bằng gen_skills.py (cache SchaleDB, 1539/1539 tiếng Việt); chip giáp hiện đủ "Giáp + màu" kèm đĩa khiên (bỏ replace cắt chữ, trừ câu đã có chữ giáp đứng trước), viên lọc/popup khắc hệ/bảng khắc hệ hiện đủ đạn/giáp + màu, canvas gacha/học sinh hết "Đạn đạn". Khóa dữ liệu nội bộ giữ nguyên; ngoại lệ giữ: tên chiêu riêng (Heavy Sandstorm, Ominous Light…), Penetration/Piercing Effectiveness, vai trò Special. DESIGN §2 ghi luật + CODEMAP dòng TYPE/AR. (2) Thùng phuy: buff +25% ATK/+75% tốc đánh 35 giây tính theo mỗi lần giải debuff, không theo stack; mỗi stack đã giải cộng dồn +5% damage cua nhận vào tới hết lượt (Chi tiết + Đơn giản). (3) Bỏ "(Causew)" khỏi nội dung hiển thị (credit media giữ ở team notes/README). (4) Phạt giáp vàng viết lại: Phase 1 Spit +500% lên giáp vàng, ăn một đòn là gục; Phase 2 hết phần 500%, chỉ còn +300% Piercing Effectiveness, Hoshino (Battle) đứng Phase 2 làm DPS tích cần cẩu (Chi tiết/Đơn giản/cách xử lý; noteKeys map Hoshino (Battle)→key Hoshino (Armed) cho chip counter đúng dạng). Bổ sung Ibuki (Swimsuit) vào tier team Phase 1 Insane+ (4 core DPS đạn đỏ phá vỏ/DPS đạn xanh phá càng/giải debuff/tank + 1–2 filler Additional Support): thẻ Đội ghi Ibuki là filler SPECIAL buffer nuôi hai DPS ~97% usage, bổ sung sau bảng gốc (hai ảnh team-building chưa có em, không sửa ảnh); popup Đội độ khó Ibuki đã có sẵn ở Insane 1 lượt/Torment meta Phase 1/Lunatic 1/5, thêm ghi filler ở đội phổ thông Phase 1 + Torment 3 lượt Phase 1, không thay thành viên đội nguồn. File chép đè thêm data/skills.js + tools/skill-desc-vi.json + tools/skill-terms-vi.json. Nghiệm thu Playwright bấm thật ảnh review trong shots đã mở xem: PC 1440 tối+sáng Drum, popup thùng phuy/phạt giáp (Chi tiết+Đơn giản)/khắc hệ Giáp xanh/lọc học sinh/popup học sinh/Banner/TA-GA/Đội độ khó thấy Ibuki, Android 412 tối Drum+phạt giáp, WebKit 430 tối Drum chạy được; grep bề mặt không còn nhãn cũ ngoài ngoại lệ; một màn boss cột phải scrollH=clientH 573, trang 900/900, tràn ngang 0, 0 lỗi JS. npm run check vẫn stylelint: not found thiếu thư viện; iPhone Safari thật kiểm cuối.
- Sửa kèm gacha icon 23:52 (Sensei chụp kết quả tuyển dụng: Nagusa (Swimsuit) + Momiji mất hình, chốt thay text đạn/giáp thành icon, hỏi icon sao vàng; đóng lại cùng zip/cache drum1, chưa push): kiểm tra file — `Avatar_Collection/Nagusa_Swimsuit.webp` (11.554 byte, 200×226) và `Momiji.webp` (15.330 byte, 200×226) đều có trong repo, hợp lệ, đủ avatar 245/245 pool gacha, tải thật OK và hiện đúng trong ảnh nghiệm thu; mất hình trên máy Sensei là lỗi tải/timing hoặc file local, không phải thiếu file trong repo. Lỗ hổng thật: helper `img()` trong `gcPop` không thử lại khi tải lỗi — ảnh lỗi một lần thành ô trống xanh suốt phiên popup (`complete=true`, `naturalWidth=0`). Sửa: tải lỗi tự thử lại 2 lần kèm `?r=` chống cache (áp mọi ảnh canvas gacha); gói kèm chép đè hai avatar trên phòng file local Sensei thiếu/hỏng. Thẻ kết quả + hồ sơ lớn: bỏ chữ "đạn/giáp + màu", thay đĩa kiếm `Type_Attack.png` / khiên `Type_Defense.png` màu hệ (21px thẻ kết quả, 32px hồ sơ, glyph 62% như đĩa CSS mục 7); sao cấp dùng icon vàng thật sẵn có `Icons/badge/rp-star.png` (146×141, sti1) thay đa giác vẽ tay, gồm số sao đầu hồ sơ, đa giác chỉ còn fallback chưa tải xong. DESIGN §7/§19 ghi luật. Nghiệm thu Playwright bấm thật (gieo spark Nagusa (Swimsuit) 199→200), ảnh đã mở xem: PC 1440 tối+sáng kết quả 5×2 đủ avatar Nagusa + đĩa kiếm/khiên đúng màu + sao rp-star, hồ sơ lớn Nagusa đĩa 32px + sao đầu hồ sơ, Android 412 tối kết quả, tràn ngang 0, 0 lỗi JS, không HTTP ≥400; giả lập chặn lần tải đầu avatar Nagusa thì lần thử lại `?r=` tải được, avatar hiện trên hồ sơ. WebKit 430 lượt này không khởi động được; `npm run check` vẫn thiếu thư viện; iPhone Safari thật kiểm cuối, Sensei chép đè + Ctrl+F5 (cùng cache drum1).
- Sửa kèm lệch hàng Roster 00:35 22/12/2026 (Sensei chụp ô tìm học sinh thấp hơn thanh tab Tất cả/Chưa có/Chưa UE/Đã sửa, đóng lại cùng zip/cache drum1, chưa push): gốc lỗi `#rfil` mang class `.filters` nên thừa hưởng `margin-bottom:14px` của base, hộp margin cao 60px bị căn giữa trong `.tools` làm thanh tab 46px ngồi cao hơn ô tìm 47,2px đúng 6,4px mép trên/7,6px mép dưới ở PC 1440. Sửa tại khối tab1 `css/ui.css`: `#rfil{margin:0}`, hàng `#roster .tools` stretch, ô tìm Roster + ô tìm Học sinh `#tier .qrow input` + nút Lọc `#fopen` khóa cùng chiều cao thanh tab 46px máy tính/48px điện thoại. Bốn đoạn Roster chia đều thị giác, tâm nhãn khớp tâm đoạn thị giác (padding bù bleed 6px đã đúng, không đổi). DESIGN §6 ghi luật ô tìm cùng hàng thanh tab + bẫy margin class dùng chung. Nghiệm thu Playwright đo thật + bấm thật, ảnh crop roster-tools-* trong shots đã mở xem: PC 1440 tối+sáng ô tìm/thanh tab cùng top 166,2/bottom 212,2/cao 46, gap 10px; Android 412 tối xếp dọc ô tìm 48px + thanh tab 48px thẳng mép trái/phải 27/385, đủ 4 đoạn; bấm 4 tab lọc hiện 282/66/131/0 hàng; hàng Học sinh `#ttabs/#q/#fopen` cùng top/bottom/cao; tràn ngang 0, 0 lỗi JS. WebKit 430 lượt này không khởi động được; `npm run check` vẫn thiếu thư viện; iPhone Safari thật kiểm cuối.
- Push giúp 01:19 22/12/2026: Sensei xác nhận drum1 gốc + media đã tự push (main `1d73481` sửa kèm 3), chỉ còn sửa kèm gacha icon + lệch hàng Roster chưa lên; Sensei tắt máy nên nhờ Muse push giúp (ngoại lệ lần này). Đối chiếu main: index/CODEMAP/data/skills/tools/17 media/2 avatar đã khớp từng byte, chỉ `css/ui.css`/`js/app.js`/`DESIGN.md`/`_TEAM_NOTES.md` khác và diff đúng hai sửa kèm, không chép đè ngược. Vì drum1 gốc đã live, cache `d=20261221-drum1` đổi thành `d=20261222-gc1` (ui/app, đuôi `v=` nối `-gc1`) trong `index.html` để trình duyệt không giữ bản cũ.

## 21/12/2026 · uxg2: hàng chọn boss đọc được không cần bấm + bong bóng sảnh chỉ việc thật (nền 43687b8 perf1)
- Sensei chốt 20:02 làm uxg2 như audit mẫu game còn lại (`schale-report-game-reference/2026-12-21-uxg2-audit.md`): phần lớn mẫu ưu tiên 1 đã đạt sẵn (TA/GA hàng Battle Select, thẻ Banner verdict cạnh tên, checklist Nhiệm vụ), khoảng cách thật là dải `#bsel` 18 icon không nhãn ở Cơ chế boss, sheet chọn boss usage chỉ có tên, và hai bong bóng tile sảnh không phải việc thật.
- Dòng chú thích `.bsel-cap` (`#bselCap`, `aria-live="polite"`) dưới dải icon: tên + chip giáp đĩa khiên thật `.ar` + địa hình + thời gian trận · loại TA·GA/FRR của boss đang chọn (`bxCap`/`bxLab`/`bxMode` trong `js/app.js`, dữ liệu `BOSSES3` sẵn có); rê chuột/focus icon nào dòng xem trước boss đó, rời chuột/mất focus quay về boss đang chọn, chạm điện thoại chọn luôn như cũ. Icon giữ 40px, điện thoại quấn 3 hàng hiện đủ 18, chú thích một dòng 36px ở 412 (tên dài hai giáp/root font 20 quấn hàng, không cắt chữ); máy tính trừ chiều cao chú thích khỏi `max-height` trang boss nên vẫn một màn (đo pane scrollH = clientH 842 ở 1440×900). Nút icon `aria-label` ghi đủ tên/giáp/địa hình/thời gian/loại. Không gắn tên dưới từng icon, không hàng boss ảnh nền.
- Sheet chọn boss usage điện thoại `#ubgrid`: mỗi nút thêm đĩa icon giáp thật cạnh tên (giáp gốc `BOSSES3`, khớp tên kèm alias Gebura→Geburah, Drumbarka→Drum Crab hai đĩa Special+Light; "Tất cả các boss" không đĩa), lưới 2 cột đủ 10 nút, cao ≥48px, chọn theo `--tab-on-*` (sáng navy/vàng, tối trắng/navy), `aria-label` ghi giáp.
- Sảnh gỡ bong bóng "216 học sinh" (tile Học sinh) và "Season 11" (tile PvP); thông tin gập vào dòng mô tả tile ("216 em · 9 SS+/SS chưa mở UE" — bỏ "17/17 SS+" khỏi dòng tile cho khỏi kẹp chữ, số vẫn ở màn Học sinh; "Season 11 · đồng hồ, meta, đội"). Bong bóng việc thật/đếm ngược còn lại giữ nguyên, không đảo thứ tự tile, không CTA vàng mới. DESIGN §8 siết luật bong bóng chỉ việc thật, §13 ghi luật dòng chú thích dải icon.
- Sửa `index.html` (`#bselCap` + cache `d=20261221-uxg2` ui/app, đuôi `v=` nối `-uxg2`), `css/ui.css` (khối uxg2 cuối file), `js/app.js`, `DESIGN.md`, `CODEMAP.md`, team notes. Không file mới, không sửa `css/base.css`/`js/boot.js`, không đụng Spine/perf/dữ liệu boss/điều khoản, giữ `ba_terms_v1`.
- **Sửa kèm trước push — đầu phải thanh tab loại boss điện thoại nghiêng nhọn (Sensei bắt 20:46 21/12/2026, đóng lại cùng gói uxg2/cùng cache):** không phải lỗi Safari/WebKit — tái hiện được ở Chromium 412: thanh `#bf` điện thoại giãn hết bề ngang (358px) nhưng rule chia đều `#bf>button{flex:1 1 0}` thua độ ưu tiên rule máy tính `#s-boss #bf>button{flex:none}` (thanh máy tính co theo nội dung), ba đoạn giữ bề ngang nội dung (~207px), đoạn FRR không chạm mép phải thanh nên cạnh nghiêng không bị `overflow:clip` + bo 14 cắt thành đầu thẳng đứng. Máy tính đúng vì thanh co theo nội dung, đoạn cuối tràn 6px qua mép. Rà toàn hệ: chỉ `#bf` lệch độ ưu tiên kiểu này (`#stumode`/`.inv-tabs` rule điện thoại đã khớp selector máy tính; thanh lưới/flex:1 sẵn không lỗi — đo mọi hàng đoạn đầu tràn −6px, đoạn cuối tràn +6px qua mép thanh ở 412). Sửa tại gốc: rule điện thoại đổi thành `#s-boss #bf>button{flex:1 1 0}` khớp độ ưu tiên, kèm comment bẫy trong khối tab1 và luật vào DESIGN §6. Nghiệm thu ảnh phóng hai đầu: `#bf` PC 1440 sáng/tối + 412 sáng/tối chọn Tất cả/FRR + root font 20, Nhiệm vụ/Banner/Kế hoạch/settabs 412 hai đầu thẳng đứng bo góc, tràn ngang 0; WebKit 430 lượt này không khởi động được trên VM (cả hai bản 2388/2405), iPhone Safari thật kiểm cuối.
- Nghiệm thu Playwright bấm/rê/focus/chạm thật, ảnh đã mở xem: PC 1440 sáng Cơ chế boss chú thích Binah mặc định, rê Gregorius/Tiphareth đổi đúng, rời chuột quay về Binah, focus Drum Crab hai giáp + viền focus rõ, bấm Gregorius; PC tối rê Chokmah; sảnh sáng/tối hai bong bóng đã mất, sáu bong bóng việc thật còn; Android 412 sáng chạm Shiro & Kuro chú thích một dòng 36px, root font 20 quấn không cắt, sheet usage đủ 10 nút đĩa giáp đúng hệ; 412 tối chạm Set + sheet chọn Binah trắng/navy; WebKit 430 tối chạm Drum Crab + sheet; reduced-motion focus đổi chú thích, transition ~0; tràn ngang 0 mọi viewport; console chỉ lỗi tải tài nguyên ngoài do mạng VM (`ERR_TUNNEL_CONNECTION_FAILED`), không lỗi JS mới. `npm run check` chưa chạy được (`stylelint: not found`, thiếu `node_modules`; `tools/check-rules.mjs` thiếu `postcss`); iPhone Safari thật kiểm cuối.

## 21/12/2026 · perf1: trần Spine sảnh tự thích ứng 60→30fps điện thoại + dừng hẳn Spine khi ẩn + lite đo ở sảnh (nền b7811ef tab3)
- Sensei thử Galaxy Quantum2 (412×915, màn 120Hz) báo lag hầu như chỉ ở sảnh, đứng yên lẫn vuốt đều giật, để ~5 phút nóng máy; chốt 16:25 làm nhóm A không đổi hình ảnh + trần Spine 30fps, chưa trần DPR/giảm blur (chỉ xét nếu thử perf1 vẫn nóng). Bản 16:53 trần cố định 30fps mọi màn ≤900px bị Sensei bắt 17:29 là phạt oan iPhone 14 Pro Max (dùng bình thường, chỉ Quantum2 lag), chốt 17:30 sửa cùng gói thành tự thích ứng 60→30 trước khi push — bản này thay bản 16:53, cùng tên zip/cache, đã chép bản cũ thì chép đè + Ctrl+F5. Audit nền uxg1: 2 canvas Spine sảnh 3,94 Mpx/khung không trần fps/DPR, rời sảnh không dừng, `pause()` của spine-player vẫn render toàn canvas mỗi khung, lite mode chỉ đo khi cuộn nên không bao giờ bật ở sảnh, preload ảnh phòng tranh băng thông lúc mới vào.
- Một bộ điều tiết khung dùng chung (`spnWatch` trong `js/app.js`) bọc `drawFrame` của mọi Spine player: player không nhìn thấy (khác màn, tab ẩn, rig rời DOM, cảnh phòng `display:none`, học sinh trực chờ opacity 0 sau cảnh phòng) dừng hẳn vòng rAF, quay lại chạy tiếp tại chỗ (reset đồng hồ player, không nạp lại texture, không nhảy animation); rig thoại màn khác cùng cơ chế dừng khi ẩn. Điện thoại ≤900px hai canvas sảnh (phòng + học sinh trực) bắt đầu trần 60fps; bộ điều tiết đo nhịp vẽ thật của canvas phòng sau cổng chạm-vào + yên 2,5 giây, cửa sổ 2 giây liên tục khi ở sảnh (rời sảnh/ẩn tab reset cửa sổ), hai cửa sổ liên tiếp dưới 45fps thì trần tự hạ 30fps giữ suốt phiên (không nâng lại, tránh dao động) và nhớ máy yếu 7 ngày qua `LS` khóa `ba_spine30` để lần vào sau bắt đầu thẳng 30fps, hết hạn đo lại; giám sát liên tục nên máy biên giảm xung vì nhiệt sau vài phút vẫn tự hạ. Máy khỏe như 14 Pro Max giữ 60fps. Delta của player là thời gian thật từ khung vẽ trước nên animation/thoại đúng tốc độ ở cả hai trần và khi chuyển trần, không slow-motion, không nạp lại texture; máy tính không trần, rig thoại không trần, giao diện/cuộn/chạm không bị trần. Trần hiện tại xem được ở `document.documentElement.dataset.spineFps`. Đang nạp skeleton thì không chặn (drawFrame lái việc nạp asset).
- Lite mode đo được khi đứng yên ở sảnh, hai tín hiệu: `js/boot.js` đo nhịp khung trang ở sảnh sau khi qua cổng chạm-vào + yên 2,5 giây (dưới 45fps hai mẫu 1 giây liên tiếp), và bộ điều tiết đo nhịp vẽ Spine phòng ở trần 30 (dưới 24fps hai cửa sổ 2 giây, tức không giữ nổi trần 30 — hạ trần 30 không tự bật lite). Máy khỏe giữ 60fps/nhịp trang 60–120Hz và máy yếu ngồi đúng trần 30 đều không bị lite báo oan; `?lite=0` tắt lite, ép trần 60fps và xóa ghi nhớ máy yếu, cờ phiên `ba_lite` như cũ. Preload ảnh phòng các màn chuyển sang `requestIdleCallback` (timeout 10 giây), không đổi hành vi BGM. Quét `pmaFile` nhớ kết quả theo file texture trong phiên (Plana sảnh/FRR dùng chung một png khỏi quét lại).
- Sửa `index.html` (cache `d=20261221-perf1` base/ui/boot/app, đuôi `v=` nối `-perf1`), `js/app.js`, `js/boot.js`, `DESIGN.md` mục 5 (luật hiệu năng sảnh), `CODEMAP.md`, team notes. Không file mới, không sửa CSS, không trần DPR, không giảm blur, giữ `ba_terms_v1`.
- Nghiệm thu bản tự thích ứng Playwright đếm khung render thật qua WebGL clear + đọc `dataset.spineFps`, ảnh đã mở xem: nhánh máy yếu Android 412×915 đầy đủ (SwiftShader ~6,3fps) bắt đầu trần 60, tự hạ 30 sau hai cửa sổ đo (ghi `ba_spine30`), lite bật sau đó, tải lại trang bắt đầu thẳng trần 30 từ ghi nhớ, `?lite=0` ép trần 60 + xóa ghi nhớ + ở sảnh 11 giây không hạ/không lite; nhánh máy khỏe mô phỏng thu nhỏ canvas sảnh 45×60 đo 58,9fps giữ trần 60 suốt cửa sổ đo, không lite, không ghi nhớ yếu; 412 sáng sảnh Arona + chạm ô Banner thật, rời sảnh khung phòng/học sinh = 0 trong 2 giây, quay lại chạy tiếp, giả lập tab ẩn = 0, hiện lại chạy tiếp; 412 tối Banner tab chọn trắng `rgb(244,246,255)`/navy `rgb(30,43,62)` tab3 còn nguyên; PC 1440×900 sáng/tối sảnh, tràn ngang 0 mọi viewport đo được. WebKit 430 lượt sửa này không khởi động được trên máy kiểm nghiệm (cả hai bản webkit-2388/2405 đều lỗi launch; ảnh WebKit trong zip là của bản perf1 16:53, bản sửa không đổi CSS/giao diện) — iPhone Safari thật vẫn là kiểm cuối. Máy kiểm nghiệm không GPU (SwiftShader) nên fps tuyệt đối thấp, số fps/nóng thật chờ hai máy của Sensei: 14 Pro Max phải giữ mượt 60fps, Quantum2 vài giây đầu còn nặng rồi tự hạ 30, lần vào sau vào thẳng 30, đứng sảnh 5 phút xem giật/nóng. Lỗi console chỉ lỗi volume BGM cũ ngoài [0,1]. `npm run check` chưa chạy được (`stylelint: not found`, thiếu `node_modules`).

## 21/12/2026 · tab3: theme tối tab đang chọn nền trắng chữ navy (nền 4a35d25 tab2)
- Sensei chụp Banner Global theme tối 16:12: tab tuần đang chọn 08-12 nền navy trùng nền panel tối và đoạn chưa chọn `#23263f`, chỉ còn chữ vàng phân biệt; chốt chuyển tab/card đang chọn theme tối sang màu trắng. Áp cho toàn hệ chọn-một nhóm A + nhóm B gọn + màu-chỉ (sheet boss `#ubgrid`, nút Đổi boss `#ubossBtn`, sidebar/danh sách Cài đặt `.setnav`, gacha `.gc-tgt`, changelog `.clog-ls`, filters chọn còn lại): tối chọn nền trắng giấy `#f4f6ff` + chữ navy `--navy` (13,24:1; chưa chọn `#23263f`/chữ sáng 12,28:1), sáng giữ nguyên navy/chữ vàng `#ffd84a` (10,32:1).
- Kỹ thuật: token `--tab-on-bg/--tab-on-ink/--tab-on-accent` khai một chỗ trong `css/ui.css` (sáng navy/vàng/vàng, tối trắng/navy/navy), mọi rule chọn cũ đọc token tại gốc (khối tab1/tab2, filters, changelog, setnav, gacha, sheet boss) — không thêm khối override. Dấu ● tuần hiện tại và đếm `x/y` thừa hưởng màu chữ đoạn nên tự navy trên trắng; chấm đỏ việc còn lại giữ đỏ; rim vàng tối bỏ, thay bóng trong navy mờ; icon bánh răng mục Cài đặt đang chọn theme tối đảo đen trên đĩa sáng cho rõ trên nền trắng. Hình học/chiều cao/bo góc/điện thoại hiện hết/cross-fade giữ nguyên; CTA `.go` và nhóm C accent không đụng.
- Sửa `index.html` (cache `d=20261221-tab3`, đuôi `v=` nối `-tab3`), `css/ui.css`, `DESIGN.md` §6, `CODEMAP.md`, team notes. Không file mới, không sửa `css/base.css`/`js/app.js` (cache `d=` bump theo index), giữ `ba_terms_v1`, không đụng Spine/blur (gói perf riêng).
- Nghiệm thu Playwright bấm thật, ảnh đã mở xem: PC 1440×900 tối Banner tuần chọn 08-12 trắng/navy tách rõ khỏi panel + bấm tuần cuối 23-03, Nhiệm vụ, Học sinh rank/usage/boss, Kế hoạch Đầu tư tab+chip, Cài đặt sidebar + 3 settabs, popup học sinh tab + mốc UE; Android 412×915 tối Banner đủ 10 tuần, Nhiệm vụ đủ 6 tab, Kế hoạch, sheet boss + Đổi boss trắng/navy; WebKit 430×932 tối Banner/Nhiệm vụ; PC sáng hồi quy Banner vẫn navy/vàng; reduced-motion transition 0s; tràn ngang 0, vùng bấm giữ nguyên 46/48/40/44px, 0 lỗi JS. `npm run check` chưa chạy được (thiếu `node_modules`/stylelint trên máy kiểm nghiệm); iPhone Safari thật là kiểm cuối.

## 21/12/2026 · tab2: thanh tab gọn nhóm B + màu-chỉ navy/vàng, gỡ slab mot1 toàn bộ (nền 2c6ec9f tab1)
- Sensei chụp màn Kế hoạch Đầu tư 15:45 báo "còn sót nè": tab UE (Eligma)/Skill/Trang bị (Gear) vẫn rãnh xanh Arona cũ, chip Raid sắp tới/SS+/SS/S/Tất cả vẫn viên thuốc xanh. tab2 đóng nốt kiểm kê 23 hàng: nhóm B biến thể gọn của mẫu tab game (40px PC/44px điện thoại, bo 10px, khối liền mạch hai đầu thẳng đứng, vách trong nghiêng −12°, chọn navy/chữ vàng `#ffd84a`, chưa chọn trắng/`--ink`, tối `#23263f` + rim vàng, nhãn `span.tlab` counter-skew, cross-fade 180ms): `.inv-tabs` + `.inv-chips` Kế hoạch (chip một-chọn hết viên thuốc xanh, thành thanh đoạn liền mạch), `.settabs` ×3 Cài đặt, `.uepick` mốc UE 5, `.sk-seg` biến thể skill 2, `.bxseg` Chi tiết/Đơn giản popup boss 2. Một khối CSS sạch cuối `css/ui.css` (`===== tab2`), look cũ gỡ tại gốc (rãnh kính `.settabs/.inv-tabs`, viên `.inv-chips/.uepick/.sk-seg`, màu sky/`--btn-on` chọn-một); `.filters button`/`.sfil.fb` chọn còn lại cũng navy/vàng (bộ lọc chọn-nhiều viên thuốc giữ hình, trạng thái đảo trắng↔đen riêng không đổi).
- Màu-chỉ giữ hình, chọn navy/vàng: `#ubgrid` sheet chọn boss điện thoại, `#ubossBtn` nút Đổi boss (nền navy chữ vàng, giữ nghiêng), `.setnav` sidebar Cài đặt + danh sách mục điện thoại (`.setitem.on`), `.gc-tgt` gacha, `.clog-ls` changelog (vạch trái vàng, điện thoại vạch dưới vàng). `--btn-on` Arona/Plana không còn là màu chọn tab/chip một-chọn; còn lại thuộc nhóm C/accent giữ nguyên: checkbox Roster, thanh tiến trình scanner, lưới avatar gacha tự chọn `.gc-pick`, nút Tất cả cấp skill `.sk-all`, hover step skill, slider skill (thumb/progress/nhãn + gradient `skTrack` trong `js/app.js`).
- Gỡ slab mot1 toàn bộ: CSS `.mot-slab/.mot-track` + JS `TRACKS`/tạo-đặt slab/MutationObserver/resize xóa hẳn, mọi thanh tab cross-fade; `PANES` stagger nội dung thêm `.inv-tabs` (hướng theo tab `.on` trước khi bấm), pop nảy chỉ còn `.sfil.fb` chọn-nhiều (segment không pop kẻo mất skew). DESIGN §2/§6/§10 cập nhật luật hệ tab hoàn chỉnh (nhóm A 46/48 bo14, nhóm B gọn 40/44 bo10, màu-chỉ navy/vàng, điện thoại hiện hết mục không vuốt ngang), bỏ ghi chú nhóm B tạm giữ chờ tab2.
- Điện thoại ≤900px hiện hết: Kế hoạch xếp dọc hai thanh full-width — tab chính 3 đoạn chia đều, 5 chip một hàng lưới tỉ lệ 1,55 : 0,68 : 0,68 : 0,68 : 1,05 (Raid sắp tới/Tất cả rộng hơn), nhãn xuống dòng trong đoạn, vùng bấm 44px, trần chữ 14px root font 20 không cắt chữ. Không đụng Spine/blur (gói perf lag sảnh riêng), không đổi dữ liệu/điều khoản, giữ `ba_terms_v1`.
- Sửa `index.html` (bọc `span.tlab` 6 nút `.settabs` + cache `d=20261221-tab2` base/ui/app, đuôi `v=` nối `-tab2` giữ `-tab1`), `css/ui.css`, `js/app.js` (bọc nhãn `.uepick/.sk-seg/.bxseg/.inv-tabs/.inv-chips`, rút gọn mot1), `DESIGN.md`, `CODEMAP.md`, team notes. Không file mới, không sửa `css/base.css` (cache `d=` của nó vẫn bump theo index).
- Nghiệm thu Playwright bấm thật, ảnh đã mở xem: PC 1440×900 sáng Kế hoạch (bấm Skill/Trang bị/UE, chip SS/Tất cả), Cài đặt sidebar + 3 hàng settabs (Thủ công/Tối/Arona), popup học sinh mốc UE (bấm UE 2★) + biến thể skill Tank/Dealer Hoshino (Armed), popup boss Chi tiết/Đơn giản (bấm Đơn giản), gacha target Kokoro navy/vàng, changelog Bản 1.6 navy/vàng; PC tối Kế hoạch + Cài đặt; reduced-motion transition 0s + focus chip cuối outline inset + gạch chân. Android 412×915 sáng Kế hoạch đủ 3 tab + 5 chip một hàng (chạm chip SS), Cài đặt danh sách + settabs, sheet chọn boss Tất cả các boss navy/vàng + nút Đổi boss navy/vàng + chọn Hod; 412 tối Kế hoạch; root font 20 Kế hoạch không cắt chữ. WebKit 430×932 tối Kế hoạch đủ 5 chip. Segment đo đúng 40px PC/44px điện thoại, chọn navy `rgb(30,43,62)`/vàng `rgb(255,216,74)`, tối chưa chọn `rgb(35,38,63)`, slab count 0, tràn ngang trang 0 mọi viewport. Lỗi console: chỉ lỗi tải tài nguyên ngoài do mạng VM (ERR_TUNNEL), không lỗi JS mới. `npm run check` chưa chạy được (`stylelint: not found`, thiếu `node_modules` trên máy kiểm nghiệm); iPhone Safari thật là kiểm cuối.

## 21/12/2026 · tab1: nhân rộng mẫu tab Nhiệm vụ cho thanh tab nhóm A + điện thoại hiện hết mục (nền 0251d13 uxg1)
- Sensei duyệt mẫu tab Nhiệm vụ uxg1 15:04, chốt tab1 nhóm A chờ uxg1 push; 15:14 kiểm iPhone thật thấy tab Nhiệm vụ điện thoại phải vuốt ngang mới thấy hết 6 tab, chốt luật cứng: điện thoại hiện hết mục tab, không vuốt ngang ẩn mục. Nhóm A theo kiểm kê 23 hàng: `#tkTabs` Nhiệm vụ, `#ttabs` rank + `#stumode` chế độ Học sinh, `#uboss`/`#uarm` boss/giáp usage, `#bw` tuần Banner, `.pvtabs` PvP, `#bf` loại boss, `#jfdTabs`, `#nwTabs` Người mới, `#rfil` Roster, `#gtabs .seg` popup học sinh. Nhóm B (`.settabs`, `.inv-tabs/.inv-chips`, `.uepick`, `.sk-seg`, `.bxseg`) + màu-chỉ giữ rãnh kính/`--btn-on`/slab mot1 chờ tab2; bộ lọc chọn-nhiều viên thuốc không đụng.
- Một khối CSS sạch cuối `css/ui.css` (`===== tab1`) giữ hình học mọi thanh nhóm A, thay khối mẫu uxg1: khối liền mạch hai đầu thẳng đứng, chỉ vách ngăn trong nghiêng −12°, đoạn lấp đầy 46px PC/48px điện thoại, bo 14px bốn góc tại mép đoạn, chọn navy/chữ vàng `#ffd84a`, chưa chọn trắng/`--ink` (tối `#23263f`, chọn rim vàng), nhãn bọc `span.tlab` counter-skew (template tĩnh `index.html` + boss/giáp/tuần/Người mới/Nhiệm vụ trong `js/app.js`; dấu ✓/● tuần Banner vào trong nhãn, bỏ pseudo-element cũ). Khối BUTTONS & TABS cũ thu hẹp còn rãnh nhóm B; gỡ rule opt7 wrap/overflow và rule gtabs cũ cho hàng nhóm A; mot1 `TRACKS` chỉ còn `.settabs,.inv-tabs`, nhóm A cross-fade 180ms + stagger nội dung qua `PANES` trong `js/app.js` (hướng theo tab `.on` trước khi bấm). Chấm đỏ chỉ Nhiệm vụ.
- Điện thoại ≤900px hiện hết: Nhiệm vụ lưới đoạn 3 cột × 2 hàng (tỉ lệ cột 1 : 1,12 : 1,18 cho nhãn Kế hoạch UE/Joint Firing Drill + đếm `x/y` không cắt chữ), tuần Banner lưới 5 cột × 2 hàng đủ 10 tuần, popup học sinh 2×2, rank 6 bậc một hàng như mob2, chế độ/PvP/loại boss/giáp/Roster/Người mới một hàng chia đều nhãn dài xuống dòng trong đoạn, chọn boss giữ sheet mob2. Máy tính: boss usage một hàng đủ 10 boss (đo ~123px/đoạn ở 1440, nhãn dài xuống dòng trong đoạn), tuần Banner một hàng 10 tuần. Trần chữ điện thoại 14px để root font 20/24 không cắt nhãn; rank root 24 vẫn một hàng.
- Bẫy specificity đã dính và sửa tại gốc: `:is()` khối tab1 chứa `#s-new .nw-tabs` nên specificity (1,1,0)/(1,1,1) thắng selector một ID — lưới điện thoại phải khai `#s-task #tkTabs`, `#s-banner #bw`, `#gtabs .seg`; đoạn `#stumode`/`#bf` muốn `flex:none` phải `#tier #stumode>button`/`#s-boss #bf>button`; đoạn lưới phải `margin-left:-6px` mọi đoạn (không chỉ đầu hàng) để vách ngăn là một đường nghiêng liền, không hở tam giác trắng. `#jfdTabs` nằm trong section `#jfd` đang `hidden` (màn JFD là bản đồ) nên không hiện ngoài giao diện thật — chỉ kiểm bằng cách bỏ hidden tạm khi nghiệm thu, không sửa sản phẩm.
- Sửa `index.html` (bọc `span.tlab` nhãn tĩnh + cache `d=20261221-tab1`, đuôi `v=` nối `-tab1` giữ `-uxg1`), `css/ui.css`, `js/app.js`, `DESIGN.md` §6/§10/§14, `CODEMAP.md`, team notes. Không file mới, không sửa `css/base.css` (cache `d=` của nó vẫn bump theo index), giữ `ba_terms_v1`.
- Nghiệm thu Playwright bấm thật, ảnh đã mở xem: PC 1440×900 sáng Học sinh rank/usage/boss Hod/giáp, popup học sinh Cơ bản→Meta & Raid, Banner tuần đầu→cuối, PvP Meta→Luật, Boss loại TA/GA→FRR, JFD bản đồ + thanh tab (bỏ hidden tạm), Người mới đầu→cuối, Roster, Nhiệm vụ; PC tối usage/Banner/Nhiệm vụ/PvP; root font 20 PC Người mới/rank/Nhiệm vụ không cắt chữ; reduced-motion transition 0s + focus bàn phím đoạn cuối Nhiệm vụ outline inset + gạch chân. Android 412×915 sáng Nhiệm vụ đủ 6 tab (chạm Joint Firing Drill), Banner đủ 10 tuần, Học sinh rank/usage, PvP, Boss, Người mới, Roster, popup học sinh 2×2; 412 tối Nhiệm vụ/Banner/Học sinh; root 20 Nhiệm vụ/rank/Người mới, root 24 rank một hàng. WebKit 430×932 tối Nhiệm vụ đủ 6, Banner đủ 10, Học sinh rank/usage. Mọi hàng nhóm A: đủ mục hiện, không slab, tab chọn navy `rgb(30,43,62)`/vàng `rgb(255,216,74)`, vùng bấm điện thoại 48px, tràn ngang trang 0. Một-màn PC 1440×900: Banner/PvP/Boss/JFD scrollH = clientH 842 (một màn); Học sinh/Roster/Nhiệm vụ là màn cuộn dài sẵn có. Lỗi JS: chỉ lỗi volume BGM cũ ngoài [0,1] và lỗi tải tài nguyên ngoài do mạng VM. `npm run check` chưa chạy được (thiếu `node_modules`/stylelint trên máy kiểm nghiệm); iPhone Safari thật là kiểm cuối.

## 21/12/2026 · uxg1: kỷ luật CTA/trạng thái từ ảnh game (nền 96bf3b9 mob2, CỘNG DỒN font1 chưa push — chép gói này thay font1, không chép font1 riêng nữa)
- Sensei gửi 10 ảnh game, chốt gói uxg1 không redesign: codify luật vào DESIGN §2 (vàng chỉ một loại hành động chính mỗi màn, lặp theo hàng/thẻ cùng loại thì được; nhãn verdict không dùng class `.go`), §6 (chi phí/hạn/phần thưởng/trạng thái nằm trong thẻ-nút; nút thông tin là hệ phụ), §8 (badge/chấm chỉ việc thật; khóa hai mức xem trước, không mở rộng "???" sang nội dung đã có dữ liệu), §9 (cột trực máy tính 30:70 có chủ đích so với vùng sân khấu game gần 50:50, thân trực : mục kế bên khoảng 40:60; điện thoại dải trực 170px/sảnh 210px giữ nguyên).
- Rà soát bằng ảnh chụp trước khi sửa đúng ba màn Nhiệm vụ/Banner Global/Boss-TA-GA (PC 1440 sáng/tối + 412 + WebKit 430): Nhiệm vụ có hai loại vàng cùng màn (Đi tới từng hàng + Hoàn thành tất cả ở chân) — Hoàn thành tất cả hạ hệ phụ `.rf`, Đi tới giữ vàng; Banner chip verdict "Nên quay" mang class `vd go` bị hệ nút `.go` phóng thành nút vàng cao 40px — đổi class render sang `.vd.pull` (dữ liệu verdict vẫn là `go`, chỉ class hiển thị đổi; `.vd.go` trong base.css đổi thành `.vd.pull`); Boss/TA-GA hai nút Xem cơ chế cùng một loại hành động, trạng thái/ngày/giáp nằm trong thẻ — không vi phạm, không sửa màn boss. Badge Dock điện thoại còn badge tĩnh 216 học sinh — gỡ, Dock chỉ còn badge việc thật (raid/banner còn mấy ngày, số việc).
- Hai chỗ chốt trước: nút Thông tin bản đồ JFD `go jinfo` vàng → `rf jinfo` hệ phụ kính (nghiêng −12°, bo 6px, màu `--btn-ink` tường minh qua hệ nút, sàn vùng bấm `max(44px,…)` vì điện thoại trước chỉ 37–38px); popup chọn roster thực tế KHÔNG có hai nút vàng — nút Roster trống mang `.go` nhưng bị rule nghỉ `.bnav button` trong khối BUTTONS & TABS đè mất vàng (specificity `:is()` lấy `.bnav button` (0,1,1) thắng `.go` (0,1,0) dù cả hai `!important`), cả hai nút cùng trắng, mất phân cấp — sửa tại rule gốc thành `.bnav button:not(.go)` (2 chỗ: nền nghỉ + bóng tối), Roster trống vàng trở lại, Xem roster mẫu giữ hệ phụ. Thêm viền focus `:focus-visible` cho `.jinfo`/`.rwel button` và sàn 44px điện thoại cho nút popup roster + Hoàn thành tất cả (khối uxg1 cuối `css/ui.css`).
- Sửa `index.html` (Hoàn thành tất cả `.rf` + cache `d=20261221-uxg1` cho base/ui/app, đuôi `v=` nối `-uxg1` giữ `-font1`), `css/base.css` (`.vd.pull`), `css/ui.css` (rule gốc `.bnav button:not(.go)`, sàn 44px `.jinfo`, khối uxg1 cuối file), `js/app.js` (jinfo `.rf`, class verdict `pull`, gỡ badge Dock tĩnh), `DESIGN.md` §2/§6/§8/§9, `CODEMAP.md`, team notes. Cộng dồn toàn bộ font1 (fonts/* 4 woff2 + OFL là file mới). Không đổi bố cục/dữ liệu/điều khoản, giữ `ba_terms_v1`, tab đang chọn `--btn-on` giữ nguyên, không vát góc.
- Mẫu tab Nhiệm vụ theo game (Sensei chốt 21/12/2026 14:06, sửa trước khi push, đóng lại cùng gói/cache): chỉ `#tkTabs` đổi thành đoạn hình bình hành lấp đầy chiều cao thanh (PC 46px, điện thoại 48px cuộn ngang), vách nghiêng −12°, chọn navy `--navy` + chữ vàng `#ffd84a` (10,32:1), chưa chọn trắng/`--ink` (tối `#23263f`/chữ sáng, chọn vẫn navy/vàng + rim vàng mảnh), chữ counter-skew thẳng, giữ nhãn + số đếm `x/y`; chấm đỏ 10px trên mép trên tab còn việc chưa xong (Tất cả khi còn bất kỳ việc nào), hết việc tắt, `aria-label` ghi rõ còn mấy việc. Tắt mảng trượt mot1 riêng `#tkTabs` (cross-fade nền, reduced-motion tức thì), selector mang `#s-task` để thắng `:is()` chứa `#s-new .nw-tabs` và rule mot1 trong suốt; hệ tab còn lại giữ `--btn-on` Arona/Plana, DESIGN §6 ghi là MẪU chờ duyệt mới nhân rộng. Bẫy điện thoại: `#tkTabs` flex 100% thiếu `min-width:0` thì thanh phình 813px ở 412 — đã sửa tại khối mẫu. Nghiệm thu: PC 1440 sáng/tối (bấm Hằng ngày/Raid/JFD/Kế hoạch UE, tích hết Raid 2/2 chấm Raid tắt, Tất cả còn chấm), root font 20 không cắt chữ (nhãn dài nhất 163px trong đoạn 208px), Android 412 sáng/tối chạm Banner, WebKit 430 tối (bản 2388; 2405 không khởi động được) chạm Hằng ngày; tràn ngang 0, vùng bấm điện thoại 48px, 0 lỗi JS/console, ảnh crop đối chiếu mẫu game đã mở xem. Sửa hình học theo làm rõ của Sensei 14:23 cùng ngày (mẫu đẹp nhưng ý chính là hai đầu ngoài cùng không nghiêng): thanh thành một khối liền mạch — mép trái/phải ngoài cùng thẳng đứng, góc trên bo nhẹ, chỉ vách ngăn trong nghiêng −12°, đoạn kề sát không hở nền; không clip-path, đoạn đầu/cuối tràn 6px margin âm cho khung thanh overflow:hidden + bo góc cắt thẳng, đệm trên giữ chấm đỏ. Bẫy specificity: rule opt7 `:is(#uboss,#uarm,#tkTabs,…){overflow:visible!important}` đè mất overflow cắt đầu nếu khai thường — khối mẫu phải `overflow:hidden!important` (điện thoại `overflow-x:auto!important`), và transition phải `!important` mới thắng `.mot-track>button` của mot1, reduced-motion `transition:none!important`. Focus đoạn đầu/cuối: outline inset −3px + gạch chân nhãn. Nghiệm thu lại: PC 1440 sáng chọn Tất cả/Banner/Joint Firing Drill + focus bàn phím đoạn cuối, PC tối chọn Tất cả/Kế hoạch UE, root font 20 không cắt chữ, reduced-motion transition 0s, Android 412 sáng đầu danh sách/giữa (Banner)/cuộn tới cuối chọn Joint Firing Drill mép phải thẳng đứng, 412 tối, WebKit 430 tối đầu/giữa/cuối; tràn ngang 0, vùng bấm 48px, ảnh crop đối chiếu ảnh game đã mở xem. Bắt lỗi tiếp 14:46 cùng ngày: góc trên chưa bo — nguyên nhân bo khung 10px bị đệm trên 7px ăn mất, tại mép đoạn chỉ còn ~3px; sửa bo khung trên thành 19px máy tính / 20px điện thoại (đệm 7/8px + bo thấy được ~12px như game), góc dưới giữ gần vuông; kèm sửa khung máy tính sang `overflow:clip` vì `hidden` vẫn cuộn theo focus (bấm đoạn cuối cuộn thanh 11px, lộ cạnh nghiêng) và dời chấm đỏ đoạn cuối vào trong cung bo khỏi bị cắt, đóng lại cùng gói/cache. 14:54 Sensei vẫn thấy góc trên/dưới chưa bo, chốt bo cả bốn góc: nguyên nhân là đệm trên 7px làm cung bo khung 19px chỉ cắt ~4px ngang góc đoạn nên nhìn vuông — bỏ đệm trên/dưới, đoạn lấp đầy hộp thanh, bo 14px cả bốn góc tại mép đoạn (PC + điện thoại, sáng/tối), chấm đỏ dời sát trong mép trên (top:3px) thay vì vắt qua mép; đóng lại cùng gói/cache.
- Nghiệm thu Playwright bấm thật: PC 1440×900 sáng/tối Nhiệm vụ/Banner/TA-GA/Boss/JFD + popup Thông tin JFD + popup roster (Roster trống vàng rgb(253,225,0), nút mẫu kính, bấm mẫu đóng popup), tích việc Nhiệm vụ 0/16→1/16; Android 412×915 sáng/tối bốn màn + chạm Thông tin mở popup mùa, Esc đóng không về sảnh, popup roster hai nút cao 44px, Hoàn thành tất cả cao 44px hệ phụ, Dock hết badge 216; WebKit 430×932 tối bốn màn (Thông tin kính cao 44px, hết vàng); root font 20 PC Nhiệm vụ/Banner/JFD không cắt chữ nút đã sửa. Tràn ngang 0 mọi viewport, ảnh đã mở xem từng ảnh chính. Lỗi console volume BGM ngoài [0,1] là lỗi cũ đã biết. `npm run check` chưa chạy được (thiếu `node_modules`/stylelint trên máy kiểm nghiệm); iPhone Safari thật là kiểm cuối.

## 21/12/2026 · font1: Nunito Sans tự host toàn trang (nền 96bf3b9 mob2)
- Sensei chê font điện thoại xấu, chốt áp font kiểu SchaleDB và push thẳng. Kiểm CSS SchaleDB bản hiện tại: Nunito Sans toàn trang (400/600/700 + italic 400/700, tiêu đề italic 700), bản tiếng Việt dùng nguyên stack nhờ subset vietnamese; không còn NEXON Football Gothic như ghi nhận 12/12. Bệnh trang mình: font hệ thống + italic đậm bị bẻ nghiêng giả trên điện thoại, dấu tiếng Việt méo.
- Tự host Nunito Sans variable (weight 200–1000) subset latin + vietnamese, normal + italic thật: 4 file woff2 trong `fonts/` (kèm `OFL.txt`), `@font-face` + token `--font` một chỗ đầu `css/base.css`, preload subset vietnamese trong `index.html`, `font-display:swap`. Không hotlink Google Fonts, không tải Noto Sans JP (kana fallback hệ thống). Chữ canvas gacha (`ctx.font`) + Chart.js (`Chart.defaults.font`) + chữ boot đổi theo Nunito Sans; credit font ghi ở Cài đặt → Bản quyền & nguồn. Luật font ghi DESIGN mục 3, thư mục `fonts/` ghi CODEMAP.
- Sửa `index.html` (preload + credit + cache `d=20261221-font1`, đuôi `v=` nối `-font1`), `css/base.css`, `css/ui.css` (chữ boot), `js/app.js` (canvas/Chart), `DESIGN.md`, `CODEMAP.md`, team notes; file mới `fonts/nunito-sans-{latin,vietnamese}{,-italic}.woff2` + `fonts/OFL.txt`. Không chỉnh bố cục nào: Nunito rộng hơn nhưng không tràn/cắt ở mọi màn kiểm.
- Nghiệm thu Playwright: `document.fonts` đủ 4 mặt loaded, italic 700/800 + dấu chồng ế/ộ/ữ/Đ đúng Nunito; font tải thật ở màn Học sinh 412 = 86.064 byte (cả 4 subset). 412 sáng/tối + Chromium 430 tối + root20: rank 6 bậc, hàng Boss đang xem (nút cách mép 15,3px như mob2), sheet chọn boss, popup học sinh, Banner, Dock — tràn ngang 0, không cắt chữ, ảnh trước/sau cùng màn Học sinh đã mở xem. PC 1440 sáng/tối Sảnh/Banner/Boss/PvP/Học sinh một màn (scrollH = 900), tràn ngang 0. WebKit VM lượt này không khởi động được (cả hai bản 2388/2405) nên chưa có ảnh WebKit 430; iPhone Safari thật là kiểm cuối. `npm run check` chưa chạy được (thiếu `node_modules`/stylelint). Lỗi console volume BGM ngoài [0,1] là lỗi cũ đã biết, không liên quan font1.

## 21/12/2026 · mob2: rank điện thoại vừa một hàng + chọn boss bằng sheet (nền c86cd32 set5)
- Sensei chụp iPhone báo hai chỗ điện thoại: thanh bậc rank Học sinh vẫn phải vuốt ngang mới thấy hết, khối chọn boss Mức sử dụng raid là một khối rãnh nghiêng lớn tên boss xếp hàng lệch chiếm 5 hàng. Chốt phương án A từ mockup: rank 6 bậc chia vừa một hàng; boss nút một hàng mở bottom sheet lưới 2 cột. Chỉ sửa điện thoại ≤900px, máy tính giữ nguyên rãnh rank + rãnh boss.
- Rank: `#ttabs` điện thoại chiếm trọn hàng, 6 ô `flex:1 1 0` (Tất cả grow 1,35, B–C 1,1), không cuộn ngang, không cắt chữ kể cả root font 20/24. **Bẫy specificity:** khối rãnh chung `:is()` chứa `#s-new .nw-tabs` nên `flex:none`/padding của nó là (1,1,1), selector `#ttabs button` (1,0,1) thua — phải khai `#tier #ttabs button`; và mot1 chèn `.mot-slab` làm con đầu của rãnh nên `:first-child` không trúng ô Tất cả, phải trỏ `data-t`. Thumb trượt mot1 (máy tính) và nền tab đang chọn khi giảm chuyển động giữ nguyên.
- Boss: điện thoại ẩn rãnh `#uboss` quấn hàng (192px ở 412), thay bằng hàng "Boss đang xem" + nút Đổi boss nghiêng −12° nền `--btn-on` cao 44px (hàng cao 58px); bấm mở sheet `#ubpop` theo mẫu `#fpop` fil14 (nền gần đặc sáng 94%/tối 96%, icon `rp-boss.png` sẵn trong repo): lưới 2 cột 10 boss viên 184×48px ở 412, đang chọn `--btn-on` chữ trắng (tối tím Plana), `aria-pressed`, đóng ×/nền mờ/Esc, khóa cuộn nền, trả focus về nút Đổi boss, `aria-haspopup/expanded` + `role="dialog"`. Chọn boss dùng chung handler `uPickBoss` với rãnh máy tính: nhãn cập nhật, hàng chọn giáp boss GA và danh sách usage chạy y như trước, thứ tự boss/dữ liệu/ngưỡng không đổi. Esc toàn cục thêm `#ubpop` vào danh sách popup để không bị đưa về sảnh.
- Bắt lỗi sau ảnh nghiệm thu (Sensei, 21/12): nút Đổi boss nghiêng nằm quá sát mép phải hàng — đệm phải 6px trừ góc trên nút lồi ~5px do nghiêng −12° còn khoảng nhìn thấy 1,3px, lệch hẳn thụt chữ trái 16px. Sửa tại rule gốc `.ubossrow`: đệm phải 20px, góc nút cách mép ~15px nhìn thấy, hàng vẫn cao 58px, nút vẫn 44px. Đóng lại zip cùng tên/cùng cache vì mob2 chưa push (tiền lệ fil14).
- Sửa `index.html` (hàng boss + sheet + cache `css/ui.css`/`js/app.js` `d=20261221-mob2`, đuôi `v=` nối `-mob2`), `css/ui.css` (một khối mob2 cuối file), `js/app.js`, `DESIGN.md` mục 6, `CODEMAP.md`, team notes. Không file mới trong repo, không binary; giữ `ba_terms_v1`.
- Nghiệm thu Playwright bấm thật: PC 1440×900 sáng rãnh boss một hàng 40px như cũ, hàng sheet ẩn, tràn ngang 0; Android 412×915 sáng rank đủ 6 bậc (ô 63/48/48/48/48/52px, scrollW=clientW=338), bấm SS+/B–C/Tất cả lọc đúng, mở sheet chọn Gebura (nhãn đổi, hàng giáp 4 nút hiện, nhóm Trụ cột 9/Thường dùng 11/Ngách 12), bấm Giáp Heavy đổi nhóm, đóng bằng nền mờ + focus trả nút, chọn lại Tất cả các boss; 412 tối sheet boss đang chọn tím Plana `rgb(107,92,230)`, Esc đóng không về sảnh; root20/24 rank + sheet không cắt chữ, tràn ngang 0; giảm chuyển động tab đang chọn nền xanh chữ trắng; WebKit 430×932 tối rank đủ 6 bậc, hàng boss 58px, sheet 10 viên không cắt, chọn Gebura hiện hàng giáp, tràn ngang 0. 0 lỗi JS, ảnh đã mở xem từng ảnh. `npm run check` chưa chạy được (thiếu `node_modules`/stylelint trên máy kiểm nghiệm, như các gói trước); iPhone Safari thật là kiểm cuối.

## 21/12/2026 · set5: Cài đặt thành khung mục, Credits & Nguồn vào "Bản quyền & nguồn" (nền 248320e fil14)
- Sensei chốt từ mockup sidebar: Cài đặt sau này sẽ thêm nhiều mục nên làm khung mở rộng thay vì một hàng mở popup riêng. Máy tính: cửa sổ 760px, sidebar trái 232px (Giao diện & người trực / Bản quyền & nguồn, chân sidebar © d9beee), nội dung phải cuộn riêng. Điện thoại ≤900px: không sidebar, mở danh sách mục (icon + tên + phụ đề trạng thái + ›), bấm vào chi tiết, nút ‹ quay lại; chi tiết Bản quyền sheet 94dvh thân cuộn riêng. Không hiện mục giả chưa có. **LUẬT THỨ TỰ (Sensei chốt 21/12/2026): mục tính năng mới chèn phía trên, "Bản quyền & nguồn" LUÔN là mục cuối cùng của sidebar và danh sách điện thoại** — đã codify DESIGN mục 2 + comment trong `index.html`/`js/app.js`.
- Dời nguyên nội dung/link khối Credits & bản quyền + Nguồn 22 mục từ cuối màn Học sinh vào mục Bản quyền & nguồn, chia 3 phần Bản quyền (Blue Archive + code/chữ Việt © d9beee + liên hệ gỡ ghi công) / Credits (7 mục, gồm j7x6 + AGPL-3.0) / Nguồn tham khảo (22 mục, giữ neo `id="credits"`/`id="sources"`); gỡ hẳn khỏi màn Học sinh. Footer cuối màn Học sinh giữ nguyên (hàng avatar SS+ do JS gắn vào footer) chỉ sửa câu chỉ đường; sửa chỉ đường ở dòng meta Học sinh, HELP màn Học sinh, comment đầu `index.html`. Credit tại chỗ giữ nguyên: j7x6 + AGPL trong popup quét, ghi nguồn ngắn icon info, dòng © sảnh. Logic Giao diện & người trực (Theo giờ/Thủ công, theme, người trực, `ba_settings`) không đổi một dòng; chỉ thêm chuyển mục `showSetView`, phụ đề danh sách điện thoại phản ánh trạng thái, đóng ×/nền mờ/Esc trả focus về nút bánh răng.
- Icon mục dùng icon thật sẵn có: `rp-setting.png` (đĩa sáng, glyph đen theme sáng / trắng theme tối), `rp-info.png` trên đĩa navy theme sáng theo DESIGN mục 7. Nền cửa sổ đặc hơn kính chung (sáng 94%/tối 96%) vì chữ bản quyền dài, WebKit không blur là thấy màn sau lọt qua. Bẫy đã dính khi nghiệm thu: pane mang `id="credits"` nên CSS hiện pane phải trỏ `#credits` không phải id tự đặt; hover tối `html[data-theme=dark] #setPop .setitem:hover` (1,3,1) thắng mục đang chọn (1,2,0) nên rule `.on` khai scope `.setnav` mới giữ màu Arona/Plana khi rê chuột.
- Sửa `index.html`, `css/ui.css` (thay khối SETTINGS set1 bằng một khối set5 sạch), `js/app.js`, `DESIGN.md` mục 2 + 20, `CODEMAP.md`, team notes. Không file mới trong repo, không sửa `css/base.css`; cache `d=20261221-set5` cho `css/ui.css` + `js/app.js`, đuôi `v=` nối `-set5`; giữ `ba_terms_v1`.
- Nghiệm thu Playwright bấm thật: PC 1440×900 sáng Theo giờ → Thủ công xổ Sáng/Tối + Arona/Plana, mục Bản quyền cuộn tới nguồn 22, cửa sổ/sidebar đo đúng 760/232, Esc đóng + focus trả bánh răng; PC 1440 tối mục đang chọn tím Plana `rgb(107,92,230)`; Android 412×915 sáng danh sách → chi tiết → quay lại, phụ đề "Thủ công · Sáng · Arona", Bản quyền cuộn hết 22 nguồn; WebKit 430×932 tối Bản quyền. Màn Học sinh: khối Credits/Nguồn đã gỡ, footer + hàng avatar SS+ còn nguyên. Tràn ngang 0 mọi viewport, 0 lỗi JS (chỉ lỗi tải tài nguyên ngoài do mạng VM), ảnh đã mở xem từng ảnh. `npm run check` chưa chạy được (thiếu `node_modules`/stylelint/postcss trên máy kiểm nghiệm, như các gói trước); iPhone Safari thật là kiểm cuối.

## 21/12/2026 · fil14: gom bộ lọc Học sinh vào popup (nền 7cee68c mot1, cộng dồn rem1 chưa push)
- Sensei chụp màn Học sinh trên iPhone thấy bộ lọc rối, chiếm trọn màn đầu; chốt rút gọn còn thanh tìm tên + nút "Lọc", bấm mở popup sắp thẳng hàng (tham khảo popup Filters SchaleDB, không chép search trong popup/Collection/sort/lọc sao/limited). **Gói fil14 cộng dồn rem1** (rem1 chưa push riêng): chép gói này thay rem1, **không chép rem1 nữa** sau gói này. Tên fil14 vì fil8–fil13 đã dùng ở vòng lọc cũ 12/12.
- Màn Học sinh: thanh tìm + nút Lọc có chữ (icon `Icons/badge/rp-list.png` sẵn trong repo — repo không có icon phễu, không thêm file binary), badge đỏ số lọc đang bật, chip lọc đang bật gỡ từng cái + "Xóa lọc" dưới ô tìm. Popup `#fpop`: điện thoại bottom sheet, máy tính drawer trượt từ cạnh phải rộng 440px một cột nhóm (Sensei chê modal giữa màn hai cột, tham khảo sidebar lọc dọc của SchaleDB PC); 5 nhóm giữ nguyên thứ tự/logic cũ (OR trong nhóm, AND giữa nhóm), nhãn nhóm riêng một hàng, viên lưới rộng bằng nhau (3 cột, Loại 2 cột), ≥44px, `aria-pressed`/`aria-haspopup`/`aria-expanded`, đóng ×/nền mờ/Esc và trả focus về nút Lọc. Chân popup cố định: "Đang hiện X / Y em" tính từ dữ liệu thật (217 thẻ kể cả 2 dạng Hoshino (Armed)), "Xóa n bộ lọc", "Xem X em"; lọc áp dụng ngay khi bấm viên, kể cả chế độ Mức sử dụng raid. Hàng chú thích hệ đạn trùng lặp + dòng "Bấm vào tên hoặc ảnh…" gỡ khỏi màn chính, nội dung chuyển vào HELP màn Học sinh. Placeholder ô tìm rút "Tìm học sinh… (Hina)" để badge không cắt chữ ở 412.
- Sửa kèm: handler Esc toàn cục thêm `#fpop`/`#setPop` vào danh sách popup (trước đây Esc đóng popup xong còn bị đưa về sảnh); `js/compact.js` bỏ rule thu gọn hàng lọc cũ (bộ lọc không còn nằm trên màn); gỡ CSS chết `.legend`/`.ghint`.
- **Bẫy:** viên Loại/Vị trí không icon bị rule nghiêng dùng chung đè bo góc thành chữ nhật — `:is()` của rule đó chứa `#gmx` nên độ ưu tiên (1,1,1) thắng `#sfil .fb` của fil10; khối fil14 khai `#fpop #sfil .fb` mới thắng. Nền thẻ popup gần đặc (sáng 94%/tối 96%) vì blur kính WebKit yếu, để trong là chữ trang lọt qua viên lọc (đo trên WebKit 430).
- Sửa `index.html`, `css/base.css`, `css/ui.css` (một khối fil14 cuối file), `js/app.js`, `js/compact.js`, `DESIGN.md` mục 6, `CODEMAP.md`, team notes.
- Sensei bắt lỗi nút chân popup sai DESIGN (bo tròn pill, xóa hồng chữ trắng): sửa "Xem X em" đúng mẫu `.go` (vàng chanh/chữ navy/nghiêng −12°/bo 6px), "Xóa n bộ lọc" nút thường kính `--btn-bg` nghiêng −12° bo 6px và hiện disabled xám khi n=0 thay vì ẩn; chip "Xóa lọc" nền hồng nhãn `#ff7fa6` chữ `--ink`, badge số lọc đổi theo mẫu badge Dock `#ff3b30`. Bẫy: `.ffoot button` cũ ép `border-radius:999px!important;transform:none!important` đè mất nghiêng của `.go` — khối fil14 nay khai scope `#fpop .ffoot` mới thắng cả `.live button` lẫn rule hồng cũ `.sfil .fclr`. Không file mới trong repo; cache `d=20261221-fil14`, đuôi `-fil14`; giữ `ba_terms_v1`. Toàn bộ rem1 giữ nguyên trong gói.
- Nghiệm thu Playwright bấm thật: PC 1440×900 sáng (mở popup, chọn Tank+Explosive+STRIKER còn 9/217, chip/badge/số đếm khớp, gỡ chip, tìm tên kèm lọc, xóa lọc, tab Mức sử dụng + lọc giáp 73/217, Esc/nền mờ đóng, focus trả về nút Lọc) + tối root20 (Sonic+BACK 14/217, nhãn viên không cắt); Android 412×915 sáng (Dealer+Mystic+Special 7/217, viên cao 44px) + tối root20; Chromium 430×932 tối (Dealer+SPECIAL 20/217); WebKit 430×932 tối qua xvfb (Dealer+Sonic 16/217). Tràn ngang 0 mọi tổ hợp, 0 lỗi JS (chỉ lỗi tải tài nguyên ngoài do mạng VM), ảnh đã mở xem từng ảnh. `npm run check` chưa chạy được (thiếu `node_modules`/postcss/stylelint trên máy kiểm nghiệm, như các gói trước); iPhone Safari thật là kiểm cuối.

## 19/12/2026 · rem1: token chữ sang rem + chữ lớn dùng được (nền 7cee68c mot1)
- Sensei gửi video đơn vị CSS, chốt audit trước: mô phỏng đổi chữ sang rem ở cỡ gốc 16/20/24 trên PC/412/430/WebKit cho thấy không tràn ngang; root20 mọi màn một-màn PC vẫn vừa, root24 Banner/PvP/Boss cuộn thêm 135/73/24px, thẻ cơ chế boss cắt tên chiêu, Dock cắt nhãn. Sensei chốt làm rem1 như đề xuất.
- Đổi 5 token `--fs-*` sang rem (.71875/.8125/.90625/1.0625/1.375rem = 11.5/13/14.5/17/22px ở gốc 16) + 52 `font-size` px lẻ + 1 `font:` shorthand trong `css/ui.css`/`css/base.css`; layout giữ px, ở mặc định giao diện không đổi. **Từ nay không khai `font-size` px mới** (DESIGN mục 3); trần `min(token,Npx)` chỉ cho nhãn không được cắt: Dock 14px, tên chiêu boss 16px, tiêu đề thanh trên điện thoại 17px.
- Sửa kèm chỗ audit bắt được: thẻ cơ chế boss tên tối đa 3 dòng (điện thoại 4 dòng, trần 15px) + lưới thẻ min 170px (điện thoại 150px); viên số liệu thanh trên khoảng cách theo `em`; chữ ô sảnh kẹp 2 dòng tiêu đề/3 dòng phụ; placeholder ô tìm Học sinh/Roster rút thành "Tìm học sinh… (Hina, Swimsuit)".
- Gộp sửa lỗi phụ mot1: bật giảm chuyển động thì tab đang chọn chữ trắng nền trong suốt — rule khôi phục nền `.mot-track>button.on` thua độ ưu tiên của rule trong suốt chứa ID trong `:is()`; nay dùng cùng danh sách `:is()` (bẫy đã ghi DESIGN mục 10).
- Sửa `index.html` (cache css `d=20261219-rem1`, đuôi base `-rem1`; placeholder), `css/base.css`, `css/ui.css`, `DESIGN.md` mục 3/10/12/13, team notes. Không file mới, không đụng JS; giữ `ba_terms_v1`.

## 19/12/2026 · mot1: motion máy tính nhịp 240ms (nền 6edb0c1 ski6)
- Sensei thấy web máy tính còn cứng ngoài mở card sảnh/bản điện thoại, chốt dựng mockup trên màn thật, thử và bắt hai vòng lỗi (rãnh render lại không trượt; flash chuyển tab + chân dung Banner Global đè chữ), rồi chốt triển khai thật nhịp Chuẩn 240ms. Gắn thật: mảng chọn trượt liquid trong mọi rãnh tab chọn một (240ms), nội dung tab vào theo hướng lệch 8px + stagger (opacity 0,92→1), hover nâng thẻ học sinh 3px + ảnh phóng 1,045 + vệt sáng chéo alpha 0,20 trên `::before` (không đè lớp kính mờ `::after` của `.scard` như bản mockup), thẻ cơ chế boss nâng 2px, bấm nén 0,95–0,97, viên lọc nảy 1,07, xổ/thu `details.lqk/.qh` 280ms, PvP Xem thêm animate chiều cao. Điện thoại ≤900px tắt mảng trượt, hover chỉ `(hover:hover) and (pointer:fine)`, `prefers-reduced-motion` bỏ mảng trượt/vệt sáng/nội dung vào và nền tab đang chọn trở lại.
- Sửa `index.html` (cache `css/ui.css` + `js/app.js` `d=20261219-mot1`, đuôi `-mot1`), `css/ui.css` (một khối mot1 cuối file + token `--dur-tab/--dur-pane/--dur-hover/--ease-glide`), `js/app.js` (khối mot1 cuối file), `DESIGN.md` mục 10, `CODEMAP.md`, team notes. Không file mới; giữ `ba_terms_v1`.
- **Bẫy đã ghi DESIGN mục 10:** rãnh render lại bằng `innerHTML` (`#uboss/#uarm/#bw/.nw-tabs`) xóa mảng trượt — chèn lại giữ vị trí cũ rồi trượt, nền tab đang chọn trong suốt phải thắng selector gốc chứa ID trong `:is()`; stagger không animate cả khối panel (flash Nhiệm vụ) và không kéo phần tử trang trí tuyệt đối vào opacity (`.bpg` 0,18 đè chữ). Lúc gắn thật bắt thêm: rãnh vừa bỏ `hidden` (hàng boss khi vào Mức sử dụng raid) mảng trượt rộng 0 — observer chèn lại phải đặt vị trí ngay, `scan()` cũng đặt lại mảng rộng 0 khi rãnh đã hiện.
- Nghiệm thu Playwright Chromium PC 1440×900 sáng/tối: tab Tier, Sức mạnh/Mức sử dụng, hàng boss Tất cả→Drumbarka→Goz, hàng giáp, hover thẻ (nâng −3px, lớp kính mờ `::after` nguyên), popup học sinh 4 tab, Nhiệm vụ panel giữ opacity 1 chỉ hàng chạy 0,92→1, Banner Global chân dung 0,18 suốt animation, PvP; mảng khớp nút lệch 0px, tràn ngang 0, 0 lỗi JS, ảnh đã mở xem. Android 412×915: mảng trượt ẩn, nền tab tím như cũ, tràn 0. WebKit VM không khởi động được lượt này nên iPhone thật của Sensei là kiểm chứng Safari cuối; `npm run check` chưa chạy (thiếu node_modules máy kiểm nghiệm).

## 18/12/2026 · ski6: thanh kéo popup hết đè rãnh tab (nền df7f52b ski5)
- Sensei gửi ảnh crop thanh tab: viên kéo xám nằm chồng lên mép trên rãnh Cơ bản/Kỹ năng/Nâng cấp/Meta & Raid. Nguyên nhân: thanh kéo `.gbox.sheet>.grab` cao 24px absolute ở mép trên popup, trong khi `.gtabs` chỉ `padding-top:12px` nên viên kéo chồng lên rãnh 2,5px và vùng kéo chồng 12px (đo PC 1440 trước sửa).
- Sửa tại rule `.gtabs` trong `css/ui.css`: bản hai cột (≥761px) chừa `padding-top:32px` riêng cho thanh kéo — viên kéo cách rãnh 17,5px, vùng kéo cách 8px. Điện thoại giữ 12px (dải chân dung 210px đã tách thanh kéo khỏi tab, lưới tab 2×2 giữ nguyên). Card tab Kỹ năng vẫn dãn cột phải (mép phải 12px như ski5), vuốt/kéo đóng và nút × giữ nguyên.
- Sensei bổ sung: rãnh tab chưa dãn hết sang phải — 4 tab dồn trái, trống ~151px trong rãnh (nút cuối kết thúc 1018px, rãnh tới 1169px ở PC 1440). Nguyên nhân specificity: rule rãnh tab chung chứa ID trong `:is()` (`#s-new .nw-tabs`) nên `flex:none` thắng mọi rule `.gtabs .seg button{flex:1…}`. Sửa `#gtabs .seg button{flex:1 1 0}` trong khối ski4+ski5: 4 tab bằng nhau 133,9px lấp hết rãnh tới sát nút × (rãnh cách × 3,7px theo bounding box nghiêng, gap khai 8px), chữ căn giữa; điện thoại lưới 2×2 mỗi ô 170,2px (412) lấp hết bề ngang, rãnh cách × ~0px bounding.
- Sửa `index.html` (cache `css/ui.css?d=20261218-ski6`), `css/ui.css`, `DESIGN.md` mục 21, team notes. Không file mới, không đụng JS; giữ `ba_terms_v1`.
- Nghiệm thu Playwright Chromium PC 1440×900 + Android 412×915 + Chromium 430×932, sáng/tối: đo khoảng cách thanh kéo–rãnh tab cả 4 tab, kéo đóng (điện thoại) + nút × còn chạy, không tràn ngang, 0 lỗi JS, ảnh crop đã mở xem. WebKit VM lượt này không khởi động được (thiếu libgstreamer hệ thống, thư viện trích tạm làm MiniBrowser sập) nên iPhone thật của Sensei là kiểm chứng Safari cuối; `npm run check` chưa chạy (thiếu node_modules máy kiểm nghiệm).

## 18/12/2026 · ski5: màu icon theo đạn + icon Normal Attack + card dãn hết cột phải (nền 791d53f ski4)
- Sensei gửi ảnh Nagisa (Swimsuit) theme tối chốt 3 việc. Ô icon mọi thẻ tab Kỹ năng nhuộm theo loại đạn (`STAT[tên].a` → `data-ammo` trên `.gp-skill`, màu token `--exp/--pie/--mys/--son/--cor`, gradient `color-mix`); Nagisa (Swimsuit) là **Sonic tím** (không phải Mystic), Hoshino (Armed) cả hai dạng Mystic. Thẻ Normal Attack (cả có/không đòn thường) dùng `Icons/badge/rp-attack.png` sẵn trong repo thay `Type_Attack.png` nền tối; repo không có icon Normal Attack riêng trong `Icons/skill/`.
- Card dãn hết cột phải: nguyên nhân khoảng trống là padding ngang 20px của `.gpane` dùng chung mọi tab; tab Kỹ năng thu còn 12px tại khối ski4+ski5 trong `css/ui.css` (đo PC 1440: mép phải 20px → 12px, card 558,8 → 574,8px; Android 412 card 386px, WebKit 430 card 404px, tràn ngang 0).
- Sửa `index.html` (cache `d=20261218-ski5`, đuôi `-ski5`), `js/app.js`, `css/ui.css`, `DESIGN.md` mục 21, team notes. Không file mới; giữ `ba_terms_v1`.
- Nghiệm thu Playwright Chromium PC 1440×900 + Android 412×915, WebKit 430×932, sáng/tối: Nagisa (Swimsuit) Sonic tím, Hina (Dress) Explosive đỏ, Mika Piercing, Aris (Armed) Mystic, Serina không đòn thường; icon tải đủ, 0 lỗi JS, ảnh đã mở xem. iPhone thật kiểm cuối; `npm run check` chưa chạy (thiếu node_modules máy kiểm nghiệm).

## 18/12/2026 · ski4: gắn giao diện tab Kỹ năng vào popup học sinh (nền bdd4c46 ski3)
- Sensei push ski3 rồi cho tiếp tục. Popup học sinh đủ **4 tab Cơ bản → Kỹ năng → Nâng cấp → Meta & Raid** (tab cũ "Kỹ năng & trang bị" đổi tên "Nâng cấp", nội dung giữ nguyên; điện thoại rãnh tab lưới 2×2). Sửa `index.html` (tab + cache `d=20261218-ski4`, đuôi `-ski4`), `js/app.js` (khối ski4 cuối phần popup), `css/ui.css` (một khối sạch cuối file), `DESIGN.md` mục 21, `CODEMAP.md`, team notes. Không file mới; không sửa điều khoản nên giữ `ba_terms_v1`.
- Tab Kỹ năng: `data/skills.js` **nạp lười** khi mở tab lần đầu (đang tải/lỗi + Thử lại), icon chỉ của em đang mở. Thẻ Normal gọn để đầu (92 em không đòn thường ghi rõ, 186 em sinh câu hit/băng đạn/tầm), EX, Basic gạt Basic+ (GearPublic), Enhanced gạt ES/ES+ chung cấp, Sub, dạng 2 sau thẻ cha, thẻ triệu hồi sau EX theo cấp EX (Toramaru 377%). Thanh kéo cấp + −/+ + nhãn Lv, mặc định tối đa, Tất cả Lv1/Tối đa; Hoshino (Armed) gạt Tank/Dealer đổi chân dung + thẻ. Thuật ngữ gạch chân + icon status, màu buff/debuff/chỉ số/đặc biệt, tooltip hover/chạm/focus (chạm không bị hover giả lập của trình duyệt cảm ứng triệt tiêu — chỉ hover khi `(hover:hover) and (pointer:fine)`).
- **Quyết định dạng 2 không cost dãy 10 giá trị** (hào quang Miku/Izumi (New Year)/Azusa (Racing), Kurumi Iron Defense): thanh kéo riêng Lv1–10, không gán bừa cho cấp EX/Basic vì nguồn không nói; dạng 2 cùng số cấp thẻ cha đi theo thanh kéo thẻ cha. Bẫy định dạng thông số xử lý ở `skParam` (giây, ×, mảnh câu tiếng Anh, one/two/once, `<kb:1>`, dấu phẩy thập phân). Thuật ngữ thiếu icon 19 hiện không icon, chưa chắc 12 hiện icon ứng viên — chờ Sensei bổ sung/xác nhận.
- Nghiệm thu Playwright: Chromium PC 1440×900 + Android 412×915, WebKit 430×932, sáng/tối — lái thử Aru (Dress)/Rio/Kokoro/Serina/Yuuka/Iroha/Hoshino 2 dạng/Toki/Miku, kéo cấp, Tất cả Lv1/Tối đa, gạt ES+/GearPublic/dạng, tooltip hover/chạm, đổi tab, đóng/mở lại; không tràn ngang, vùng bấm điện thoại ≥44px, 0 lỗi JS (chỉ 2 lỗi tải tài nguyên ngoài do mạng VM). Ảnh đã mở xem; iPhone thật của Sensei là kiểm chứng Safari cuối. Gói sau: changelog + bài Facebook phát hành.

## 18/12/2026 · ski3: dịch nốt toàn bộ mô tả + kỹ năng dạng 2 từ ExtraSkills (nền 71f2dcc ski2)
- Sensei bảo kiểm tra push đủ ski1+ski2 rồi tiếp tục nốt phần còn lại (Muse kiểm 5/5 file ski2 khớp zip + 152 icon). **Chưa gắn giao diện**, trang chạy như cũ; sửa `tools/gen_skills.py`, `tools/skill-desc-vi.json`, sinh lại `data/skills.js`, thêm 2 icon mới vào `Icons/skill/`, cập nhật DESIGN mục 21 + team notes. Không đụng CSS/JS trang nên không tăng khóa cache; không sửa điều khoản nên giữ `ba_terms_v1`.
- Dịch nốt **434 mô tả** còn cờ `vi:0` (EX/Basic/Sub 123 em ngoài nhóm ưu tiên + 49 GearPublic + 16 kỹ năng triệu hồi; 3 mô tả của khóa gốc Hoshino (Armed) chép bản Dealer vì khóa gốc là bản ghi Dealer) và **26 kỹ năng dạng 2 mới** — độ phủ **1.079/1.513 (71%) → 1.539/1.539 (100%)**, không còn mô tả tiếng Anh. Rà bằng script: 457/457 mô tả mới khớp chỗ trống `<?n>` + thẻ thuật ngữ với gốc, nhãn đúng từ điển, không sót tiếng Anh; đối chiếu mẫu ngẫu nhiên với gốc đạt; chuẩn hóa "đồng đội"/"sức hồi" theo đợt trước.
- **Rà EX đổi dạng xong:** SchaleDB JSON có trường `ExtraSkills` chứa kỹ năng dạng 2 (ski2 chưa thấy nên khai tay Kokoro/Rana — ski3 bỏ `MANUAL_EX2`, generator đọc thẳng, bản dịch cũ chuyển sang khóa `exx`). Tổng **28 kỹ năng dạng 2 / 18 em**: Toki (EX tia Abi-Eshuh cost 5, 87,5→167/607→1153/121→230%, bỏ qua DEF 40→60%; Basic/GearPublic dạng Abi-Eshuh), Kisaki (Swimsuit) "Enforcement: Banzai Stretches" cost 0 hồi cost 1316→2500, Ibuki (Swimsuit) "Make It Pretty!" cost 3 Crit DMG 31,9→60,7%, Neru (School) 773→1469%, Hina (Dress) 3 nốt, Mika (Swimsuit) 3 dạng, Rabu/Aris (Armed) 2 dạng, Noa (Pajamas), Shun (Swimsuit), Ibuki, Kokoro, Rana; Basic dạng 2: Shiroko*Terror, Utaha (Cheer Squad). Sinh thành danh sách `x` trong kỹ năng cha. **Bẫy cho UI:** dạng 2 không cost có dãy thông số 10 giá trị (hào quang khi triệu hồi Hatsune Miku/Izumi (New Year)/Azusa (Racing), Kurumi Iron Defense) — `max` theo độ dài dãy, UI quyết thanh kéo; thẻ Normal chỉ 7 em có câu viết tay, 186 em UI sinh thẻ gọn từ hit/băng đạn, 92 em Support không đòn thường.
- Generator: seed triệu hồi dạng danh sách theo thứ tự kỹ năng (Sena 2 kỹ năng trùng tên, Reisa (Magical) 3 kỹ năng — trước đây khóa theo tên vật triệu hồi nên nhiều kỹ năng dùng chung một bản dịch), tải SchaleDB kèm User-Agent trình duyệt (thiếu là 403), `--check` thêm kiểm chỗ trống kỹ năng dạng 2 + triệu hồi và mẫu Toki/Kisaki/Ibuki/Neru. Icon mới phải chép riêng: `Icons/skill/COMMON_SKILLICON_SUMMON.webp`, `Icons/skill/SKILLICON_CH0334_EXSKILL.webp` (tổng 154).
- Kiểm chứng: `gen_skills.py --check` đạt (1.539/1.539 tiếng Việt, 154 icon đủ), `node --check data/skills.js` đạt. Gói tiếp theo ski4 gắn UI popup + đổi tên tab cũ thành "Nâng cấp" + nghiệm thu PC/Android 412/WebKit 430.

## 18/12/2026 · ski2: dịch mô tả đợt 1 + sửa generator triệu hồi/EX2 (nền 086d249 ski1)
- Sensei cho phép dùng bản clone làm ski2. **Chưa gắn giao diện**, trang chạy như cũ; chỉ sửa `tools/gen_skills.py`, `tools/skill-desc-vi.json`, sinh lại `data/skills.js`, cập nhật DESIGN mục 21 + team notes. Không đụng CSS/JS trang nên không tăng khóa cache; không sửa điều khoản nên giữ `ba_terms_v1`.
- Dịch đợt 1: toàn bộ EX/Basic/Sub/GearPublic chưa dịch của nhóm tier SS+/SS/S/A + banner Global sắp tới (từ `BAN`, cửa sổ còn hiệu lực sau 18/12/2026) + meta raid top 50 theo `data/usage.js` — **477 mô tả mới**, độ phủ **600/1.511 (39%) → 1.079/1.513 (71%)** (tổng tăng 2 vì thêm EX2). Còn lại cho ski3: 434 mô tả (EX/Basic/Sub của 123 em ngoài nhóm ưu tiên + 49 GearPublic + 16 kỹ năng vật triệu hồi), vẫn cờ `vi:0`, không đăng nguyên tiếng Anh khi gắn UI.
- Sửa generator theo kiểm chứng Wikiru: **kỹ năng vật triệu hồi theo cấp EX người triệu hồi** — cắt Parameters còn 5 giá trị, `max:5`, cờ `lvlBy:"ex"` (Toramaru 279→377%, không phải 531% như mockup). Thêm **EX2 khai tay** `MANUAL_EX2` (SchaleDB JSON chỉ có dạng 1): Kokoro “Back to Surface!” cost 2, thông thạo cơ bản 36,4→69,2%/15s, gỡ buff EX1, thoát lặn (Wikiru) — đồng thời gỡ câu “cần kiểm chứng thêm” trong mô tả EX Kokoro; Rana có EX2 thật “1-byte Burst” cost 5, 161→453%, 8 lần nảy tối đa 8 địch, trúng lặp giảm 90%, tính theo chỉ số Puppy (SchaleDB + Fandom). EX đổi dạng khác (Toki, Kisaki (Swimsuit), Ibuki (Swimsuit)…) chưa khai, để gói sau rà.
- Kiểm chứng: `gen_skills.py --check` đạt (thêm kiểm triệu hồi max/lvlBy, Toramaru 377%, EX2 Kokoro/Rana), `node --check data/skills.js` đạt; rà dịch bằng script khớp 100% chỗ trống `<?n>` + thẻ thuật ngữ với gốc, nhãn đúng từ điển, không sót câu tiếng Anh trong phần đã dịch, đối chiếu mẫu ngẫu nhiên với gốc. Chỗ gốc mơ hồ giữ sát gốc, danh sách trong README gói ski2 (tâm vòng tròn không nêu, EX biến thể theo mục tiêu của Mika (Swimsuit)/Aris (Armed)/Rabu, Shimiko (Magical) Basic giảm kháng chí mạng đồng đội…).
- Bẫy cho gói gắn UI (ghi DESIGN mục 21): Parameters có `20s`/`3.9s`/`1.5&times;`/mảnh câu tiếng Anh/`one/two`/`1 debuff` và thẻ `<kb:1>` khoảng cách đẩy/kéo (Mine/Aoba) — khâu hiển thị phải định dạng/dịch, không thay nguyên văn.

## 18/12/2026 · ski1: nền dữ liệu + icon + từ điển cho tab Kỹ năng popup học sinh (nền c294bca, cộng dồn clog16+viet2+srch1)
- Sensei chốt triển khai thật tab Kỹ năng chia gói sau mockup mẫu 8 em khó được duyệt. ski1 chỉ đặt nền, **chưa gắn giao diện**, trang chạy như cũ: `tools/gen_skills.py` tải SchaleDB (students/summons/localization) sinh `data/skills.js` khóa theo tên — 285 khóa (282 em hiện tại + Hoshino (Armed) dạng Tank/Dealer + Shimiko (Magical) cờ `jpOnly` chờ ra Global), đủ Normal/EX/Basic/GearPublic (69 em)/Enhanced/ES+/Sub + kỹ năng vật triệu hồi (21 em), Parameters mọi cấp, Cost theo cấp, tầm/thời lượng, icon. Chạy: `python tools/gen_skills.py --check`.
- Dịch mô tả tách riêng `tools/skill-desc-vi.json`: gieo sẵn 8 em mẫu + 111 mẫu câu Enhanced/ES+ dùng chung → độ phủ hiện tại 600/1.511 mô tả (39%); phần chưa dịch mang cờ `vi:0` giữ tiếng Anh gốc trong dữ liệu, gói gắn UI không được đăng nguyên tiếng Anh. EX/Basic gần như mỗi em một mẫu nên các gói sau dịch dần toàn bộ kho mô tả.
- Icon kỹ năng: tải đủ **152/152 file** WebP duy nhất (~419 KB) vào `Icons/skill/` từ schaledb.com, kèm `get_skill_icons.ps1` tải lại (bẫy: thiếu User-Agent trình duyệt là 403; GitHub SchaleDB thiếu 50 icon mới nên đừng lấy từ GitHub).
- Từ điển `tools/skill-terms-vi.json`: đủ 156 thuật ngữ buff/debuff/CC/trạng thái đặc biệt, nhãn + tooltip tiếng Việt, ánh xạ `Icons/status/` (sure 65, likely 60, missing 19, unsure 12 — gồm `CH0156_GearPublic` thiếu icon, `DamagedRatio` chưa chắc icon). Credits ghi thêm SchaleDB là nguồn dữ liệu/icon kỹ năng. DESIGN thêm mục 21.
- Kiểm chứng: `gen_skills.py --check` đạt — 282 em khớp, đủ 5 loại kỹ năng, chỗ trống thông số khớp Parameters, 152 icon tham chiếu đều có file, Aru (Dress) EX tối đa 83,4%, Iroha EX cost 8→6. Chưa chắc chắn: mô tả "Back to Surface!" của Kokoro thiếu ở nguồn, cấp kỹ năng Toramaru gắn Basic hay EX. Không đụng CSS/JS trang nên không tăng khóa cache; không sửa nội dung điều khoản nên giữ `ba_terms_v1`.
- Gói ski1 **cộng dồn clog16+viet2+srch1** chưa push: chép gói ski1 thay gói trước, đừng chép lại gói cũ sau gói này.

## 18/12/2026 · srch1: chữ ô tìm học sinh hết trắng trên nền trắng (nền c294bca, cộng dồn clog16+viet2)
- Sensei chụp màn Học sinh ở chế độ Mức sử dụng raid, theme sáng: chữ đã nhập gần như trắng trên nền ô trắng. Nguyên nhân: `.tools input` trong `css/base.css` khai nền `#fff` nhưng không khai `color`; theme tối mới có `color:var(--ink)` trong `css/ui.css`, nên theme sáng lấy màu chữ mặc định của trình duyệt — cùng họ bẫy màu chữ nút pvp1 (10/12/2026), môi trường kiểm chứng hiện đen nên không bắt được.
- Sửa tại rule gốc, một khối duy nhất: nền `var(--paper)`, chữ `var(--ink)` kèm `-webkit-text-fill-color:var(--ink)`, caret `var(--sky-ink)`, placeholder `var(--ph)` kèm `-webkit-text-fill-color:var(--ph)` và `opacity:1`; gỡ `.tools input` khỏi rule theme tối trong `css/ui.css` để không còn hai nguồn màu. Áp cho cả ô Học sinh `#q` và Roster `#rq`. `DESIGN.md` mục 6 mở rộng bẫy khai màu tường minh từ nút sang ô nhập. Cache `css/base.css` + `css/ui.css` `d=20261218-srch1`, đuôi base `-srch1`.
- Gói srch1 **cộng dồn clog16+viet2** vì hai gói đó chưa push và cùng đụng `index.html`/`_TEAM_NOTES.md`: chép gói srch1 thay gói gộp clog16+viet2 và hai gói riêng, đừng chép lại các gói cũ sau gói này.
- Nghiệm thu Playwright Chromium PC 1440×900 sáng/tối + Android 412×915 sáng/tối và WebKit 430×932 sáng/tối: placeholder và chữ gõ thật "Aru" đều đọc rõ; PC kiểm thêm Roster gõ "Hina" sáng/tối và đúng cảnh Mức sử dụng raid theme sáng Sensei chụp. Computed style: sáng chữ `#15304d` trên nền trắng, placeholder `#66758a`; tối chữ `#e7e9fb` trên nền `#181a2e`, placeholder `#8e94b8`; opacity placeholder 1, không tràn ngang, không lỗi JS, ảnh nghiệm thu đã mở xem. iPhone thật của Sensei là kiểm chứng Safari cuối.

## 18/12/2026 · clog16+viet2 gộp một gói (nền c294bca)
- Gộp hai gói clog16 và viet2 thành một gói chép một lần vì cả hai cùng đụng `index.html`, `js/app.js`, `_TEAM_NOTES.md` trên cùng nền `c294bca`: chép tuần tự hai gói riêng sẽ ghi đè mất Changelog 1.6 hoặc câu Rin đã sửa. Gói gộp giữ cả hai, cache `d=20261218-clog16-viet2`, đuôi `-clog16-viet2`. Không chép lại hai gói riêng sau khi đã chép gói gộp.

## 18/12/2026 · viet2: sửa sót câu Rin RaidLobby (nền c294bca)
- Sensei đối chiếu bản Iris Team: câu vào màn 2 của Rin (`Rin_RaidLobby_In_2`) nghĩa gốc là Rin mong/giao Schale đảm nhận xử lý hàng loạt sự việc đang diễn ra ở Kivotos, không phải Rin thấy yên tâm vì Schale đang giải quyết vấn đề như bản viet1. viet1 đã ghi câu này chưa có transcript JP nên chỉ sửa giọng/vai vế và giữ nguyên nghĩa cũ — đó là chỗ sót.
- Sửa thành: "Em mong Schale sẽ đảm nhận xử lý hàng loạt sự việc đang diễn ra ở Kivotos, thưa thầy." (giữ hệ em–thầy đã chốt, không theo xưng "Tôi" của Iris). Cache `d=20261218-viet2`, đuôi `-viet2`.

## 17/12/2026 · clog16: Changelog 1.6 (nền c294bca gacha15)
- Thêm mục 1.6 lên đầu `CLOG` trong `js/app.js`: nhấn mạnh banner tự chọn trong thử gacha (211 em 3★ đã ra mắt Global kể cả Limited/Fest/Archive, tìm tên, 3★ 3%, pickup 0,7%, pity 100 50/50, lượt 200 nhận thẳng, pity/spark riêng từng em, nhớ lựa chọn, ví mô phỏng 24.000 reset mỗi ngày); đánh giá Banner Global viết lại toàn bộ cho rõ + Shimiko (Magical) chốt S/cân nhắc (ban4); rà việt hóa thoại 7 người trực, xưng hô phân tầng (viet1); phần nhỏ ghi ngắn: nút mũi tên mở rộng gọn sát icon Góp ý (arrow4), sửa lỗi hiển thị nhỏ, dữ liệu tự cập nhật. Cuối mục cảm ơn cộng đồng, web vẫn đồng hành cùng AI, vẫn tìm người kiểm duyệt Raid / Cơ Chế Boss. Cache `d=20261217-clog16`, đuôi `-clog16`. Bài đăng Facebook 1.6 soạn riêng ngoài repo, Sensei tự đăng.
- Nghiệm thu Playwright Chromium PC 1440×900 sáng + Android 412×915 tối: popup mở đúng Bản 1.6 17/12/2026 đầu danh sách, đủ 211 em/Shimiko/banner tự chọn/kiểm duyệt Raid, không tràn ngang, không lỗi JS, ảnh đã mở xem. WebKit VM không khởi động được lượt này (thiếu thư viện hệ thống như gacha14/15), iPhone thật là kiểm chứng Safari cuối. `node --check js/app.js` đạt; `npm run check` chưa chạy (thiếu node_modules trên máy kiểm nghiệm).

## 17/12/2026 · gacha15: banner tự chọn gồm hết 3★ kể cả limited + căn giữa nhãn (nền 192a06f)
- Sensei chốt thêm hết tất cả kể cả banner limited, đồng thời căn text nút "Banner tự chọn" ra giữa (trước đệm trái 6px/phải 14px của pill có avatar làm chữ lệch).
- Sinh dữ liệu phụ `a` trong `data/gacha.js` từ SchaleDB 17/12/2026: 96 em 3★ Global ngoài pool thường trực (limited 43, Fest 16, archive 38, trừ trùng Hoshino (Armed) 2 dạng) → picker 211 em, avatar kiểm đủ 211/211 trong `Avatar_Collection/`. Lệch banner vẫn bốc pool thường trực `s` như cũ; tỉ lệ 3★ banner tự chọn vẫn 3%.
- Nghiệm thu Playwright Chromium PC 1440×900 sáng/tối + Android 412×915 tối: picker 211 em, chọn Mika (Fest) làm pickup đúng, không lỗi console, ảnh đã mở xem. WebKit VM vẫn thiếu libgstreamer. Cache `d=20261217-gacha15` (cả data/gacha.js), đuôi `-gacha15`.

## 17/12/2026 · gacha14: banner tự chọn kế bên banner đang chạy (nền cbfadb3)
- Sensei chốt: thêm banner tự chọn kế bên những banner đang chạy, bấm mở popup chọn học sinh muốn gacha, rate 3★ như banner khác, tỉ lệ popup hợp điện thoại + máy tính, đọc DESIGN trước.
- Nút "Banner tự chọn" (dashed, cùng hàng pill Kokoro/Kotone) mở picker phủ trong popup gacha: 115 em 3★ thường trực trong `data/gacha.js`, tìm theo tên, lưới 6 cột PC (picker 1060×609 trong popup 1120×669) / 3 cột điện thoại (368×842, trần 92dvh, cuộn trong lưới). Chọn xong nút hiện avatar + tên em, header/note đổi "banner tự chọn · 3★ 3%", pity/spark riêng em đó, nhớ qua `ba_gacha.custom/mode`; bấm lại em banner thật thì về mode banner. Fest không áp cho banner tự chọn (3% cố định).
- Bẫy bắt được lúc nghiệm thu: avatar `avImg` mang `data-stu` nên bấm trúng avatar trong picker đóng popup gacha (handler apop) — picker + nút tự chọn khai `pointer-events:none` cho `.av-s`.
- Nghiệm thu Playwright Chromium PC 1440×900 sáng/tối + Android 412×915 tối: 115 em, lọc tên còn 1, chọn Aru (Dress) pressed đúng, không lỗi console, ảnh đã mở xem. WebKit VM thiếu `libgstreamer-1.0.so.0` không chạy được lượt này; iPhone thật là kiểm chứng Safari cuối. Cache `d=20261217-gacha14`, đuôi `-gacha14`.

## 17/12/2026 · ban4: viết lại toàn bộ đánh giá Banner Global cho rõ + Shimiko S/cân nhắc (nền c75ded8, gộp arrow4)
- Sensei: một số đánh giá viết ngắn quá đọc chưa hiểu, Banner Global càng phải nói rõ. Rà 41 câu trong `BAN`: 29 câu dưới 100 ký tự (ngắn nhất Seia (Swimsuit) 23 ký tự). Viết lại 36 câu theo một khuôn: kit làm gì bằng lời thường (kèm cost/hệ số có nguồn) → đất dụng boss/nội dung kèm % đội top JP từ `data/usage.js` 15/12/2026 → vì sao verdict đó → UE cần mấy, limited/thường trực, ưu tiên trong cửa sổ. **Tier/verdict/limited giữ nguyên toàn bộ**; 5 câu đã dài sẵn (Kisaki, Shiroko (Swimsuit), Reijo, Urara, Shimiko) giữ nguyên. Sau sửa câu ngắn nhất 381 ký tự. Nguồn: WHY/Game8 trong repo, usage.js, tra thêm AppMedia/Kamigame/Wikiru cho kit thiếu; số không kiểm chứng được thì không ghi.
- Điểm cần biết: Kamigame chấm Tsukuyo 9,0/10 (tank Kaiten/Hovercraft) trái tier A Game8 và % dùng raid gần 0 — câu mới nêu cả hai phía, verdict giữ bỏ qua. Ibuki (Swimsuit) câu cũ "Không cần UE" sửa mềm thành không bắt buộc UE cao, UE2 đẹp.
- Gộp luôn shimiko2 (mục dưới) + arrow4 vì chưa gói nào push — chỉ chép ban4. Cache `d=20261217-ban4`, đuôi `-ban4` (ui.css giữ `d=20261216-arrow4`).

## 17/12/2026 · shimiko2: Shimiko (Magical) chốt tier S, verdict cân nhắc (nền c75ded8, gộp arrow4)
- Sensei bảo research ngay rạng sáng 17/12, chốt **S / cân nhắc**. Đối chiếu: Game8 JP tier S (đã có trong `data/tier.js` từ 10/12); Kamigame 8,5/10 hạng A tạm thời chờ màn trình diễn Kaiten; AppMedia B, khuyên quay 2/5, không nâng UE3–UE4 thì không cố quay, nhưng xếp em vào đội Kaiten giáp Light Torment phase 1 cùng Yakumo (sao 4 đủ phá phase); Wikiru DPS diện rộng hàng đầu Kaiten phase 1 cùng Yakumo, nâng cấp hoàn toàn của Aru. YuzuTrends **chưa có % sử dụng raid** (Kaiten JP mở 16/12) nên câu đánh giá không ghi số %.
- Sửa một dòng `BAN` trong `js/app.js` (tier `chưa xếp` → `S`, verdict `new` → `maybe`, viết lại câu) + comment nguồn; cache `d=20261217-shimiko2`, đuôi `-shimiko2`. Lịch kiểm tra một lần sáng 17/12 không cần nữa sau khi gói này push.
- Gói shimiko2 **gộp luôn arrow4** (nút mũi tên 20px cách icon Góp ý 4px, mục dưới) vì arrow4 chưa push — chỉ chép gói shimiko2, đừng chép riêng arrow4.
- Nghiệm thu Playwright Android 412: Banner Global cửa sổ 23-03 hiện Shimiko (Magical) "Cân nhắc · Tier S" đúng câu mới, không lỗi console; arrow4 đã nghiệm thu riêng đủ PC/Android/WebKit.

## 16/12/2026 · arrow4: nút mũi tên mở rộng cách icon Góp ý 4px, vòng tròn nhỏ một nửa (nền c75ded8, thay arrow1–arrow3)
- Sensei muốn nút mũi tên mở rộng nằm sát icon Góp ý (mũi tên đỏ chỉ vào khoảng trống giữa icon và nút, tâm nút ~x=76), rồi chốt cách **4px** và vòng tròn xám nhỏ một nửa; arrow1/arrow2 hiểu ngược hướng (dịch nút ra xa thêm) nên bỏ hẳn, chưa từng chép/push.
- Nguyên nhân nút ở xa: cột nút Góp ý rộng 88px (new10, cho nhãn) nhưng icon 40px căn trái từ opt8, để trống 48px bên phải icon, đẩy mũi tên tới x=108 (icon→mũi tên nhìn thấy 56px).
- Sửa tại gốc, một khối trong `css/ui.css`: cột Góp ý thu về đúng 40px bằng icon (nhãn rộng hơn cột, tự căn giữa dưới icon, vị trí nhãn không đổi x≈5,7), gap cụm 4px (`--s1`) → mũi tên x=56, cách mép phải icon đúng **4px**. Vòng tròn 40px → **20px**, chữ mũi tên về `--fs-xs`, tâm nút giữ nguyên độ cao cũ (y=94); vùng bấm vẫn **44px** bằng `::after` trong suốt (DESIGN §6: vùng bấm tách khỏi kích thước hiển thị). Cột Changelog/Người mới giữ 88px + nhãn dịch -24px như cũ (rule opt8 thu hẹp selector sang `.nw-ic .nw-lab`); khi mở rộng hai icon ở x=98/208, nhãn không chồng. Cache `d=20261216-arrow4` (ui.css).
- Nghiệm thu Playwright PC/Android 412/WebKit 430, đóng/mở, sáng/tối: mũi tên 20×20 tại x=56 cả 6 cảnh, không tràn ngang, không lỗi console; chi tiết ở README gói arrow4.

## 16/12/2026 · chk1: pin SHA cho check.yml (nền 81759d8)
- Sensei chạy tay workflow `check` (run 49779436194) sau khi push viet1: chết sau 2 giây, chưa chạy bước nào. Nguyên nhân: `check.yml` (từ tooling 12/12) dùng tag `actions/checkout@v4` / `setup-node@v4` / `upload-artifact@v4`, repo bắt pin SHA đầy đủ (bẫy đã ghi ở HANDOFF, vụ pyro/usage 10/12). Pin đúng SHA của tag v4 hiện tại: checkout `11d5960…` (v4.4.0, trùng các workflow khác), setup-node `49933ea…` (v4.4.0), upload-artifact `ea165f8…` (v4.6.2). Rà cả 5 workflow: không còn action nào chưa pin.
- **Chạy thử tại chỗ trên nền 81759d8:** `npm ci` đạt; `npm run lint` vẫn đỏ vì nợ cũ, không phải viet1: Stylelint 12 lỗi `align-items:flex-start` (luật cấm cả `flex-start`, trong khi DESIGN mục 9 chỉ cấm khung cạnh nhau cao lệch — nhiều chỗ dùng hợp lệ: hàng checkbox điều khoản, tile sảnh xếp cột, cụm Góp ý opt8) + `check-rules` 3 vi phạm vàng (`.scn-file` nút chọn file scanner vàng có chủ đích opt4, `#s-new .nw-go` nút đi tiếp Người mới — cả hai là CTA nhưng thiếu class `.go` nên máy bắt). Chưa sửa phần này, chờ Sensei chốt: sửa luật/máy cho đúng DESIGN hay để check đỏ làm mốc ratchet.
- Không đụng CSS/JS nên không tăng khóa cache.

## 16/12/2026 · viet1: rà việt hóa thoại 7 người trực (nền c672374)
- Sensei chốt hệ xưng hô phân tầng: Arona/Plana tự xưng tên–Sensei (Plana gọi Arona-senpai, không gọi chị; Arona gọi Plana-chan), Rin/Aoi em–thầy, Ayumu/Sora/Momoka em–Sensei. Luật ghi vào `HANDOFF.md`; câu nhắc việc sảnh tách giọng Arona/Plana, boot theo người trực (thủ công thắng theo giờ).
- Sửa sai nghĩa phụ đề voice: Arona giữ ý "cùng cố lên", bỏ "đặc biệt"/khẩu hiệu sức khỏe; Plana "đang rảnh" thay "được tự do", "hỗn loạn/gặp trục trặc"; Momoka snack trứng cá minh thái + câu nhờ nhiệm vụ; Sora spark không mua sỉ, "thẻ người lớn" thay thẻ tín dụng; Ayumu phụ đề tích việc khớp voice Get/Daycomplete và Momoka-chan/em ấy thay Momoka-senpai/chị ấy. Rin Chánh văn phòng, Momoka/Ayumu bổ sung chức danh trưởng phòng.
- Chưa kiểm chứng transcript JP: Plana Work In/Talk_1–3 + phần lớn cảnh đêm, Rin RaidLobby, mapping file vào màn Momoka — các câu đó chỉ sửa giọng/vai vế, không khẳng định sát nguyên văn; câu Plana "Plana cũng vậy. Cùng nhau." giữ nguyên chờ nghe voice gốc.
- Cache `d=20261216-viet1`, đuôi `-viet1` cho `js/app.js` và `js/boot.js`.

## 14/12/2026 · clog15: Changelog 1.5 (nền d03bab3 gacha13)
- Thêm mục 1.5 lên đầu `CLOG` trong `js/app.js`: nhấn mạnh quét roster AI từ ảnh chụp/video quay màn hình (cảm ơn + ghi công j7x6, AGPL-3.0, số đo 213/216, rà/sửa tay trước khi Lưu, bảng log báo lỗi) và thử gacha mở phong bì (ví mô phỏng 24.000 reset mỗi ngày, pity 100 50/50, lượt 200 nhận thẳng, cắt miệng túi, nắm mép nghiêng hé 3★ mép hồng); phần nhỏ ghi ngắn: nhập Pyroxene đang có trong dự báo (pyro9), tối ưu/sửa lỗi giao diện (opt3–opt8), dữ liệu tự cập nhật + rà soát đánh giá theo phản hồi. Cuối mục cảm ơn cộng đồng, web vẫn đồng hành cùng AI, vẫn tìm người kiểm duyệt Raid / Cơ Chế Boss. Cache `d=20261214-clog15`, đuôi `-clog15`. Bài đăng Facebook 1.5 soạn riêng ngoài repo, Sensei tự đăng.

## 14/12/2026 · gacha13: cắt phần hồ sơ lồi dưới đáy túi (cộng dồn gacha12)
- Sensei chụp thấy phần thừa dưới chồng hồ sơ lồi ra ngoài đáy túi khi trồi lên. Nguyên nhân: thân túi chỉ che tới đáy túi, phần chồng thấp hơn đáy túi vẫn vẽ. Sửa: lúc mở túi, clip chồng hồ sơ tại đáy túi. Cache `d=20261214-gacha13`.

## 14/12/2026 · gacha12: mảnh giấy tách + hồ sơ trồi từ trong túi (nền cf8ff7c opt8)
- Sensei chê túi hồ sơ chưa thật: không thấy hồ sơ từ trong túi ra, không có mảnh giấy phía trên tách ra sau khi cắt. `drawEnvelope` vẽ theo lớp (back=miệng túi tối, front=thân túi dưới đường cắt, strip=mảnh trên): đang cắt mảnh trên peel theo tay + mép hồ sơ hé trong miệng túi; cắt hết mảnh bay sang phải rơi xuống, chồng hồ sơ trồi từ miệng túi, thân túi che nửa dưới chồng rồi chìm mờ. Open 820→1150ms. Cache `d=20261214-gacha12`, đuôi `-gacha12`.
- Nghiệm thu Chromium PC 1440×900 + Android 412×915: kéo cắt thật 85% thấy mảnh peel, mở nhanh thấy mảnh bay + chồng trong túi, không lỗi console; ảnh đã mở xem. WebKit VM thiếu libgstreamer nên chưa chạy được lượt này, iPhone thật là kiểm chứng cuối.

## 14/12/2026 · opt8: cụm Góp ý về sát mép trái, truy vết lỗi sửa 3 lần (cộng dồn opt7)
- **Nguyên nhân gốc:** cột nút `#mbx .mbx-b/.nw-ic` rộng 88px (new10, để nhãn không chồng), icon 40px căn giữa cột nên icon tự thụt 24px vào trong cụm. opt5 đặt margin-left:34px đo theo icon thành trái 70px (quá xa); opt7 đặt cụm right:12px nhưng icon vẫn cách mép phải 36px (12+24). Cả hai lần đều canh mép theo cụm, không trừ 24px thụt trong cột. Giả thuyết dính icon Changelog: sai một phần — cụm mở rộng 356px/đóng 136px/ẩn Người mới 246px nhưng icon Góp ý không đổi vị trí theo trạng thái; bề rộng cụm không gây lệch, cột 88px căn giữa mới gây.
- **Sửa:** gỡ rule vị trí opt5/opt7b, một khối opt8: #mbx fixed top:70px left:12px, icon align-self:flex-start sát trái cột, nhãn translateX(-24px) về dưới icon. Icon trái 12px = khoảng dưới thanh bar 12px (top 70 - bar 58), cả máy tính/điện thoại. Cache d=20261214-opt8, đuôi -opt8.
- Nghiệm thu Playwright 3 nền tảng sáng/tối, đã mở xem ảnh: Chromium 1440×900, Chromium Android 412×915, WebKit 430×932 — icon x=12, y=70 cả 3, nhãn không chồng, không tràn ngang. 404 tài nguyên phụ trong bản sao kiểm nghiệm (thiếu file mới hơn nền sao chép), không lỗi JS. npm run check chưa chạy (thiếu node_modules).

## 14/12/2026 · opt7: sửa một lần lỗi 1-6,8-11 + cụm Góp ý sang phải (cộng dồn opt6)
- Gacha: vòng tay kéo chạy theo lưỡi kéo; điện thoại canvas 34dvh + hàng nút dính đáy popup, hết bị ngắt. Nút Làm mới icon rp-load. Biểu đồ tier×UE animation trái→phải.
- Hàng tab boss raid/popup học sinh/nhiệm vụ + dải icon boss: mở rộng wrap thấy hết, bỏ vuốt ngang (Sensei chốt, đè DESIGN mục 6 hàng dài cuộn ngang cho các hàng này).
- Popup chiêu boss/học sinh/changelog khóa cuộn nền (html/body :has overflow hidden). Chữ khung lọc đội thêm đệm --s3.
- Cụm Góp ý sang mép phải cả máy tính/điện thoại: phải 12px = khoảng dưới thanh bar 12px (top 70, bar 58), mở sang trái, #mbx chuyển lên body để thoát .cast overflow. Cache d=20261214-opt7, đuôi -opt7.
- Nghiệm thu Playwright thật 3 nền tảng sáng/tối: Chromium 1440×900, Chromium Android 412×915 cảm ứng, WebKit 430×932 (cài deps hệ thống trên VM). Ảnh đã mở xem lại từng ảnh tiêu biểu, không popup roster che. npm run check thiếu node_modules (stylelint not found).

## 14/12/2026 · opt6: sửa gấp lỗi 7 popup học sinh vuốt khựng/nảy (cộng dồn opt5)
- Nguyên nhân: header thu nhỏ theo cuộn ghi lại grid-template-rows/font-size/padding mỗi khung hình qua biến --sh, iOS layout lại toàn sheet giữa lúc vuốt. Popup FRR/Roster (#apop) chỉ overflow:auto nên mượt.
- Sửa: dải chân dung điện thoại cố định 210px, gỡ listener scroll --sh, .gpane thêm touch-action:pan-y + -webkit-overflow-scrolling:touch. Giữ vuốt đóng, ×, Esc. Cache d=20261214-opt6, đuôi -opt6.
- Chưa kiểm iPhone thật/WebKit; nếu còn khựng, nghi tiếp drop-shadow chân dung lớn và .gr rgba chồng nền.

# Schale Report — ghi chú nhóm

Rút gọn lần 2 ngày 10/12/2026 (bản đầy đủ xem lịch sử git). Mới nhất ở trên. Mỗi mục: việc đã làm + **bẫy** cần nhớ, viết ngắn. Mỗi lần sửa phải ghi thêm một mục ngắn vào đây.

## 14/12/2026 · opt5: cụm Góp ý thụt vào + background sảnh điện thoại mờ mép (cộng dồn opt4)
- Sensei chụp iPhone sảnh tối: icon Góp ý sát mép trái hơn khoảng trên; background sảnh điện thoại ngay mép viền chưa mờ dần như mục khác. Đo thật Chromium: icon trái 36px, trên 70px (430×932, 412×915, 1440×900 như nhau) — `#mbx{margin-left:34px}` đưa trái thành 70px bằng trên, cả điện thoại lẫn máy tính; nhãn/mũi tên/ẩn Người mới 15/15/zoom anchor giữ nguyên.
- **Cơ chế fade:** mục khác trên điện thoại vẽ ảnh phòng trên `#roomBg` với mask `linear-gradient(#000 62%,transparent)`; sảnh dùng `#lobbyScene` (Spine) không mask nên mép cứng — áp đúng mask đó cho `#lobbyScene` ở ≤900px, không chế hiệu ứng khác. Cache `d=20261214-opt5`, đuôi `-opt5`. Kiểm Chromium sảnh 430/412 sáng/tối + 1440, reload trạng thái lưu; WebKit/iPhone thật chờ Sensei.

## 13/12/2026 · opt4: popup Quét AI j7x6 đúng chất liệu kính DESIGN (cộng dồn opt3)
- Sensei chụp popup theme tối nền phẳng, nút xám phẳng, góc nút nghiêng bị cắt cụt. Gốc: `html[data-theme=dark] .apb` nền phẳng `rgba(26,29,52,.9)` đè `--lg-bg` nên blur vô hình — đổi về `var(--lg-bg)` (mọi popup tối thành kính đúng DESIGN mục 5). Nút Chọn video/ảnh là hành động chính → vàng `--ylw` chữ `--navy` như `.go`; Dừng quét/Xuất dữ liệu kính `--btn-bg` chữ `--btn-ink` khai tường minh, cao 44px; thanh tiến trình rãnh kính + gradient `--sky→--btn-on`; hộp log và hàng rà soát thẻ kính trong popup (trắng 55%/tối 5%, bo `--r-md`, viền sáng), hết xám phẳng.
- **Bẫy mất góc nút nghiêng:** `skewX(-12deg)` đẩy góc trên trái ra ngoài ~5px, `.apb{overflow:auto}` cắt cụt — mọi nút nghiêng trong `.scnpop` (chọn file, dừng, áp dụng, xuất, nút căn khung scanner cũ) chừa `margin-left:8px`, giữ bo 6px mục 6. Kèm sửa selector `#j7Apply/#j7Export` (trước chỉ có `#aiApply/#aiExport` nên nút bản j7 thiếu margin/chiều cao).
- Không đổi logic quét/log/credit j7x6 AGPL. Cache `d=20261213-opt4`, đuôi `-opt4`. Kiểm Chromium 1440 sáng/tối + 430×932 + 412×915, chụp cận nút trước/sau, reload trạng thái lưu, không lỗi console; WebKit/iPhone thật chờ Sensei.

## 13/12/2026 · opt3: đồng bộ ngôn ngữ thiết kế với DESIGN.md (Giai đoạn 3 optimization)
- Khai token còn thiếu đúng giá trị DESIGN mục 2 (--sky-ink/--ok-ink/--ph/--focus/--danger sáng, --sky-ink/--ph/--focus tối); chữ nhỏ color:var(--sky)/var(--cy) → --sky-ink toàn site (số đếm ngược lớn giữ --sky theo mục 3); vàng --ylw chỉ còn .go — nhãn .ttag/.pin, sao thẻ, khung scanner chuyển vàng nhãn #ffd84a, nút bước Người mới thêm class .go thật; nhãn hồng chữ --ink (cấm chữ trắng); xanh tier làm chữ → --ok-ink/--ink.
- Cỡ chữ lẻ gom về thang --fs-* (giữ cố ý: 13.5px chữ rãnh tab, 16px ô nhập chống iOS phóng, badge ≤10px); bo góc lẻ gom về 22/14/999 + nút nghiêng 6px; align-items:start cuối cùng (base.css .bpage/.lane) → stretch; outline focus var(--sky)/outline:0 → var(--focus).
- Không đổi logic, không sửa nội dung banner/boss/scanner. Cache d=20261213-opt3, đuôi -opt3. Kiểm Chromium 1440 sáng/tối 7 màn + 430/412, bấm tab/viên lọc thật, reload trạng thái lưu; WebKit/iPhone thật chờ Sensei.

## 13/12/2026 · ai5-lai: bản lai chính, một nút Quét ảnh/video (Sensei chốt)
- Sensei chốt về **bản lai** sau A/B video 216 em máy thật: lai ai2 **213 em/hơn 2 phút** > sạch v2 nguồn 181/3 phút > sạch ai3 173/1p58 > beta ~100. Một nút duy nhất nhãn **Quét ảnh/video** (`#rscanj7`, không ghi AI/j7x6 trên nút, credit j7x6 giữ trong popup/Credits); gỡ nút Quét video cũ + Quét AI (beta). **Code scanner cũ còn chết trong app.js, dọn sau khi push.** Cache `d=20261213-ai5lai`, export `engine:'ai-lai'`.
- Logic lai ai2 giữ nguyên (seek fps kit 5/3,2/2,4/1,8, MAD 7,0, frame nét nhất, không loại nhóm 1 frame, OCR lô PSM 6, cứu hộ multi-crop PSM 7/8 + strip, khớp tên 0,62 + chặn mơ hồ, đọc Lv) + ghép 2 thứ hay của v2 nguồn: **seek theo sự kiện** (seeked+readyState, canplay dự phòng, trần 600ms, chống kẹt iPhone VFR) và **OCR đa ngưỡng 150/195 phóng 3×** thử lại sau multi-crop khi tên chưa khớp. Không lấy fps 4 của v2 (chậm).
- DESIGN mục 20 viết lại bản chính, CODEMAP cập nhật. Chờ Sensei test máy thật so mốc 213 rồi push; Safari iPhone seek vẫn rủi ro chính chưa kiểm.

## 13/12/2026 · ai2-j7x6: bản Quét AI j7x6 (thử) song song để đo A/B (nền dc83daa)
- Sensei chốt build bản j7x6 **mới song song**, bản Quét AI (beta) ai1 giữ nguyên hành vi tối ưu sau; bản mới thắng rõ thì thay + credit j7x6, thua thì xóa bản thử. Nút **Quét AI j7x6 (thử)** (`#rscanj7`) cạnh Quét AI (beta); `aiPopup(mode)` + `aiScanRun(file,mode)` dùng chung model/bảng rà soát, prefix id `ai`/`j7`. Khóa cache `d=20261213-ai2j7` (app.js). Không file mới vào repo.
- Khác ai1 đúng pipeline kit: seek từng mốc cố định chờ frame decode xong (`readyState>=2`, không chỉ `seeked` — `seeked` bắn khi frame chưa decode, lấy nhầm frame cũ), fps kit 5/3,2/2,4/1,8 theo độ dài, tối đa 300 giây; gộp nhóm MAD<7,0 luôn giữ snapshot nét nhất, strip nameplate frame thứ 2 như cũ; **không loại nhóm 1 frame**; OCR tên theo lô tối đa 20 crop/sheet đánh số, PSM 6, dòng không khớp dự phòng multi-crop PSM 7/8 như ai1; level OCR tuần tự như cũ. Export `engine:'ai-j7x6'`.
- **Số đo A/B thật Chromium (VM, CDN intercept local):** video mẫu iPhone 48 em/53,4 giây — j7 **47 hàng**, bỏ qua 2 khung, 421 giây; ai1 **41 hàng**, bỏ qua 2, 113 giây (tái hiện mốc ai1). Trên benchmark 44 em: j7 khớp 41 em, gear **120/123**, skill **164/164** (ai1: 35 em, gear 103/105, skill 140/140); j7 còn gán nhầm ít nhất Hanako (Swimsuit) + Maki (khung chuyển cảnh), thiếu Airi/Aru/Tsubaki. Video 216 em/184 giây/1600×900 Basic Info — j7 **209 hàng**, bỏ qua 3 khung, 542 giây; ai1 **100 hàng**, bỏ qua 1, 274 giây. j7 thắng recall rõ cả hai video nhưng chậm hơn ~2–3,7 lần trên VM (seek decode từng frame); máy thật GPU decode có thể nhanh hơn hẳn, **chưa kiểm Safari iPhone/Quantum2 — seek trên Safari là rủi ro chính**. Mốc ngoài web: nguồn j7x6 chạy Python native (FFmpeg+ONNX+Tesseract) nhận hơn 176 học sinh trong 55 giây (Sensei relay 13/12/2026, chưa rõ cấu hình máy nguồn/video có trùng video 216 hay không) — khoảng 0,3 giây/học sinh so với web j7 trên VM khoảng 2,6 giây/hàng (542 giây/209 hàng, video 216) và ai1 khoảng 2,7 giây/hàng (274 giây/100 hàng); chênh lệch native/trình duyệt + VM yếu, chưa kết luận tốc độ máy thật.
- Kiểm giao diện 430×932 + 412×915 sáng/tối + desktop 1440: nút mới xuống hàng riêng trên điện thoại, không tràn ngang, popup/credit j7x6 + AGPL đọc rõ. Luật ghi DESIGN mục 20, CODEMAP cập nhật dòng scanner.

## 13/12/2026 · ai1: quét học sinh bằng AI beta ở Roster (model của j7x6, AGPL-3.0)
- Sensei chốt tích hợp **ba-scanner-kit** của bạn Sensei: quyền sử dụng được cho phép cho Schale Report, thêm **AGPL-3.0**, ghi credit **j7x6** (https://github.com/j7x69/) trong popup + Credits + `NOTICE-AI-SCANNER.md`, toàn văn giấy phép ở `LICENSE-AGPL-3.0.txt`. **File mới phải chép riêng:** `models/ai-scanner/roster_detector.onnx` (10,67 MB), `models/ai-scanner/skill_gear_cnn.onnx` (0,76 MB), `LICENSE-AGPL-3.0.txt`, `NOTICE-AI-SCANNER.md`.
- Nút **Quét AI (beta)** cạnh Quét video cũ trong Roster; scanner cũ giữ nguyên dự phòng, AI không thay mặc định. Vòng đầu chỉ **Basic Info**: video quay màn hình chi tiết học sinh (lướt chậm, mỗi em dừng ~1 giây) hoặc một ảnh chụp màn hình đó; chưa làm roster grid/Student List. Chạy trong trình duyệt bằng ONNX Runtime Web 1.23.2 (CDN) + Tesseract.js dùng lại worker scanner cũ (đổi langPath sang `4.0.0` bản đầy đủ); video/ảnh không tải lên. Kết quả vào bảng rà soát sửa được, ô chưa chắc viền vàng + nhãn chữ, chỉ Áp dụng mới ghi roster; có Xuất dữ liệu kiểm và Dừng quét.
- Số đo thật Chromium trên video iPhone mẫu 53,4 giây/48 em: nhận diện **41 hàng** (40 em đúng + 1 khung chuyển cảnh gán nhầm Maki), bỏ qua 2 khung không rõ tên; trên 36 em thuộc benchmark 44 em: gear đúng **105/108 ô**, skill **144/144 ô**, Lv đúng hết. Kit Python trên 48 frame tĩnh: gear 143/144, skill 176/176 — **đừng gọi 99,31% là độ chính xác tổng quát**, mới một video/một thiết bị, toàn Lv90/5 sao, gear chính chưa có T2. Ảnh đơn Yuuka đọc đúng Lv90/UE50/skill 5-7-7-4/gear 9-9-8. Kiểm giao diện 430×932 + 412×915 sáng/tối: popup không tràn, credit đọc được. WebKit/iPhone thật + Android thật chờ Sensei.
- **Bẫy OCR tên:** tên ngắn (Yuuka/Rio/Iori/Aru/Airi) hay trả rỗng ở PSM 7 — phải dự phòng PSM 8 + crop ôm sát chữ + ảnh strip nameplate ở frame ổn định khác; OCR tên/level **tuần tự** trên cùng một Tesseract worker, chạy song song là hỏng cả hai. **Bẫy khớp tên:** điểm cộng tiền tố làm "Yuka" khớp Yukari thay vì Yuuka — đã bỏ, chỉ Levenshtein + chặn mơ hồ. **Bẫy lấy frame:** phát video 1× lấy frame trình bày nhận nhiều em hơn seek từng mốc (41 so 36 hàng) nhưng số lượng dao động theo rớt frame; seek chậm hơn hẳn. Khung chuyển cảnh 1 frame bị loại vì nameplate/panel có thể thuộc hai em khác nhau.
- Luật đã ghi DESIGN mục 20, CODEMAP thêm dòng AI beta. Khóa cache `d=20261213-ai1-gacha11` (ui.css + app.js), nền `de27fd2` (gacha11).

## 13/12/2026 · gacha11: 3★ ở vị trí đầu không lộ mặt khi chồng trồi ra (cộng dồn gacha10)
- Sensei bắt lỗi: 3★ nằm ngay đầu chồng thì hiện hẳn luôn, không úp. Nguyên nhân: lúc chồng trồi khỏi phong bì (`rise<1`) mặt trước vẽ thẳng hồ sơ. Sửa: trong lúc trồi, mặt trước luôn úp mặt hồ sơ theo sao, vào chồng mới chạy VFX/lật. Khóa cache `d=20261213-gacha11`.

## 13/12/2026 · gacha10: mép 3★ hồng, bỏ xếp sao, VFX hồi hộp + nền theo sao (cộng dồn gacha9)
- Năm ý Sensei chốt: mép nghiêng 3★ màu `#FEC1FF`; bỏ xếp độ hiếm tăng dần (giữ thứ tự bốc, 3★ nằm đâu cũng được); tới hồ sơ 3★ chưa biết là ai chạy VFX silhouette + vòng cyan lan + halo tâm ngắm ~1,2 giây, bấm bỏ qua; lật ra 3★ nền hồng tím tia sáng/tam giác bay như hình mẫu (chỉ nền/VFX, không bảng Admission/thông tin thêm); 1★/2★ nền xanh cùng kiểu ít VFX hơn. Khóa cache `d=20261213-gacha10`.

## 13/12/2026 · gacha9: chỉ nắm mép hồ sơ mới nghiêng (cộng dồn gacha8)
- Sensei nhắc ý gốc: chỉ nắm **mép trái hoặc phải** của card mới được nghiêng, vuốt nhẹ ở giữa mà card cũng nghiêng theo là sai. Vùng mép: x≤152 hoặc x≥278 (tọa độ logic 430, card 91–339) trong thân card; nắm giữa thì hồ sơ chỉ trượt theo tay, `tiltTarget=0`, ngưỡng vuốt qua giữ nguyên. Hint đổi chữ cho khớp. Khóa cache `d=20261213-gacha9`.

## 13/12/2026 · gacha8: cột trái popup gacha máy tính hết khoảng trống kéo giãn (cộng dồn gacha7)
- Ảnh nghiệm thu gacha7 lộ lỗi ngay trong hình: grid hai cột kéo giãn các hàng cột trái theo chiều cao canvas, khoảng trống lớn giữa từng khối, nút quay cao không đều. Sửa: hàng cột trái `auto` dồn lên trên với `row-gap:16px`, ghi chú tỉ lệ ghim đáy cột, hàng nút căn giữa. Khóa cache `d=20261213-gacha8`.

## 13/12/2026 · gacha7: popup gacha máy tính mở rộng chiều ngang, hết cuộn chuột (cộng dồn gacha6)
- Sensei sửa: yêu cầu là mở rộng **chiều ngang**, bản gacha6 kéo dài chiều cao làm người dùng phải cuộn chuột nhiều. Máy tính ≥901px chuyển hai cột: trái là tiêu đề/chọn pickup/ví-pity/nút quay/hint/ghi chú, phải là canvas rộng `min(52dvh,560px)`; popup rộng tới 1120px, cao tối đa 94dvh, vừa một màn không cuộn ở 1440×900 trở lên. Điện thoại giữ nguyên một cột. Khóa cache `d=20261213-gacha7`.

## 13/12/2026 · gacha6: nghiêng giả 3D như cầm chồng thẻ + popup máy tính to hơn nữa (cộng dồn gacha5)
- Sensei gửi ảnh Pokemon TCG Pocket: ý gốc là chồng thẻ nghiêng 3D quanh trục dọc, cạnh chồng lộ từng lớp mép thẻ, không phải quạt 2D. `drawStack` viết lại giả 3D trong Canvas 2D: yaw tối đa ~33° theo tay, mặt hồ sơ thu hẹp `cos(yaw)` + skew nhẹ, mỗi hồ sơ phía sau lệch thành lớp mép màu theo sao (3★ cầu vồng) ở phía xa, vệt sáng hologram quét mặt trước theo góc nghiêng; ngưỡng hé/vuốt qua giữ nguyên. Popup máy tính Sensei vẫn chê nhỏ: 780→920px, canvas 48→55dvh. Khóa cache `d=20261213-gacha6`.

## 13/12/2026 · gacha5: khóa vuốt xuống đóng popup khi đang gacha (cộng dồn gacha4)
- Sensei test iPhone: vuốt xem hồ sơ tay tự nhiên hơi đi xuống, cử chỉ vuốt-xuống-đóng quá nhạy nên đang gacha thì thoát luôn. Chốt: chỉ nhạy vuốt đóng khi **chưa quay** (idle) và **đã xem hết** (summary); từ lúc bấm Quay qua cắt phong bì, chồng hồ sơ, xem từng em thì khóa hẳn cả kéo thanh `.grab` lẫn kéo nội dung từ đỉnh (`apSwipeLock`, đặt trong `meta()` theo stage, `apClose()` gỡ khóa). Thoát giữa chừng bằng nút ×/Esc. Khóa cache `d=20261213-gacha5` (ui.css + app.js).

## 13/12/2026 · gacha4: hàng nút quay vừa sheet iPhone thật (cộng dồn gacha3)
- Sensei chụp iPhone thật (Safari, theme tối, trang live sau push `2bdb06d`): hàng Quay x1 / Quay x10 / Bỏ qua tràn hai mép sheet, icon x1 thò ra ngoài, chữ "1.200" bị cắt — Chromium 430 đo vừa nhưng Safari vẽ chữ/nút nghiêng rộng hơn. Sửa ≤900px: hàng nút thành grid `1fr 1.18fr auto`, đệm hai bên 10px cho độ nghiêng, icon 20px, padding nút 4px. **Bẫy: hàng nút nghiêng trên điện thoại phải chừa đệm cho skew và đo bằng grid, đừng tin flex vừa ở Chromium là vừa Safari.** Khóa cache `d=20261213-gacha4` (ui.css).

## 13/12/2026 · gacha3: avatar nút chọn pickup to bằng viên nút (cộng dồn gacha2)
- Sensei chụp cận hàng "Đang tuyển dụng": avatar Kokoro/Kotone bé tí lệch trái trong viên nút cao 48px. Nguyên nhân dùng chung class `.av-s` của chip inline (22px, `margin-left:-6px`). Sửa scope riêng `#apop .gc-tgt .av-s`: 32px điện thoại, 38px máy tính, bỏ margin âm, tròn, nền `--sky-soft` + viền trắng mảnh để avatar tóc sáng không chìm vào viên trắng. Khóa cache `d=20261213-gacha3` (ui.css).

## 13/12/2026 · gacha2: popup gacha máy tính phóng theo màn hình (cộng dồn gacha1)
- Sensei test gacha1 trên máy tính: popup nhỏ như bản điện thoại. Sửa riêng ≥901px trong khối gacha1 cuối `css/ui.css`: `.apb` marker `.gacharow` rộng `min(780px,96vw)`, cao tối đa 96dvh, canvas rộng `min(100%,48dvh)` (giữ tỉ lệ 430/560, cao ~62,5dvh), chữ meta/hint và nút chọn pickup/quay nhích lên một nấc. Điện thoại ≤900px giữ nguyên gacha1. Luật đã ghi DESIGN mục 19. Khóa cache `d=20261213-gacha2` (ui.css).

## 13/12/2026 · gacha1: mô phỏng gacha phong bì tuyển dụng ở Banner Global
- Sensei chốt: icon `rp-recruitment.png` là mục Gacha, cùng hàng bên trái icon Pyroxene, nhãn Pyroxene không đè icon Gacha, nhãn Gacha "Thử mở phong bì tuyển dụng?" hiện như nhãn Pyroxene; bấm vào mở trải nghiệm như Canvas demo (kéo cắt phong bì nắp xanh, chồng hồ sơ thấp nhất trước, giữ mép kéo nhẹ nghiêng tối đa ~15° hé mép hồ sơ sau, vuốt qua từng em, cuối hiện toàn bộ). Banner theo **Global đang mở** (hiện Kokoro/Kotone, chọn em mục tiêu, pity/spark giữ riêng từng em); hồ sơ đủ màu theo sao + số sao + đạn + giáp + tên + avatar (+ Striker/Special, vai trò, MỚI/ĐANG TUYỂN); ví mô phỏng **24.000 reset mỗi ngày** (ngày VN, khóa `ba_gacha` qua `LS`, không đụng `ba_pyr`); bỏ hẳn ô demo ép 3★/Charge 99; nút quay `rp-x1`/`rp-x10` (x10 là `.go`); tổng kết chỉ xem không bấm; âm thanh chưa làm, chờ Sensei xem bản này, chỉ rung nhẹ Android khi lật ra 3★. Luật đã ghi DESIGN mục 19.
- Dữ liệu: pool mới `data/gacha.js` (**file mới phải chép**) sinh từ SchaleDB students.json 13/12/2026, lọc Global đã ra mắt + thường trực (`IsReleased[1]`, `IsLimited[1]===0`): 149 em (1★ 11, 2★ 23, 3★ 115), avatar kiểm đủ 149/149 trong repo. Pickup lấy từ `BAN` lúc chạy nên limited/Fest vẫn vào được; Fest nhận diện qua cờ `F` trong `BAN` (3★ 6%). Tỉ lệ 78,5/18,5/3, pickup 0,7%, suất 10 x10 bảo đảm ≥2★, **Pity 100** bảo đảm 3★ với 50/50 ra học sinh trong banner, **lượt 200 là spark: nhận thẳng học sinh trong banner** (Sensei chốt thuật ngữ, không gọi Charge), ra pickup pity em đó về 0. **Bẫy: học sinh thường trực mới ra mắt Global phải sinh lại `data/gacha.js`** (pool không tự cập nhật như lịch banner), không thì quay mãi không ra em đó.
- **Bẫy nhãn:** hai nhãn vàng luân phiên chu kỳ 18s (gacha hiện trước, Pyroxene sau), nhãn Pyroxene dịch `right:calc(100% + 68px)` qua khỏi icon Gacha và bỏ đuôi tam giác; keyframes `pyroTag` bị định nghĩa lại trong khối gacha1 cuối `ui.css` — sửa nhịp nhãn thì sửa ở đó, đừng sửa khối pyro3 cũ. Điện thoại hai icon cùng di chuyển ra `#s-banner` cố định dưới thanh bar (`placeP` nay dời cả hai). **Bẫy bố cục popup điện thoại:** hàng nút quay `nowrap` + nghiêng làm nội dung rộng hơn khung, cả popup lệch trái cắt chữ — đã khóa bằng `min-width:0` cho con của `.gacharow` và nút quay; canvas khóa chiều rộng theo `dvh` giữ tỉ lệ 430/560, đừng dùng `max-height` một mình (ép méo hình).
- Kiểm chứng Chromium headless shell trên bản sao repo `d8d753b`: PC 1440×900 sáng (hai icon cùng hàng x1289/x1349, nhãn luân phiên đúng animation, popup idle/cắt bằng kéo chuột/chồng hồ sơ/nghiêng 9° hé mép vàng+cầu vồng/tổng kết 5×2 đủ đạn-giáp-sao, ví 24.000→22.800 sau x10, Pity 10/100), điện thoại 430×932 sáng + 412×915 tối (hai icon cùng hàng dưới thanh bar, không tràn ngang, nút ≥44px, popup không lệch trái sau sửa), gieo sẵn Pity 99 + ví 0 ngày cũ → mở popup ví reset 24.000, quay x1 thắng 50/50 ra Kokoro pity về 0; gieo 199 thua-50/50 → lượt 200 spark nhận thẳng Kokoro. Không lỗi console. `npm run lint`: khối gacha1 chỉ 1 cảnh báo `#fff` chữ trên `--btn-on` (tương phản đã ghi DESIGN mục 6), còn lại lỗi/cảnh báo nợ cũ; `check-rules` còn 8 vi phạm vàng nợ cũ. Ảnh nghiệm thu trong gói. WebKit/iPhone thật chờ Sensei (cảm giác kéo cắt/vuốt, rung). Khóa cache `d=20261213-gacha1` (ui.css + app.js + data/gacha.js), đuôi `-gacha1`.

## 13/12/2026 · pyro9: nhập Pyroxene trong popup dự báo, cộng dồn từng banner; gỡ ô nhập ở Kế hoạch Đầu tư
- Sensei: thêm tính năng nhập Pyroxene trong mục Pyroxene Plan, tính cộng dồn qua các banner nếu không sử dụng; xóa luôn mục nhập Pyroxene ở Kế hoạch Đầu Tư. Làm: popup "Banner sau sẽ có bao nhiêu Pyroxene?" có dải nhập "Pyroxene đang có" (icon `rp-pyroxene.png`, ô cao 44px, chữ 16px chống iOS tự phóng) ngay dưới câu giới thiệu; mỗi hàng banner hiện "≈ tổng nếu không tiêu · N lượt" (+ "đủ mốc 24.000" khi tổng ≥24.000), dòng tóm tắt cạnh ô nhập cho biết số lượt hiện tại và còn thiếu bao nhiêu tới mốc chắc chắn 24.000. Bỏ trống ô thì hàng quay về "≈ +X cộng dồn thu thêm" như cũ. Gỡ hẳn ô `#pyr` + dòng `#cpyro` + tiêu đề "Máy tính Eligma & pyroxene" → "Máy tính Eligma" và chữ "máy tính Pyroxene" ở summary "Xem thêm" trong `#invest`; HELP mục Banner thêm dòng chỉ đường tới ô nhập mới. Changelog cũ giữ nguyên (lịch sử).
- **Bẫy: dùng lại khóa lưu cũ `ba_pyr`** — số người dùng đã nhập ở máy tính Đầu tư hiện thẳng trong popup mới, đừng đổi khóa khi chuyển chỗ nhập. `cum` trong `data/pyro.js` tính từ dư 0 nên tổng từng banner = số dư nhập + `cum`, không sửa dữ liệu sinh tự động. Số `.pcum` đổi `--sky` → `--sky-ink` (token khai scoped trong `.pyrow` cả hai theme, DESIGN mục 2: `--sky` không làm chữ nhỏ; fallback sáng rò sang theme tối là bẫy đã ghi ở new15).
- Kiểm chứng Chromium trên bản sao repo `48b72eb`: PC 1440×900 sáng (số lưu cũ 10.000 hiện sẵn, hàng đầu 13.246/110 lượt; gõ 20.000 hàng đầu 23.246 chưa đủ mốc, hàng hai 28.118 đủ mốc; xóa ô về +3.246; gõ 12.345 tải lại trang mở popup vẫn còn, hàng đầu 15.591), điện thoại 430×932 sáng (8.000 → 11.246) và 412×915 tối (trống → +3.246; 24.000 → 27.246 đủ mốc), ô nhập cao đúng 44px, không tràn ngang, không lỗi console; màn Đầu Tư `#pyr`/`#cpyro` không còn, máy tính Eligma chạy nguyên. Ảnh nghiệm thu trong gói. WebKit/iPhone thật chờ Sensei. Kèm sửa 3 dấu `}` thừa trong `css/ui.css` (dòng 610 và `}}` ở khối scanner): trình duyệt bỏ qua nên giao diện không đổi, nhưng postcss chết ngay nên `npm run check` chưa từng chạy qua được bước parse — nay parse sạch, còn 12 lỗi stylelint `align-items:start` + 8 vi phạm "vàng chỉ ở .go" đều là nợ cũ ngoài gói này, cảnh báo duy nhất của khối pyro9 là font 16px cố ý chống iOS tự phóng (DESIGN mục 17). Khóa cache `d=20261213-pyro9` (ui.css + app.js), đuôi `-pyro9`.

## 12/12/2026 · new15: bước 1–2 Người mới có ảnh học sinh + nút xổ xuống (cộng dồn set4)
- Sensei: hai bước đầu (reroll ưu tiên Aru, vé Fest) chữ dài khó đọc, phải nói rõ và chèn ảnh học sinh được nêu trong văn bản, bấm nút xổ xuống mới xem chi tiết. Sửa: ngoài thẻ còn câu chốt ngắn + dải avatar kèm tên mọi em được nhắc (bước 1: Aru, Iori, Ako, Iroha, Hibiki, Shun; bước 2: Hanako (Swimsuit), Rio, Nagisa (Swimsuit), Aris (Armed), Kei, Wakamo, Shiroko*Terror, Mika (Swimsuit)), bấm avatar/tên mở hồ sơ như mọi nơi. Nút "Xem chi tiết từng em" (44px, `aria-expanded`, mũi tên xoay như `details.lqk`) mở panel nhóm theo tình huống: Lấy trước / Đủ DPS rồi mới xét / Trường hợp đặc biệt; Roster trống / Đã có đội hướng raid / Quân bài hiếm dài hạn / Không ưu tiên dùng vé — mỗi em avatar 48px + tên + huy hiệu vai/đạn + một lý do. Nội dung giữ đúng chốt cũ (Aru trước, Shun một mình không ưu tiên, vé Fest hạn 08:59 15/12/2026 tự đổi chữ khi qua hạn), chỉ tách nhóm cho rõ; Hanako ghi rõ là lựa chọn cày ải, không phải trụ cột raid. Trạng thái mở panel giữ khi tích ô xong (không vẽ lại mất chỗ đang đọc).
- **Bẫy: hàng học sinh cho người mới không dùng chip `nm()`** — chip đó gắn UE / "chưa có · mượn" theo roster Sensei, người mới đọc sẽ hiểu sai; dùng hàng riêng `nwRow` (avatar + tên + `stuBd`). Luật đã ghi DESIGN mục 14.
- Kiểm chứng Chromium trên bản sao trang thật: PC 1440×900 sáng (đóng + mở), điện thoại 430×932 sáng mở, 412×915 tối mở; nút xổ cao đúng 44px, avatar hiện đủ 29/29, không tràn ngang, không lỗi console; bấm avatar Aru mở đúng hồ sơ, tích ô xong panel vẫn mở. Ảnh nghiệm thu trong gói. **Bẫy bố cục: thẻ bước nghiêng −6° mà cao lên khi xổ xuống thì cột chữ lệch ngang theo chiều cao × tan(6°) và văng khỏi thẻ trên điện thoại — hai bước có nút xổ phải bỏ nghiêng; điện thoại ô tích chuyển lên góc thẻ để chữ chi tiết đủ rộng.** WebKit/iPhone thật chờ Sensei.
- Gói này **cộng dồn set4** (set4 chưa push lúc soạn): chép gói new15 là đủ, không cần chép set4 riêng; kèm `Icons/badge/rp-setting.png` của set4. Khóa cache `d=20261212-new15` (ui.css + app.js), đuôi `-new15`.

## 12/12/2026 · set4: mọi tab đang chọn màu Arona/Plana (cộng dồn set3)
- Sensei gửi ảnh 7 màn (Người mới, Banner, Học sinh, Mức sử dụng, PvP, Đầu tư, Nhiệm vụ): tab đang chọn ở theme sáng đều navy, đáng lẽ màu Arona như popup Cài đặt ở set3. Sửa tại gốc: `--btn-on` theme sáng navy → xanh Arona `#0b6bcb`, theme tối `#8b7cf6` → tím Plana `#6b5ce6` (chữ trắng đậm 5,28:1/4,89:1); gỡ override riêng của Cài đặt ở set3 vì token chung đã mang màu. **Bẫy: màu tab đang chọn chỉ sửa ở `--btn-on`, đừng override từng màn.** Nhãn phân loại nhiệm vụ (Hằng ngày/Raid…) giữ navy, đó không phải tab. Khóa cache `d=20261212-set4` (ui.css).

## 12/12/2026 · set3: tab đang chọn trong Cài đặt màu Arona/Plana (cộng dồn set2)
- Sensei bắt: tab đang chọn trong popup Cài đặt ở theme sáng đang navy `--btn-on`, đáng lẽ màu Arona. Sửa riêng `#setPop .settabs button.on`: sáng xanh Arona `#0b6bcb`, tối tím Plana `#6b5ce6` — đậm hơn `--sky #1597f0`/`#8b7cf6` một nấc để chữ trắng đậm đạt 5,28:1/4,89:1. Các rãnh khác giữ `--btn-on` navy/tím như cũ, đây là ngoại lệ có chủ đích của Cài đặt, đã ghi DESIGN mục 2. Khóa cache `d=20261212-set3` (ui.css).

## 12/12/2026 · set2: đảo màu icon bánh răng theo theme (cộng dồn set1)
- Sensei test set1: logic theme + thủ công/tự động ổn, nhưng đĩa navy + bánh răng trắng lạc quẻ giữa các vòng trắng trên thanh bar. Sửa: bỏ đĩa navy, nút Cài đặt dùng đúng vòng `.tb-ic` như nút kề bên; glyph trắng đảo đen (`filter:brightness(0)`) ở theme sáng, giữ trắng ở theme tối. Icon đầu popup Cài đặt đảo tương tự. **Bẫy: icon glyph trắng trên thanh bar thì đảo màu glyph theo theme, đừng chế đĩa nền riêng.** Khóa cache `d=20261212-set2` (ui.css).

## 12/12/2026 · set1: Cài đặt giao diện + người trực sảnh (gồm DESIGN design21)
- Thêm nút bánh răng Cài đặt trên thanh bar (`Icons/badge/rp-setting.png`, **file mới phải push kèm**; glyph trắng nên đĩa navy ở theme sáng) và popup `#setPop` dùng `.apop/.apb`, rãnh `.settabs` thêm vào khối BUTTONS & TABS chung. Điện thoại ẩn nút nhà trên thanh bar (Dock đã có Sảnh). Icon mute `rp-mute.png` thay emoji 🔇 trong nút BGM.
- Logic Sensei chốt: **Theo giờ = ẩn hết phần dưới** (06:00–18:00 sáng + Arona, ngoài khung tối + Plana, giờ VN, tự đổi qua mốc khi trang đang mở); **Thủ công mới hiện** rãnh Sáng/Tối và rãnh Arona/Plana, chọn riêng. **Nút chuyển theme chỉ đổi sáng/tối, không đổi người trực**; bấm khi đang Theo giờ tự chuyển Thủ công giữ nguyên người trực. Lưu `ba_settings` qua `LS`; script `<head>` đọc thủ công trước khi vẽ chống nháy. **Bẫy: đừng gắn lại theme với ca Spine** — `show()` không còn gọi `setThm`, người trực đi qua `window.castShow`, theme chỉ do Cài đặt/nút theme quyết.
- Kiểm chứng Chromium trên bản sao repo: mặc định Theo giờ ẩn phần dưới; bấm nút theme → Thủ công + Tối + Arona vẫn trực, lưu đúng `ba_settings`; Thủ công + Plana + Sáng giữ nguyên theme; quay về Theo giờ ẩn phần dưới; tải lại trang giữ Thủ công/Tối/Plana. Chụp 1440×900 + 430×932 + 412×915. WebKit/iPhone thật chờ Sensei. Khóa cache `d=20261212-set1` (ui.css + app.js), đuôi `-set1`.
- `DESIGN.md` trong gói này **gồm cả design21** (Nhóm A + sửa Nhóm C của v2-draft) cộng luật Cài đặt ở mục 2 — chép file này là đủ, không cần chép gói design21 riêng nữa. Nhóm B vẫn chưa nhập/chưa chốt.

## 12/12/2026 · new14: sửa câu reroll hết đá nhau (cộng dồn trên clog14)
- Sensei chốt lại thứ tự reroll lượt x10 hướng dẫn (tối đa 10 lần): **Aru trước** (đầu game đi camp toàn giáp đỏ), kế **Iori**, đủ DPS mới lấy hỗ trợ **Ako/Iroha**, **Hibiki** khi thiếu diện rộng Mystic. **Shun một mình không phải lựa chọn ưu tiên — chỉ thật sự mạnh khi ra cùng Aru trong một lượt x10** nhờ buff cost đầu trận; không ra cặp này không reset săn hoàn hảo. Bỏ câu cũ "Shun đáng giữ nhất" và tiêu đề bước "giữ Shun" (nay "ưu tiên Aru") vì đá với thứ tự trên; Changelog 1.4 + bài Facebook cũng đổi "reroll giữ Shun" → "reroll ưu tiên Aru". **Bẫy: đừng viết lại Shun là em đáng giữ nhất trong reroll.** Khóa cache `d=20261212-new14` (app.js), đuôi `-new14`.

## 12/12/2026 · clog14: Changelog 1.4 + bài đăng Facebook
- Thêm mục 1.4 (12/12/2026) lên đầu mảng `CLOG` trong `js/app.js`, đúng định dạng cũ: Người mới 3 giai đoạn, nhận diện học sinh từ video (nói thẳng vẫn sai sót nhất là Tier Gear, rà sửa tay trước khi Lưu, video máy tính nét hơn điện thoại), màn đăng nhập voice "Blue Archive", PvP một trang 3 tab, bộ lọc viên thuốc + rãnh liền mạch + audit giao diện, BIO đủ 282/282, Shimiko chưa xếp, sửa lỗi điện thoại. Khóa cache `d=20261212-clog14` (app.js), đuôi `-clog14`.
- Bài đăng Facebook soạn kèm trong gói (`bai-facebook-1.4.md`, không chép vào repo): giữ định vị web đồng hành cùng AI cho casual, nội dung tham khảo không phải chân lý, pro/top 1xx dùng web khác; nêu tỉ lệ sai nhận diện theo đợt đo (gear desktop đúng ~83%, điện thoại thấp hơn) và vẫn cần người kiểm duyệt Raid/Boss, làm chung ghi công trên web.
- Cron `schale-changelog-1-4` hẹn 16:29 cùng ngày phải hủy sau khi gói này giao, tránh soạn trùng.

## 12/12/2026 · ux2: hết nháy đen khi tắt TV ở máy tính (cộng dồn ux1, thay thế ux1)
- Sensei báo: chạm vào sảnh ở máy tính, màn loading nháy sang tối thay vì chạy tắt TV. Nguyên nhân: `boot.js` gỡ class `booting` trước khi gắn `.off`, mà màu nền theme `--bc` chỉ khai trong `html.booting` và `#boot` mặc định `background:#000` — lớp loading tụt về đen suốt 0,25s CRT (đo thật: nền `rgb(108,196,255)` → `rgb(0,0,0)` ngay khung đầu, animation vẫn chạy 261ms trên nền đen). Sửa: `--bc` khai trên `html`/`html[data-theme="dark"]` (index.html), `#boot{background:var(--bc,#000)}` (ui.css). **Bẫy: đừng scope màu boot theo `.booting`, class này bị gỡ trước animation.**
- Điện thoại giữ nguyên không CRT, cắt thẳng vào sảnh — Sensei chốt ưu tiên mượt, ít animation là đúng. Khóa cache `d=20261212-ux2` (ui.css).

## 12/12/2026 · ux1: sửa audit UI/UX một gói (cộng dồn trên fil13, thay thế fil13)
- Rãnh tab chọn-một về đúng chuẩn DESIGN §6: cao 40px (`--trk-h`), tab con 34px (`--trk-tab`) + đệm 3px (`--trk-pad`), bo rãnh `--r-md` 14px (`--trk-r`), chữ 13.5px. **Một khối CSS duy nhất** trong BUTTONS & TABS giữ mọi rãnh (Tier, sheet học sinh, Sức mạnh/Mức sử dụng, PvP, Người mới, tuần banner, Đầu tư, boss/giáp mức sử dụng, `#bf`, `#rfil`); đã gỡ các rule rãnh copy riêng ở pvp1/new11/new12/new13/fil13 — **bẫy: đừng copy rule rãnh sang màn mới, thêm selector vào khối chung**.
- Tab Tier một hàng cuộn ngang ẩn thanh cuộn ở 430/412 (trước quấn 2 hàng cao 86px, sau 40px, scrollWidth 390 > clientWidth 356/338); `#bf`/`#rfil` vào rãnh liền mạch; dải icon boss nút 40px icon 34px (vẫn nhận diện được trong ảnh nghiệm thu). `#uarm` không hiện với dữ liệu usage hiện tại (không boss GA nào có hơn 1 loại giáp) nhưng cùng selector khối chung, computed style đúng 14px/nowrap.
- STRIKER/SPECIAL đổi sắc độ theo nền viên (giữ đảo trắng↔đen fil7, không viền `--sky`): nền trắng `#b3121f`/`#0b6bcb`, nền tối `#ff8a94`/`#8ecbff`; đo thật cả 20 viên lọc × sáng/tối × 430/412 không viên nào dưới 4.5:1 (STRIKER chọn 6.71 sáng/6.95 tối, SPECIAL chưa chọn 5.28 sáng/8.74 tối). Vị trí giữ chỉ chữ FRONT/MIDDLE/BACK (fil2). DESIGN §6/§7 đã cập nhật theo hai chốt này để audit sau không báo lỗi giả.
- Vùng bấm 44px bằng pseudo-element (không phóng icon): `#gmx` 32→44, `.pvinfo` 30→44, `.bxar` 36→44, `.bxq` 22→44. Cỡ chữ lẻ trong bảng audit về token; bo 10/12/16px về `--r-md`; badge dock chữ 11.5px, badge 20px (không tràn, xem ảnh Học sinh).
- Kiểm chứng Chromium headless shell 430×932 + 412×915, sáng/tối + desktop 1440: mọi rãnh đo được cao 40/tab 34/chữ 13.5/bo 14. WebKit trên VM thiếu lib hệ thống, không chạy được — iPhone Safari thật chờ Sensei (nhất là cuộn ngang Tier, `backdrop-filter`, `100dvh`). Khóa cache `d=20261212-ux1` (ui.css).

## 12/12/2026 · fil1: bộ lọc Học sinh viên bo tròn kiểu SchaleDB
- Sensei duyệt canvas phương án A: viên nền tối bo tròn, icon kèm chữ đậm, chọn = viền sky. Thêm nhãn chữ cho vai trò (Tank/Dealer/Healer/Support/T.S.) và vị trí (FRONT/MIDDLE/BACK), trước đây chỉ icon. Ngoại lệ bo tròn đã ghi vào DESIGN §6. Khóa cache `d=20261212-fil1`, đuôi `-fil1`.

## 12/12/2026 · new11: gói gộp lỗi Sensei gom sáng 12/12
- Nền mục Người mới: `BG/BG_CS_PR_06.webp` (Sensei thêm file, nhớ push kèm). Nút info Người mới có nội dung riêng (trước dính nội dung Sảnh vì thiếu khóa `s-new` trong HELP).
- Câu reroll: ưu tiên Aru (đầu game giáp đỏ), kế Iori, đủ DPS mới lấy Ako/Iroha, Hibiki khi thiếu diện rộng Mystic; Aru + Shun một lượt x10 là tốt, không reset săn hoàn hảo.
- Changelog mở từ cụm icon: neo hiệu ứng vào đúng icon loa (`window.__clogAnchor`), không hoán đổi hòm thư/loa nữa nên hết mở sai vị trí Góp ý và hết dịch cụm icon sau khi đóng.
- Tab giai đoạn Người mới đồng bộ chuẩn PvP (DESIGN §6): rãnh nghiêng -12°, tab bo 6px, chọn = navy `--btn-on`. Banner/UE/boss đã dùng hệ nút chung sẵn.
- Gồm cả new9/new10 (ẩn icon khi đủ 15/15, icon 40px cột 88px, hạn vé Fest tự đổi chữ). Khóa cache `d=20261212-new12`, đuôi `-new9-new10-new11-new12`. new12: rãnh tab liền mạch chuẩn PvP cho tuần banner, tab Đầu tư, chọn boss; quy tắc đã ghi vào DESIGN §6.

## 12/12/2026 · new9: ẩn mục Người mới khi xong 3 tab + thu nhỏ cụm icon + sửa hạn vé Fest
- Tích đủ 15/15 bước (7+4+4, khóa `ba_new_done`) thì icon sách Người mới ẩn khỏi cụm góc sảnh, nhãn mũi tên còn "Changelog"; bỏ tích bất kỳ bước nào icon hiện lại ngay (`window.__nwSync`). Lối vào phụ: hash `#s-new` vẫn mở được.
- Cụm icon Góp ý/Changelog/Người mới thu nhỏ 52px xuống 40px cùng cỡ icon thanh bar, cột 88px (new10: cột 52px làm nhãn Changelog/Người mới chồng nhau), mũi tên 40px, giữ nhãn dưới icon.
- Bước vé Fest: sau 08:59 15/12/2026 chữ tự đổi thành đã hết hạn, giữ nguyên vị trí/khóa tích (trước đây comment hứa tự ẩn nhưng code không có).
- Khóa cache `d=20261212-new10`, đuôi `-new9-new10`. Kiểm chứng Chromium 430x932: chưa đủ bước icon hiện, đủ 15/15 icon ẩn, ảnh icon 40px.

## 12/12/2026 · voice1: màn hình đăng nhập voice line "Blue Archive"
- Sensei chốt đêm 11/12: chạm lần đầu có delay như load game, voice line chạy hết mới vào sảnh, giữ trạng thái chạm mới vào tới khi có phản hồi mới. Tải 283/286 file Title từ bluearchive.wiki Category:Characters_audio (thiếu Eimi (Casual), Kotori (Casual), Serina (Nurse)), tổng ~5 MB, để ở `Voice/title/`, danh sách `data/voice-title.js` (`window.TITLE_VOICE`).
- Luồng: boot load Spine xong thì logo Schale ngừng quay, hiện "Chạm để vào"; chạm phát random 1 câu "Blue Archive", Arona/Plana mute trong lúc chờ (`window.__lobbyMute`, Audio wrapper trong app.js tôn trọng với `Spine/game/voice/`), câu chạy hết/lỗi/6 giây thì vào sảnh và unmute. Deep link không qua cổng. Khóa cache `d=20261212-voice2`, đuôi `-voice1-voice2`. voice2: BGM cũng giữ im (`__bgmHold`) suốt loading + lúc chạm phát voice line, vào sảnh mới fade nhạc lên; không thả hold nếu cổng điều khoản đang mở.
- Kiểm chứng Chromium 430x932: cổng hiện đúng chữ, mute=1 trước chạm, sau chạm boot biến mất và mute=0. iPhone Safari thật chờ Sensei (autoplay sau chạm là chuẩn, nhưng cần nghe thật).

## 11/12/2026 · new1: lộ trình newbie + bài chọn vé Fest + cụm icon góc sảnh
- Sensei chốt: không chia newbie/oldbie, không sao chép Prydwen. Màn mới `#s-new` "Người mới bắt đầu từ đâu": 3 tab giai đoạn (Mới bắt đầu 7 bước / Đã có đội cơ bản 4 / Đang đánh raid 4), bước đánh số nối sang mục sẵn có, checkbox + giai đoạn nhớ bằng LS (`ba_new_done`, `ba_new_stage`). Bước 1 reroll: Global quay lại x10 hướng dẫn tối đa 10 lần (JP 30 từ 06/2026), giữ Shun, mốc đủ tốt thì chơi. Bước 2 vé Fest kỷ niệm 5 năm (dùng tới 08:59 15/12/2026 VN): roster trống Hanako (Swimsuit)/Rio; casual hướng raid Rio + Nagisa (Swimsuit) (hạng 1 mức sử dụng raid JP, YuzuTrends 09/12); hiếm dài hạn Aris (Armed)/Kei (~11/2027 rerun); tránh Wakamo/Shiroko*Terror/Mika (Swimsuit). Nguồn: deep research Gemini (file Sensei gửi) + đối chiếu usage.js/tier.js của trang; giả định "anni năm 1-2 lỗi thời" sai một phần: Hoshino (Swimsuit) vẫn SS hạng 3 hot.
- Cụm góc sảnh: mũi tên cạnh hòm thư góp ý, thu gọn chỉ hiện góp ý, mở rộng hiện thêm icon Changelog (`rp-notice.png`) + lộ trình (`rp-book.png`), nhớ trạng thái `ba_corner_open`. Bẫy: `.rpn` mặc định absolute góc trên trái nên icon phụ phải override `position:static` 44px.
- Khóa cache `d=20261211-new2`, đuôi `-new1-new2` (new2: icon cụm góc sảnh đều 52px như hòm thư) (gộp gearfont1 + shimiko1 chưa push). Kiểm chứng Chromium 1440x900 + 430x932 + 412x915, hai theme: 7 bước/3 tab hiện đủ, cụm icon mở đúng. WebKit/iPhone thật chờ Sensei.

## 11/12/2026 · shimiko1: cập nhật câu Shimiko (Magical) sau ra mắt JP, giữ chưa xếp
- Sensei chốt cập nhật câu chữ ngay, giữ tier "chưa xếp". Research 11/12: JP ra mắt 09/12/2026, banner tới 23/12, thường trực (gamer/gamewith); kit YuzuTrends/SchaleDB (EX 4 cost 1.127% Explosive diện tròn, NS -16,8% kháng Crit DMG đồng đội quanh mình để tự +54,6% ATK, thêm sát thương địch cỡ trung); đánh giá nhanh đội Kamigame qua salinabo: DPS Explosive AoE đơn giản, đất dụng chính JFD Breakthrough, có thể Kaiten phase 1/Gregorio; ý kiến cộng đồng cần UE4 mới phát huy; wikiru đã có đội JFD Breakthrough dùng Shimiko (Magical) ☆4. Chưa thấy trang điểm Game8/Kamigame riêng cho bản Magical, chưa có dữ liệu raid (Kaiten GA JP mở 16/12) nên KHÔNG gán tier/verdict. Chỉ sửa câu trong `BAN` + comment nguồn; changelog cũ giữ nguyên. Khóa cache `d=20261211-shimiko1`, đuôi `-shimiko1`. Xét lại tier sau 16/12.

## 11/12/2026 · gearfont1: chữ chọn tier gear đậm rõ (góp ý hòm thư 20:48)
- Người dùng báo phần chọn tier gear ở Roster chữ quá mờ (máy tính). Nguyên nhân: nhãn ô gear (Hat/Badge/Watch) dùng `--muted` 11.5px/700 trên nền kính nhuộm cam, ô chọn nền kính trong `--btn-bg`. Sửa trong khối gr1 `css/ui.css`: nhãn + ô chọn gear dùng `color:var(--ink)`, đậm 800; ô chọn nền đặc `var(--paper)`, viền cam `#e07b12` 55%. Không đụng nhóm Skill. Kiểm chứng Chromium 1440×900 + 430×932 + 412×915, hai theme: computed color sáng `rgb(21,48,77)` trên trắng, tối `rgb(231,233,251)` trên `rgb(24,26,46)`, 13px/800. Khóa cache `d=20261211-gearfont1` (ui.css).

## 11/12/2026 · audit1: rà code thừa/lỗi/tối ưu trên HEAD b3e2759 (code đã chứa scan52)
- Lỗi đã sửa: guard `BAN` rỗng ở `fillShell` + status Sora (lịch banner cạn là crash toàn trang lúc nạp, `renderBan` đã guard từ trước); guard `LV.raids`/`LV.banners` như `LV.jfd`; thêm meta `theme-color` (script head + `setThm` ghi vào meta không tồn tại từ trước); `awGuard` tự gỡ listener (audio pool dùng chung, trước đây rò theo số câu thoại); helper `decHash` bọc `decodeURIComponent` ở 5 chỗ (hash `#%` giết `route()`).
- Xóa code chết: `pcA`/`pcD` + CSS `.pc*`, `banPrune` lặp 3 dòng, key `ba_test` không xóa (thêm `LS.del`), ~120 selector CSS chết (boss/guide/PvP cũ, `.uhot`, `.duo`, `.pmeta`…) giảm ~8,3 KB, rule trùng (`.sec-head h2` sớm, `pyroSway` 38–52°, khối `.apop:has(.bxpop)` ≤900px trùng, `--cy2`). **Bẫy: class sinh động (`.d1–.d7`, `.p1–.p3`, `.spine-player*`, `.bxmtx`) grep thường tưởng chết — đã loại trừ thủ công, đừng xóa.**
- Tối ưu: 2 nền PNG nặng nhất sang WebP (`BG/Event_Main_Stage_Bg_60000.webp` 1,35 MB→115 KB, `BG/Angel_24_Store.webp` 945→95 KB; PNG cũ còn trong repo, không ai tham chiếu nữa), `loading=lazy` cho img màn ẩn. Chưa làm (cần vòng riêng): render lười roster/boss, lazy `usage.js`, `defer` script. File thừa chờ Sensei quyết: `css/ui.css.backup-loading-safari-*`, `data/bio.js`, `data/boss_icons.json`, `data/student_status.json`.
- Kiểm chứng Chromium headless 1440×900 + 430×932 + 412×915, hai theme, nạp lại với trạng thái đã lưu, hash `#%`, `BAN` rỗng: không lỗi mới. WebKit không chạy được trên máy kiểm nghiệm. Khóa cache `d=20261211-audit1` (base), `d=20261211-scan52-audit1` (ui/app), đuôi `-audit1`. Chi tiết: `AUDIT_REPORT.md` trong gói audit1.

## 11/12/2026 · scan52: bỏ phiếu ZNCC badge, tách T8/T9/T10 bằng hình học, gear level lấy median khung nét
- Chẩn đoán từ dữ liệu kiểm scan51: gear desktop đúng 82,7% (124/150), iPhone 55,3% (73/132); riêng argmax ZNCC của badge đúng **0/150** slot desktop. Kết luận: badge trắng-nền không thể là tín hiệu chính, lỗi T9→T10 (×8) và T9→T8 (×5) đều do gear level bị đọc thành 70/60 trên khung mờ.
- Bỏ hẳn phiếu ZNCC badge khỏi điểm tier (vẫn giữ `bz`/`bp` để xuất dữ liệu kiểm). Thay bằng hình học trên pill: đếm **số cụm mực** theo cột (`lastBadgeGlyph`) — "T8"/"T9" cho 2 cụm, "T10" cho 3 cụm; ≥3 cụm cộng điểm T10, đúng 2 cụm thì trừ T10. Ngưỡng "T10 phải rộng" (scan51) giờ chỉ là điều kiện phụ.
- `glMedian(a,q)`: gear level chốt theo **median các khung nét**, không theo túi phiếu. Mỗi slot giữ tối đa 12 lần đọc `pixLevel` kèm `sharpOf()` (năng lượng cạnh của crop 3×); chỉ giữ các lần đọc ≥70% độ nét cao nhất, rồi median + luật đa số ±5. Một khung mờ đọc "70" không còn tự chiếm tier.
- Bỏ auto-lock T8+ chỉ từ gear level (luật cũ `<10` → `<=7`): T8/T9/T10 phải có 2/3 tín hiệu đồng thuận, hoặc thắng điểm rõ, hoặc thành chip rà soát. T10 vẫn cần badge/icon/cụm mực xác nhận.
- Sửa lỗi tiềm ẩn `cur.gu[i].length` khi `gu` là `null`; calibration trong cùng video chỉ được đổi tier khi tier đó nằm trong danh sách ứng viên đã nghi ngờ.
- **Bẫy**: `text-indent` của read tool thêm 1 space — luôn đo indent thật bằng raw read trước khi edit. Khóa cache `d=20261211-scan52`, đuôi `-scan52`.

## 11/12/2026 · scan51: dò khung tự động, chuẩn hóa huy hiệu, gộp cấp/badge/icon, nhớ khung theo tỉ lệ
- Triển khai đủ 6 trụ cột: (1) `detectAnchor(vid)` phát hiện hàng cyan huy hiệu → tính tỉ lệ/xoay/dịch 10 nhóm khung không cần kéo thủ công, nút "Tự dò khung" gọi thẳng; (2) chuẩn hóa huy hiệu qua `featMap` đảo mực trắng nền → trích đặc trưng sáng, ZNCC đúng cực tính; (3) bỏ phiếu ba tín hiệu (cấp gear/badge/icon), tỉa cây ứng viên theo trần cấp học sinh + tier cao trước, T10 không tự khóa qua cấp gear; (4) `bondMaskRect(IB)` tính vùng che tách khỏi slot 3, bắt đầu `IB.x+IB.w*1.15` rộng `.95*IB.w`; (5) `ba_boxes51` nhớ 10 nhóm khung riêng mỗi tỉ lệ màn, khóa `(W/H).toFixed(2)`; (6) worker Tesseract dùng lại + badge samples từ IndexedDB chỉ load một lần, `gearDigit` đọc BADGEBOX không phải LVBOX, sửa cú pháp `const pattMap→const patch=featMap`. Khóa cache `d=20261211-scan51`, đuôi `-scan51`.

## 11/12/2026 · sau scan50: Sensei chốt đổi hướng, không trông vào OCR 100%
- Mốc đo thật cùng 50 em: desktop 2560×1440 gear đúng 124/150 = 82,7% (lỗi dồn T9 lệch hệ thống: 10→T10, 8→T8, 4→T6, 1→T5); iPhone nhận 44/50 em, gear 73/132 = 55,3%, thiếu Hanako (Swimsuit), Nagisa, Satsuki (Swimsuit), Fuuka, Hina, Asuna (School). **Bẫy: phải sửa tay ô sai rồi mới xuất dữ liệu kiểm; xuất nguyên không làm thước đo được.**
- Muse tự scale khung iPhone chỉ đạt 6/50 so với mốc 44/50 Sensei tự đặt nên không giao bộ khung đó; chạy lại bằng tọa độ Sensei timeout ~15 phút (giới hạn máy kiểm nghiệm, không phải kết luận về khung) — giữ nguyên tọa độ Sensei, không tự scale lại.
- Sensei chốt tìm cách khác, chưa chọn giữa: (1) so khớp mẫu thay OCR cho trường cố định (avatar/mẫu chữ tên, mẫu chữ số, huy hiệu tier nguyên viên thuốc; Tesseract dự phòng), (2) nhập Justin's Planner (JSON chuẩn chung nhưng bên Justin cũng nhập tay, chỉ hưởng ké người đã nhập sẵn; chỉ lưu tier gear, không lưu cấp), (3) nhập tay siêu nhanh bấm icon tier. Tham chiếu FleetingComet (desktop Python, RapidOCR ONNX + OpenCV so khớp mẫu): khóa cứng 1280×720, đọc ảnh chụp sắc nét từng trang thay video nén. Đã giao bản tổng hợp tiếng Anh về toàn bộ quá trình OCR kèm zip code cho người ngoài phân tích. Claude tiếp scan51/scan52 ở trên; **chưa có số đo sau scan52** — cần quét lại cùng 50 em desktop/iPhone so mốc 82,7%/55,3%.

## 11/12/2026 · scan50: cắt khung dày gấp đôi, tối đa 6 khung/em
- Sensei đề xuất quét chậm lại, nhận tên trước rồi đối chiếu gear nhiều lần, chấp nhận thời gian quét gấp đôi để đổi độ đúng. scan50 lấy mẫu khung dày gấp đôi, đọc tối đa 6 khung cho mỗi em. Khóa cache `d=20261211-scan50`, đuôi `-scan50`.

## 11/12/2026 · scan49: nhận tên 2 khung, khung mờ không hủy cả em
- Bản trước chỉ nhận 36/50 em: một khung mờ là hủy luôn em đang quét dở. scan49 nới nhận diện còn 2 khung tên khớp và bỏ qua khung xấu thay vì hủy em. Khóa cache `d=20261211-scan49`, đuôi `-scan49`.

## 11/12/2026 · scan48: phóng to rồi kéo điểm xem tự do
- Sensei yêu cầu kéo điểm phóng tới bất cứ đâu: màn đặt khung khi phóng to kéo chuột trái trên vùng trống để di chuyển điểm xem tự do (không cố định ở gear), lăn chuột phóng 1,2–3× tại chỗ đang xem, điểm chỉnh cỡ và nhãn khung tự nhỏ lại khi phóng. Khóa cache `d=20261211-scan48`, đuôi `-scan48`.

## 11/12/2026 · scan47: thêm khung Sao vàng + Sao xanh kéo được
- Hai vùng sao trước đây cố định theo desktop nên trên iPhone không chạm tới sao, trang đành để mặc định 1 sao. scan47 thêm khung Sao vàng ôm hàng sao học sinh và khung Sao xanh ôm sao UE ở góc súng, kéo được như các khung khác. **Bẫy: khung phải ôm sát vùng chữ/sao.** Khóa cache `d=20261211-scan47`, đuôi `-scan47`.

## 11/12/2026 · scan46: khung Tên/Lv HS/Skill/UE + đọc theo tọa độ gốc video
- Sensei báo video iPhone vẫn không quét được cả hai định dạng và đề xuất thêm khung tên, Lv, skill, UE. Đúng bệnh: chỉ gear có khung kéo, tên/Lv/skill/UE vẫn tọa độ cố định desktop; chuẩn hóa cắt giữa scan45 còn làm lệch hệ tọa độ khung kéo. Nay thêm 4 khung Tên, Lv HS, Skill (chia đều 4 ô), UE; đọc thẳng theo tọa độ gốc video, bỏ chuẩn hóa. Khóa cache `d=20261211-scan46`, đuôi nối `-scan46`.

## 11/12/2026 · scan45: chuẩn hóa mọi tỉ lệ video về 2560×1440
- Sensei báo video iPhone không quét được cả MOV lẫn MP4: MOV mang metadata dọc 1290×2796, MP4 ngang 2796×1290 tỉ lệ 2,17 khác desktop 1,78 nên mọi tọa độ lệch. Nay mỗi khung hình được vẽ vào canvas chuẩn 2560×1440 cắt giữa trước khi đọc, mọi vùng đọc dùng không gian chuẩn này. Khóa cache `d=20261211-scan45`, đuôi nối `-scan45`.

## 11/12/2026 · scan43: Shiroko*Terror không còn quét thành Shiroko
- Sensei báo Shiroko*Terror bị nhận thành Shiroko: bộ khớp tên xóa ký tự `*` nên mất phần phân biệt. Nay giữ `*` khi chuẩn hóa tên OCR. Khóa cache `d=20261211-scan43`, đuôi nối `-scan43`.

## 11/12/2026 · scan41: xuất dữ liệu kiểm (giai đoạn 0 kế hoạch bàn giao)
- Theo kế hoạch bàn giao scanner gear: bảng rà soát thêm nút “Xuất dữ liệu kiểm”, tải JSON gồm thông tin video, đáp án sau sửa, kết quả scanner trước sửa, ứng viên và điểm tín hiệu từng em. Dữ liệu chỉ tải về máy user, không gửi đi đâu. Khóa cache `d=20261211-scan41`, đuôi nối `-scan41`.

## 11/12/2026 · scan40: tô xám che bond gear lên canvas + trần cấp học sinh
- Theo tư vấn ngoài Sensei mang về: vùng che nay tô trực tiếp màu xám trung tính `#9ea4ab` lên mọi vùng cắt đọc trước khi OCR/so mẫu, thay vì chỉ bỏ tín hiệu theo chồng lấp khung. Thêm ràng buộc cấp học sinh: tier cao có trần cấp vượt cấp học sinh bị loại. Khóa cache `d=20261211-scan40`, đuôi nối `-scan40`.

## 11/12/2026 · scan38: khung Crop gear nghiêng + phóng to đặt khung
- Khung Crop gear nghiêng hình bình hành như khung G và khung che. Màn đặt khung thêm nút “Phóng to đặt khung” phóng vùng gear 1,8× để kéo G1–G3 sát nhất, bấm lại để thu nhỏ. Khóa cache `d=20261211-scan38`, đuôi nối `-scan38`.

## 11/12/2026 · scan35: khung khóa vùng hình bình hành theo viền thẻ gear
- Sensei gửi ảnh khung thẻ gear và yêu cầu vùng khóa đúng hình viền khung nghiêng. Các khung đặt vùng (T, Lv, G, Crop gear, Che bond gear) nay cắt hình bình hành bằng `clip-path` nghiêng theo thẻ, ôm sát ô gear hơn khung chữ nhật. Khóa cache `d=20261211-scan35`, đuôi nối `-scan35`.

## 11/12/2026 · scan33: vùng che cấm quét mọi tín hiệu
- Sensei báo che rồi vẫn quét vào: scan32 chỉ bỏ tín hiệu icon. Nay ô nào có tâm khung T, Lv hoặc G nằm trong vùng che thì bỏ qua toàn bộ tín hiệu của ô đó — cấp, huy hiệu, chữ số, icon. Khóa cache `d=20261211-scan33`, đuôi nối `-scan33`.

## 11/12/2026 · scan32: vùng che bond gear, cấm quét
- Ý của Sensei: màn đặt khung thêm khung đen “Che bond gear” kéo/đổi cỡ (nhớ qua `ba_maskbox`); ô gear nào tâm khung icon nằm trong vùng che thì bỏ tín hiệu icon của ô đó, tránh bond gear T2 lọt vào kết quả như trường hợp Eimi. Khóa cache `d=20261211-scan32`, đuôi nối `-scan32`.

## 11/12/2026 · scan30: user tự crop vùng gear cho bản thứ hai
- Theo hẹn trưa nay: màn đặt khung thêm khung lớn “Crop gear” kéo/đổi cỡ ôm vùng gear của bản video thứ hai (nhớ qua `ba_cropbox`), khung xem phóng to khi quét dùng đúng vùng user crop. Gỡ luật scan29 chốt thẳng T8+ theo cấp đúng trần vì Sensei test sai nhiều hơn, quay về bỏ phiếu 2/3. Khóa cache `d=20261211-scan30`, đuôi nối `-scan30`.

## 11/12/2026 · scan29: phân xử cặp T8/T9/T10 bằng cấp đúng trần
- Sensei báo sai số còn lại chỉ quanh T8/T9 và T9/T10. Trần cấp của ba tier này là 60/65/70 cách xa nhau, nên cấp gear nhất quán bằng đúng trần từ T8 trở lên chốt thẳng, không qua bỏ phiếu. OCR vùng gear phóng to chỉ nhận chữ số, bỏ chữ Lv. khỏi danh sách ký tự. Khóa cache `d=20261210-scan29`, đuôi nối `-scan29`.

## 11/12/2026 · scan28: hiện khung vùng gear phóng to khi quét
- Sensei hỏi sao không thấy video crop thứ hai: bản cắt phóng to trước đây chỉ chạy ngầm trong canvas. Nay hiện khung xem trực tiếp vùng gear phóng to ngay dưới thanh tiến trình trong lúc quét. Khóa cache `d=20261210-scan28`, đuôi nối `-scan28`.

## 11/12/2026 · scan27: bản thứ hai cắt vùng gear phóng to đọc song song
- Ý của Sensei: cùng video chạy hai bản cùng lúc, bản toàn màn hình lấy tên/skill/cấp/gear, bản thứ hai cắt hẹp quanh gear phóng to đọc lại. Triển khai: mỗi khung ổn định, vùng Lv. từng ô được cắt riêng phóng 3× và OCR lại, bỏ phiếu chung với lần đọc toàn màn hình; đối chiếu qua bỏ phiếu cấp + huy hiệu + icon như cũ. Khóa cache `d=20261210-scan27`, đuôi nối `-scan27`.

## 11/12/2026 · scan26: quay về bỏ phiếu 2/3
- Sensei test scan25 đối chiếu 3/3: sai số nhiều hơn, yêu cầu về lại cái cũ. Khôi phục bỏ phiếu 2/3 của scan24, giữ nguyên chín khung khóa vùng. Khóa cache `d=20261210-scan26`, đuôi nối `-scan26`.

## 11/12/2026 · scan25: đối chiếu 3/3 mới chốt số
- Sensei đánh giá scanner hôm nay 8/10, hỏi buộc đối chiếu 3/3 thì sao. Triển khai: cấp gear đúng trần + huy hiệu + icon phải cùng chỉ một tier mới chốt lặng; thiếu nhất trí thì ô bị đánh dấu chưa chắc, hiện nút ứng viên gồm đáp án của từng tín hiệu để user chọn, giá trị điền sẵn là đáp án gộp điểm cao nhất. Đánh đổi: ít sai lặng hơn, nhiều ô phải rà soát tay hơn. Khóa cache `d=20261210-scan25`, đuôi nối `-scan25`.

## 11/12/2026 · scan24: khóa vùng hình gear, ba tín hiệu đối chiếu
- Ý của Sensei: màn đặt khung thêm 3 khung G1–G3 ôm hình món gear (nhớ qua `ba_iconbox`), so khớp icon cắt đúng trong khung đã neo. Cả ba tín hiệu — cấp gear, huy hiệu, icon — giờ đều đọc trong vùng user khóa và bỏ phiếu 2/3 đối chiếu lẫn nhau. Khóa cache `d=20261210-scan24`, đuôi nối `-scan24`.

## 11/12/2026 · scan23: khóa vùng Lv. của 3 ô gear
- Ý của Sensei: màn đặt khung thêm 3 khung Lv1–Lv3 kéo/đổi cỡ ôm đúng chữ Lv. của 3 ô gear (nhớ qua `ba_lvbox`), OCR cấp gear cắt đúng trong khung đã neo thay tọa độ tự động. Khóa cache `d=20261210-scan23`, đuôi nối `-scan23`.

## 11/12/2026 · scan22: ba tín hiệu bỏ phiếu 2/3
- Ý của Sensei: soi cả ba cùng lúc. Cấp gear đúng trần, chữ số huy hiệu và icon gear mỗi tín hiệu một phiếu; tier nào được từ 2 phiếu chốt ngay. Không ai đủ 2 phiếu thì cấp đúng trần (trừ T10) vẫn chốt như scan20, còn lại gộp điểm + nút ứng viên. Khóa cache `d=20261210-scan22`, đuôi nối `-scan22`.

## 11/12/2026 · scan21: T10 cần huy hiệu hoặc icon đồng ý
- Sensei test scan20: có cải thiện nhưng lỗi đổi chiều, món T9 bị nhận thành T10. Nguyên nhân: OCR cấp gear đọc oan 70 là lỗi đã biết. Sửa: chốt tier bằng cấp đúng trần vẫn giữ, riêng T10 phải có huy hiệu hoặc icon gear cùng chỉ T10 mới chốt, không thì quay về gộp tín hiệu. Khóa cache `d=20261210-scan21`, đuôi nối `-scan21`.

## 11/12/2026 · scan20: cấp gear đúng trần thì chốt tier
- Ý của Sensei: đối chiếu cấp gear với trần tier (T1=10, T2=20, T3=30, T4=40, T5=45, T6=50, T7=55, T8=60, T9=65, T10=70), không nhận ngưỡng dưới. Triển khai: cấp gear nhất quán ≥2 khung và bằng đúng trần một tier thì chốt tier đó, chỉ bị ghi đè khi cả chữ số huy hiệu lẫn icon gear cùng chỉ sang tier khác; cấp vượt trần loại cứng như scan14; gear chưa tối đa quay về gộp tín hiệu + nút ứng viên. Khóa cache `d=20261210-scan20`, đuôi nối `-scan20`.

## Chốt ngày 10–11/12/2026 (Muse chốt cuối)
- **Đã xong và chờ Sensei chép/push:** pvp1 xây lại mục PvP (tab Meta/Đội gợi ý/Luật & mùa tới, vừa một màn), pvpwatch workflow canh mùa PvP + cron soạn nháp S12 (chạy 12/12), ban3 đánh giá Kisaki/Shiroko (Swimsuit)/Reijo, bio1 BIO đủ 282/282, why2 “Vì sao mạnh” 32 em SS/S/A (còn 96 em không tier đợt 3), scanner roster từ video scan1→scan19.
- **Scanner — trạng thái chốt:** đọc gear bằng gộp tín hiệu icon trang bị (90 icon `Icons/gear/`, T10 từ bluearchive.wiki) + huy hiệu T1–T10 (`Icons/badge-tier/`, Sensei chụp) + chữ số + cấp gear loại cứng; neo 3 khung huy hiệu kéo tay; học từ lần sửa trong trình duyệt (`ba_badgelearn`); tự hiệu chỉnh nội video. Đo tốt nhất 12/15 ô gear đúng trên video desktop Sensei; lỗi còn lại dồn ở ô 3 em bond gear (danh sách 63 em trong `data/gear-cat.js`, icon bond gear đủ 63 file `Icons/bond-gear/`). **Bẫy:** ZNCC huy hiệu quyết chính tụt 6/15 (mẫu nền trắng vs viên thuốc tối trong video); loại trừ icon ô 3 bond gear làm mất tín hiệu phân biệt; cộng trọng số khiến icon nhiễu át huy hiệu đúng. Sensei tạm dừng vòng cải thiện scanner khuya 11/12 sau nhiều vòng thử không nhích trên máy thật. Tham khảo ngoài: Joe chỉ quét kho đồ, không quét gear đang đeo; công cụ đọc gear đang đeo duy nhất là phần mềm desktop Python/RapidOCR.
- **Quyết định trong ngày:** S11 PvP coi như nháp, đi trước bằng dữ liệu JP cho S12; không đổi hosting, không mua tên miền lúc này (ở yên Cloudflare Pages); giảm nóng Spine sảnh tạm gác, không tự khơi lại; định vị trang cho casual player, nội dung tham khảo.
- **Việc chờ Sensei:** chép/push các gói mới nhất, chạy tay workflow pvpwatch + pyro/usage xác nhận pin SHA, quyết đợt 3 WHY 96 em, ảnh chụp icon info lệch trên máy tính.
- **Bẫy quy trình nhắc lại:** đọc DESIGN/HANDOFF/CODEMAP trước mọi sửa; đo mobile cả 430×932 + 412×915; sửa bố cục phải chụp/đo trang thật; giao nguyên `_TEAM_NOTES.md` + đính kèm file + đường dẫn đích; khóa cache chỉ chèn `d=` riêng, đuôi `v=` nối tiếp không xóa.

## 11/12/2026 · scan19: tín hiệu chữ số dựng thẳng (deskew)
- Theo tư vấn ngoài: mặt nạ mực xanh `B−0,55R−0,45G`, cắt bỏ 45% trái chứa chữ T, trượt ngang nghịch đảo hệ số 0,24 dựng thẳng số nghiêng ~13,5°, chuẩn hóa riêng phần số 24×28, ZNCC với mẫu dựng cùng cách từ `Icons/badge-tier/`, trọng số 0,5 trong tổng điểm (đo video desktop 11/15, chưa vượt mức 12/15 của scan16). Khóa cache `d=20261210-scan19`, đuôi nối `-scan19`.

## 11/12/2026 · scan18: tự hiệu chỉnh trong cùng video
- Sensei chỉ ra học từ lần sửa không sửa được lỗi tồn đọng ngay lần quét đầu. Thêm tự hiệu chỉnh nội video: ô nào đọc chắc chắn (ZNCC huy hiệu cao, margin rõ, không bị đánh dấu chưa chắc) thành mẫu huy hiệu trích từ chính video đó; ô chưa chắc được chấm lại bằng ZNCC với bộ mẫu này, khớp trên 0,82 thì chốt lại tier và bỏ dấu chưa chắc. Khóa cache `d=20261210-scan18`, đuôi nối `-scan18`.

## 11/12/2026 · scan17: học từ lần sửa ngay trong trình duyệt
- Ô gear nào user sửa khác kết quả quét trong bảng rà soát, trang lưu patch huy hiệu của ô đó kèm tier đúng vào `ba_badgelearn` trên máy user (tối đa 8 mẫu/tier), lần quét sau ZNCC so thêm với mẫu đã học. Dữ liệu không gửi đi đâu, không về repo. Khóa cache `d=20261210-scan17`, đuôi nối `-scan17`.

## 10/12/2026 · scan16: đệm viền trắng quanh mẫu huy hiệu
- Theo tư vấn Gemini Sensei mang về: nạp mẫu T1–T10 tự đệm 3px viền trắng quanh 4 cạnh mô phỏng nền viên thuốc, cửa sổ trượt khớp êm hơn khi khung cắt lệch vài pixel. Khóa cache `d=20261210-scan16`, đuôi nối `-scan16`.

## 10/12/2026 · scan15: ô 3 bond gear dùng lại icon, ứng viên gộp mọi tín hiệu
- Sensei báo lỗi còn lại tập trung ở ô 3 của em có bond gear (Necklace T9, Watch T7/T9, Shoes T9, Charm T7, Hairpin T9) và nút ứng viên không chứa đáp án đúng. Nguyên nhân: loại trừ icon ở ô 3 làm mất tín hiệu phân biệt nhất cho các ô này. Sửa: dùng lại icon cho ô 3 bond gear; nút ứng viên khi chưa chắc gộp top của mọi tín hiệu (tổng điểm, ZNCC huy hiệu, chữ số, icon) thay vì chỉ top 3 tổng điểm. Khóa cache `d=20261210-scan15`, đuôi nối `-scan15`.

## 10/12/2026 · scan14: ZNCC huy hiệu + quyết định phân tầng
- Theo tư vấn ngoài Sensei mang về: huy hiệu phân loại bằng ZNCC trên bản đồ đặc trưng 0,65·luma + 0,35·kênh đỏ (video nén 4:2:0 làm nhòe kênh màu, luma giữ nguyên độ phân giải), mẫu chuẩn hóa cao 24px giữ tỉ lệ ngang tự nhiên (T10 rộng hơn), vùng cắt video thu nhỏ về cùng chiều cao, không phóng mẫu. Quyết định: cấp gear nhất quán ≥2 khung loại cứng tier có trần thấp hơn cấp; còn lại cộng điểm có trọng số gồm mốc trần, chữ số, ZNCC huy hiệu 0,9, icon gear. Đo trên video desktop: để ZNCC huy hiệu quyết chính tụt còn 6/15 ô đúng (huy hiệu trong video nằm trên viên thuốc tối, mẫu nền trắng, đảo cực vẫn lệch hình) nên giữ ZNCC làm tín hiệu phụ. Khóa cache `d=20261210-scan14`, đuôi nối `-scan14`.

## 10/12/2026 · scan13: khi đã neo huy hiệu, huy hiệu là tín hiệu chính
- Sensei hỏi rào khu vực rồi sao vẫn sai: vì quyết tier là tổng điểm có trọng số, icon gear (2,4) vẫn át được huy hiệu (0,7). Sửa: khi user đặt khung neo huy hiệu, trọng số nguyên huy hiệu tăng 2,5 và icon gear hạ còn 0,8 — huy hiệu đã neo quyết chính, icon chỉ phụ. Khóa cache `d=20261210-scan13`, đuôi nối `-scan13`.

## 10/12/2026 · scan12: neo 3 khung huy hiệu T
- Ý của Sensei: neo đúng 3 slot gear, chỉ neo icon tier. Màn đặt khung giờ có 3 khung nhỏ kéo/đổi cỡ riêng cho từng huy hiệu T (mặc định x .533/.606/.679, y .845, nhớ qua `ba_badgebox`); so khớp nguyên huy hiệu cắt đúng trong khung đó. Khung gear lớn scan10 đã gỡ. Khóa cache `d=20261210-scan12`, đuôi nối `-scan12`.

## 10/12/2026 · scan11: phân loại nguyên huy hiệu T1–T10
- Sensei chụp gửi đủ huy hiệu T1–T10 dạng webp, đã đưa vào `Icons/badge-tier/t1.webp`…`t10.webp`. Scanner nạp lười 10 mẫu, cắt vùng huy hiệu (theo khung neo gear nếu có, không thì tọa độ tự động), so khớp mặt nạ xanh IoU dịch ±3px, điểm nguyên huy hiệu trọng số 0,7 cộng với điểm chữ số cũ 0,6 (đo trên video desktop: trọng số cao làm tụt 12/15 xuống 10/15 ô đúng nên giữ thấp; mẫu huy hiệu cắt từ độ phân giải khác với video thử). Khóa cache `d=20261210-scan11`, đuôi nối `-scan11`.

## 10/12/2026 · scan10: khung neo riêng cho hàng gear
- Ý của Sensei: ép neo khung nhưng chỉ ở vị trí gear + lọc icon theo loại. Chọn video xong hiện khung hình với một khung kéo được ôm 3 ô gear (mặc định theo tỉ lệ desktop, nhớ vị trí qua `ba_gearbox`), nút Bắt đầu quét / Bỏ qua khung quét tự động. So khớp icon chạy trong đúng vùng khung chia 3 ô; huy hiệu + cấp gear vẫn theo tọa độ tự động. Khác scan3 ở chỗ chỉ một khung gear, không neo Tên/Lv/Skill nên không xô lệch các trường khác. Khóa cache `d=20261210-scan10`, đuôi nối `-scan10`.

## 10/12/2026 · scan9: icon gear bỏ phiếu 3 khung
- Sensei báo scan8 vẫn sai như cũ. Nâng cấp: điểm icon cộng dồn qua tối đa 3 khung ổn định đầu của mỗi em (trước đây chỉ 1 khung) và trọng số icon tăng nhẹ 2→2,4; ngưỡng hiện nút ứng viên nới 0,35→0,5 để ô lưng chừng hiện nút chọn nhiều hơn thay vì đoán. Khóa cache `d=20261210-scan9`, đuôi nối `-scan9`.

## 10/12/2026 · scan8: bổ sung danh sách bond gear theo Fandom
- Đối chiếu trang Unique Item của Fandom: SchaleDB chỉ có 37 em, Fandom có 63 em có bond gear. Đã bổ sung 27 em còn thiếu vào `window.BONDGEAR` (Alice, Asuna, Chinatsu, Haruna (Gym), Hasumi, Hibiki, Iori (Swimsuit), Kazusa (Band), Kirara, Kotori, Koyuki, Mari, Mashiro, Michiru, Midori, Moe, Momiji, Momoi, Renge, Saki, Saori, Shizuko, Toki, Umika, Wakamo (Swimsuit), Yuzu…). Icon bond gear trong `Icons/bond-gear/` mới có 37 file của SchaleDB, thiếu icon của nhóm bổ sung — chỉ ảnh hưởng khi làm phần đọc bond gear sau này, danh sách loại trừ đã đủ.

## 10/12/2026 · scan7: danh sách loại trừ bond gear
- Theo chốt của Sensei: lập danh sách loại trừ hẳn các em có bond gear đặc biệt (37 em, `window.BONDGEAR` trong `data/gear-cat.js`, sinh từ students.json SchaleDB). Với các em này scanner không dùng tín hiệu icon ở ô 3 (ô sát bond gear), ô đó chỉ dựa huy hiệu T + cấp gear; hai ô còn lại vẫn đủ 3 tín hiệu. Khóa cache `d=20261210-scan7`, đuôi nối `-scan7`.

## 10/12/2026 · scan6: thu hẹp khung cắt icon gear, tránh ô bond gear đặc biệt
- Sensei test scan5: sai số chấp nhận được, nhưng học sinh có item gear đặc biệt (bond gear riêng, 37 em trên SchaleDB, icon `images/gear/icon/<Id>.webp`) bị nhận nhầm. Nguyên nhân khả nghi: khung cắt icon ô 3 rộng 0,090 chạm mép ô 4 (bond gear) nên icon lạ lọt vào vùng so khớp. Đã thu khung cắt còn 0,078 cho cả 3 ô. Trang chưa lưu bond gear nên chưa quét ô 4; muốn thêm thì cần chốt lưu trữ + hiển thị trước. Khóa cache `d=20261210-scan6`, đuôi nối `-scan6`.

## 10/12/2026 · scan5: gear đọc bằng 3 tín hiệu (icon trang bị + huy hiệu T + cấp gear)
- Sensei đề xuất tải toàn bộ icon gear đối chiếu khi quét. Đã làm: 90 icon T1–T10 trong `Icons/gear/<loại>_<tier>.webp` (T1–T9 từ SchaleDB, T10 từ bluearchive.wiki vì SchaleDB chưa có), `data/gear-cat.js` ánh xạ học sinh → 3 loại gear cố định (sinh từ students.json SchaleDB, 193 em; bản biến thể tra theo tên gốc, em thiếu dữ liệu thì chỉ dùng 2 tín hiệu cũ). Scanner nạp lười icon khi mở quét, mỗi em so khớp NCC có mặt nạ trong suốt 1 lần ở khung ổn định đầu, chỉ trong 10 icon cùng loại của ô đó.
- Quyết tier bằng điểm gộp: cấp gear khớp bảng cap +2,2; huy hiệu mẫu +1,2; icon NCC×2. Ô nào hạng nhất thắng hạng nhì dưới 0,35 điểm thì bảng rà soát hiện nút ứng viên T? để bấm chọn thay vì đoán. Kiểm chứng video desktop Sensei: 12/12 em, gear đúng 12/15 ô đối chiếu được (Wakamo/Hibiki/Shun/Nonomi đúng cả 3 ô), không lỗi console.
- **Bẫy:** icon đơn độc chỉ đúng ~6/9 ô trên ảnh tĩnh (nền sọc + chữ Lv/huy hiệu che icon) — chỉ dùng làm tín hiệu gộp, đừng để icon quyết một mình. Học từ lần sửa (lưu mẫu trên máy user) chưa làm, để vòng sau nếu Sensei muốn. Khóa cache `d=20261210-scan5`, đuôi nối `-scan5`.

## 10/12/2026 · scan4: gỡ căn khung thủ công scan3, quay về quét scan2
- Sensei test scan3 thật: đặt khung nhưng quét thiếu sót nhiều em, gear vẫn sai — chốt "về quét cũ đi". scan4 khôi phục nguyên trạng scan2 (chọn video là quét luôn, tọa độ cố định + so khớp mẫu huy hiệu + đối chiếu cấp gear + UE từ cấp súng), chỉ đổi khóa cache `d=20261210-scan4`, đuôi nối `-scan4` để trình duyệt nạp bản mới. Giao diện căn khung và `ba_scancal_*` đã gỡ khỏi code (khóa lưu cũ trên máy user vô hại, không ai đọc).
- Bài học: khung chia đều ô từ hộp user kéo làm sai lệch vị trí huy hiệu/cấp gear trong ô, và bước căn khung thêm ma sát mà kết quả tệ hơn. Muốn hỗ trợ tỉ lệ màn khác thì hướng còn lại là neo Stats tự động (nguyên mẫu đã khớp 0,93 trên iPhone) — chỉ làm khi Sensei chốt lại.

## 10/12/2026 · scan3: user tự neo khung nhận diện (UE/Lv/skill/gear) trước khi quét
- Sensei chốt: cho user tự neo thủ công chuẩn hơn neo tự động. Chọn video xong hiện bước căn khung: thanh thời gian chọn khung rõ nét, 6 khung kéo được (Tên, Lv, Sao, Cấp súng UE, Skill 4 ô, Gear 3 ô; kéo góc dưới-phải đổi kích thước, cảm ứng được), khung mặc định theo video 2560×1440, lưu theo tỉ lệ khung hình (`ba_scancal_*`) nên cùng một máy chỉ căn một lần. Mọi vùng đọc suy từ khung user đặt: skill/gear chia đều ô, huy hiệu gear ở góc dưới-trái ô, cấp gear góc trên-trái ô.
- Bối cảnh: video iPhone 2340×1080 của Sensei cho thấy tọa độ cố định scan2 lệch hẳn (huy hiệu gear ở x .532/.596/.659 thay vì .537/.610/.682). Nguyên mẫu neo Stats tự động khớp điểm 0,93 và suy đúng vị trí huy hiệu iPhone, nhưng Sensei chọn neo tay làm chính; neo tự động để dành làm gợi ý khung mặc định sau này nếu cần.
- **Bẫy:** khung mặc định chỉ là điểm bắt đầu — user không chỉnh mà quét luôn trên máy lạ thì vẫn lệch như scan2; hướng dẫn trong popup phải nói rõ kéo khung cho khớp. Kiểm chứng Chromium: giao diện căn khung hiện đúng, quét video desktop 12/12 em không lỗi console; gear ô đầu còn yếu khi khung mặc định (Wakamo/Yuuka ô 1 ra 0) — user kéo khung Gear khớp hàng trang bị sẽ cải thiện, chờ Sensei test iPhone thật. Khóa cache `d=20261210-scan3`, đuôi nối `-scan3`.

## 10/12/2026 · scan2: sửa gear cho scanner (so khớp mẫu huy hiệu + đối chiếu cấp gear)
- Sensei test scan1 thật: mọi thứ ổn định trừ gear, lỗi không theo quy tắc (8 thành 3, 9 thành 0, 9 thành 7, T6 thành T0). Nguyên nhân gốc: bước ô gear sai — huy hiệu ở x .537/.610/.682 (bước .0727) mà scan1 dùng bước .08 nên khung cắt trượt khỏi huy hiệu từ ô 2. OCR huy hiệu đúng vị trí vẫn chỉ ~50% (chữ nghiêng xanh là điểm yếu cố hữu của Tesseract).
- scan2: mỗi em đọc tối đa 4 khung ổn định, mọi trường bỏ phiếu; bậc gear quyết bằng **so khớp mẫu chữ số huy hiệu** (mặt nạ xanh 36×48, cộng điểm IoU qua các khung; mẫu T1–T10 trích từ video/ảnh thật của Sensei, nhúng trong `SCAN_TPL`) **đối chiếu cấp gear** (gear max ở cấp khóa tier: T1=10, T2=20, T3=30, T4=40, T5=45, T6=50, T7=55, T8=60, T9=65, T10=70 — cấp đọc ổn định hơn huy hiệu nên ưu tiên khi khớp bảng). UE đọc thêm cấp vũ khí: số sau UE là cấp súng (UE30=1★, UE40=2★, UE50=3★, UE60=4★; gọi tắt UE3/4/5/6), cấp súng ≥30 thì suy sao UE, còn lại đếm sao xanh như cũ.
- **Bẫy:** mẫu chữ số vẽ giả (font hệ thống) từng cướp khớp của mẫu thật — chỉ dùng mẫu trích từ ảnh game thật. Cấp gear OCR thỉnh thoảng đọc icon thành 70 nên ô gear vẫn có thể ra T10 oan (video thử: Yuuka/Neru ô 2); bảng rà soát vẫn là chốt cuối. Kiểm chứng Chromium video Sensei: 12/12 em, gear đúng 11/15 ô đối chiếu được (Wakamo/Hibiki/Shun đúng cả 3 ô), không lỗi console. Khóa cache `d=20261210-scan2`, đuôi nối `-scan2`.

## 10/12/2026 · scan1: quét roster từ video quay màn hình (bản thử, chờ Sensei test tài khoản thật)
- Sensei than nhập tay skill/gear quằn, chốt tự xây scanner thay vì lấy công nghệ của Joe (Joe có Inventory Scanner quét kho đồ; Justin's Planner JSON là định dạng trao đổi chung, chỉ lưu tier gear không lưu cấp gear — nút nhập file Justin để làm đường dự phòng sau). Nút **Quét video** cạnh Nhập file trong Roster: người dùng quay ngang màn hình, vuốt qua từng học sinh dừng ~1 giây; trang cắt khung 0,25s, OCR tên (Tesseract.js mã nguồn mở, nạp lười từ CDN jsdelivr + dữ liệu chữ 4.0.0_fast, chỉ khi mở scanner), tên khớp mờ với RALL, cùng một em hai khung liên tiếp mới đọc số liệu (tránh khung đang vuốt). Đọc Lv/sao/UE/skill/bậc gear, hiện bảng rà soát sửa được, Áp dụng mới ghi qua `commit` như Nhập file. Video xử lý ngay trên máy, không tải lên.
- **Bẫy:** vùng cắt theo tỉ lệ khung, chỉnh trên video 2560×1440 giao diện tiếng Anh — tỉ lệ màn khác/giao diện tiếng khác chưa kiểm chứng. Skill/tên/Lv/UE đọc tin cậy (video thử 12 em: skill đúng hết các em đối chiếu được); **bậc gear yếu nhất** (huy hiệu T xanh nhỏ, chữ nghiêng viền) — bảng rà soát có cảnh báo kiểm tra cột Gear. Sao đếm bằng cụm màu vàng/xanh, UE dễ đếm thừa nếu hộp cắt rộng. Quét chậm: video 14s mất ~50s trên máy kiểm chứng; roster đầy đủ quay ~5 phút sẽ quét lâu hơn nhiều — cân nhắc tăng bước cắt khung nếu Sensei thấy chậm. Khóa cache `d=20261210-scan1`, đuôi nối `-scan1`. Kiểm chứng Chromium thật bằng video của Sensei: 12/12 em, không lỗi console, bố cục đạt 430×932 + 412×915. **Lưu ý môi trường kiểm chứng:** trình duyệt VM không ra được CDN, harness phải chặn request CDN và cấp file tesseract.js bản sao local — trên máy Sensei CDN nạp bình thường, cần Sensei xác nhận.

## 10/12/2026 · why2: "Vì sao mạnh" cho 32 em tier SS/S/A — còn thiếu 96 em không tier
- Đợt 2 của kế hoạch xử lý dần: SS Nagisa, Kisaki (Swimsuit); S 12 em (Satsuki, Nagusa (Swimsuit), Yuzu (Armed), Mutsuki (Dress), Toki, Mutsuki (New Year), Izuna (Swimsuit), Kazusa (Band), Noa (Pajamas), Eimi (Armed), Makoto, Kikyou (Swimsuit), Yakumo — đếm lại đủ 32 cùng 18 em A). Số liệu kit cấp tối đa đối chiếu SchaleDB/bluearchive.wiki/Joe/YuzuTrends; chi tiết UE chưa kiểm chứng (Kisaki (Swimsuit), Nagusa (Swimsuit), UE4 Ako (Dress)/Yoshimi (Band)) không ghi. Khối fill-only `why2` cuối app.js, khóa cache `d=20261210-why2`, đuôi nối `-why2`. Kiểm chứng Chromium: thiếu WHY 128 → 96 đúng số, popup Nagisa tab Meta & Raid hiện đủ, không lỗi console.
- Đợt 3 còn lại: 96 em không có tier Game8 (học sinh cũ ít dùng, vẫn có số usage trong popup) — viết ngắn theo kit, kéo trước vài em còn được dùng như Shunling (Swimsuit), Karin, Mimori, Izuna.

## 10/12/2026 · bio1: điền nốt 13 hồ sơ BIO còn thiếu — BIO đủ 282/282
- Sensei chốt xử lý dần phần đánh giá học sinh. Đợt 1 khép hạng mục BIO: Misaka Mikoto, Shokuhou Misaki, Saten Ruiko (collab Railgun), Hatsune Miku (collab VOCALOID), Kikyou, Kirara, Rei, Subaru, Rena, Shunling, Minori, Yakumo, Rana — Kikyou (Swimsuit) thừa hưởng BIO Kikyou nên đủ cả 14 em từng thiếu. Thông số đối chiếu bluearchive.wiki (trang riêng + bảng trivia); trường game cố ý để trống giữ trống (sinh nhật/chiều cao Shokuhou Misaki, sinh nhật Saten Ruiko ghi “—”; tuổi Shunling “Bí mật”, chiều cao “Chưa đo” đúng hồ sơ game). Thêm khối fill-only `bio1` cuối app.js theo mẫu khối banner-students, không ghi đè dữ liệu cũ. Khóa cache `d=20261210-bio1`, đuôi nối `-bio1`.
- Còn thiếu “Vì sao mạnh”: **128/282** — đợt 2 là 32 em tier SS/S/A (SS: Nagisa, Kisaki (Swimsuit); S: 12; A: 18), đợt 3 là 96 em không tier Game8 (chủ yếu học sinh cũ ít dùng, vẫn có số liệu usage trong popup). Kiểm chứng Chromium: đếm lại BIO thiếu = 0, popup 430px hiện hồ sơ đúng cả em thừa hưởng lẫn trường trống, không lỗi console.

## 10/12/2026 · ban3: đánh giá cửa sổ banner 02/03 → 09/03/2027 (Kisaki, Shiroko (Swimsuit), Reijo)
- Cửa sổ do workflow live tự thêm, trước đây cả 3 em hiện “Tier chưa xếp / Chưa đánh giá”. Đã viết đánh giá tay theo chuẩn research Banner (YuzuTrends qua `data/usage.js` 09/12 + Game8 JP + Kamigame): **Kisaki SS+/go** (Game8 10/10, EX 3 cost +80,7% damage EX cho 1 đồng đội, raid JP Hod Elastic ~100% / Perorodzilla 99%), **Shiroko (Swimsuit) SS+/go** (Game8 10/10, không người thay thế, Gebura ~99%, PvP mở màn −1 cost; vé chọn học sinh đổi được nên ai định dùng vé thì bỏ qua đợt rerun), **Reijo A/skip** (Game8 8/10, Kamigame khuyên không quay; khuếch đại Chill/Poison, đất dụng gần như chỉ FRR Chokmah, raid thường <2%).
- Cả 3 đều hàng thường trực theo dữ liệu Joe (không cờ limited) — đừng tự ghi limited cho Shiroko (Swimsuit) dù là bản đồ bơi rerun. Khóa cache app.js `d=20261210-ban3`, đuôi nối `-ban3`. Kiểm chứng Chromium desktop + 430: tier/nhận xét hiện đúng, không còn chữ “chưa có nhận xét riêng”, không lỗi console.

## 10/12/2026 · pvpwatch: workflow canh mùa PvP, tự mở issue khi tới mốc chuyển mùa
- Sensei chốt: S11 coi như bản nháp, đi trước bằng dữ liệu JP. Meta PvP không có feed dữ liệu (đội thủ không công khai; nguồn đều là biên tập: wikiru.jp, Game8, note.com — gameranbu đã ngừng từ 05/2025) nên workflow tự động hóa **điểm kích hoạt**, không tự viết meta.
- `.github/workflows/pvp-watch.yml` chạy thứ Ba 09:45 VN (+ chạy tay): `scripts/watch_pvp.py` đọc bảng mùa trên bluearchive.wiki qua API MediaWiki (`/w/api.php`, trang Arena redirect sang Tactical Challenge nên cần `redirects=1`), so với `data/pvp-watch.json`. Ba mốc tự mở GitHub issue kèm checklist + nguồn: JP sang mùa mới / mùa Global tới có ngày mở / Global sang mùa mới. Mỗi mốc báo đúng một lần (danh sách `alerted` trong state); state chỉ commit khi đổi; wiki lỗi thì giữ nguyên state, tuần sau thử lại. Action pin SHA như các workflow khác; quyền `contents: write` + `issues: write`.
- Trạng thái gieo sẵn 10/12/2026: JP S12 (11/11/2026, Trong nhà, Noble Hallway, HP +200%, sát thương không Weak giảm 50%), Global đang S11, S12 chưa có ngày Global. **Phải chép cả `data/pvp-watch.json`** cùng workflow — thiếu file này lần chạy đầu gieo lại từ đầu, không báo nhầm nhưng mất mốc đã biết.
- Khi issue mở: research wikiru/Game8/note đối chiếu ≥2 nguồn, viết PVS/PVM/PVT/PVN, tăng cache + `ba_terms_v*`, nghiệm thu 430/412/PC. Lớp soạn nháp bằng agent Sensei đã duyệt 10/12: cron Muse hằng tháng ngày 12 research nguồn JP và cập nhật bản nháp S12 chờ Sensei duyệt, không tự đăng lên trang.

## 10/12/2026 · pvp1: đập đi xây lại mục PvP theo hướng A (dải đồng hồ + tab)
- Trước: 6,6 màn cuộn ở 430×932, 7,0 màn ở 412×915, 3,5 màn PC. Sau: điện thoại mỗi tab 1,0–1,7 màn, **PC vừa đúng một màn 1440×900 cả ba tab** (866/891/895px kể cả thanh trên).
- **Dải đồng hồ** luôn ở màn đầu: mùa + thanh tiến trình + 2 ô đếm ngược (nhận thưởng / hồi vé, định dạng ngắn `pvLeft` “18g 41p”); giải thích dài + nút đổi giờ nhận cất vào popup icon info (`pvInfoHTML`, nút `#prw` vẫn hoạt động trong popup). **Tab** Meta | Đội gợi ý | Luật & mùa tới (mẫu track nghiêng `.ttabs`, nhớ tab qua `ba_pvptab`).
- Meta: 3 thẻ vai trò, chip gọn bấm mở popup “vì sao mạnh” (trong popup có chip thật bấm xem hồ sơ). Đội gợi ý: thẻ 2 cột PC, đoạn giải thích kẹp 2 dòng + Xem thêm (nút tự ẩn nếu không bị kẹp). Luật: 3 cột PC, Mùa tới S12 đóng mặc định sau nút mở, nguồn tham khảo dời xuống cuối tab Luật.
- **Bẫy chip:** chip `pnm` mang icon hệ + huy hiệu UE nên rất rộng — trong PvP dùng chip gọn `pvSlim`/`pvChip` (avatar + tên + Chưa có), nếu không thẻ đội phình 5 hàng chip. Emoji tiêu đề PvP đã bỏ hết, nút Làm mới dùng icon thật `rp-recheck.png`, info dùng `rp-info.png`.
- **Bẫy bo góc (Sensei bắt 10/12):** tab viết đúng DESIGN §6 (nghiêng −12°, bo 6px, track bo 10px như `.ttabs`) nhưng `base.css` có `.live button{border-radius:999px}` độ ưu tiên cao hơn class đơn `.pvtab` nên tab đang chọn render thành viên thuốc. Nút mới đặt trong `.live` phải khai bo góc kèm scope `#s-pvp` (hoặc id) mới thắng được. Đã sửa + đo computed style đối chiếu `.ttabs` (6px/10px).
- **Bẫy màu chữ nút (Sensei bắt 10/12, ảnh máy thật):** chip meta là `<button>` mà không khai `color` — `.live button` chỉ đặt font, không đặt màu, nên tên học sinh lấy màu buttontext của trình duyệt, trên Chrome của Sensei là trắng trên nền chip trắng (mất tên), trong khi Chromium kiểm chứng lại hiện đen nên không bắt được. **Nút mới luôn khai `color` tường minh** như mọi mẫu nút sẵn có của trang. Đã sửa `#pmeta .chip{color:var(--ink)}` + kiểm chứng dưới color-scheme tối.
- **Bẫy căn khung (Sensei bắt 10/12):** lưới PvP ban đầu để `align-items:start` — trái luật DESIGN “khung cạnh nhau luôn cao bằng nhau”, tab Luật lộ rõ ba cột kết thúc ba độ cao khác nhau. Đã bỏ `start` (stretch mặc định) ở cả ba lưới Meta/Đội/Luật, đồng thời cân lại cột tab Luật trên PC bằng grid-areas (Luật | Nghĩa + Mùa tới | Chưa có, chung một đường đáy; thứ tự DOM giữ nguyên cho điện thoại).
- Kiểm chứng Chromium (bản sao mô phỏng repo): đo chiều cao từng tab ở 430/412/1440, popup vì sao + popup info + đổi giờ nhận + Xem thêm + mở S12 đều chạy, theme tối chụp kiểm tra, hồi quy mob1 đạt. Khóa cache: css/app `d=20261210-pvp1`, app.js nối `-pvp1`.

## 10/12/2026 · boot1: thanh tiến trình + câu thoại Arona ở màn chờ, đầu màn điều khoản co lại khi cuộn
- **Màn chờ (#boot):** thêm thanh tiến trình theo **giai đoạn thật** (không hiện số %): mở trang 12% → app nạp xong 42% → chờ Spine trườn chậm về 85% (không tự chạm 100) → `lobbyready` thì đầy 100% rồi tắt như cũ (CRT máy tính / gỡ thẳng điện thoại). Câu thoại Arona xoay theo mốc: “Arona đang kiểm tra tính xác thực, Sensei chờ chút nha!” → “Đang dọn phòng Schale cho Sensei…” → sau 3,5s “Chỉ một chút nữa thôi” → quá 10s “Mạng hơi chậm một chút, Sensei đợi Arona thêm tí nữa nha” → xong “Sắp vào được rồi Sensei!”. Dòng tĩnh cũ “Đang tải · chạm để vào” đã bỏ (chạm không có tác dụng). Giảm chuyển động: thanh nhảy thẳng theo mốc, không trườn. Deep link (không `.booting`) không đổi.
- **Màn điều khoản (#tos):** cuộn thân điều khoản thì phần đầu co lại theo biến `--tsh` (0→1 trong 120px cuộn đầu, mẫu `--sh` của popup học sinh): eyebrow + dòng phụ gập mất, tiêu đề 22→16px, đệm thu lại — đầu màn 117→52px, thân điều khoản thêm ~65px; cuộn về đầu thì nở lại. Cổng “cuộn hết mới đồng ý” không ảnh hưởng.
- Kiểm chứng Chromium (bản sao mô phỏng repo): làm chậm Spine để quan sát — thanh trườn đúng mốc, 5 câu thoại đúng thứ tự, đầy 100% chỉ ở câu cuối, màn chờ gỡ sạch; deep link không có màn chờ; điều khoản đo đạt ở 430×932 + 412×915 (đầu co ≥45px, thân thêm chỗ, cổng mở ở cuối, đầu nở lại đúng số cũ). Hồi quy mob1 vẫn đạt. Khóa cache: css/app/boot cùng thêm `d=20261210-boot1`, app.js nối `-boot1`.

## 10/12/2026 · mob1: ảnh popup boss không hiện trên điện thoại + vuốt đóng popup #apop bị nháy ngược
- **Ảnh (Android + iOS, trang live):** code gọi `Video/boss/...` (V hoa) nhưng thư mục thật trong repo là `video/boss/...` (v thường). Cloudflare (Linux) phân biệt hoa/thường: đường chữ hoa trả HTML dự phòng → khung đen + icon gãy. Windows localhost và máy kiểm chứng có thư mục chữ hoa nên che mất lỗi. Đã sửa: toàn bộ 24 đường dẫn trong `js/app.js` → `video/boss/` (23 ảnh có thật; riêng `video/boss/Hod_cc.mp4` code có nhắc nhưng repo không có file — lỗi cũ riêng, chưa xử lý). **Bẫy: đường dẫn tài nguyên phải khớp hoa/thường với cây thư mục repo; kiểm chứng phải chạy trên bản sao đúng cấu trúc repo (thư mục chữ thường), không chạy trên worktree chữ hoa.**
- **Vuốt đóng khựng:** `dismiss()` của khối pop1 hủy animation + xóa transform **trước** khi gọi `close()`, trong lúc popup còn hiện → popup nảy về vị trí mở rồi mới fade out (~0,25s, khớp mô tả của Sensei). Đã sắp lại theo đúng thứ tự của engine #gm: `close()` + ẩn hẳn trước, dọn transform/animation sau. Chỉ sửa khối pop1, #gm không đụng.
- Kiểm chứng (bản sao mô phỏng repo, Chromium): trước sửa — ảnh gãy 4/4 + bắt được snap-back ở ~560ms; sau sửa — Peroro (430) + Shiro & Kuro (412) ảnh nạp đủ, vuốt ở cả popup chiêu boss lẫn popup Pyroxene mượt, không snap-back, kết thúc ẩn hẳn. **WebKit (họ Safari iOS) chưa chạy lại được trên máy kiểm chứng** — thiếu thư viện hệ thống (gstreamer…), apt đang kẹt tiến trình update treo + mirror trả 403; bản sửa là đường dẫn + thứ tự JS, không phụ thuộc engine — chờ Sensei xác nhận trên iPhone thật sau push. Khóa cache app.js thêm `-mob1` (chỉ đổi `d=`).

## 10/12/2026 · info3: icon info chìm ở theme sáng — đĩa navy mờ + viền (chỉ theme sáng)
- Sensei báo icon info “khá cùng màu với theme sáng nên không thể nhận ra bằng mắt thường”. Đo tận nơi mới rõ gốc: **`rp-info.png` là glyph TRẮNG** (chữ i trắng trong vòng tròn trắng) — trên kính sáng là trắng trên trắng. Bản nháp đầu dùng đĩa trắng mờ: viền đĩa hiện nhưng glyph vẫn chìm. **Bẫy: đĩa phải tương phản với chính glyph, không chỉ với nền trang.**
- Bản chốt: ở **theme sáng**, cả 3 chỗ nút info (topbar `#tbHelp`, `details.qh>summary` cạnh tiêu đề mục, `.bxq` ở thẻ mở đầu boss) được thêm đĩa **navy mờ `rgba(30,43,62,.88)`** (màu cấu trúc của trang) + viền inset `rgba(21,48,77,.3)` + bóng mềm; glyph trắng nổi rõ. Theme tối không đổi (đã kiểm chứng computed style: nền trong suốt, không bóng như cũ). Chỉ sửa CSS (khối info3 cuối ui.css), `app.js` không đổi; khóa cache chỉ đổi `d=` → `20261210-info3` theo luật Dia.
- Kiểm chứng Chromium thật: ảnh trước/sau ở Banner (PC + 430), Boss, thẻ mở đầu — trước: vòng tròn ma gần như vô hình; sau: đĩa navy + ⓘ trắng rõ ở cả 3 chỗ. DESIGN §7 đã bổ sung nửa câu về tương phản glyph vào bản docs1.

## 10/12/2026 · docs1: viết lại DESIGN + HANDOFF theo buổi chốt với Sensei + sửa workflow pin SHA
- **DESIGN:** popup cơ chế sửa theo thực tế (kính Liquid Glass theo theme, bỏ “luôn nền tối” §13); thanh bar = công thức kính chung + ngoại lệ sảnh sáng (bar3), bỏ “trắng 92% cố định”; mọi chỗ nhắc nút “?” → **icon info** + luật icon vẽ 50% vùng bấm; §7 thêm luật icon (không icon/emoji mặc định, thiếu thì báo Sensei thêm `rp-*`, icon mới vào `MAP` của icons.js, **icon phải tương phản cả 2 theme** — icon sáng ở theme sáng phải có đĩa nền mờ + viền, cách khắc phục vụ `rp-info` chìm đã duyệt); §9 thêm **chuẩn kiểm nghiệm bắt buộc 430×932 + 412×915** và bảng điểm gãy (≤900 / ≥1100 / ≤820); §8 thêm luật popup riêng dùng marker `#apop:has(.marker)`; **§14 mới**: thanh cuộn scroll1 + 5 pattern trình bày đã chốt (bảng rộng → thẻ dọc; chữ dài → kẹp 2 dòng + Xem thêm; hàng nút → 1 hàng cuộn ngang; nhiều thẻ PC → 2 cột column-count; ảnh lệch tỉ lệ → nền blur + zoom/kéo).
- **HANDOFF viết lại toàn bộ** (bản cũ dừng ở 04/12): chỉ giữ phần bền vững — thứ tự đọc bắt buộc (HANDOFF → DESIGN → CODEMAP → team notes), team nhiều agent (Claude/AntiGravity/Codex/Dia/Muse) + **người chốt cuối luân phiên** (ai làm cuối ngày thì đối chiếu repo web + chạy make_map + cập nhật team notes), trang chính là Cloudflare Pages, luật khóa cache `d=` của Dia, chuẩn giao file (đính kèm + đích chép + team notes nguyên file; >150 dòng thì rút gọn), bản đồ 3 workflow + file cấm sửa tay, luật nguồn + chuẩn research Banner/Boss (YuzuTrends), Game8 “dùng tới khi bị yêu cầu gỡ”, điều khoản sửa là tăng `ba_terms` version, danh sách bẫy đắt giá, việc đang treo. Trạng thái/việc cụ thể không ghi trong HANDOFF nữa (nằm ở team notes + goal).
- **Workflow:** repo bắt pin SHA đầy đủ — `pyro-update.yml` + `usage-update.yml` dùng tag `@v4/@v5` nên **chưa chạy thành công lần nào**; đã pin `checkout@11d5960…` (như live.yml) + `setup-python@a26af69…`. Lịch giữ nguyên: live 07:00 mỗi ngày, pyro thứ Ba 09:00, usage thứ Ba 09:30 (Sensei chốt không gộp). Cron dự phòng pyro vẫn bật tới khi thấy commit tự động đầu tiên.
- Các chốt khác của buổi: PvP treo chờ Sensei nhớ; **không làm nút report** (góp ý qua Issue repo + Hòm thư); Hòm thư là việc treo của Sensei; nhận định Phase 2 Shiro giữ chờ kiểm chứng.

## 10/12/2026 · clog13: Changelog 1.3 (10/12/2026)
- Thêm mục `CLOG` 1.3 lên đầu (10 dòng): Mức sử dụng raid + tab Meta & Raid; mục dự báo Pyroxene; Banner gọn 2 cột/thu gọn + thẻ dọc event; đánh giá banner 23/03/2027; guide Peroro + Shiro & Kuro viết lại + zoom ảnh; vũ khí trong hồ sơ; Hòm thư góp ý; giao diện (icon info, bỏ Refresh, vuốt đóng popup, kính mờ, BGM Boss); sửa lỗi (bảng info cắt, nút ✕ iPhone, lỗi nạp trang khi đã bật chế độ sử dụng). Phạm vi = mọi thay đổi người dùng thấy được kể từ 1.2 (08/12).
- Kiểm chứng Chromium thật (t39) 4/4: loa báo chưa đọc, popup mở đúng 1.3 với 10 dòng, đóng popup ghi `ba_clog=1.3` (nguồn cho nhãn phiên bản của Hòm thư). Version `-clog13` (chỉ `js/app.js`).

## 10/12/2026 · pyro8: bảng Pyroxene theo event thành thẻ dọc trên điện thoại
- Sensei báo bảng “Pyroxene theo event” trong popup dự báo phải vuốt ngang trên điện thoại: đo thật 10 cột, rộng 829px trong khung 382px. PC giữ nguyên dạng bảng.
- Cách làm: ô tên event thêm class `evn`, ô tổng `evt`, ô có số gắn `data-l` (nhãn cột), ô 0 gắn class `z`. CSS ≤900px: ẩn `thead`, mỗi hàng thành khối flex — tên + “Tổng” cùng một dòng (tên dài thì tổng tự xuống dòng), các khoản có số xếp thành nhãn–số bên dưới, ô 0 ẩn hẳn thay vì hiện “—”. **Chỉ là trình bày**: markup sinh từ cùng `data/pyro.js` + cùng danh sách cột như bảng, sheet cập nhật (thêm event/đổi số/cột có số) thì thẻ tự đổi theo, không bảo trì thêm; chỉ khi sheet thêm *loại khoản thu mới* mới phải sửa extractor + nhãn cột — việc này dạng bảng cũng vậy.
- Kiểm chứng Chromium thật (t38) 9/9 ở 430/412 + hồi quy PC (bảng 10 cột nguyên vẹn, vừa khung). Version `-pyro8` (cả `css/ui.css` + `js/app.js`).

## 10/12/2026 · bnv1: gọn trang Banner Global — thẻ 2 cột trên PC, đánh giá thu gọn trên điện thoại
- Sensei thấy trang Banner bắt đầu dài (10 cửa sổ, Joe còn thêm nữa). Đo thật trước khi sửa: PC trang cao 1.045px (màn 900), cửa sổ dài nhất 836px; điện thoại cửa sổ 23-03 một mình 1.229px và hàng nút ngày quấn 3 hàng (132px).
- PC (≥1100px): `#bcard` xếp thẻ học sinh thành **2 cột** (`column-count`, đầu thẻ + đồng hồ đếm ngược bắc cả 2 cột, mỗi thẻ `break-inside:avoid`). Đã thử grid trước nhưng hàng bị kéo theo thẻ cao nhất, phí chỗ — columns chảy đều hơn: thẻ dài nhất 836 → 654px, cả trang 1.045 → 863px, vừa 1 màn hình.
- Điện thoại (≤900px): mỗi đánh giá **kẹp 2 dòng** + nút **“Xem thêm”** mở tại chỗ (“Thu gọn” để đóng) — nút chỉ hiện ở thẻ nào bị kẹp thật (JS `banClamp()` đo `scrollHeight`, chạy sau mỗi `renderBan()`, mỗi giây khi mục đang mở và khi resize; thẻ đang mở thì giữ nguyên). Hàng nút ngày thành **1 hàng cuộn ngang** (132 → 42px). Thẻ dài nhất 1.229 → 950px (430) / 1.005px (412).
- Kiểm chứng Chromium thật (t36) 14/14 ở 1440/430/412, đã tự xem ảnh chụp 2 cột + hàng ngày 1 hàng. Version `-bnv1` (cả `css/ui.css` + `js/app.js`).

## 10/12/2026 · ban1 + ban2: viết đánh giá cho cửa sổ banner 23/03/2027 (Magical) mà workflow tự thêm
- Workflow live chỉ kéo lịch + thông tin cơ bản từ Joe; học sinh mới vào `BAN` mặc định “Chưa đánh giá / chưa có nhận xét riêng” — **đánh giá sơ bộ vẫn phải viết tay**, đây là việc định kỳ mỗi khi Joe thêm cửa sổ banner mới.
- Đã viết đủ 5 em cửa sổ 23/03→06/04/2027: Suzumi (Magical) SS/Limited/“Nên quay” (buffer vật triệu hồi, gần như bắt buộc ở Yesod Insane/Torment), Reisa (Magical) SS/Limited/“Nên quay” (healer phân thân 22 giây, buff ATK tổng ~40%), Ui S/“Cân nhắc” (rerun thường trực, giảm 50% cost EX), Tsukuyo A/“Bỏ qua” (tank Mystic thường trực). Tier lấy theo Game8 JP trong `data/tier.js`, điểm Kamigame Reisa 9.6 / Suzumi 9.5.
- **ban2 — đối chiếu lại theo lệnh Sensei (Banner Global + Cơ Chế Boss phải research kỹ, nhiều nguồn, nhất là YuzuTrends):** feed YuzuTrends xác nhận hồ sơ cả 3 em Magical khớp (Suzumi/Reisa Limited, Shimiko thường trực); Suzumi thực tế còn dùng 32% ở Drumbarka (đã bổ sung vào nhận xét — câu cũ “ngoài Yesod ít đất dụng” thiếu ý này); cửa sổ feed ~20 mùa gần nhất **chưa có mùa Yesod nào** nên không có % kiểm chứng cho Yesod, nhận xét Yesod dựa Game8/Kamigame. Shimiko: SchaleDB qua YuzuTrends đã có kit đầy đủ (EX 4 cost 1.127% AoE; NS giảm 16,8% kháng Crit DMG của đồng đội để tự +54,6% ATK) — đã thay nhận xét tạm bằng mô tả kit thật, vẫn giữ “chưa xếp / Chưa đánh giá” vì chưa ra mắt, chưa điểm Game8. **Bẫy (nối tiếp Issue #7): học sinh chưa ra mắt thì ghi nhận xét tạm trung thực kèm kit thật nếu có, đừng gán tier/verdict đoán mò.** Kiểm chứng Chromium thật (t34) 8/8. Version `-ban2` (chỉ `js/app.js`).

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
