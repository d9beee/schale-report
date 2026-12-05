# Schale Report — ghi chú bàn giao nhóm

Cập nhật lần cuối: 2026-11-28 (Asia/Saigon)
Mục đích: ghi trạng thái công việc để Gemini Antigravity, Dia, Claude và Codex tiếp tục cùng một mạch.

## Spine 4.2 lấy thẳng từ game + cảnh tưới cây (Dia, 05/12/2026): sp42a

- **Nguồn mới:** file game Global, tải bằng BA-AD, giải nén thoại bằng BA-AX, xuất Spine bằng AssetStudio (tool để ngoài repo, `D:\BA-tools`). Thay cho các bản Wallpaper Engine 3.8.
- **Đã kiểm tra:** cả 18 file `.skel` đều là Spine 4.2.33. `arona_spr` có cùng động tác với bản 3.8, chỉ khác định dạng. Phòng `arona_workpage_daytime_2` / `nighttime_2` (game 07/2026) có đủ cảnh cũ, thêm Idle_03 (ngày) và Idle_04 (đêm).
- **Code (`app.js …-sp42a`):**
  - `lib()` nạp `Spine/spine-player-4.2.min.js` (bản chính thức trên unpkg). Một trang chỉ chạy một đời trình phát, nên cả 7 nhân vật đổi cùng lúc.
  - `CH` của 7 nhân vật và 2 phòng `_2` đọc ở `Spine/g42/`. `upd()` truyền chế độ physics cho `updateWorldTransform` của bản 4.2.
  - Cảnh mới: `SCN_A[3]` Arona tưới cây, `SCN_P[4]` ngắm chậu cây (Arona + Plana). Cảnh "peek" ban đêm dời sang chỉ số `SCN.Plana.n` (5). Thoại do người dùng nghe rồi chép lại, Dia dịch, người dùng duyệt.
  - `awUrl`: đường dẫn kết thúc bằng `.ogg` đọc từ `Spine/g42/voice/`.
  - Cắt nền shop Sora đọc được cả atlas kiểu 4.x (`bounds:`) và atlas nhiều trang ảnh.
- **Chưa đổi:** thoại ở 5 màn nói chuyện và thoại cũ ở sảnh vẫn dùng mp3 / ogg của Wallpaper Engine (`ap_wp`, `rin_wp`…). Vì vậy không được xoá các thư mục đó.
- **Credits:** thêm dòng nguồn Spine (BA-AD, AssetStudio, Wallpaper Engine cộng đồng, Spine Runtimes).
- Sao lưu trước khi đổi: `_backup\spine42-20261205-1504\` (481 file, hash OK).
- **sp42b, gom một chỗ (người dùng: "đừng để file thừa, gom về 1 chỗ"):**
  - `Spine/` chỉ còn `spine-player-4.2.min.js` và `game/`. Trong `game/` có 9 bộ rig (30 file); `game/voice/` có 134 câu `.ogg` mà trang thật sự phát, tên viết thường.
  - `awUrl` là cách duy nhất ra đường dẫn thoại. Nó nhận `Folder/Name`, `Name.ogg` hoặc `….ogg.mp3`, rồi trả về `Spine/game/voice/name.ogg`. Màn nói chuyện bỏ `K.rd`. `lib()` chỉ còn trình phát 4.2.
  - `spine_tidy.ps1` (không push) dựng `Spine/game` và chuyển mọi thứ khác trong `Spine/` vào `_old`, không xoá. Không chuyển mục nào code còn nhắc tên.
  - `sync_out.ps1` chép mọi file trong `Spine/game`.
  - **Thêm câu thoại mới:** chép file `.ogg` vào `Spine/game/voice/`, thêm tên vào danh sách trong `spine_tidy.ps1`, rồi gọi trong code bằng `Folder/Name`.

## Sửa lỗi điện thoại (Dia, 04–05/12/2026): nz2–nz5, jmap9–jmap12, pf1–pf3, lite1

- **Chống phóng to (nz2):** viewport `maximum-scale=1, user-scalable=no`, `touch-action:pan-x pan-y` (base.css). `boot.js` chặn cử chỉ gesture của Safari và mọi thao tác 2 ngón. Lý do: phóng to làm vỡ bố cục, card và dock trượt sang trái.
- **JFD trên iPhone (jmap9–jmap10, nz3–nz4):**
  - chữ không còn tràn card, card rộng theo màn hình;
  - bản đồ cao đúng `--rbh`, phần trang dưới bản đồ bị cắt đi;
  - `boot.js` chặn kéo trang khi JFD đang mở, trừ khi ngón tay bắt đầu trong vùng cuộn được, như popup dài;
  - popup có `overscroll-behavior:contain`.
- **Lớp mờ ở thanh Safari (jmap11 → jmap12):** đã thử thêm lớp mờ dần nhưng không khác gì nên gỡ. Trên điện thoại, dock bỏ bóng đổ, chỉ giữ viền sáng, áp cho mọi màn. Còn lại vệt sáng của Safari 26 (Liquid Glass), trang không tắt được.
- **JFD trượt từ trên xuống (nz5):** lệnh `scrollTo(0,0)` của JFD chạy theo `html{scroll-behavior:smooth}`. Đã đổi sang `behavior:'instant'`.
- **Android lag khi cuộn (pf1–pf3):**
  - Người dùng thử các công tắc tạm: chỉ khi tắt nền cố định thì mượt, tắt nhân vật động thì không đỡ.
  - Sửa: với `pointer:coarse`, đặt `*{background-attachment:scroll!important}`. Bầu trời sảnh cao `--rbh`, phần dưới lấy màu cuối của gradient.
  - pf2 chỉ áp cho `.screen` nên vẫn lag, pf3 áp cho mọi phần tử. Công tắc thử đã gỡ.
  - **Bẫy:** không dùng `background-attachment:fixed` trên điện thoại.
- **Chế độ nhẹ (lite1):**
  - Trên màn cảm ứng, nếu có 2 mẫu cuộn 1 giây liên tiếp dưới 45 fps thì gắn `html.lite`: tắt kính mờ, khung / dock / popup thành kính gần đặc theo kiểu dự phòng có sẵn.
  - Chỉ nhớ trong lượt xem (sessionStorage `ba_lite`).
  - `?lite=1` ép bật, `?lite=0` ép tắt.
  - Người dùng thử thấy "ổn" (05/12 01:29).

## Tier Game8: giữ tạm, người dùng chốt trong 1 tuần (Dia, 04/12/2026 tối)

- Lý do xem lại: điều khoản Game8 (game8.jp/terms, điều 5 và 7) chỉ cho xem trên Game8, cấm sao chép / đăng lại. `watch_tier.mjs` tải trang tier mỗi ngày.
- **Người dùng chốt (04/12 23:07):** **giữ nguyên** job tier Game8 (cả 66 em mới cũng lấy tier từ đây), không vội. Người dùng gửi thư xin phép Game8 (Dia soạn sẵn bản tiếng Nhật) và tự tìm hiểu nguồn khác, **trả lời trong khoảng 1 tuần (~11/12)**.
- Phương án nếu bỏ Game8 (người dùng nghiêng về "cách 4"): tham khảo nhiều nguồn, người dùng + bạn bè chốt tier, Dia sửa `app.js` bằng tay. Trước khi bỏ cần: tier cho 66 em mới đã duyệt xong. Bộ dò học sinh mới (SchaleDB / API Joe's → Issue) là việc riêng, không dính điều khoản Game8, làm sau.
- **Bẫy (04/12):** Dia từng làm luôn phần bỏ Game8 (xoá job tier, khối `TD`, `data/tier.js`) khi người dùng mới nói "tạm thời", rồi phải hoàn tác. Việc lớn như bỏ một nguồn dữ liệu: **hỏi lại trước khi sửa**.
- 66 em mới lên đúng tier bằng cơ chế sẵn có: `data/tier.js` chứa tier của **mọi** học sinh Game8 ghép được tên (không chỉ roster). Em chưa có thì `RALL` vẫn nhận tier (nhãn ở màn Roster); tích "Có" thì khối `TD` chuyển em vào đúng hàng. Hai tên Game8 chưa ghép được qua API Joe's: シュエリン（水着）, シュン（水着） (Shunling / Shun (Swimsuit)), tạm ở B–C.

## Bản quyền + Credits (Dia, 04/12/2026, `-lic1`)

- Dòng bản quyền thu hẹp phạm vi: **code và chữ tiếng Việt © 2026 d9beee**; hình, icon, dữ liệu game thuộc NEXON Games / Yostar và các nguồn. Sửa ở comment đầu `index.html` + `<meta name="copyright">`, `/*!` đầu `app.js`, `boot.js`, `ui.css`, `base.css`. `SR_ID` và câu console giữ nguyên. README chưa đổi.
- Thêm thẻ **"Credits & bản quyền"** (`#credits`) đầu `section#sources` (màn Học sinh): Blue Archive, SchaleDB, Joe's Blue Archive Tools, Game8 JP, Blue Archive Wiki, dòng icon pack "đang bổ sung" (chờ người dùng tìm tên tác giả; có thể chính là icon "Game Icons" của wiki). Chưa ghi công Spine `ws_2959842788` (có vẻ là Wallpaper Engine Workshop, chưa chắc).
- Chân trang thêm "Code và chữ tiếng Việt © 2026 d9beee".
- Mã cache: `base.css …-icf1-lic1`, `ui.css …-chi8-rst1-lic1`, `boot.js …-spn1-lic1`, `app.js …-all1-rst1-lic1`.

## Roster cho người khác · vòng 1 (Dia, 04/12/2026, `-rst1`, làm lại)

- Bản `-rst1` đầu tiên (đã được người dùng thử, chạy đúng) **bị mất** khi robocopy Documents → thư mục Dia chép đè cả thư mục. Làm lại theo đúng mô tả cũ, trên bản 282 em.
- `RBASE` (cạnh `UEX`): `ba_rbase` = `'demo'` (roster mẫu của chủ trang) / `'empty'` (không ai, UE 0). Chưa chọn = `null`; trình duyệt đã có `ba_roster` hoặc `ba_ue` = `'demo'`, không bị hỏi. `html.rempty` khi roster trống. `rOwn0` trả 0 cho mọi em khi `'empty'`; UE gốc trong code về 0 (trừ em có trong `ba_ue`).
- Popup lần đầu: dùng chung `#apop` (`apOpen`), 2 nút `data-rb` "Xem roster mẫu 216 em" / "Roster trống". Hiện sau màn tải (`lobbyready` + 0,7 s; dự phòng 31 s). Bấm × = tạm roster mẫu, lần sau hỏi lại. Code ở cuối khối ROSTER.
- Màn Roster: nút **"Có hết"** / **"Bỏ hết"** (`#rall` / `#rnone`, chỉ các dòng đang hiện theo tìm + lọc); "Về mặc định" → **"Bắt đầu lại"** (xoá `ba_roster`, `ba_ue`, `ba_rbase`, tải lại, hỏi lại).
- Sảnh: thông báo của chủ trang có class `.owner`, ẩn khi `html.rempty`; thay bằng `.notice.rhint` ("Roster của bạn đang trống" / "Roster của bạn: X học sinh", `#rhT`).
- Máy tính Eligma: `planFor` chỉ lấy học sinh có trong `OWN`; không ai trong kế hoạch thì báo "Roster của bạn chưa có học sinh nào trong kế hoạch này". Eligma mặc định 0 khi roster trống (2.595 khi roster mẫu).
- Còn treo: chữ "216 học sinh" ở Tier list và chân trang chưa ẩn khi roster trống.
- Mã cache: `ui.css …-chi8-rst1`, `app.js …-all1-rst1`.

## Quy tắc giao diện (người dùng nhắc lần 3, 01/12/2026)

- **Thông tin nhanh phải gói trong 1 màn, hạn chế cuộn (02/12/2026).** Chi tiết để trong popup / "Xem nhanh" / nút ?, không rải ra màn chính. Icon thay chữ khi icon đã đủ nghĩa: tên đầy đủ hiện ở nhãn vàng khi rê chuột (kiểu `.lpill::after`, giống nhãn trạng thái ngoài sảnh `#home .tile .ttag`), và vẫn có trong `aria-label`.
- **Các khung nằm cạnh nhau trên cùng một hàng phải luôn cao bằng nhau**, kể cả khi một khung mở rộng hay thu gọn (ví dụ 2 thẻ boss TA/GA khi mở "Xem nhanh"). Dùng `align-items:stretch`, nút chính đặt ở đáy thẻ bằng `margin-top:auto`. Không bao giờ đổi sang `align-items:start` hay cho thẻ cao theo nội dung riêng.
- Khung bị kéo dài mà trống thì xử lý bằng nội dung hoặc bố cục, không bằng cách làm khung thấp hơn khung bên cạnh.
- Phần mở rộng ("Xem nhanh"…) luôn đóng khi mở trang, người dùng bấm mới mở.
- Nguồn / chú thích dài của một khung đặt trong nút **?** cạnh tiêu đề (`details.qh`), không để chữ mờ ở chân khung.

## Đủ mọi học sinh (cả JP) cho Roster cộng đồng: bước 1 = lập danh sách + tải ảnh (Dia, 04/12/2026)

- Mục tiêu (người dùng, 04/12): để chia sẻ cho cộng đồng, trang phải có **mọi học sinh đã ra ở JP**, không chỉ 216 em trong roster của người dùng, để ai cũng tự thêm học sinh của mình.
- **`get_students.ps1`** (script ở gốc repo, không push):
  - Tải `https://schaledb.com/data/en/students.min.json` về `_src/students_en.json`. File cũ được giữ lại kèm giờ chạy, không ghi đè.
  - Lọc học sinh đã ra ở JP (`IsReleased[0]`). So tên với **5 mảng tier** trong `app.js` (từ `const SSP=[` đến `const WHY={`). Không dò cả file, vì phần còn lại có cả tên học sinh chỉ xuất hiện trong lịch banner (Urara).
  - Ghi `_src/students_check.csv` (Id, Name, JP, Global, InApp, HasAvatar, HasPortrait, File) và `_src/students_missing.txt` (danh sách thiếu + avatar ở máy không khớp tên SchaleDB nào).
  - Tải avatar `images/student/collection/<Id>.webp` và ảnh toàn thân `images/student/portrait/<Id>.webp` của học sinh còn thiếu vào **thư mục chờ** `_src/new/Avatar_Collection/`, `_src/new/Portrait_Full/`, đặt tên theo `avFile()` của web. Script không chép vào thư mục thật.
  - **Bước 4 (thêm 04/12 tối):** ghi `_src/new_stat.txt` gồm mã `STAT` (vai trò, đạn, giáp, Striker/Special) và vị trí F/M/B của các em còn thiếu. Kèm **kiểm tra cách quy đổi**: so mã SchaleDB với `STAT` đang có trong app.js, và liệt kê giá trị SchaleDB chưa biết (in thành `?`, ví dụ tên SchaleDB của Corrosive / Composite).
  - Lệnh chạy dùng đường dẫn đầy đủ (`-File "C:\…\get_students.ps1"`). Lệnh dạng `cd "…"; powershell …` hỏng khi dán vào cmd, vì cmd không hiểu `;`.
- **Kết quả lần chạy 04/12 20:02:**
  - SchaleDB có 283 mục JP. Script báo web khớp 217, nhưng thực tế web có 216 em: **Hoshino (Armed) có 2 Id** (10098, 10099; dạng Tank / Attacker). Vậy còn **thiếu 66 em**, tổng sau khi thêm là 282.
  - Thứ tự `IsReleased` = [JP, Global, CN] **đúng**. 11 em JP only: Urara, Manami, Kokoro, Kotone, Anna, Tsumugi, Hifumi (Racing), Kasumi (Swimsuit), Erina, Azusa (Racing), Rana. 55 em còn lại đã có ở Global.
  - ALIAS 0: không có avatar nào ở máy mang tên lạ, nên không có tên gọi khác cần ghép.
  - Tải đủ 66 × 2 ảnh, 0 lỗi. 28 em trong số đó **web đã có sẵn ảnh** (dùng cho Banner).
- **Người dùng chốt (04/12):**
  - Ảnh: **chỉ chép ảnh còn thiếu** vào `Avatar_Collection/` và `Portrait_Full/` (robocopy `/XC /XN /XO`, không đè 28 ảnh có sẵn).
  - Tier: 66 em mới vào **B–C**. Game8 JP tự xếp lại qua `data/tier.js` (khối `TD` trong app.js chuyển hàng theo Game8, cần có `STAT`). Game8 chặn trình duyệt của Dia (lỗi chứng chỉ), nên không tra tay.
  - Roster của người dùng: 66 em mới mặc định **"Chưa có"**, để số liệu và kế hoạch UE của 216 em không đổi.
- **Bẫy (04/12 tối):** robocopy Documents → thư mục của Dia **đè mất bản sửa của Dia** (`get_students.ps1`, `_TEAM_NOTES.md`, `HANDOFF.md`), vì bản trong Documents khác bản của Dia. Khi Dia đang có file sửa chưa đưa về Documents, **không chép Documents → Dia cả thư mục**. Script có thể chạy thẳng trong thư mục của Dia (`$PSScriptRoot`), không cần chép qua lại.
- **Bước sau:** chạy script bản mới để có `_src/new_stat.txt`. Dia đọc phần kiểm tra quy đổi, rồi mới thêm 66 em vào `app.js` (BC, `STAT`, vị trí, mặc định "Chưa có").
- **`new_stat.txt` (04/12 20:22):** mã quy đổi khớp **214/216** `STAT` đang có. 2 em lệch (Kei, Aris (Armed)) chỉ vì SchaleDB gọi giáp Composite là `CompositeArmor`, script chưa có trong bảng. Không em mới nào mang Composite. Không có đạn lạ.
- **Đã thêm vào web (`app.js -all1`, 04/12):**
  - `RNEW` (Set 66 tên, đặt ngay trước `const BC=[`): các em ngoài roster gốc. `BC` nối thêm `...[...RNEW].map(n=>[n,0])` (UE 0).
  - `rOwn0(n)` (cạnh `RDEF`): mặc định "Có" = 0 cho em trong `RNEW`, 1 cho các em khác. `rget` dùng `o:r.o??rOwn0(n)`.
  - `commit` của màn Roster: lưu `o` khi **khác mặc định của chính em đó** (`r.o!==rOwn0(n)`). Trước đây chỉ lưu `o:0`; nếu giữ nguyên cách cũ thì em mới đánh dấu "Có" sẽ bị mất sau khi tải lại trang.
  - `STAT` và vị trí F/M/B: thêm 66 em, lấy y nguyên từ `new_stat.txt`.
  - `index.html`: thêm 1 câu vào ghi chú màn Roster ("các em ngoài roster gốc mặc định là chưa có…").
- **Ảnh hưởng tới các màn khác:** em mới có `STAT` nên ghi chú boss (`noteKeys`, dò theo `STAT`) giờ cũng nhận ra tên như Nagisa, Makoto, Toki, và in chip "chưa có · mượn". Tier list, kế hoạch UE và số liệu sảnh của người dùng không đổi, vì các em mới bị loại khỏi tier khi `o:0`.
- Tên mới `RNEW`, `rOwn0`: đã tra CODEMAP, chưa có ở phạm vi ngoài cùng.

## Học sinh trong ghi chú boss: hàng chip dưới câu (Dia, 04/12/2026, `-chi3`)

- Lỗi người dùng báo: ở Cơ chế boss, các mục Bắt buộc / Cẩn thận / Mẹo và Checklist chỉ có tên học sinh dạng chữ, không có ảnh, đạn, giáp.
- Đã thử chèn chip nhỏ ngay giữa câu. Người dùng chê: giáp và đạn lệch, ảnh quá nhỏ. **Đừng làm lại cách đó.**
- Hiện tại: `noteRow(...text)` (cạnh `MX`) gom tên học sinh trong câu (có trong `OWN` hoặc `STAT`, tên dài khớp trước, mỗi tên một lần), rồi in **một hàng chip `nm()` cỡ thường** (`.keys.sk-k`) ngay dưới ghi chú. Câu giữ nguyên chữ.
- **Bẫy (04/12, làm sảnh trắng 2 lần):** lúc đầu hàm tên `stuRow`, trùng với `function stuRow(...)` ở màn Banner. Một `const` trùng tên với hàm có sẵn là **SyntaxError cho cả file**, nên `app.js` không chạy dòng nào: mất thẻ sảnh, mất Spine. Đã đổi thành `noteRow` (`-chi4`). **Trước khi đặt tên hàm / biến mới ở phạm vi ngoài cùng, phải tra CODEMAP_lines.md xem tên đó đã có chưa.**
- `-chi5` (04/12, người dùng chốt): hàng chip nằm **trong khung "Cách xử lý"** (cuối khung, chung một khối), chỉ lấy tên trong câu Cách xử lý. Tên ở câu mô tả skill phía trên vẫn là chữ bấm được (wrapStu), không thêm chip.
- **`-chi6` (04/12): ĐÃ GỠ HẾT.** Người dùng thấy bản chi5 "lệch tùm lum", nên quay về bản gốc: ghi chú boss chỉ có tên học sinh dạng chữ bấm được, không còn chip. Đã xoá `STUN` / `STURX` / `noteRow`, 3 chỗ gọi hàm và 3 dòng CSS `.mx .sf…/.sk-k`. Người dùng hẹn "mai tính" lại cách hiện ảnh học sinh ở đây.
- **`-chi7` (04/12, người dùng tự đề xuất, đã xác nhận):** tên học sinh trong câu **"Cách xử lý" và checklist** được thay **tại chỗ** bằng chip `nm()` cỡ thường (ảnh, vai trò, đạn, giáp, UE). Hàm `pillTxt(text)` (cạnh `MX`) chỉ thay chữ nằm giữa các thẻ HTML. Câu mô tả skill phía trên giữ chữ bấm được. Chữ của Cách xử lý bọc trong `<div class="sft">`: `.sf` là flex cột (dùng chung với ô thông tin thẻ học sinh), nếu không bọc thì mỗi mảnh chữ / chip sẽ thành một dòng (lỗi của lần làm trước). CSS ở cạnh `.sf .sl2`.
- **`-chi8` (04/12, người dùng chốt thay chi7, vì chip trong câu vẫn lệch đạn/giáp):** câu "Cách xử lý" và checklist giữ chữ thường, **tên học sinh KHÔNG bấm được** (bọc `.nostu`, đã thêm vào `STU_SKIP` của wrapStu). Ngay dưới là **một hàng chip** của các học sinh có tên trong câu đó (`noteKeys`), như bản chi4. Ở boss, hàng chip nằm ngoài khung `.sf` (đặt trong khung thì lệch, bản chi5). `pillTxt` đã bỏ.
- **`-pos1` (04/12):** popup học sinh, ô **Position** hiện 2 lần (chữ "Front" + ảnh pos-front.png, mà ảnh đã có sẵn chữ FRONT). Đã bỏ phần chữ, chỉ giữ ảnh (`alt` / `title` vẫn có tên cho trình đọc màn hình). Sửa trong `stuInfo`.
- Áp dụng cho `sk` (`e` + `f`) và checklist (cả 2 chỗ `must.map`).
- Lỗi cũ sửa luôn: ô "Cách xử lý" dùng class `.sf`, **trùng tên** với ô thông tin trong hồ sơ học sinh (flex cột), nên chữ đậm bị tách dòng. Sửa bằng `.mx .sf{display:block}`.
- Làm lại sau khi người dùng dán bản sao lưu lúc 01:40 ngày 04/12. Bản sao lưu đó có `-icf1`, `lk6`, `jmap8`, nhưng chưa có phần này.

## Dọn thư mục Icons thành thư mục con (Dia, 04/12/2026, `-icf1`)

- **Cấu trúc mới** (người dùng chọn "cất thừa + chia thư mục con"):
  - `Icons/brand/`: `schale.png`, `schale2.png` (favicon vẽ bằng JS), `stu.png` (favicon tạm trong `<head>`), `apple-touch-icon-white.png`, `ba-logo.png`.
  - `Icons/badge/`: mọi `rp-*`, `st-*`, `home.png`. Đây là icon thay emoji, `js/icons.js` gắn bằng `'Icons/badge/'+f`.
  - `Icons/game/`: `Role_*` (roleIc, rDisc, bộ lọc trong index.html), `pos-*` (posIc, bộ lọc), `Type_Attack` / `Type_Defense` (`css/base.css`).
  - `Icons/jfd/wiki/`: giữ nguyên chỗ cũ. Chỉ đẩy 14 file web dùng; khoảng 75 file còn lại để dành cho các mùa sau, không đẩy.
- **Chuyển vào `_old/Icons/`** (bằng `icon_tidy.ps1`, chỉ chuyển, có log):
  - `sheet/` (các mảnh cắt từ `Game_Icon_2.webp`, không dòng code nào dùng)
  - `Game_Icon_2.webp`
  - `ui-*`, `ui-preview.html`, `menu-*`
  - các icon thẻ cũ không còn dùng: `raid`, `pvp`, `stu` (bản cũ), `task`, `team`, `calc`, `tip`, `buff`, `heal`, `card`…, kèm `Type_*_s`, `apple-touch-icon-black`
  - 15 bản trùng tên ngắn trong `jfd/wiki` (`arm-*`, `ter-*`, `rule-*`, `boxcat`, `coin`, `ref-select`…)
- **Cách xác định file nào được dùng:** `icon_refs.ps1` liệt kê **mọi dòng có `Icons/`** trong code (51 dòng). Không tin `icon_inventory.ps1`, vì script đó dò theo tên file nên báo sai cả hai chiều:
  - Báo USED nhầm khi tên trùng một từ trong code, ví dụ `raid'`, `index.html`.
  - Báo không dùng cho 14 icon JFD, vì tên được ghép lúc chạy (`JG_+'...'`).
- **Bẫy:**
  - Thêm icon mới thì đặt đúng thư mục con. Thêm emoji vào `MAP` của icons.js thì file phải nằm trong `badge/`.
  - Không đặt file lẻ ở gốc `Icons/` nữa.
  - Sửa code và chạy `icon_tidy.ps1` phải đi cùng một lần đẩy; đẩy lệch nhau thì icon vỡ.
  - **Bẫy PowerShell (lỗi ngày 04/12):** hàm phụ trong `icon_tidy.ps1` ban đầu tên là `Mv`. Nhưng `mv` là tên tắt có sẵn của `Move-Item`, và tên tắt được ưu tiên hơn hàm, nên `Move-Item` chạy thẳng (không kiểm tra, không ghi log):
    - File đầu tiên của mỗi nhóm bị đổi tên thành file không đuôi: `schale.png` → `brand`, `Role_DamageDealer.png` → `game`, `home.png` → `badge`.
    - Sau đó toàn bộ file lẻ trôi vào `_old/Icons/`.
    - Không mất file nào. `icon_fix.ps1` trả lại tên cho 3 file (có kiểm tra phần đầu file đúng là PNG) rồi xếp lại các file vào thư mục con.
    - **Đừng bao giờ đặt tên hàm trùng tên tắt có sẵn** (`mv`, `cp`, `rm`, `ls`, `cd`, `cat`, `echo`, `sort`, `copy`, `move`, `del`…). Dùng tên dạng Động-từ-Danh-từ như `Move-Safe`.
- Mã cache: `base.css …-cr1-icf1`, `ui.css …-jmap5-icf1`, `app.js …-apcd1-icf1`, `icons.js …-jfd1-icf1`.
- **jmap6 (04/12):** người dùng báo: cuộn xuống ở màn nào cũng thấy bản đồ JFD.
  - **Nguyên nhân:** dòng `#s-jfd.screen{display:block!important}` của jmap5 thắng luật ẩn `.screen{display:none}`, nên màn JFD luôn hiện.
  - **Cách sửa:** chỉ đặt `display:block` cho `#s-jfd.screen.on`.
  - **Bẫy:** muốn đổi `display` của một màn thì luôn ghi `.screen.on`, đừng ghi `.screen`.
  - Mã cache: `ui.css …-icf1-jmap6`.
- **jmap7 (04/12):** người dùng gửi ảnh `error/lỗi JFD.png`: trên điện thoại cao, thẻ Shooting bị cắt mép trái, thẻ Coming soon bên phải bị cắt mép phải.
  - **Nguyên nhân:** bản đồ vuông `W = chiều cao`, nên khung chỉ thấy khoảng 55% chiều ngang bản đồ. Các thẻ lại trải rộng đúng khoảng 55% đó, không còn lề, nên máy nào cao hơn là bị cắt.
  - **Cách sửa:** `.jloc` kẹp `left` vào dải đang thấy, có trừ nửa thẻ và lề 8px. Độ lệch bản đồ tách ra biến `--ml` để dùng chung. Thẻ có thể dịch vào trong một chút so với toà nhà, nhưng không bao giờ ra ngoài mép.
  - Xoá dòng nền `#s-jfd.screen{background:… fixed}` cũ, vì nó không còn tác dụng (luật jmap5 đã ghi đè).
  - Mã cache: `ui.css …-icf1-jmap7`.
- **jmap8 (04/12):** trên điện thoại chữ "COMING SOON" tràn ra ngoài thẻ.
  - **Nguyên nhân:** lòng thẻ chỉ rộng khoảng 7 `fz`, mà chữ đặt cỡ 2.2 `fz`.
  - **Cách sửa:** ở cỡ ≤900px, `.jcard.cs i` giảm còn 1.45 `fz`. Máy tính giữ nguyên.
  - Mã cache: `ui.css …-icf1-jmap8`.

## JFD mở khoá hẳn + tài nguyên icon từ wiki (Dia, 03/12/2026, `app.js -jfo1`)

- **Card JFD ở sảnh** luôn vào được màn hướng dẫn, kể cả giữa các mùa (người dùng chốt "mở khoá hẳn").
  - `jfdTile` bỏ `.lock` / `aria-disabled`, luôn có `.open`. Nhãn hiện "Đang mở" hoặc "Sắp mở".
  - FRR vẫn khoá như cũ. Hàm chặn click `.tile.lock` vẫn dùng cho FRR.
- **Lịch Shooting đợt 22/12 khớp với ảnh game** (`error/popup.PNG`): 09:00 22/12 → 01:59 29/12 giờ VN, giáp Special (khiên xanh), Ngoài trời.
  - Wiki gọi đây là **Shooting Exercise 16**: boss **Box Cat**.
  - Phase 3: Box Cat +100% HP, +hồi cost nếu đội có ≥2 Damage Dealer.
  - Phase 4: +900 hồi cost; Box Cat còn ≥60% HP thì giảm 80% damage EX nhận vào.
  - Hai icon luật trong ảnh game khớp với `rule-cost` / `rule-exdown`.
- **`get_jfd_assets.ps1`** (script tải về, không đẩy):
  - Mỗi lần chạy, script **tự hỏi wiki API** lấy danh sách mới, gồm (1) mọi ảnh trên trang Joint Firing Drill và (2) mọi file có tên bắt đầu bằng `TimeAttack` (toàn bộ icon luật / địa hình / giáp).
  - Ảnh tải về `Icons/jfd/wiki/`, giữ nguyên tên wiki, rồi chép 14 tên ngắn mà web dùng vào `Icons/jfd/`.
  - Mùa sau chỉ cần chạy lại: file đã có thì bỏ qua.
  - `Icons/jfd/wiki/` là kho dự trữ, không đẩy cả thư mục (khoảng 100 file). Mùa mới cần icon nào thì thêm một dòng vào `$short` rồi chạy lại.
  - **Bẫy 403 (v3):** `bluearchive.wiki` (trang + API) trả 403 cho PowerShell **dù đã có User-Agent**, vì lớp chống bot chỉ cho trình duyệt. Vì vậy script **không gọi API** nữa:
    - Danh sách khoảng 90 file được Dia đọc qua trình duyệt ngày 03/12 rồi ghi thẳng vào script.
    - Script chỉ tải từ máy chủ ảnh `static.wikitide.net`.
    - Mùa mới có icon mới thì nhờ Dia đọc lại danh sách wiki và thêm dòng vào script.
    - Trong danh sách có `TimeAttack_BG.png`, có thể là ảnh nền gốc của chế độ JFD (chưa xem). Mọi URL đều đọc từ wiki API (`/w/api.php?action=query&prop=imageinfo`), không đoán.
  - Giáp Special trong dữ liệu game tên là `ArmorType_Unarmed`.
  - `ref-select.png` chỉ để tham khảo, không đẩy.
- **Màn JFD "y chang game"** (`app.js -jmap1`, `ui.css -jmap1`):
  - **Khung bản đồ `#jfdMap`** nằm trên cùng màn JFD. Ảnh `BG/BG_Joint_Firing_Drill.webp` là hình vuông, nhìn qua một khung rộng 2.17:1 (điện thoại 1:0.85).
  - **3 thẻ địa điểm** đặt theo toạ độ trên bản đồ (`--x` / `--y`):
    - **Sân vận động** = mùa này hoặc mùa tới: dải "Đang mở" / "Mùa tới", ảnh kẻ địch, tên `<Loại> Drill`, nút **Thông tin**.
    - **Toà nhà giữa** và **sân bóng phải**: "Coming soon ???" như trong game.
  - **Nút Thông tin** mở popup dùng chung `#apop` (Esc đóng được), giống "Next Season Information": tên + giờ VN, luật đặc biệt (địa hình, giáp, `ri`), thưởng (coin), nút Xác nhận.
  - Dưới mỗi hàng icon có dòng chữ giải thích, vì điện thoại không có tooltip.
  - Mọi kích thước tính bằng `cqw` (container query), nên thẻ luôn nằm đúng trên toà nhà ở mọi độ rộng.
  - **Bẫy:**
    - Icon nằm ở `Icons/jfd/`: phải chạy `get_jfd_assets.ps1` trước. Thiếu file thì icon tự ẩn (`onerror`).
    - Thêm luật mùa mới: thêm key vào `JRI` và tải icon cùng tên.
  - Đợt Shooting 22/12 có thêm `n:16`, `tm`, `r` (luật từng phase) và `ri`. Bỏ `u:1` vì ảnh game đã xác nhận.
  - **jmap2:** script v3 tải đủ 89/89 file, nhưng bước chép tên ngắn không chạy (log không có dòng COPY). Vì vậy web **dùng thẳng tên wiki trong `Icons/jfd/wiki/`** (`JFE` / `JRI` / `JARI` / `JTER` trong `app.js`), bỏ hẳn tên ngắn. Khi đẩy, chỉ đẩy những file `wiki/` mà web đang dùng (xem danh sách trong HANDOFF / tin nhắn), không đẩy cả thư mục.
  - **jmap3 (04/12):** người dùng: ảnh game chỉ là **mẫu nội dung**, còn giao diện phải theo ngôn ngữ thiết kế của web. Popup JFD làm lại theo popup khắc hệ:
    - Phần đầu `.aph` theo màu giáp địch, có ảnh kẻ địch.
    - Dải ngày dùng `whenHTML` chung của web.
    - Tiêu đề mục dùng `.aph5`.
    - Mỗi dòng `.jrl` gồm icon game và chữ.
    - Bỏ nút "Xác nhận" (đóng bằng × / Esc như mọi popup). Bỏ `jDT` và CSS `.jpop` kiểu game.
    - **Bẫy:** ảnh mẫu từ game là để lấy *nội dung*, không chép *giao diện*.
  - **jmap4 (04/12), theo người dùng:**
    - Nút **Thông tin** = nút vàng `.go` chung của web.
    - Nhãn mùa = bong bóng trạng thái của sảnh: **vàng "Mùa tới"**, **hồng "Đang mở"**.
    - Thẻ địa điểm = kính của card sảnh: trắng mờ (tối: xanh đêm); "Coming soon" = kính xám như card khoá.
    - **Bản đồ đầy màn hình:** khung `.jmap` cao bằng màn hình (`container-type:size`). Ảnh vuông `W = max(rộng, cao)` phủ kín khung, trượt để điểm (`--fx`, `--fy`) nằm giữa, không lộ mép ảnh. Mọi kích thước thẻ theo `W`.
    - Điện thoại dọc chỉ thấy khoảng 55% giữa ảnh, nên kéo toạ độ thẻ vào trong (`jl1 .2`, `jl3 .64`).
    - **Ẩn tạm** mục "Joint Firing Drill · cho người mới" (`section#jfd hidden`). JS vẫn điền nội dung, bỏ `hidden` là hiện lại.
  - **jmap5 (04/12):**
    - Nút Thông tin canh giữa thẻ: `.go` chung có lề / nghiêng riêng nên bị lệch trái → `align-self:center` + `margin:auto`.
    - **Bản đồ chính là cả màn:** bỏ ảnh nền phòng của `#s-jfd`, ẩn `.cast`, `.pane` không lề / không giới hạn rộng / không kính. `.jmap` cao `100dvh - thanh trên`, không bo góc.
  - **apcd1 (04/12):** đồng hồ đếm ngược trong popup JFD đứng im. Nguyên nhân: `whenHTML` chỉ tạo `.cd`, còn việc cho nó chạy là của từng màn (TA/GA, FRR `#fgrid`). Đã thêm một `setInterval` 1 giây cho **mọi `.cd` trong `#apop`**, chỉ chạy khi popup mở và tab đang hiện.
    - **Bẫy:** chỗ mới nào dùng `whenHTML` thì phải có người cho `.cd` chạy.
- **Chưa có:** icon Credit trong phần thưởng (ảnh game có), vì chưa có file credit đã xác minh.

## README viết lại (Dia, 03/12/2026)

- **Bố cục mới:**
  - Phần đầu căn giữa: logo `Icons/apple-touch-icon-white.png` (nền trắng nên hiện rõ ở cả hai chế độ của GitHub), nút "Mở trang" và huy hiệu shields.io.
  - Bảng 10 mục, phần sảnh Arona/Plana, phần cách dùng có ghi chú TIP / NOTE, phần góp ý.
- **Bẫy:**
  - Không dùng `Icons/schale.png` làm logo README, vì nét trắng có thể chìm trên nền trắng.
  - Mục Bản quyền và Tài nguyên game giữ **nguyên văn**, không được xoá.

## Loading chờ Spine sảnh vẽ xong mới vào (Dia, 03/12/2026, `boot.js -spn1`, `app.js -spn1`, `ui.css -spn1`)

- **Lỗi:** màn loading tắt khi `#lobbyCast` có một `canvas`. Nhưng canvas được tạo ngay lúc Spine bắt đầu, khi học sinh chưa hiện. Ngoài ra loading còn tắt khi quá 6 giây hoặc khi người dùng chạm vào.
- **Sửa (người dùng: chưa tải xong Spine thì chưa cho vào sảnh, cả điện thoại lẫn máy tính):**
  - `app.js` có hàm `ready()`: đặt `window.lobbyReady=1` và phát sự kiện `lobbyready` sau 2 khung hình.
  - `ready()` được gọi ở 4 chỗ:
    - cảnh phòng học tải xong (`sceneIntro`, sau khi hiện cảnh);
    - cảnh lỗi;
    - rig không có cảnh;
    - cả 2 rig lỗi (`lobbyFallback`).
  - `boot.js` chờ `lobbyready` và tối thiểu 0,6 giây. Bỏ chạm-để-bỏ-qua. Con trỏ chuột thành `progress`.
- **Bẫy:** còn mốc an toàn 30 giây để trang không bao giờ bị khoá vĩnh viễn nếu tín hiệu bị lạc. Đừng xoá mốc này.

## Chặn xoay ngang trên điện thoại (Dia, 03/12/2026, `ui.css -rot1`, `index.html #rot`)

- **Lỗi:** iPhone xoay ngang rộng khoảng 932px, quá 900px nên web tự dùng **bản máy tính**. Nhưng màn chỉ cao khoảng 430px nên vỡ: chữ tràn ra ngoài card, nhãn đè lên card hàng trên, card chạm mép phải (`error/IMG_2500.png`).
- **Người dùng chốt:** chặn luôn, không cho xoay.
- **Làm thế nào:**
  - Trang web không khoá được hướng xoay trên iOS Safari, nên dùng `#rot`: một lớp phủ toàn màn hình nhắc xoay dọc, z-index cao nhất.
  - Chỉ hiện khi đủ cả 4 điều kiện: cảm ứng + ngang + cao dưới 500px. Máy tính, iPad và cửa sổ máy tính kéo hẹp không bao giờ dính.
  - Trang vẫn tải sẵn bên dưới, xoay dọc lại là hiện ngay.
- **Bẫy:** muốn hỗ trợ xoay ngang sau này thì xoá khối "ROTATE BLOCK" trong `ui.css` và `#rot` trong `index.html`, rồi làm bản rút gọn cho màn thấp.

## Sảnh điện thoại: bố cục A, mặt người không bao giờ bị chữ che (Dia, 03/12/2026, `ui.css -pA1`, `bossfit.js -pA1`)

- **Nguyên tắc** (người dùng: chữ hoặc nhãn che mặt là "điều tối kị"):
  - Card có mặt học sinh hoặc boss luôn là dải ngang: chữ một bên, mặt bên kia. Đó là TA/GA, Cơ chế boss, Banner, PvP, Học sinh, Kế hoạch UE, FRR.
  - Card không có mặt mới được làm ô nhỏ: Nhiệm vụ, Roster, JFD.
- **Thứ tự mới:**
  - Dải ngang: TA/GA → Cơ chế boss → Banner → PvP → Học sinh → Kế hoạch UE → FRR.
  - Hàng cuối gồm 3 ô: Nhiệm vụ, Roster, JFD.
- **Xen kẽ cho đỡ đơn điệu:** Cơ chế boss, PvP và UE có mặt bên **trái**; chữ, bóng chữ, bong bóng trạng thái và lớp mờ chuyển sang phải.
- **Phần đặt mặt boss** trong `bossfit.js` biết thêm `#tBoss`, `#tFrr` và biết lật bên.
- **Lỗi được sửa luôn:** trước đây Cơ chế boss nằm trong ô rộng khoảng 90px, tên card đè lên mặt boss.
- **Bẫy:**
  - FRR khoá có chữ trắng, nên lớp mờ phía chữ phải tối ở cả hai giao diện, không thì chữ trắng nằm trên nền trắng.
  - Mọi hàng giữ 124px (`--sc`), xem bẫy `-lk6`.
- **pA2 (cùng ngày):** người dùng cho Cơ chế boss xuống sau FRR.
  - Thứ tự dải ngang: TA/GA → Banner → PvP → Học sinh → Kế hoạch UE → FRR → Cơ chế boss.
  - Xen kẽ lại: **Banner, Học sinh, FRR** có mặt bên trái. Ba card này nằm trong khối CSS và trong `flip` ở `bossfit.js`.
  - Viền sau chữ của FRR: trắng khi mở mùa ở giao diện sáng, tối khi khoá.
- **Khôi phục:** xem `_backup/lobby-phone-A/RESTORE.md`. Toàn bộ CSS của bố cục này nằm trong một khối có dấu START / END.

## Sảnh: học sinh bị phóng to, mất mặt khi thu nhỏ cửa sổ máy tính (Dia, 03/12/2026, `app.js -rbh1`)

- Lỗi: `--rbh` là chiều cao của phòng và nhân vật ở sảnh điện thoại, khối "phone room backdrop".
  - Code cũ: cửa sổ hẹp hơn cao thì lấy **cạnh dài nhất của màn hình**. Trên máy tính đó là chiều ngang monitor, ví dụ 2560px.
  - Hậu quả: phòng và nhân vật phóng quá to, mặt nằm dưới khung hội thoại. Người dùng thấy khi thu nhỏ cửa sổ.
- Sửa: chỉ máy cảm ứng (`(hover:none) and (pointer:coarse)`) giữ cách cũ, để chống giật thanh địa chỉ iOS. Máy dùng chuột lấy `innerHeight` và đọc lại mỗi lần resize.
- DevTools giả lập điện thoại cũng báo `pointer:coarse`, nên vẫn thử được đúng như iPhone.

## Sảnh: ô JFD / FRR khoá, bố cục điện thoại, bỏ video loading (Dia, 03/12/2026, `ui.css -lk3`, `app.js -lk1`, `boot.js -novid`)

- **Ô khoá (mọi kích cỡ):** giữa hai mùa, JFD và FRR vẫn hiện, có ổ khoá và dòng "mở sau … ngày", nhưng **không cho vào**.
  - `app.js`: bắt click ở pha capture trên `#home .tile.lock`, chặn mở màn, rung nhẹ bằng class `.nope`.
  - Đặt `aria-disabled` theo trạng thái.
  - Đã bỏ luật cũ ẩn ô khoá trên điện thoại.
- **Bố cục điện thoại (người dùng chọn):** lưới 4 cột.
  - Hàng 1: Nhiệm vụ bên trái, rộng 2 cột. Cơ chế boss và Roster bên phải, mỗi ô 1 cột, cộng lại bằng một ô JFD.
  - Hàng 2: JFD cạnh FRR.
  - Hai hàng cao bằng nhau (`--sc`, tối thiểu, tăng theo bề rộng). Thứ tự dùng `order`, không đổi HTML.
  - **Bẫy (`-lk5`):** luật gốc `.tiles{grid-auto-rows:118px}` cố định mọi hàng 118px. Ô cao hơn sẽ tràn xuống đè hàng dưới khi kéo rộng cửa sổ. Trên điện thoại đổi thành `minmax(118px,auto)`. **Đổi kích cỡ ô sảnh thì kiểm tra luật này trước.**
  - **Bẫy (`-lk6`):** ô sảnh nghiêng 8°, góc chìa ra ngoài khung tan 8° × cao / 2. Ô cao hơn sẽ sát mép màn hình hơn. Mọi hàng trên điện thoại cao 124px (`--sc` = min-height của các ô dài), nên khoảng cách tới mép đều nhau. **Không cho ô sảnh điện thoại cao hơn 124px.**
- **Màn loading:** máy tính giờ giống điện thoại, nền phẳng màu theme và logo SCHALE xoay. Đã xoá `<video>` trong `index.html`, phần video trong `boot.js` và CSS `#boot video`.
  - `Videos/loading.mp4` và `loading.webm` không còn được dùng. Không xoá, người dùng tự chuyển vào `_old/` nếu muốn.

## Phím Esc nhẹ hơn (Dia, 03/12/2026, `app.js -esc1`)

- Trước đây, mỗi lần bấm Esc trang quét **mọi phần tử** bằng `getComputedStyle` để đoán có popup nào đang mở không. Cách này chậm và hay đoán sai. Lỗi này còn treo từ vòng 3b.
- Giờ chỉ kiểm tra 3 popup: `#gm.on` (hồ sơ học sinh), `#hpop.on` (nút "?"), `#apop:not([hidden])` (bảng khắc hệ).
- Thứ tự chạy: bộ xử lý của `route` gắn trên `window`, pha capture, nên chạy **trước** bộ xử lý Esc của popup học sinh (gắn trên `document`, pha capture). Lúc đó popup vẫn `.on`, nên Esc chỉ đóng popup, không đóng màn.
- **Thêm popup mới thì phải thêm selector của nó vào dòng này.**
- `-esc2`: lần đầu sót ô nguồn "?" cạnh tiêu đề khung (`details.qh`, có ở TA/GA, Banner, FRR). Bấm Esc khi ô đó đang mở thì đóng cả màn. Người dùng báo ở TA/GA và Banner. Giờ Esc đóng `details.qh[open]` trong màn đang mở trước, trả focus về nút "?", rồi dừng.

## Icon tiêu đề JFD "Cách chơi" (Dia, 03/12/2026, `icons.js -jfd1`)

- Lỗi: 4 tiêu đề 🔓 🎫 📶 🤝 không có trong `MAP` của `icons.js`, nên hiện emoji thay vì icon game. Người dùng báo 🤝.
- Thêm vào `MAP`, dùng lại icon có sẵn: 🔓 → `rp-lock`, 🎫 → `rp-recruit`, 📶 → `rp-attack`, 🤝 → `rp-students`. Nếu thiếu file thì tự quay về emoji.
- **Thêm emoji mới vào chữ thì phải thêm vào `MAP`**, hoặc dùng emoji đã có trong `MAP`.

## Hoshino (Armed): 2 thẻ Tank / Dealer (Dia, 03/12/2026, `app.js -form1`)

- Người dùng chọn: màn Học sinh có **2 thẻ** "Hoshino (Armed) · Tank" và "Hoshino (Armed) · Dealer". Roster, sao, UE, level, kỹ năng, đội gợi ý vẫn là **1 học sinh** "Hoshino (Armed)", đúng như trong game.
- `FORM` (đầu `app.js`): tên thẻ → [tên học sinh, mã role]. `fBase(n)` trả về tên học sinh của một thẻ.
- `avFile` dùng `fBase`, nên cả 2 thẻ dùng ảnh của Hoshino (Armed).
- Mỗi thẻ có `STAT` riêng: chép của học sinh, chỉ đổi `r`, bỏ `r2`. Nhờ đó huy hiệu role, ô Role trong hồ sơ và bộ lọc role đều theo dạng.
- `VIEW` dựng danh sách thẻ cho từng hạng: thẻ dạng nằm đúng chỗ của học sinh. Nếu `data/tier.js` có khoá "Tên · Dạng" thuộc hạng khác thì thẻ đó chuyển sang hạng ấy, xếp cuối.
- `stuInfo(f)`: role lấy theo thẻ, còn tier, UE, banner, bio lấy theo học sinh. `openStu` truyền `fBase` cho sao, UE và tab Kỹ năng.
- `watch_tier.mjs`: thêm `FT` đổi nhãn dạng Game8 (`タンク` → Tank, `アタッカー` → Dealer), ghi thêm khoá "Hoshino (Armed) · Tank/Dealer". **Chưa kiểm chứng** Game8 có dùng đúng hai nhãn này không. Nếu không khớp, thẻ dạng chỉ nằm theo hạng của học sinh.
- Số "x em" trên tiêu đề mỗi hạng vẫn đếm học sinh, không đếm thẻ.
- Thêm học sinh đổi dạng khác (ví dụ Shun (Swimsuit) / Shuelin khi Global ra): chỉ cần thêm 2 dòng vào `FORM`, và nhãn dạng vào `FT` nếu cần.

## PR #2 của thanhhfishyu (03/12/2026): đã duyệt, chép giống hệt vào bản local

- `watch_tier.mjs`: API tách Hoshino (Armed) thành "/ Tank" và "/ Dealer" có chung tên JP, nên script coi là trùng và bỏ qua. Hàm `glob()` bỏ phần " / …" trước khi ghép tên.
- `boot.js`: bỏ nguồn `loading.webm`, vì file này chỉ có trên máy, chưa bao giờ lên repo (404 trên trang thật). `boot.js?v=20261203-nowebm` giữ đúng như PR, để lúc gộp không xung đột.
- PR còn ghi 2 tên không ghép được: `シュン（水着）` và `シュエリン（水着）`. **Không phải lỗi.** Đây là 1 học sinh đổi dạng (giống Hoshino (Armed)), ra ở JP ngày 24/06/2026 (Dengeki Online, GAME Watch). Global chưa có, API tên học sinh cũng chưa có (học sinh cuối danh sách là Urara). Khi Global ra, API thường thêm dạng "Shun (Swimsuit) / …", `glob()` sẽ ghép được. Lúc đó cần kiểm tra lại tên Global và thêm học sinh vào roster.

## Sửa icon sai trong "?" ở sảnh (Dia, 03/12/2026, `app.js -hlp1`)

- Lỗi: câu "Nút 🌙 đổi giao diện" hiện ra icon địa hình Trong nhà, vì `icons.js` đổi 🌙 → `rp-indoor` và ☀ → `rp-outdoor` (icon địa hình JFD).
- Sửa: HELP dùng `{thm}`, được thay bằng 2 hình SVG mặt trăng / mặt trời giống nút `#thm`. `icons.js` bỏ qua svg.
- **Không dùng 🌙 / ☀ trong chữ để nói về giao diện sáng/tối**: hai emoji này đã thuộc về địa hình JFD.

## Bản quyền / dấu tác giả (Dia, 03/12/2026, `-cr1`)

- Người dùng **chưa muốn mở mã nguồn**: không thêm LICENSE, nghĩa là mọi quyền được bảo lưu.
- Bản quyền ghi tên **d9beee** (chủ repo).
- `README.md` có mục Bản quyền: không được sao chép / đăng lại / làm trang riêng khi chưa xin phép. Tài nguyên game thuộc chủ sở hữu game.
- Trên trang: dòng `<p class="cred">` "Schale Report · © 2026 d9beee · dự án fan" ở góc dưới phải sảnh (desktop), giữa dưới các ô (điện thoại). Lúc đầu đặt trong `.meta-line` nhưng khung `.notice` bị ẩn ở sảnh nên không hiện (`-cr2` sửa).
- Trong code:
  - `<meta name="author">`, `<meta name="copyright">` và comment bản quyền trong `<head>`;
  - comment `/*! … */` ở đầu `app.js`, `boot.js`, `ui.css`, `base.css` (dạng `/*!` được giữ lại kể cả khi ai đó nén file);
  - `SR_ID='SR-d9beee-2026-11'` ở đầu `app.js`, in ra console một lần. Bản chép nào còn chuỗi này là bằng chứng.
- **Đừng xoá các dấu này khi dọn code.**

## Icon tab = logo SCHALE (Dia, 03/12/2026, `app.js -fav1`)

- Người dùng chọn dùng lại `Icons/schale.png` và `Icons/schale2.png` (logo trắng, nền trong suốt), bỏ bản SVG tự vẽ.
- `setFav(t)` trong `js/app.js`, gọi từ `setThm`. Logo được đổi màu bằng canvas (`source-in`) và đặt trên ô 64px bo góc, **trắng đen** (người dùng chọn):
  - sáng: `schale.png` màu đen `#111` trên nền trắng;
  - tối: `schale2.png` màu trắng trên nền đen `#111`.
- Mỗi theme chỉ vẽ một lần (cache trong `FAV`). Đổi theme bằng nút thì icon đổi theo.
- `Icons/stu.png` trong `<head>` chỉ là icon tạm cho tới khi JS chạy.
- `icon_export.html` (không push): xem trước và tải `apple-touch-icon.png` 180px (bản ban ngày) cho iPhone. Người dùng đã duyệt bản trắng đen.
- `index.html` dùng `<link rel="apple-touch-icon" href="Icons/apple-touch-icon-white.png">`. Người dùng tự lưu ảnh từ `icon_export.html` (nút tải không chạy trong bản xem trước).
- iOS chỉ nhận một icon màn hình chính, nên dùng bản nền trắng. `apple-touch-icon-black.png` để dự phòng, không dùng trên trang.

## Hồ sơ học sinh: hàng thông tin cố định (Dia, 02/12/2026)

- `stuInfo()` trong `js/app.js`: dòng trên cùng chỉ còn Tier + UE (hoặc "Bạn chưa có").
- Bên dưới là hàng ô `.sfacts`, mỗi ô `.sf` có nhãn nhỏ, **luôn theo thứ tự: Type (Striker/Special) · Role · ATK · DEF · Position**.
- Dữ liệu lấy từ `STAT` trước. Học sinh chỉ có trong banner thì lấy từ dòng banner. Ô nào thiếu dữ liệu thì không hiện.
- Hoshino (Armed) có 2 role, hiện "Tank / Dealer" trong cùng ô Role.
- Ô Type cùng kiểu với nhãn trên thẻ màn Học sinh (`.scard .sl`): chữ IN HOA, đậm 800, chữ trắng trên viên màu. Màu do người dùng chọn: Striker đỏ `#BB302E`, Special xanh `#2D69F6`. Nhãn trên thẻ màn Học sinh cũng đổi sang 2 màu này cho đồng bộ.
- Cache key: `ui.css?v=…-bdg1-sf3`, `app.js?v=…-bdg1-sf2`.

## Icon trang mới: đang chờ ảnh của người dùng (Dia, 03/12/2026)

- **Icon cũ:** `Icons/stu.png` (thẻ in-game thu nhỏ: viền trắng, chữ nhỏ, nền pastel), mờ ở 16–32px. `index.html` **vẫn dùng icon này**.
- **Đã thử:** SVG halo + tâm ngắm (`Icons/favicon.svg`) kèm `icon_export.html`.
  - Người dùng thấy xấu, sẽ tự tìm ảnh.
  - Đã trả `index.html` về `stu.png`.
  - Hai file thử: **không push**, người dùng chuyển vào `_old/`.
- **Khi có ảnh:**
  - favicon PNG vuông 512×512 (nền đặc hoặc trong suốt);
  - `apple-touch-icon.png` 180×180, không trong suốt, không bo góc;
  - thêm `<link rel="apple-touch-icon">` và đổi `?v=`.

## Tier tự cập nhật từ Game8 JP (Dia, 03/12/2026, -tier1)

- **Trước đây:** job "tier" (mỗi ngày 07:00 VN) chỉ đọc bảng lịch sử thay đổi (更新履歴) rồi mở PR báo tin; tier vẫn sửa tay.
  - Bảng lịch sử **không ghi học sinh mới**: dòng mới nhất là 29/01/2026, trong khi Urara (SS+) và Manami (S) đã có tier từ 25/11.
- **Giờ:** `scripts/watch_tier.mjs` (giữ tên file, viết lại) đọc **toàn bộ** các bảng SS+ / SS / S / A / B / C.
  - Mỗi hạng được nhận theo tiêu đề `最強キャラXランク(TierN)の評価`, học sinh lấy từ alt của ảnh ở ô đầu mỗi dòng.
  - Ghép tên JP → Global bằng `searchTags` của API `ba.joexyz.online/api/v1/students` (ví dụ `カヨコ（正月）`).
  - Chuẩn hóa: NFKC, bỏ khoảng trắng và `＊`. Dạng `ホシノ（臨戦・アタッカー）` bỏ phần sau `・`. Tên JP trùng giữa 2 học sinh thì không dùng.
  - Ghi `data/tier.js` (`window.TIER={u:ngày Game8,t:{tên Global:hạng}}`) và `tier_pr.md`, **chỉ khi có hạng đổi**.
  - Workflow mở / cập nhật 1 PR (nhánh `tier-watch`). Người dùng merge thì trang đổi.
  - **An toàn:** SS+ / SS / S / A có dưới 5 học sinh, hoặc tổng dưới 100, thì script báo lỗi và không ghi gì (Game8 đổi giao diện).
  - Lần chạy đầu (chưa có `data/tier.js`): so với tier viết tay trong `app.js`, chỉ xét học sinh trong roster.
- **PR ghi rõ:**
  - đổi hạng (`cũ → mới`);
  - học sinh mới có tier;
  - học sinh không còn trong bảng;
  - tên JP không ghép được (thường là học sinh chỉ có ở JP);
  - dấu ⚠️ cho học sinh trong roster vào SS+ / SS / S / A mà chưa có "Vì sao mạnh" (vẫn viết tay vào `WHY`).
- **`js/app.js`:** ngay sau `STAT['Hoshino (Armed)'].r2`, mỗi học sinh trong roster có hạng Game8 khác thì được chuyển sang mảng đó.
  - Dòng giữ nguyên UE và mô tả.
  - Lên SS+ / SS: lấy slot và đạn từ `STAT`, mô tả từ `WHY`. Không có `STAT` thì không chuyển.
  - `RALL` (màn Roster) cũng nhận hạng mới.
  - Không có `data/tier.js` thì giữ tier viết tay.
- **`index.html`:** thêm `<script src="data/tier.js">` sau `live.js`, không có `?v`.
  - Trước khi PR đầu tiên được merge, file này 404, vô hại.
- **`data/tier_g8.json`:** không còn dùng. Người dùng tự chuyển vào `_old/` (Actions không xóa file).
- **Chưa chạy thử được** (máy làm việc không vào mạng). Người dùng bấm "Run workflow" ở tab Actions sau khi push.
- Cache key: `app.js …-tier1`.

## Rà soát code vòng 3c · compact.js, bossfit.js, icons.js (Dia, 03/12/2026, -aud3c)

- **`compact.js`:** `run()` bỏ qua hàng đang ẩn trên máy tính.
  - Trước đây đồng hồ TA ở sảnh đổi chữ mỗi giây, `MutationObserver` gọi `run()`, nên mọi thẻ sảnh bị gỡ / gắn `.cmp` và đo lại bố cục, kể cả khi đang mở màn khác.
  - Hàng hiện lại thì kích thước đổi từ 0, `ResizeObserver` tự kiểm lại.
  - Ở ≤900px vẫn gỡ `.cmp` như cũ.
- **`bossfit.js`:** thêm dòng đầu ghi rõ file chứa 2 khối riêng (khung mặt boss + Dock thu nhỏ khi cuộn). Code không đổi.
  - Không tách file, để khỏi phải xóa / dời file.
- **`icons.js`:** không có lỗi.
  - Bảng emoji → icon và bộ quét chữ đều gọn.
  - Ánh xạ `'👆'` giữ lại vì vô hại (không còn nút 👆, nhưng có thể còn chữ khác dùng).
- **`a11y.js`:** không dùng lớp nào đã xóa.
- Cache key: `compact.js` và `bossfit.js` `…-aud3c`.

## Rà soát code vòng 3b · chuyển màn, vuốt cạnh, màn có hội thoại (Dia, 03/12/2026, -aud3b)

Người dùng cho làm luôn, không cần xác nhận.

- **Nút 👆 vẫn còn ở 6 màn có hội thoại:** nút được tạo ở khối dựng cast (`TK`, gần `CAST`), không phải trong `stageTalk`.
  - Sau lần sửa trước, bấm vào không làm gì. Đã xóa khỏi HTML dựng sẵn.
  - Trong `stageTalk` cũng xóa `zones()` và `FX` (code thừa do lần sửa trước để lại), cùng dòng chèn `.fx` (cast đã có sẵn `.fx`).
- **CSS chết đã xóa** (không còn phần tử nào dùng):
  - `.l2hint` (rule chính, z-index ở màn hội thoại, giao diện tối, cỡ chữ điện thoại, danh sách xiên −12°);
  - `.fx .zb`, `.fx .zb:after`.
  - `css/base.css` và `js/a11y.js` không dùng hai lớp này.
- **Vuốt cạnh để quay lại:** tốc độ hất trước chỉ đo bằng 2 sự kiện cuối (cùng lỗi với popup học sinh).
  - Nay đo trên 100ms cuối (`g.p`, hàm `speed`).
  - `tidy` nhận tham số thay vì mượn biến `g` toàn cục (trước phải gán `g=q` rồi `g=null` quanh mỗi lần gọi).
- **Zoom chuyển màn (`zoomScr`):** bỏ biến `phone` và nhánh `if(!phone)`.
  - `route()` không bao giờ zoom ở ≤900px, nên `phone` luôn là `false`.
  - Thêm comment ghi rõ zoom chỉ chạy trên máy tính.
- **Ghi lại, chưa sửa:** phím Esc ở `route` quét `getComputedStyle` của mọi phần tử trong `body` để tìm popup đang mở.
  - Nặng, nhưng chỉ chạy khi bấm Esc trên máy tính.
  - Muốn đổi sang danh sách popup cụ thể thì cần thử kỹ trên máy tính.
- Cache key: `…-aud3b` (app.js + ui.css).

## Popup học sinh: bỏ mức "nửa", luôn mở toàn phần (Dia, 03/12/2026, -sht3)

- Người dùng chọn bỏ mức nửa màn hình (vẫn thấy lag sau `-sht2`). Sheet giờ chỉ có một mức: full.
- **Đóng:**
  - kéo thanh, ảnh, hoặc phần chữ (khi chữ đang ở đầu) xuống >60px, hoặc hất xuống;
  - kéo ít hơn thì bật về chỗ cũ.
  - Enter / Space trên thanh kéo cũng đóng.
- **Đã xóa:** lớp `.full`, `--off`, `stops()`, `settle()`, double-click / Enter đổi nửa⇄full, cuộn chuột để mở full, vuốt lên để giãn.
- Nếu còn lag khi CUỘN chữ, nghi phạm kế tiếp: header co theo cuộn (`--sh` đổi `grid-template-rows` mỗi khung hình, ở khối `@media (max-width:760px)` "collapsing header").
- Cache key: `…-sht3` (app.js + ui.css).

## Sửa lỗi do vòng 3a gây ra: ban ngày bị theme Plana + nút 👆 ở màn có hội thoại (Dia, 03/12/2026)

- **Nguyên nhân:** khi xóa nút 👆 ở sảnh, vẫn còn dòng `document.querySelector('#lobbyCast .l2hint').title=o.info` trong `show()` (Spine sảnh).
  - Dòng đó báo lỗi trước `setThm`. Lỗi rơi vào `.catch`, nên code tưởng Arona hỏng và gọi Plana.
  - Kết quả: ban ngày lên Plana + theme tối.
  - Đã xóa dòng đó, và xóa `info` (chuỗi chỉ dùng làm tooltip cho nút).
- **Màn có hội thoại** (`stageTalk`: Rin, Aoi, Ayumu, Sora, Momoka, Plana FRR):
  - nút 👆 riêng vẫn gọi `drawGrid` (đã xóa), bấm vào là báo lỗi. Đã xóa nút, hàm `draw` và dòng gán `hint.title`;
  - giữ lớp `.fx` (tim, gợn, má hồng) và `zones()` (nhận vùng chạm).
- **Bài học:** xóa một phần tử thì phải đọc hết mọi chỗ gọi tới nó, trong toàn bộ `app.js`, không chỉ khối đang sửa.

## Popup học sinh: hết giật (Dia, 03/12/2026, -sht2)

- **Nguyên nhân giật:**
  - sheet đổi `height` khi kéo / snap, nên trình duyệt tính lại bố cục cả popup mỗi khung hình;
  - thêm `backdrop-filter` của kính phải làm mờ lại mỗi khung hình.
- **Nay sheet luôn cao full.** Mức "nửa" = trượt xuống `--off` (`calc(26dvh - 10px)` ở ≤760px).
  - Kéo, snap và đóng đều chỉ dùng `transform`.
  - JS: `at()` đọc vị trí thật (`DOMMatrix` m42); `stops()` đo `--off`; `close()` tự trượt từ chỗ đang đứng.
  - ≥761px: một mức full như cũ.
- **Điện thoại (≤760px):** sheet bỏ `backdrop-filter`, nền `var(--paper)`; ảnh `.gl:before` bỏ blur.
- Cache key: `app.js` và `ui.css` `…-sht2`.

## Popup học sinh (bottom sheet) trên điện thoại: hết nảy (Dia, 03/12/2026)

Khối BOTTOM SHEET trong `js/app.js`.

- **Lỗi "vuốt xuống không đóng mà nảy lên xuống":**
  - Tốc độ vuốt trước chỉ đo bằng 2 sự kiện cuối. Cú nhích 1–2px lúc nhấc ngón tay bị hiểu là "hất lên nhanh", nên sheet bật lên full rồi lại tụt.
  - Nay đo trên 100ms cuối (`d.p`, hàm `speed`). Quyết định theo quãng kéo thật:
    - kéo xuống >60px (hoặc hất xuống >0.5px/ms) thì **đóng**, ở cả nửa lẫn full (người dùng chọn "Luôn đóng");
    - ở mức nửa, kéo lên >40px (hoặc hất lên) thì full;
    - nhỏ hơn thì về chỗ cũ.
- **Lỗi "mở full nảy rất nhiều":**
  - `--sh` (độ co của ảnh) chưa chặn giá trị âm. iOS kéo quá đầu trang cho `scrollTop` âm, nên ảnh phình quá 210px.
  - Nay `Math.max(0, …)`.
- **Bỏ việc tự mở full khi chữ cuộn quá 60px** (chữ cuộn, ảnh co và sheet giãn cùng lúc).
  - Nay ở mức nửa, vuốt lên trên phần chữ thì kéo chính sheet theo ngón tay (giống Apple Maps).
  - Chữ chỉ cuộn khi sheet đã full.
- Hàm `drag()` dùng chung cho thanh kéo, ảnh và phần chữ (bỏ 2 bản tạo `d` lặp nhau).
- Cache key: `app.js?v=…-sht1`.

## HANDOFF.md (Dia, 03/12/2026)

- Thêm `HANDOFF.md` ở thư mục gốc: cách làm việc, luật thiết kế rút gọn, các bẫy đã gặp, trạng thái và việc tiếp theo.
  - Đọc file này đầu tiên mỗi phiên mới.
  - Cập nhật mục "Trạng thái" và "Việc tiếp theo" sau mỗi vòng.
- Không push (ghi chú nội bộ).

## Rà soát code vòng 3a · JS gộp trùng + bớt việc chạy nền (Dia, 02/12/2026)

- Định dạng ngày "dd/mm" giờ VN có 3 bản giống nhau (`dshort`, và `dd` trong `renderLive` lẫn `renderFrr`).
  - Chỉ còn `dshort`, nay đặt cạnh `VN` (trên `renderLive`) để dùng được ngay lúc tải trang.
- `curBan()` trước chạy `findIndex` 2 lần, nay chỉ 1 lần.
- `tkGet` / `tkPut` (Nhiệm vụ) và lưu âm lượng / tắt tiếng BGM nay đều dùng helper chung `LS`.
  - Định dạng lưu không đổi: `"50"`, `"1"` vẫn đọc được.
- Nhãn biểu đồ đọc theme bằng `dark()` (bỏ một bản kiểm tra theme lặp).
- `renderTasks` 60 giây / lần nay bỏ qua khi tab đang ẩn.
- Lưới vùng chạm TẠM THỜI: đã xóa (người dùng chọn, 02/12). Vùng chạm coi như đã chốt.
  - Đã bỏ: `drawGrid`, nút 👆 "Hiện vùng chạm" ở sảnh (kèm khung nét đứt Đầu / Má), `L2D[name].grid`, CSS `.zb.zgrid` và `#home .cast.lobby .l2hint`.
  - **Giữ lại** cách đặt tên ô A1–T16 (`gx` / `gy`, `C.gz`), vì Sora (màn Banner) không có khung cố định nên vẫn đặt vùng chạm theo ô (`head:'I2:L3'`).
  - Giữ CSS `.l2hint` / `.zb` chung, vì màn có hội thoại có thể còn dùng.
- Cache key: `app.js?v=…-aud3-zg1`, `ui.css?v=…-aud2-zg1`.

## Rà soát code vòng 2 · đưa về đúng hệ thiết kế (Dia, 02/12/2026)

- **Cỡ chữ:** mọi cỡ lẻ trong `css/ui.css` (10.5 / 11 / 12 / 12.5 / 12.8 / 14 / 15 / 18 / 19 / 20px) đã về 5 token `--fs-xs` 11.5 · `--fs-sm` 13 · `--fs-md` 14.5 · `--fs-lg` 17 · `--fs-xl` 22.
  - Chỗ đã sửa: thanh trên, sảnh, nhiệm vụ, TA/GA + lịch mùa, FRR/JFD, hồ sơ học sinh (`.gbio`, `.sf`), bộ lọc, popup giáp/đạn `#apop`, nhạc nền, Dock, các bong bóng vàng.
  - **Ngoại lệ cố ý, đừng sửa:**
    - chữ nút / tab 13.5px (khối BUTTONS & TABS);
    - ô nhập máy tính 16px (nhỏ hơn thì iOS phóng to trang khi gõ);
    - số đếm ngược `clamp()`;
    - huy hiệu thông báo Dock 10px;
    - lưới vùng chạm tạm thời `.zb`.
- **Bo góc:** khung lớn = `--r-lg` (22), thẻ / ô = `--r-md` (14), nhãn / viên / thanh = `--r-pill`, icon game = `--icr`. Nút và tab xiên giữ 6px.
  - Chỗ đã sửa: popup `#apop` (`.apb`, `.apr`, `.apic`), ô lịch mùa `.ls`, ô hồ sơ `.bgrid`, khung kính `.live`, `.lpill`, `.srv`, `.ttag`, `.jgr`, `.bgm-pop`.
  - Riêng khung kính trên điện thoại giữ 20px.
- **Màu:**
  - viền `#dbe5f0` (giao diện sáng) và `#2c2f52` (giao diện tối) → `var(--line)`, token tự đổi theo theme;
  - xóa rule tối thừa `.lc,.bcard{border-color}`.
- **Thẻ học sinh trên điện thoại (≤900px):** bỏ `backdrop-filter` của `.scard::after`.
  - Hơn 200 lớp blur cùng lúc làm lưới giật khi cuộn.
  - Thay bằng lớp tô đặc hơn (`--scrim` .72) nên nhìn gần như cũ.
  - Máy tính vẫn giữ kính mờ.
- Cache key: `ui.css?v=…-aud2`.

## Rà soát code vòng 1 · CSS dọn code chết (Dia, 02/12/2026)

- `body *:not(.zmove){clip-path:none!important}` (`css/ui.css`) đã tắt mọi góc cắt, nên các `clip-path:polygon` còn sót là code chết. Đã xóa hết ở: `.totop`, `.calc-row .i`, `.uepick button`, `.av-c`, `.bico`, `.tile`, `.tile .ttag`, `.notice`, `.ntag`, `.scard`, `.gm .gbox`, `.gid .pin`, `.gtabs button`.
  - Các chỗ vốn vuông thì nay bo đúng hệ: `.av-c` / `.bico` = `--r-md`, `.totop` / `.calc-row .i` = tròn.
- Đã xóa CSS không còn phần tử nào dùng:
  - khối MomoTalk `.aro*` / `.msg` (kèm rule giao diện tối);
  - `.hero` / `.hero-cast`;
  - `nav.toc`.
- Đã xóa JS chết: khối đánh dấu mục lục `nav.toc` (IntersectionObserver không quan sát gì) và `#aro` trong `STU_SKIP`.
- Đã gộp các khai báo trùng:
  - `:root` có 2 bộ `--navy` / `--ylw` / `--ylw2`: chỉ giữ bộ ở khối BA DESIGN LANGUAGE.
  - `.go` khai báo 2 lần.
  - `.scard>b` khai báo 2 lần.
  - `.hud-tg` có 3 giá trị `bottom` trên điện thoại: chỉ giữ 1 trong khối PHONE LAYOUT. Giá trị 136px chỉ cần khi nút BGM còn nằm dưới đáy màn hình.
- Đã bỏ comment "TEMP iPhone Safari diagnosis" vì không còn rule nào đi kèm.
- Cache key: `…-aud1` (cả `ui.css` lẫn `app.js`).

## Thẻ học sinh màn Học sinh: kính mờ như card sảnh (Dia, 02/12/2026, người dùng xác nhận "đúng ý")

- Trước đây tên học sinh nằm trên một dải nền đặc dưới ảnh, ở giao diện tối thành màu đen đặc. Sao UE cũng nằm trên gradient đen.
- Giờ ảnh `.ph` phủ kín thẻ (`aspect-ratio:1/1.3`), tên `.scard>b` nằm đè lên đáy ảnh.
- `.scard::after` là lớp kính: blur + phủ sáng/tối + mask mờ dần lên trên, cùng công thức với `#home .tile::after`.
- Sao UE, chấm đạn và chấm vai trò được đẩy lên trên tên bằng biến `--nh` (chiều cao dòng tên), `z-index:2` để nằm trên lớp kính.
- Gradient đen cũ của `.us` đã bỏ.
- Cache key: `ui.css?v=…-sf3-scg2`.

## Huy hiệu vai trò + đạn trên avatar học sinh (Dia, 02/12/2026)

- **Một hàm dùng chung:** `stuBd(n)` / `rDisc(n)` trong `js/app.js`, ngay sau `roleIc`. Dữ liệu lấy từ `STAT`.
- **Màu:**
  - Chấm vai trò mang màu GIÁP của học sinh (bảng `ARC`). Riêng vai trò T.S. (`r==='X'`) mang màu ĐẠN.
  - Chấm đạn mang màu loại đạn.
  - Cả hai dùng bộ 5 màu chung trong `base.css` (`--exp/--pie/--mys/--son/--cor`).
  - Ví dụ: Hina (Dress) = Dealer · Explosive · Elastic → chấm vai trò tím, chấm đạn đỏ.
- **Vị trí:**
  - Danh sách chỉ-có-avatar `.avo` (đội FRR, "Xem nhanh" TA/GA): vai trò ở góc trên trái, đạn ở góc dưới phải. Huy hiệu địa hình `.jgr` của FRR chuyển xuống góc dưới trái (người dùng chọn).
  - Chip có tên (`nm`, `pnm`, `chips()`, trong đó có popup giáp/đạn, PvP, đội JFD, trang boss): hai chấm 16px ngay sau tên.
  - Màn Học sinh (`gridCards`): chấm vai trò 26px nằm sát bên trái chấm đạn ở góc thẻ.
- **Đã bỏ:**
  - `roleIc` trong `.jc` của `frrTeam` và hàm `rav` của "Xem nhanh", vì huy hiệu giờ đi theo `nm`.
  - Rule `.avo .jc .rlic`.
- Cache key: `ui.css?v=…-rol1-bdg1`, `app.js?v=…-rol1-bdg1`.

## iOS 26 Safari: KHÔNG dùng `position:fixed` cho thứ cần phủ tới đáy màn (Dia, 02/12/2026)

- Safari iOS 26 cắt mọi lớp `position:fixed` theo khung nhìn NHỎ. Phần nằm sau thanh công cụ nổi lộ ra màu trang, và mép lớp chạy theo thanh địa chỉ (người dùng thấy như "nền bị scale"). `100lvh` cũng không cứu được.
- **Nền phòng trên điện thoại (người dùng xác nhận "đã hết lỗi"):**
  - `#roomBg` (khối `phone room backdrop` trong `js/app.js`) là lớp `position:absolute` ở đầu trang, không phải `fixed`.
  - Chiều cao tính bằng pixel `--rbh` = chiều cao màn hình máy, chỉ tính lại khi xoay máy (đổi chiều rộng).
  - Mép dưới mờ dần nhờ `mask-image`, nên khi cuộn xuống hình nhạt dần vào màu trang.
  - Nền riêng của `.screen` vẫn tắt trên điện thoại (`background-size:0 0`); JS đọc lại ảnh đó để vẽ lên `#roomBg`.
- **Nút nhạc trên điện thoại:**
  - Trước đây là nút `fixed` trên Dock: bị giấu sau thanh Safari, và `backdrop-filter` của `.topbar` biến thanh trên thành khối chứa của nó.
  - Giờ nút nằm luôn trong thanh trên cùng như bản máy tính, có 4 vạch nhạc nhảy khi đang phát.
  - Nhấn giữ khoảng 350ms để mở thanh âm lượng; trên điện thoại không mở bằng hover.
- **Âm lượng nhạc nền trên iPhone:**
  - iOS bỏ qua `<audio>.volume` (luôn 100%).
  - Khối BGM chuyển nhạc qua Web Audio `GainNode` (`gainOn`), tạo ở lần chạm đầu tiên. iPhone / iPad LUÔN đi đường này (iOS mới đọc lại đúng giá trị `volume` đã gán nhưng vẫn phát 100%, nên phép thử đọc lại không tin được). Trình duyệt khác chỉ dùng khi phép thử cho thấy bị khóa (`volLocked`). `navigator.audioSession.type='playback'` giữ nhạc vẫn kêu khi gạt nút im lặng.
  - Mọi chỗ đổi âm lượng phải đi qua `setV()` / `getV()`, đừng gán `au.volume` trực tiếp.
- Cache key: `ui.css?v=…-lbg2-rbg3-bgm7`, `app.js?v=…-avo1-rbg3-bgm8`.

## Ảnh boss tràn / hở trên điện thoại (Dia, 02/12/2026, người dùng xác nhận "hết hở")

- Nguyên nhân: rule chung `.lc{padding:var(--s4)!important}` ép lề thẻ 16px, trong khi dải ảnh `.lbg` lại tràn theo số khác. Thêm nữa, `.lbg` là con flex của thẻ nên bị co lại, để hở một vệt sáng bên phải.
- Sửa (`css/ui.css`): lề thẻ `.lc` = `var(--lpy) var(--lpx)` (mặc định 16), `.lbg` tràn đúng `--lpy` / `--lpx`, `align-self:stretch` + `min-width:calc(100% + 2*var(--lpx))`, tự cắt + bo 2 góc trên. **Muốn đổi lề thẻ ở màn nào thì đổi `--lpy` / `--lpx`, đừng đặt `padding` trực tiếp.**
- Điện thoại: đội gợi ý FRR 1 cột, thẻ trong `.lgrid` không được rộng hơn màn.
- Cache key: `ui.css?v=…-avo1-lbg2`.

## Danh sách học sinh chỉ avatar `.avo` (Dia, 02/12/2026, người dùng xác nhận "đúng ý")

- Class dùng chung **`.avo`** (khối `===== AVATAR-ONLY student lists` trong `css/ui.css`): avatar 42px, huy hiệu ở góc, tên ở nhãn vàng khi rê chuột (`attr(data-stu)`), bấm vẫn mở hồ sơ.
- Đang gắn ở: đội gợi ý FRR (`.lc.fteam.avo`) và "Xem nhanh" của thẻ TA/GA (`.lprep.avo`). Muốn danh sách nào gọn kiểu này thì chỉ cần thêm class `avo`.
- Thẻ chứa `.avo` không cắt tràn cả thẻ nữa (`.lc:has(.avo)`): chỉ cắt dải ảnh boss `.lbg`, để nhãn không bị che.
- CSS cũ chỉ dành cho `#s-frr .fteam` đã gộp vào `.avo`. Cache key: `ui.css?v=…-sync4-avo1`, `app.js?v=…-sync2-avo1`.

## Đồng bộ FRR + JFD với TA/GA (Dia, 02/12/2026, người dùng xác nhận "đúng ý, vừa 1 màn")

- **Dùng chung, đừng viết lại (`js/app.js`, khối `===== Matchup popup (#apop) + shared quick-card parts`):**
  - `pills(armors[], bossKey, sm)`: icon giáp boss (+ icon đạn boss bắn nếu `BOSSES3` có `atk`). `sm` = bản nhỏ dạng span cho hàng lịch là link. `bossKey` rỗng = không có boss (JFD), popup ghi "Địch".
  - `whenHTML(b, now, chữ_khi_hết_lịch)`: ô ngày `VNs(S) → VNs(E)` (luôn 1 dòng) + đếm ngược bên phải.
  - `stOf(b, now)`: trạng thái Sắp mở / Đang diễn ra / Đã kết thúc.
  - Click của mọi `.lpill` trên trang: **một** listener ở capture phase trên `document` (bấm icon trong hàng là link thì mở popup, không mở link). Enter / Space dùng được với `span.lpill`.
- **FRR (`renderFrr`):**
  - thẻ boss giống TA/GA (icon cạnh tên, ngày 1 dòng); địa hình nằm trên dòng `.mode`
  - bỏ dòng "lịch dự đoán theo JP" và thẻ "Khác TA / GA ở đâu" (+ `FRR_SHORT`)
  - luật `FRR_RULE` giờ hiện trong nút **?** cạnh tiêu đề (`#frrRules`, `index.html`: `.qhp` đổi từ `<p>` thành `<div>`)
  - đội gợi ý `frrTeam` lên nằm cạnh thẻ boss trong `#fgrid` (`.lc.fteam`); bỏ `<div id="fteam">`
  - trong FRR, chip học sinh chỉ còn avatar 42px + huy hiệu địa hình ở góc; tên hiện ở nhãn vàng khi rê chuột (`attr(data-stu)`); khung không cắt tràn để nhãn khỏi bị che
  - lịch FRR có icon `pills(…,1)`
- **JFD:** giáp đợt ở `#jfdNow` thành icon bấm ra popup; dòng `#jfdCd` dùng `VNs` (ngày ngắn, mở → đóng).
- **CSS:**
  - `.lch` / `.lpills` giờ dùng chung (không còn giới hạn trong `.lc`); `.when .wl` không xuống dòng giữa 2 ngày
  - bản gọn desktop áp cho cả `#s-raid` và `#s-frr`
  - xoá rule chết `.lc .arps` / `.arl` / `.arp`, `#s-frr .frule …`
- Nút ? của màn FRR (`HELP['s-frr']`) đã cập nhật theo bố cục mới.
- Cache key: `ui.css?v=…-ds1-sync4`, `app.js?v=…-tapop4-sync2`.

## DESIGN.md + 3 chỗ sửa cho đúng hệ (Dia, 02/12/2026, người dùng xác nhận "đúng ý")

- **Mới: `DESIGN.md`** = ngôn ngữ thiết kế đầy đủ (màu, chữ, khoảng cách, bo góc, kính, nút, icon, nhãn, popup, bố cục, chuyển động, âm thanh, truy cập + checklist). **Đọc trước khi sửa giao diện.**
- **Gộp màu đạn / giáp về 1 bộ** (nền tròn SchaleDB): `--exp #a3242a · --pie #b0733a · --mys #3a6ea5 · --son #8c3aa3 · --cor #2e7f78` trong `css/base.css`. `--ic-*` giờ trỏ về các token này.
- **Bỏ góc cắt icon boss** `.lci` (`clip-path: polygon` → `border-radius:var(--r-md)`).
- **Bo góc về hệ 22 / 14 / pill:** `--radius` 18 → 14; `.qhp` và `.hpop` 12px → `var(--r-md)`.
- Cache key: `base.css?v=20261202-sdbic2-ds1`, `ui.css?v=…-tapop4-ds1`.

## Thẻ TA/GA gọn + popup khắc hệ (Dia, 02/12/2026, người dùng xác nhận từng bước)

- **Thẻ boss (`renderLive`, `js/app.js`):** bỏ hàng "Giáp → đạn nên mang" và dòng ghi chú mùa (`b.x`, vẫn còn trong `SCHED`, không hiện nữa). Cạnh tên boss giờ có icon giáp boss (1–3 cái) và icon đạn boss bắn (`bossAtk(k)` lấy `atk` trong `BOSSES3`), không kèm chữ. Rê chuột hiện nhãn vàng. Thời gian gộp 1 dòng `VNs(S) → VNs(E)`, đếm ngược nằm cùng ô bên phải (`.when .wc`).
- **Lịch TA/GA sắp tới (`#lsched`):** mỗi mùa có cùng bộ icon, nhỏ hơn (`.lpill.sm`, là span vì cả hàng đã là link). Click bắt ở capture phase: bấm icon mở popup, bấm chỗ khác vẫn sang trang boss.
- **Popup `#apop` (`armorPop` / `ammoPop`):** kính mờ ở giữa màn (điện thoại: sheet từ dưới lên), thanh % chạy ra theo màu hệ, nhãn Khắc / Mạnh / Thường / Tránh (đạn) và Chịu tốt / Thường / Tránh (giáp). % lấy từ `MTX`. Dưới bảng là học sinh trong roster: DPS đúng hệ đạn khắc, hoặc Striker giáp chịu tốt (Tank xếp trước), tối đa 10 em, theo thứ tự tier. Đóng bằng ×, bấm ra ngoài hoặc Esc. Bấm tên học sinh thì đóng popup và mở sheet học sinh.
- **CSS:** khối `===== TA/GA COMPACT CARD (02/12)` ở cuối `css/ui.css` (trước BGM PLAYER). Desktop `#s-raid` thu nhỏ ảnh boss (112px), padding, cỡ chữ, nên cả màn vừa 1 cửa sổ. Rule cũ `.lc .arps` / `.arl` / `.arp` không còn dùng.
- Cache key: `ui.css?v=…-jfdbg1-tapop4`, `app.js?v=…-jfdbg1-tapop4`.

## BGM Banner / Nhiệm vụ / JFD + nền Aoi (Dia, 02/12/2026, người dùng xác nhận 3 màn đều có nhạc lúc 14:20)

- **Nền Aoi:** đã bỏ lớp chuyển màu `#s-ue.screen .cast` trong `css/ui.css`. Người dùng xác nhận "đúng ý". Cache key `ui.css?v=…-bgm2-aoi1`.
- **Nguyên nhân BGM:** file có dấu cách trong tên không tải được ở bản xem trước trong Dia (lỗi 4); GitHub Pages thì vẫn nghe được. Nhiệm vụ trước đây dùng chung `Track_337` với Sảnh. Người dùng đổi sang bài riêng.
- **Tên file hiện tại trong `TR` (`js/app.js`, khối BGM), khớp từng ký tự với `BGM/`:**
  - Nhiệm vụ `Track_14_KARUT_Step_by_Step.ogg.mp3` (file mới)
  - Banner `Track_11_KARUT_Connected_Sky(Night_Arrange)ogg.mp3` (tên file thiếu dấu "." trước `ogg`, code viết theo đúng tên file)
  - JFD `Track_107_Nor_NERINERI_CHALLENGE.ogg.mp3` (đổi tên bằng `rename_bgm.ps1`, file cũ ở `_old/BGM`)
- Đã gỡ bảng debug tạm. Còn lại 1 dòng `console.warn('BGM failed to load: …')` khi một file không tải được.
- Cache key `app.js?v=…-sdbic2-bgm6`.
- **Cần tải lên GitHub:** `index.html`, `css/ui.css`, `js/app.js`, `_TEAM_NOTES.md`, và 3 file nhạc mới / đã đổi tên ở trên. Trên GitHub, xoá (hoặc đưa vào `_old`) 2 file cũ còn dấu cách. Push xong chạy `make_map.ps1`.
- Không đẩy: `bgm_test.html`, `rename_bgm.ps1`, `rename_bgm_*.log`.
- Ảnh JFD: đã làm lại, xem mục dưới.

## Ảnh Joint Firing Drill (Dia, 02/12/2026, làm lại sau khi bị mất, người dùng xác nhận "đúng ý")

- **File thật là `BG/BG_Joint_Firing_Drill.webp`** (không phải .jpg như ghi chú cũ bên dưới).
- `js/app.js`: `LBG.tLock = ['BG_Joint_Firing_Drill.webp']`. `bgI()` mới: tên đã có đuôi (.webp…) thì là ảnh riêng, chỉ có trên máy, nên không thêm `.jpg` và không lấy dự phòng từ wiki; các tên khác vẫn chạy như cũ.
- `css/ui.css`: `#s-jfd.screen` còn 1 rule dùng ảnh .webp (bỏ 6 rule theo `data-g`). Nút ? của JFD: bỏ câu "nền đổi theo địa hình".
- Cache key: `ui.css?v=…-aoi1-jfdbg1`, `app.js?v=…-bgm6-jfdbg1`.
- **Cần tải lên GitHub thêm:** `BG/BG_Joint_Firing_Drill.webp`.

## (cũ, ghi lần đầu) Ảnh Joint Firing Drill: bị mất khi paste lại bản cũ

- Thẻ JFD ở sảnh (`#tLock`) và nền màn JFD (`#s-jfd`) dùng chung một ảnh `BG/BG_Joint_Firing_Drill.jpg` (bản đồ thành phố) cho mọi đợt, mọi địa hình và cả hai theme.
- `js/app.js` (`LBG.tLock`): bỏ `BG_183LabRoom_Night_Off`. `css/ui.css` (khối `Joint Firing Drill guide`): bỏ 6 rule nền theo `data-g`, giờ chỉ còn 1 rule. JS vẫn gắn `data-g` lên màn, CSS không dùng tới nữa, không ảnh hưởng gì.
- Cache key mới: `ui.css?v=…-bgm2-jfdbg1` và `app.js?v=…-sdbic2-jfdbg1`.
- **Cần tải lên GitHub:** `index.html`, `css/ui.css`, `js/app.js`, `BG/BG_Joint_Firing_Drill.jpg`. Sau đó chạy `make_map.ps1` (`ui.css` ngắn đi 7 dòng).

## Việc còn dở (01/12, sau 5 lượt sửa giao diện theo `artifacts/opti`)

- ~~Màn Kế hoạch UE: nền phòng dừng đột ngột~~ đã sửa 01/12 (dải chuyển màu ở mép phải cột Aoi, `#s-ue.screen .cast`).
- Hình Neru (Bunny) (Meta PvP S11, nhóm Tank): đã kiểm 01/12. API ghi đúng tên `Neru (Bunny)`, mã `neru_bunnygirl`, SchaleDB `10026`, cả 2 hình `collection/10026.webp` và `portrait/10026.webp` đều có. Không cần sửa tên. Hình sẽ tự tải khi bản `scripts/fetch_images.mjs` mới (quét tên trong `js/app.js`) được đẩy lên và workflow chạy. Ghi chú cũ "API đặt tên khác" là SAI: lúc đó Dia tự đoán mã `neru_bunny` thay vì tra trang học sinh.

## Quy tắc nguồn dữ liệu game (người dùng chốt 01/12/2026)

- Bản JP đi trước Global khoảng **nửa năm**, nên meta JP là nguồn tham khảo chính cho Global (tier, đội, thứ tự nâng skill/trang bị, UE).
- Thứ tự ưu tiên: **1. nguồn JP** (Game8 JP…) → **2. nguồn khác** (Blue Archive Wiki, bluearchive.fandom, SchaleDB…) → **3. nguồn Global** khi hai nguồn trên không có.
- Ghi rõ nguồn và ngày lấy trong code; chưa kiểm chứng được thì nói thẳng là chưa kiểm chứng.
- **Cách tra học sinh mới (người dùng chốt 01/12):** tìm theo `tên học sinh + Blue Archive + server + tên trang`, ví dụ `Urara Blue Archive JP Game8`, `ウララ ブルアカ ゲームエイト`. Mỗi học sinh mới bot thêm vào lịch banner phải được tra ngay. Chỉ ghi "Chưa đánh giá" khi đã tra mà JP thật sự chưa có bài.
- Lỗi đã gặp (01/12): Manami và Urara đã có bài Game8 JP (25/11) nhưng web vẫn ghi "Chưa đánh giá", vì chỉ dựa vào nhãn script tự gắn mà không tra.
- Lỗi đã gặp (01/12): bộ bắt click link boss phải lọc theo `[data-k]`, nếu không sẽ chặn mọi nút `.go` (từng làm nút "Đi tới" ở Nhiệm vụ không chạy).

## Trạng thái hiện tại

- Màn loading trên iPhone đã hết lộ sảnh sau khi ẩn các phần tử body khác `#boot` trong lúc `html.booting`.
- Theme flash ban đầu (tối rồi sáng) **đã sửa xong, người dùng xác nhận hết chớp** (Dia, 28/11). Nguyên nhân: hai nguồn theme chạy lệch thời điểm — script đầu trang lấy `ba_theme` đã lưu / theme hệ thống, rồi khi Spine sảnh tải xong `app.js` tự `setThm` theo ca trực giờ Việt Nam. Cách sửa: script đầu trang tính theme theo đúng quy tắc `byTime()` (06:00–18:00 Arona/sáng, còn lại Plana/tối); nút sáng/tối chỉ đổi cho ca hiện tại, không lưu `ba_theme` nữa.
- **Safari toolbar — vẫn còn hiện tượng:** trên iPhone, khi chuyển từ Dock sang TA/GA, Banner, Học sinh hoặc Nhiệm vụ, thanh Safari dưới đen khoảng 0,5 giây rồi trong lại. Test `?safari-dock-filter-test=1` đã bỏ trạng thái đen vĩnh viễn của lượt `zdim`, nhưng không bỏ chớp đen ngắn này. Tắt blur Dock trong transition không đổi thời gian/hiện tượng theo báo cáo người dùng; điều đó làm yếu giả thuyết Dock blur là nguyên nhân đơn lẻ, nhưng không loại trừ tương tác compositing. Cơ chế vẫn chưa xác minh.
- Mục tiêu UX: trên các màn TA/GA, Banner, Học sinh… thanh Safari phía dưới nhìn xuyên như khi ở sảnh; khi cuộn, Safari thu gọn thanh chứ không biến mất. Safari tự quản lý chrome; trang chỉ có thể ảnh hưởng nền mà nó hiển thị/lấy mẫu, nên không hứa kiểm soát chính xác mọi phiên bản iOS.

## Những phần Codex đã sửa

- `css/ui.css`: thêm rule ẩn các phần tử body bên cạnh `#boot` trong lúc loading để Safari không nhìn thấy nội dung sảnh bên dưới; màu canvas loading theo theme; tăng chiều cao lớp loading cho vùng dưới.
- `index.html`: critical CSS loading trước CSS ngoài/script CDN; đổi thứ tự nạp CSS; thêm version query để tránh cache cũ; đồng bộ `color-scheme`/`theme-color` với theme app ở các bước trước.
- `js/app.js`: đồng bộ meta `theme-color` và `color-scheme` khi gọi `setThm`.
- `js/boot.js`: trên điện thoại gỡ loading trực tiếp để tránh hiệu ứng co gây lóe màu.

Lưu ý: các chỉnh sửa này được thực hiện qua nhiều lượt thử; muốn biết trạng thái đang có trên đĩa, hãy đọc file hiện tại trước khi sửa tiếp. Không giả định backup cũ là phiên bản mới nhất.

## Những phần Dia đã sửa (28/11, sau snapshot `theme-flash-fixed-20261128-165943`)

Tất cả đã được người dùng xem trên bản xem trước và xác nhận "đúng ý". **Chưa có snapshot nào chứa các thay đổi dưới đây.**

- **Theme theo ca trực** — `index.html` (script đầu `<head>`), `js/app.js` (`setThm`, nút `#thm`): xem mục Trạng thái.
- **Chart.js tải lười** — `index.html` bỏ 2 thẻ `<script>` Chart.js khỏi `<head>` (trước đây chặn vẽ trang mọi màn). `js/app.js`: hàm `drawDist()` + `IntersectionObserver` trên `.chart-box`, chỉ tải Chart.js khi biểu đồ "Phân bố tier × UE" (màn Học sinh, biểu đồ duy nhất của site) sắp vào khung nhìn. Thứ tự CDN: artifactcdn.diabrowser → jsDelivr → lỗi cả hai thì gỡ khung.
- **Spine không tải ngầm nữa** — `js/app.js`, khối warm-up trong `stageTalk` (tìm `window.WARM`): bỏ hàng đợi tải lần lượt mọi học sinh từ 2,5 s sau khi mở trang. Giờ chỉ tải khi chạm xuống (`pointerdown`) ô/Dock dẫn tới màn đó, hoặc khi màn mở. Sảnh vẫn chỉ tải Arona HOẶC Plana.
- **Dọn code trùng màn chờ** (giao diện không đổi):
  - `index.html`: gộp 2 script đầu trang thành 1. `window.THC={light:'#6CC4FF',dark:'#1E222D'}` = màu thanh trình duyệt, MỘT chỗ; `setThm` trong `app.js` đọc `THC[t]`. Critical CSS dùng biến `--bc` (màu màn chờ theo theme).
  - `css/ui.css` (khối `BOOT SCREEN`, trong `@media(max-width:900px)`): 10 rule lặp sáng/tối còn 4, dùng `var(--bc)`. Rule ẩn phần tử body cạnh `#boot` của Codex **giữ nguyên**.
  - `js/boot.js`: dùng lại biến `phone` thay vì gọi `matchMedia` lần hai.
- Version trước lượt thử Safari: `ui.css?v=202611281730`, `app.js?v=202611281730`, `boot.js?v=202611281730`. Bản thử hiện tại đổi riêng CSS thành `ui.css?v=20261128-zdimtest-1` để tránh cache.

**Cần tải lên GitHub:** `index.html`, `css/ui.css`, `js/app.js`, `js/boot.js`. Sau đó chạy `make_map.ps1` (số dòng đã đổi).

## Quy ước dự án (từ người dùng — mọi bên đều theo)

- **ĐIỀU KIỆN ĐẦU TIÊN VÀ TIÊN QUYẾT khi nhận bàn giao (02/12/2026):** tuyệt đối KHÔNG mở Report lên liền. Chỉ báo người dùng địa chỉ làm việc đầy đủ (`…\AgentServer\contexts\{mã chat}\work\artifacts\schale_report`) để họ paste repo vào. Người dùng báo paste xong mới được mở file và làm tiếp. Không tạo trang trắng / file giữ chỗ.
- Hỏi người dùng bằng **bộ câu hỏi trắc nghiệm trong chat**, không viết câu hỏi dạng chữ; chỉ kết thúc lượt khi người dùng trả lời xong hoặc nói "đúng ý".
- Trả lời bằng tiếng Việt, giải thích kỹ. Làm theo lượt nhỏ; xong mỗi lượt mở trang xem và hỏi trắc nghiệm tới khi người dùng nói "đúng ý". Việc lớn: hỏi trước khi làm.
- Code tối ưu: không code chết/trùng; mỗi khối có comment tiếng Anh ngắn. Phải chạy được ở ≤900px và cả theme sáng/tối.
- **Đọc `CODEMAP_lines.md` trước khi sửa** (bản đồ số dòng của `index.html`, `css/*.css`, `js/*.js`; tạo lại bằng `make_map.ps1`).
- Mỗi lần sửa CSS/JS: tăng `?v=` tương ứng trong `index.html`.
- Script `.ps1`: chỉ ký tự ASCII, có ghi log, không bao giờ xoá (file cũ chuyển vào `_old`), đặt ở thư mục gốc `work\`. Chạy bằng `powershell -ExecutionPolicy Bypass -File .\ten.ps1`.
- Không đẩy lên GitHub: `_old/`, `_backup/`, `*.ps1`, `*.log`, `*.backup-*`.
- Thông tin game phải từ nguồn thật; chưa kiểm chứng thì ghi rõ.
- Thiết kế: kính kiểu Apple + nét BA; nút/tab nghiêng −12°; màu nhấn sáng = xanh/navy, tối = tím Plana #8b7cf6; vàng chỉ cho nút CTA chính (`.go`).

## Backup đã tạo

- Điểm loading đã chạy tốt: `_backup/loading-safari-working-20261128-163747/` (index.html, css/ui.css).
- Snapshot trạng thái gần nhất: `_backup/theme-flash-fixed-20261128-165943/` (index.html, js/app.js, css/ui.css, js/boot.js).
- Backup ban đầu trước các thử nghiệm: `css/ui.css.backup-loading-safari-20261128-155910`.

Trước mọi thay đổi mới, đọc các file hiện tại và chọn snapshot khôi phục phù hợp; đừng chép nguyên backup cũ mà không so sánh.

## Điều cần kiểm tra tiếp

1. Kiểm tra animation điều hướng từ dock (`zoomScr`, `zClean`, `route`) và Safari toolbar compositing sau khi animation hoàn tất.
2. Phân biệt trong suốt Safari chrome với nền HTML/Safari tint; so sánh ngay khi nhấn dock và sau khi animation xong.
3. Kiểm tra nền `body`, nền từng `.screen`, `.screen:not(#home)::before`, topbar sticky và dock glass trên iPhone Safari.
4. Trước khi sửa, nêu mức độ chắc chắn và giới hạn kiểm chứng. Người dùng yêu cầu kiểm tra tính thực thi trước khi làm và muốn giữ checkpoint.

## Phản biện hướng xử lý: Safari toolbar đục → trong sau khi bấm dock

### Quan sát người dùng xác nhận

- Thao tác là bấm một mục trên dock của **Schale Report**, không phải chuyển tab Safari.
- Ngay trong quá trình mở màn, thanh Safari dưới đục; sau animation chuyển màn, nó tự trong hơn mà không cần vuốt.
- Ở sảnh, nội dung phía sau thanh Safari nhìn xuyên được. Các màn khác ban đầu trông đục hơn.
- Chưa có phép đo/recording xác nhận thời điểm chính xác, iOS/Safari version, hay hiệu ứng có xảy ra sau mỗi route.

### Các giả thuyết cần tranh luận (chưa coi giả thuyết nào là kết luận)

**A. Safari cập nhật compositing/tint sau animation hoặc viewport settle**
- Ủng hộ: đổi trạng thái tự xảy ra đúng sau khi bấm dock và hoàn tất chuyển màn.
- Phản biện: Safari native chrome có hành vi riêng; thời điểm tương quan chưa chứng minh animation là nguyên nhân.
- Thử nhỏ: bật Reduce Motion để bỏ `zoomScr` animation, so sánh lần đầu và sau 1 giây; không sửa code trước khi đọc flow `route`/`zoomScr`/`zClean`.

**B. Nội dung nền dưới toolbar khác nhau theo màn**
- Ủng hộ: `.screen:not(#home)::before`, nền body chung và nền màn hiện tại có thể không giống nhau ở safe edge; Safari có thể nhìn/lấy màu từ vùng khác khi route đổi.
- Phản biện: nếu cùng một màn tự chuyển từ đục sang trong mà không đổi scroll, chỉ khác nền có thể chưa giải thích được thời điểm chuyển.
- Thử nhỏ: so màu/ảnh tại safe edge theo cùng route ngay lúc vào và sau animation; đối chiếu `body`, `.screen.on`, pseudo fixed và `background-attachment`.

**C. Transition layer/fixed overlay làm Safari chọn cách vẽ khác**
- Ứng viên cần xem: `#zdim`, các màn `zleave/zfix/zmove`, animation Web Animations API và stacking/clip contexts.
- Ủng hộ: trạng thái đổi cùng giai đoạn route transition; Safari iOS có lỗi fixed viewport/compositing đã biết.
- Phản biện: chưa biết lớp nào thực sự giao với vùng toolbar; không được kết luận chỉ từ tên class.
- Thử nhỏ: instrumentation/read-only inspection trong Safari Web Inspector hoặc bản test tối thiểu; tránh tắt animation toàn site ngay.

**D. Safari tint/theme-color hoặc cache**
- Ủng hộ: Safari thay đổi UI chrome theo page/theme hints và khác trình duyệt Android.
- Phản biện: người dùng mô tả chuyển sau animation của dock, không chỉ lúc tải trang; cache không giải thích tốt hành vi lặp lại trong phiên.
- Thử nhỏ: xác nhận thanh đổi màu hay chỉ độ trong; thử route qua back button và dock, cùng trạng thái Safari toolbar, cùng theme.

**E. Ép repaint/scroll hoặc cập nhật visualViewport bằng JS**
- Có thể khiến Safari cập nhật sớm hơn, nhưng rủi ro scroll jump, nhấp nháy, thao tác lịch sử và lệ thuộc phiên bản cao.
- Chỉ cân nhắc sau khi có bằng chứng cụ thể; chưa phải hướng ưu tiên.

### Yêu cầu phản biện cho Gemini Antigravity / Dia / Claude / Codex

Mỗi bên thêm phản hồi dưới tên mình, không sửa code trong bước phản biện:

1. Hướng đề xuất và giả thuyết nó kiểm tra/giải quyết.
2. Bằng chứng trong code hoặc hành vi Safari hỗ trợ hướng đó.
3. Lập luận phản đối / trường hợp hướng đó thất bại.
4. Rủi ro với animation, cuộn, back navigation, light/dark và Android.
5. Thí nghiệm nhỏ nhất để phân biệt giả thuyết, cùng tiêu chí pass/fail.
6. Mức chắc chắn và giới hạn vì chưa có iPhone/Web Inspector trực tiếp.

Không nhận các câu “chỉ cần đổi CSS là được” nếu không chỉ rõ selector/viewport/compositing và cách xác minh. Không triển khai hướng nào trước khi người dùng chọn sau khi xem phản biện.

### Phiếu phản biện

- Gemini Antigravity:
  - **Đề xuất (giả thuyết G — vùng phủ `Hv = innerHeight - tb` của `.zfix`/`.zleave` bị cắt trên thanh Safari):**
    - Trong `js/app.js` (`zoomScr`, dòng 1361–1369), cả `prev` (`.zleave`) và `mover` (`.zfix`) đều bị gán `style.top = tb + 'px'; style.height = Hv + 'px'` với `Hv = innerHeight - tb`. Trên iPhone Safari (`viewport-fit=cover`), `innerHeight` dừng ở mép trên thanh địa chỉ, không phủ xuống `bottom: 0`.
    - Do `.screen.zfix` và `.screen.zleave` có `position: fixed; overflow: hidden; isolation: isolate` (`css/ui.css` dòng 544, 549) và `mover` chạy `clip-path`, lớp nền `.screen:not(#home)::before` (`position: fixed; bottom: 0`) bị cắt ngang ở `innerHeight`, không thể vẽ xuống vùng phía dưới thanh Safari trong suốt 420 ms animation.
    - Giải thích được kết quả `#zdim` FAIL: `#zdim` có `position: fixed; inset: 0` (chạm `bottom: 0`). Khi `zClean()` gỡ `#zdim` ở cuối animation, Safari có một sự kiện thay đổi lớp fixed ở mép dưới nên lấy lại màu → thanh chuyển sang trong suốt. Khi ẩn `#zdim`, mất sự kiện gỡ lớp `inset: 0` đó nên thanh kẹt đen suốt.
  - **Giải pháp đề xuất (chờ duyệt trước khi sửa):**
    1. **Chẩn đoán nhanh:** Dùng bảng debug `?dbg=1` (như Dia đề xuất) hoặc kiểm tra nốt `?safari-fixedbg-test=1` đang có sẵn trong `index.html`/`css/ui.css`, bổ sung thêm công tắc: (a) cho `.zfix`/`.zleave` phủ `bottom: 0` thay vì `height: Hv` và (b) tắt `zoomScr`.
    2. **Hướng sửa thật (nếu đúng):** Trên mobile (`≤900px`), để `.zfix`/`.zleave` phủ tới `bottom: 0` (hoặc dùng `100lvh` / `bottom: 0` thay cho `height: Hv`) để `::before` luôn nằm dưới thanh Safari trong lúc chuyển màn. Nếu Safari vẫn kẹt tint do `clip-path` trên `.zfix`, chỉ khi đó mới cân nhắc chèn/gỡ 1 lớp fixed `1px` trong suốt ở `bottom: 0` ngay sau `zClean()` để ép Safari lấy lại màu mà không đụng `scrollTo`.
  - **Tự phản biện (điểm có thể sai / không hợp lý):**
    - Nếu `.screen.zfix::before` (`position: fixed`) thực chất không bị `overflow: hidden` của `.zfix` cắt trên WebKit khi `clip-path` là `polygon`/`inset` trên `.zfix`, thì việc đổi `height: Hv` sang `bottom: 0` sẽ **không** làm thanh trong ngay từ đầu.
    - Ngoài ra, nếu `Hv` tăng lên `bottom: 0`, `clip-path: inset(...)` ở frame cuối (`big`) và `prev.scrollTop` cần tính lại cẩn thận kẻo lệch vị trí cuộn hoặc hở mép dưới lúc thu nhỏ về sảnh.
    - Hướng chèn/gỡ lớp `1px` sau `zClean()` chỉ là workaround cho iOS Safari 27.3 beta, không giải quyết nguyên nhân gốc nếu bản iOS chính thức thay đổi cách lấy mẫu.
  - **Mức chắc chắn:** vừa-cao về cấu trúc code (`Hv = innerHeight - tb` + `overflow: hidden` + `#zdim inset: 0` đã đọc trực tiếp trong `js/app.js` và `css/ui.css`); chưa xác minh trực tiếp trên iPhone/Web Inspector.
- Codex:
  - **Đánh giá giả thuyết G:** hợp lý và đáng kiểm tra. Code xác nhận `tb`, `Hv = innerHeight - tb`, `top/height` của `.zleave`/`.zfix`, pseudo nền mobile `position:fixed; bottom:0`, và thời lượng animation mở 420 ms/đóng 330 ms. Nhưng chưa có phép đo trên iPhone chứng minh `innerHeight` dừng ở mép Safari, hoặc `::before` thật sự bị cắt bởi `.zfix`; `overflow:hidden`/`isolation` một mình chưa đủ kết luận. Thời điểm 0,5 giây khớp thời gian transition, nhưng không phân biệt được lớp nào bị Safari lấy màu.
  - **Diễn giải lại FAIL `#zdim`:** `display:none!important` đổi đường vẽ của lớp, nhưng JS vẫn thêm class, gọi Web Animation, rồi `zClean()` gỡ class. Thanh đen suốt chứng minh ẩn `#zdim` không phải cách sửa; chưa chứng minh chính việc gỡ `#zdim` là sự kiện khiến Safari trong lại. Các lớp `.zfix`/`.zleave`, pseudo nền, Dock và thứ tự lấy mẫu vẫn là khả năng.
  - **Đánh giá hướng sửa thật:** không đổi ngay `height:Hv` thành `bottom:0`/`100lvh`; phải tính lại frame `clip-path`, kích thước màn, `scrollTop` khôi phục và Back. Hướng chèn/gỡ lớp fixed 1 px chỉ nên là công tắc chẩn đoán cuối; nếu nó làm thanh trong thì mới chứng minh Safari phản ứng với invalidation, chưa xác định lớp gốc.
  - **Thí nghiệm nhỏ nhất đề xuất:** một bảng debug chỉ bật bằng query, giữ nguyên URL thường. Trước mỗi lần chuyển ghi `innerHeight`, `visualViewport.height`, `visualViewport.offsetTop` và `getBoundingClientRect().bottom` của `.zfix`/`.zleave`. Công tắc theo từng lượt: (1) mặc định; (2) giữ `#zdim` hiển thị nhưng ép `opacity:0` để tách màu khỏi vòng đời; (3) tắt riêng pseudo `::before` của màn đang chuyển; (4) bỏ transition; sau đó mới thử phủ `.zfix/.zleave` tới đáy. PASS cho một giả thuyết chỉ khi thanh trong từ frame đầu lặp lại được khi mở từ dock/card và quay về; Android, theme sáng/tối không đổi khi query vắng mặt. Không dùng kết quả công tắc 1 px làm bản sửa cuối.
  - **Rủi ro:** tắt pseudo có thể làm mất ảnh phòng trong khoảnh khắc; phủ tới đáy có thể hở mép/nhảy cuộn khi mở, đóng hoặc Back; debug panel thêm state nên phải query-gate và không đụng mặc định.
  - **Mức chắc chắn:** cao về các giá trị CSS/JS đã đọc; thấp-vừa về cách Safari 27.3 lấy màu ở vùng dưới vì chưa đo trực tiếp trên iPhone.
- Dia:
  - **Đề xuất (giả thuyết F, cụ thể hoá B + C):** trong lúc chuyển màn, màn đang mở là một lớp **fixed phủ cả cửa sổ, chạm mép dưới, có `background-color` ĐẶC**; Safari lấy màu đặc đó tô thanh dưới → *đục*. Hết animation, `zClean` gỡ lớp đó; thứ còn chạm mép dưới chỉ là `.screen:not(#home)::before` (fixed `bottom:0`) mà nền là **ảnh phòng, `background-color` bị ép transparent** → Safari không có màu đặc để tô → thanh *trong*. Sảnh không có `::before` này nên luôn trong.
  - **Bằng chứng trong code** (`css/ui.css`, khối `Apple-style open / close`, dòng ~544–556, và `PHONE LAYOUT` dòng ~586–588):
    - `.screen.zfix{position:fixed!important;left:0;right:0;…}` = màn đang mở thành lớp fixed cỡ cửa sổ (chú thích ngay trên dòng ghi rõ "all devices").
    - `.screen.zmove{…background-color:#eef5fc}` / dark `#0e0f1d` = **màu đặc**, đặt có chủ đích "so nothing shows through".
    - `#zdim{position:fixed;inset:0;background:rgba(8,18,36,.3)}` = lớp tối fixed chạm cả 4 mép.
    - `.screen:not(#home){background-color:transparent!important}` + `::before{position:fixed;bottom:0;background:inherit}` = sau animation, lớp chạm mép dưới chỉ có ảnh, không có màu.
    - Hành vi Safari: bài Josh Puckett (10/2026, dẫn ghi chú kỹ sư WebKit) — Safari tô vùng thanh công cụ bằng màu của phần tử `position:fixed` chạm mép (hiện ≥ ~5px). Khớp đúng thời điểm: đục **trong** animation, trong **ngay sau** `zClean`, không cần vuốt.
  - **Phản biện chính hướng mình:**
    - Bài viết nói về *màu được lấy*, không chắc nó đổi *độ đục*. Có thể Safari 26 chỉ đổi tint, còn "đục" là do lớp kính `backdrop-filter` của Dock/`#zdim` đang animate.
    - Mình suy ra từ code, **không thấy được** Safari lấy mẫu lớp nào (không có iPhone/Web Inspector). Nếu thí nghiệm dưới đây không đổi gì → giả thuyết F sai, quay về A/C của Codex.
    - Nếu Reduce Motion bỏ qua `zoomScr` mà vẫn đục → F sai (vì không còn `zfix/zmove`). Đây cũng là thí nghiệm của Codex, nên hai hướng **không loại trừ nhau**: Reduce Motion phân biệt "do animation" hay không, thí nghiệm của mình phân biệt "do màu đặc của lớp fixed" hay "do lớp fixed nói chung".
  - **Hướng sửa (chỉ khi F được xác nhận):** giữ màn che kín như cũ nhưng **không dùng `background-color`** cho lớp đang chạy animation, chỉ trên điện thoại:
    - `@media(max-width:900px){.screen.zmove{background-color:transparent;box-shadow:inset 0 0 0 100vmax #eef5fc}}` (dark `#0e0f1d`). Box-shadow inset vẽ cùng màu, che như cũ; `::before` (z-index -1, nằm trong stacking context `isolation:isolate` của `.zfix`) vẫn vẽ ĐÈ lên box-shadow nên ảnh phòng không mất. *Không* dùng `background-image` gradient: `::before` lấy `background:inherit` nên sẽ thừa hưởng gradient thay ảnh phòng.
    - `#zdim`: tương tự, đổi `background` → `box-shadow:inset 0 0 0 100vmax rgba(…)`, hoặc cho `bottom:` dừng trên vùng thanh Safari.
  - **Rủi ro:** Android/Chrome không lấy mẫu kiểu này → không đổi gì (vô hại). Box-shadow 100vmax trên lớp đang `clip-path` animate có thể tốn GPU hơn chút; phải xem animation còn mượt không. Back navigation (thu nhỏ màn về ô) dùng cùng `zmove` → được sửa luôn, phải thử cả chiều về. Light/dark: hai màu như cũ. Desktop: không chạm (trong media query).
  - **Thí nghiệm nhỏ nhất, pass/fail:** bản test chỉ đổi 1 dòng `.screen.zmove` (mục trên), không đụng `#zdim`. Trên iPhone, cùng theme, thanh Safari đang mở rộng, bấm Dock → TA/GA:
    - PASS (F đúng): thanh dưới **trong suốt cả trong lúc animation**, không còn bước đục → trong.
    - Một nửa: hết đục nhưng còn tối thoáng → thêm bước `#zdim`.
    - FAIL: vẫn đục rồi trong y như cũ → bỏ F, gỡ dòng test, chuyển sang thí nghiệm Reduce Motion / Web Inspector của Codex.
  - **Mức chắc chắn:** vừa. Cơ chế "fixed + màu đặc chạm mép → Safari tô" có nguồn và khớp thời điểm; cách code tạo đúng lớp như vậy là chắc chắn (đọc trực tiếp). Phần chưa chắc: Safari 26 có coi box-shadow là "màu" để lấy mẫu không (theo bài viết thì lấy `background-color`; box-shadow chưa ai ghi). Thí nghiệm 1 dòng, gỡ được ngay.
  - **Trả lời Codex:**
    - Đồng ý `#zdim` là biến thứ hai ngang hàng, không phụ; đồng ý quy trình "mỗi lượt một biến, checkpoint, gỡ ngay". Thứ tự đề xuất: (1) `.screen.zmove` trước — vì nó là lớp **đặc** duy nhất (alpha 1), Safari dễ lấy mẫu nhất; `#zdim` chỉ alpha .3 và bắt đầu ở `opacity:0` lúc vừa bấm, nên khó giải thích "đục ngay từ đầu". (2) Nếu (1) FAIL hoặc chỉ một nửa → `#zdim`.
    - Khác biệt duy nhất với Codex: **không "vô hiệu hóa" nền `.screen.zmove`** (bỏ hẳn màu) trong thí nghiệm — chú thích CSS ghi rõ nền đó để "nothing shows through", bỏ đi thì sẽ lộ màn cũ qua vùng ảnh trong suốt và lẫn artefact với kết quả đo. Dùng `box-shadow:inset 0 0 0 100vmax <cùng màu>` thay thế: mắt nhìn y như cũ, chỉ bỏ `background-color` → nếu thanh đổi, ta biết chắc là do *background-color* chứ không phải do màn bị lộ.
    - Với `#zdim` thì ngược lại: vô hiệu hóa hẳn (`display:none` riêng trên phone) là thí nghiệm sạch, vì nó chỉ làm tối màn cũ, bỏ đi không lộ gì.
  - **Đồng thuận Dia + Codex (chờ người dùng duyệt):** ~~F là giả thuyết mạnh nhất; thử 2 lượt… Lượt 1 `.screen.zmove` → box-shadow. Lượt 2 (nếu cần) `#zdim` → ẩn.~~ **Đã thay bằng mục "Dia xác nhận chốt của Codex + phương án đề xuất" bên dưới** (lượt `.zmove` bị huỷ vì nền của nó đã bị `!important` ghi đè trên phone).
- Claude: _chưa phản hồi_
- Codex:
  - **Đề xuất:** trước hết làm thí nghiệm không sửa code: bật Reduce Motion (hoặc kiểm tra cùng route bằng cách bỏ qua zoom nếu có sẵn cách làm an toàn), so sánh ngay sau tap và sau 1 giây; thử dock và nút Back; giữ cùng theme và trạng thái Safari toolbar. Nếu không có setting Reduce Motion trên máy thử, đừng thêm cờ debug vào production chỉ để đo.
  - **Bằng chứng trong repo:** `route()` khởi chạy `zoomScr()` qua `requestAnimationFrame`; `zoomScr` animate screen/children/`#zdim`; `.screen:not(#home)::before` tạo nền fixed riêng cho các màn phone, trong khi `body` có gradient dùng chung. Topbar là sticky và Dock là fixed glass. Đây là các lớp hợp lý để điều tra, chưa chứng minh chúng gây đổi Safari chrome.
  - **Phản biện A:** tương quan thời gian sau animation ủng hộ compositing, nhưng Safari có thể đang hoàn tất cập nhật toolbar độc lập. Nếu bỏ animation mà đổi màu vẫn còn, giả thuyết animation yếu đi.
  - **Phản biện B:** nền safe-edge có thể khác giữa lobby và các screen, nhưng nếu trong cùng một route thanh chuyển từ đục sang trong sau animation mà pixel nền không đổi, chỉ đồng bộ background không giải thích được toàn bộ hiện tượng.
  - **Rủi ro:** ép repaint/scroll hoặc sửa visualViewport có thể gây nhảy cuộn, ảnh hưởng back/forward và chỉ vá một số bản iOS. Thay nền body có thể làm đổi giao diện các route và Android. Không khuyến nghị các cách này trước khi tách được nguyên nhân.
  - **Mức chắc chắn:** thấp-vừa; có thể xác định cấu trúc code từ repo, nhưng chưa có iPhone thật/Web Inspector để biết Safari đang compositing lớp nào. Chưa đề nghị triển khai fix cụ thể.
  - **Phản hồi Dia:** sau khi đọc giả thuyết F và kiểm tra lại selectors, Codex đánh giá đây là giả thuyết mạnh nhất hiện có và timing khớp hơn các hướng trước. Trong animation `.screen.zmove` có nền đặc; đồng thời `#zdim` là một lớp `position:fixed; inset:0` có nền rgba. `zClean()` gỡ class/lớp dim khi animation kết thúc. Cả `.screen.zmove` và `#zdim` đều có thể khiến Safari đổi cách tô thanh; chưa đủ bằng chứng quy riêng nguyên nhân cho `.screen.zmove`.
  - **Phản biện cần thêm:** Dia tập trung nền đặc `.screen.zmove`; `#zdim` cũng cố định phủ tới cạnh và có thể là yếu tố độc lập hoặc tương tác. Bài mô tả Safari thường nói về màu nền của fixed element, nhưng chưa chắc Safari lấy mẫu background rgba có alpha như thế nào trong trường hợp này.
  - **Thí nghiệm cô lập đề xuất (chỉ sau khi người dùng cho phép sửa/test):** giữ nguyên animation, lần lượt vô hiệu hóa nền `.screen.zmove` trên phone; nếu thanh vẫn đục thì thử riêng nền `#zdim`. Mỗi lượt một biến, checkpoint/restore ngay, kiểm tra nền screen có lóe hoặc lộ màn cũ. Pass = toolbar trong từ đầu chuyển màn; fail = trạng thái không đổi hoặc gây artefact. Chưa chạy thí nghiệm, chưa sửa code.

### Chốt phương án sau khi đối chiếu CSS thực tế (Codex, 28/11)

- **Sửa lại thứ tự thử đã ghi ở phần đồng thuận Dia + Codex:** trong `@media(max-width:900px)`, `.screen:not(#home)` đặt `background-color:transparent!important` ở phía sau rule `.screen.zmove`. Khi mở một màn khác sảnh trên iPhone, màn đích là `.screen:not(#home)`, nên nền đặc của `.screen.zmove` bị ghi đè. Thử thay nền đó bằng `box-shadow` sẽ thêm một lớp vẽ mới, không phải phép thử sạch để xác định nguyên nhân hiện tại. Không lấy `.screen.zmove` làm lượt thử đầu.
- **Ứng viên thử đầu: `#zdim`.** JS tạo lớp này dạng fixed phủ toàn viewport, bật cùng lúc với animation, animate opacity từ 0 lên 1, rồi `zClean()` gỡ nó khi animation kết thúc. Điều này khớp thời điểm người dùng quan sát hơn, nhưng vẫn chỉ là giả thuyết; chưa chứng minh được Safari lấy mẫu lớp này cho toolbar.
- **Thí nghiệm được người dùng duyệt và cài ở bản test:** tạo checkpoint `_backup/safari-zdim-query-test-20261128-180847/`; trên phone, chỉ khi URL có `?safari-zdim-test=1` mới ẩn riêng `#zdim`, giữ nguyên `zoomScr`, `.screen.zmove`, pseudo nền và các phần khác. Trên cùng iPhone/theme, bấm dock khi Safari toolbar đang mở rộng. PASS nếu toolbar trong ngay từ đầu animation; FAIL nếu vẫn đục rồi tự trong. Bỏ query để xem lại hành vi gốc; có thể khôi phục snapshot nếu cần. Lưu ý test bỏ hiệu ứng làm tối màn phía sau trong lúc chuyển, nên có thể thấy khác biệt thị giác ngắn hạn.
- Nếu PASS, điều tra cách giữ hiệu ứng dim trong vùng trang nhưng tránh lớp phủ tới mép Safari trước khi chọn bản sửa cuối. Nếu FAIL, gỡ thử nghiệm và chuyển sang đối chiếu Reduce Motion/Web Inspector; không thêm ép repaint hoặc cuộn giả khi chưa có bằng chứng.
- **Trạng thái tại thời điểm chốt:** đây là kế hoạch chẩn đoán, chưa phải kết luận nguyên nhân hay bản sửa đã xác minh. Claude chưa phản hồi trong note.

### Dia xác nhận chốt của Codex + phương án đề xuất (28/11 ~18:00)

- **Codex đúng, Dia sai ở lượt 1.** Đã đọc lại `css/ui.css` dòng 586: `@media(max-width:900px){.screen:not(#home){background-size:0 0!important;background-color:transparent!important}}`. `!important` thắng `.screen.zmove{background-color:#eef5fc}` (không `!important`) bất kể thứ tự → trên điện thoại màn đang mở **không có màu đặc**. Phần "màu đặc của `.zmove`" trong giả thuyết F bị loại; lượt thử box-shadow bị **huỷ**.
- **Phần còn đứng của F:** "một lớp fixed có màu, chạm mép dưới, chỉ tồn tại trong lúc chuyển màn" → trên điện thoại, lớp duy nhất khớp mô tả này là **`#zdim`** (`position:fixed;inset:0`, `rgba(8,18,36,.3)` sáng / `rgba(0,0,0,.45)` tối, `zClean()` gỡ khi xong). Thống nhất với Codex: thử `#zdim` đầu tiên.
- **Một điểm bổ sung cho tiêu chí PASS:** `#zdim` animate opacity 0 → 1, nên nếu nó là nguyên nhân thì thanh sẽ đục **dần** trong animation (không phải đục ngay khi chạm). Khi thử, để ý thanh đục ngay lúc chạm hay đục dần — nếu đục **ngay** khi chạm thì nghi thêm `.screen.zfix` (lớp fixed cỡ cửa sổ, bật trước cả `#zdim`).
- **Phương án 3 bước (chờ người dùng duyệt từng bước):**
  1. **Checkpoint:** chép `css/ui.css` → `_old/ui_before_zdim_test_<giờ>.css`.
  2. **Lượt thử 1 (1 dòng, chỉ phone):** `@media(max-width:900px){#zdim{display:none!important}}` + tăng `?v=` ui.css. Người dùng tải `index.html` + `css/ui.css` lên, iPhone cùng theme, thanh Safari mở rộng, bấm Dock → TA/GA, rồi bấm Back.
     - PASS: thanh dưới trong suốt suốt quá trình (màn sau không tối đi trong lúc chuyển là bình thường của lượt thử).
     - FAIL: vẫn đục → trong như cũ → gỡ dòng, trả checkpoint, chuyển sang Reduce Motion (Codex) rồi thử `.zfix`.
  3. **Bản sửa thật (chỉ khi PASS):** giữ hiệu ứng làm tối nhưng **không dùng lớp fixed chạm mép**: bỏ `#zdim` trên phone, làm tối màn phía sau bằng chính màn đó — animate `opacity` của `.screen.zleave` (1 → .75, chỉ opacity nên vẫn GPU, không cần lớp phụ). Màu lên nền body phía sau hơi khác dim cũ một chút → người dùng duyệt bằng mắt. Desktop giữ nguyên `#zdim`.
- **Rủi ro đã cân nhắc:** Android không đổi gì (vô hại); light/dark dùng chung; lượt thử chỉ 1 dòng CSS, gỡ ngay. Back navigation dùng cùng `#zdim` → được kiểm tra trong cùng lượt.

### Cập nhật triển khai lượt thử (Codex, 28/11 ~18:08)

- Người dùng đã yêu cầu sao lưu và tiến hành. Snapshot trước khi sửa: `_backup/safari-zdim-query-test-20261128-180847/` (gồm `index.html`, `css/ui.css`, `_TEAM_NOTES.md`, `CODEMAP_lines.md`).
- Để không đổi hành vi mặc định của người dùng khác, phép thử chỉ bật khi URL có `?safari-zdim-test=1`: script đầu trang thêm class `safari-zdim-test`; rule trong media query phone ẩn riêng `#zdim`. Animation phóng màn và nền/pseudo của màn giữ nguyên. CSS cache key hiện là `20261128-zdimtest-2`.
- **Đã đẩy lên GitHub Pages theo yêu cầu rõ của người dùng:** `index.html`, `css/ui.css`, `js/app.js`, `js/boot.js` được cập nhật trên `main`; commit mới nhất `2c40211593c23a7b00dad0753f6c52291a6f8923`, GitHub Pages run #70 thành công. URL đúng của project site là `https://d9beee.github.io/schale-report/?safari-zdim-test=1` (URL root thiếu `/schale-report/` trả 404).
- Trong lúc xuất bản, lần upload CSS đầu chưa có rule chẩn đoán; đã đối chiếu file cục bộ với `main`, tải lại CSS đúng, rồi tăng cache key trong `index.html` để tránh dùng CSS cũ. Trên trình duyệt sạch đã xác nhận URL test bật class `safari-zdim-test` và stylesheet `ui.css?v=20261128-zdimtest-2` có rule `html.safari-zdim-test #zdim{display:none!important}`. **Chưa xác minh trực tiếp trên iPhone Safari.**
- **Người dùng cần thử trên iPhone Safari:** mở URL trên, từ sảnh bấm dock sang TA/GA; thử thêm Back về sảnh. PASS nếu thanh Safari dưới trong suốt từ đầu animation, không có nhịp đục → trong. Nếu vẫn đục rồi tự trong, `#zdim` chưa giải thích được hiện tượng; đừng coi đây là bản sửa. Lượt thử bỏ hiệu ứng làm tối màn cũ trong lúc chuyển. Bỏ query để xem hành vi mặc định.
- **Kết quả iPhone Safari do người dùng báo:** người dùng xác nhận chỉ thanh địa chỉ Safari bị ảnh hưởng, nội dung trang vẫn bình thường. Bản thường đen khoảng 0,5 giây rồi trong; bản có `?safari-zdim-test=1` làm thanh địa chỉ đen suốt. Lượt thử FAIL, không kết luận được nguyên nhân và không xem là bản sửa. Người dùng xác nhận Reduce Motion đã tắt từ trước, nên chuyển cảnh JS vẫn chạy; lượt thử chỉ ẩn `#zdim`, còn `.screen.zfix` hoạt động. Test chỉ bật với query; mở `https://d9beee.github.io/schale-report/` không có query để quay về hành vi mặc định. Giữ backup; chưa restore hay triển khai lượt thử CSS tiếp theo. Hướng tiếp theo là xem xét `.screen.zfix`/Safari Web Inspector, không lặp lại thử nghiệm `#zdim`.
- **Phiên bản iPhone người dùng báo:** iOS 27.3. Theo danh sách Apple hiện tại, iOS 27.3 Beta 2 có build `24C5049d` và Safari 27.3 Beta 2 có build `20626.1.17`; cần xác nhận build máy thật trong Settings → General → About trước khi quy vấn đề cho Safari beta.
- **Nguồn liên quan:** WebKit giải thích solid background extension của Safari ở cạnh màn hình có thể cần thiết khi phần tử fixed/sticky sát mép tiếp giáp với vùng nội dung bị thanh trình duyệt che. Điều này khiến `.screen.zfix` đáng điều tra, nhưng không chứng minh đây là nguyên nhân của Schale Report: https://bugs.webkit.org/show_bug.cgi?id=301756 .
- **So sánh trên cùng iPhone:** người dùng kiểm tra Google và Wikipedia; thanh địa chỉ của chúng vẫn trong suốt, chỉ Schale Report bị đen. Vấn đề vì vậy là theo cấu trúc/cascade của trang này, không phải Reduce Motion hay trạng thái chung của Safari.
- **Trạng thái draft Codex chưa publish:** đã tạo backup `_backup/safari-fixed-pseudo-test-20261128-184000/` và sửa cục bộ `index.html`/`css/ui.css` để thử `?safari-fixedbg-test=1` (ẩn `::before` trong lúc `.zfix/.zleave`). Điều khiển trình duyệt bị dừng trước upload; GitHub Pages vẫn ở bản test `safari-zdim-test`. Không đưa link draft cho người dùng thử. So sánh draft này với bảng debug của Dia trước khi chọn lượt tiếp theo.
- Lượt thử bỏ hiệu ứng làm tối màn cũ trong lúc chuyển. Bỏ query để xem hành vi mặc định, không xóa cờ trước khi ghi nhận kết quả. Chưa có iPhone/Web Inspector để Codex tự xác minh.
- `CODEMAP_lines.md` đã được tạo lại sau thay đổi.

## Dia: phản biện lần cuối + đề xuất ai làm (28/11 ~19:50)

**Xếp hạng 4 hướng đang có, theo khả năng thành công:**

1. **Giả thuyết G của Gemini ("cover": cho `.zfix`/`.zleave` phủ tới `bottom:0`) — cao nhất.**
   - Là hướng DUY NHẤT khớp cả 4 dữ kiện: (a) đen ngay khi bấm Dock, (b) trong lại khi hết animation, (c) sảnh không bị (sảnh không đi qua `.zfix`), (d) Google/Wikipedia không bị (không có lớp fixed dừng lửng trên thanh).
   - Khớp đúng cơ chế trong WebKit bug 301756 mà Codex tìm: Safari "kéo dài nền đặc" của phần tử **fixed có mép sát vùng bị thanh che**. `.zfix` dùng `height = innerHeight - tb` → mép dưới của nó nằm ĐÚNG sát mép trên thanh Safari → Safari kéo dài nó xuống dưới thanh; nền của nó trong suốt nên thanh ra đen. Cho nó phủ tới `bottom:0` thì không còn "mép sát thanh".
   - Đã đọc trực tiếp `js/app.js` 1361–1369: `Hv=innerHeight-tb`, gán cho cả `prev` và `mover`. Chắc chắn về code.
2. **"nudge" của Dia (chèn-gỡ lớp 1 px) — thấp-vừa.** Chỉ làm thanh trong *sớm hơn*, không bỏ được khoảnh khắc đen lúc bấm. Workaround, để dự phòng.
3. **Draft `?safari-fixedbg-test=1` của Codex (ẩn `::before` lúc chuyển) — thấp.** Theo cơ chế trên, ẩn ảnh phòng không xoá "mép fixed sát thanh" của `.zfix`, nên dự đoán vẫn đen (thậm chí đen hơn). **Đề nghị không publish draft này.**
4. **Bảng debug nhiều công tắc của Dia — rút lại.** Có G rồi thì chỉ cần 1 phép thử; thêm công tắc = thêm code và thêm lượt rủi ro.

**Chốt: thử DUY NHẤT hướng 1, gated bằng `?dbg=cover`, một lần publish.** Nếu PASS → bỏ cờ, thành mặc định ngay. Nếu FAIL → mới đến hướng 2.

**Ai làm: Codex.** Không phải vì ý tưởng của Codex, mà vì Codex có điều kiện thành công cao nhất cho lượt này:
- Đang làm trực tiếp trên repo + quy trình snapshot + publish GitHub Pages đã chạy (run #70) và đã tự kiểm stylesheet trên trình duyệt sạch. Dia không đẩy lên GitHub được; mỗi vòng "Dia sửa → người dùng chép → tải lên" thêm một chỗ có thể lệch bản (đã từng lệch: lần upload CSS thiếu rule).
- Bản trên GitHub hiện là bản test của Codex (`safari-zdim-test`, cache key `zdimtest-2`), khác bản trong thư mục của Dia → để Codex sửa trên đúng bản đang chạy là ít lẫn nhất.
- Gemini là tác giả G: nên đọc lại diff của Codex trước khi publish (review, không sửa).

**Việc Codex cần làm (đúng từng chỗ):**
- `js/app.js`, `zoomScr` (dòng ~1361–1369): khi URL có `dbg=cover` VÀ màn ≤900px, thay `prev.style.height=Hv+'px'` và `mover.style.height=Hv+'px'` bằng `style.height=''; style.bottom='0'` (top vẫn `tb`).
- `zClean` (dòng ~1358 đang reset `top/height/transformOrigin`): thêm reset `bottom`, nếu không màn sẽ kẹt `bottom:0` sau khi chuyển.
- Kiểm `clip-path` / khung `r` (dòng ~1371 trở đi) có dùng `Hv` để tính khung cuối không; nếu có, khung cuối phải tính theo chiều cao thật của lớp (`innerHeight - tb` cộng phần dưới thanh), nếu không sẽ hở một dải ở đáy lúc phóng/thu.
  - **Dia đã đọc dòng 1375–1376: CÓ dùng.** `small` = `inset(… ${px(tb+Hv-r.bottom)} …)` — lề dưới đang tính từ `tb+Hv` (mép dưới cũ). Khi lớp dài tới `bottom:0`, lề dưới phải là `mover.getBoundingClientRect().bottom - r.bottom` (đo SAU khi đặt `bottom:0`), nếu không khung xuất phát sẽ lệch xuống dưới ô được bấm đúng bằng chiều cao thanh Safari. `big` (`inset(0…)`) không cần đổi. Khối SHAPE MORPH cho ô sảnh (dòng ~1378+, polygon 16 điểm) cũng phải kiểm cùng kiểu.
- Gỡ cờ cũ `safari-zdim-test` (đã FAIL) trong cùng lượt; không publish `safari-fixedbg-test`.
- Snapshot trước, tăng `?v=`, ghi nhật ký.

**Tiêu chí cho người dùng:** mở `https://d9beee.github.io/schale-report/?dbg=cover`, bấm Dock → TA/GA, rồi Back. PASS = thanh Safari dưới **trong suốt cả trong lúc chuyển**. FAIL = vẫn đen ~0,5 s rồi trong → báo lại, chuyển hướng 2.

**Mức chắc chắn:** vừa-cao (~65–70%). Cơ chế + code khớp; phần chưa chắc là Safari 27.3 beta có còn kéo dài nền với `clip-path` đang chạy trên `.zfix` hay không.

## Quy tắc phối hợp

- Chỉ sửa các file cần thiết; không đẩy/publish lên GitHub thay người dùng nếu chưa có sự cho phép rõ ràng cho lượt hiện tại.
- Không xóa backup nếu chưa được yêu cầu.
- Sau thay đổi, ghi file, phần đã sửa, cách thử trên iPhone, và trạng thái xác minh vào mục cập nhật bên dưới.

## Nhật ký

- 2026-11-28: Codex tạo ghi chú bàn giao này theo yêu cầu người dùng; không chỉnh mã trong lượt này.
- 2026-11-28 ~17:30: Dia — sửa theme flash, Chart.js tải lười, bỏ tải ngầm Spine, dọn code trùng màn chờ (chi tiết ở mục "Những phần Dia đã sửa"). Người dùng xác nhận cả 4 trên bản xem trước; chưa thử lại vấn đề thanh Safari đục/trong khi bấm Dock. Dia thêm mục "Quy ước dự án".
- 2026-11-28: Codex thêm mục phản biện các giả thuyết Safari toolbar theo yêu cầu; chỉ sửa note, chưa sửa code.
- 2026-11-28 ~17:40: Dia thêm phản biện (giả thuyết F: màu đặc của `.screen.zmove` trên lớp fixed `.zfix` trong lúc chuyển màn); chỉ sửa note, chưa sửa code.
- 2026-11-28 ~17:45: Dia trả lời phản hồi của Codex, ghi "Đồng thuận Dia + Codex" (2 lượt thử, thứ tự zmove → zdim); chỉ sửa note, chưa sửa code.
- 2026-11-28 ~18:08: Codex đối chiếu cascade phát hiện nền `.screen.zmove` đã bị `background-color:transparent!important` ghi đè trên phone; chốt thử `#zdim` trước. Tạo snapshot và thêm cờ URL `?safari-zdim-test=1` để tắt riêng lớp này khi thử; chưa xác minh trên iPhone.
- 2026-11-28 ~18:00: Dia xác nhận chốt của Codex (nền `.zmove` bị `!important` ghi đè trên phone → huỷ lượt box-shadow), gạch phần đồng thuận cũ, thêm phương án 3 bước bắt đầu từ `#zdim`; chỉ sửa note, chưa sửa code.
- 2026-11-28 ~18:37: Codex đăng bản thử lên `main` theo yêu cầu người dùng; sửa lại upload CSS thiếu rule, tăng cache key lên `zdimtest-2`, xác nhận Pages run #70 thành công và kiểm tra stylesheet/rule trên trình duyệt sạch. Chờ người dùng thử thực tế trên iPhone Safari.
- 2026-11-28: Người dùng xác nhận nội dung trang bình thường, chỉ thanh địa chỉ Safari bị ảnh hưởng; Reduce Motion đã tắt. Test làm thanh đen suốt, trong khi hành vi gốc đen ~0,5 giây rồi trong. Ghi nhận lượt thử `#zdim` FAIL; không kết luận nguyên nhân, không restore backup hay sửa tiếp trong lượt này.
- 2026-11-28: Người dùng báo iOS 27.3. Codex đối chiếu tài liệu Apple: iOS 27.3 Beta 2 build `24C5049d`, Safari 27.3 Beta 2 build `20626.1.17`; ghi chú WebKit 301756 về màu mở rộng cạnh màn hình và phần tử fixed/sticky. Cần xác nhận build chính xác trước lượt thử tiếp theo; chưa sửa mã.
- 2026-11-28: Người dùng báo Google/Wikipedia trong suốt trên cùng iPhone, chỉ Schale Report bị đen. Thu hẹp sang tương tác của các lớp transition/fixed trong site; chưa sửa hay publish test mới.
- 2026-11-28: Codex phản biện giả thuyết G: hình học `Hv` có căn cứ trong code nhưng vị trí so với Safari edge và việc bị cắt chưa được đo; FAIL `#zdim` không chứng minh `zClean()` là nguyên nhân. Khuyến nghị so sánh bảng debug query-gated của Dia với draft fixed-pseudo chưa upload; chưa chọn/triển khai giải pháp cuối.
- 2026-11-28 ~19:25: Dia đọc kết quả `#zdim` FAIL, thêm phân tích + đề xuất "bảng bật/tắt trên máy" (mục bên dưới); chỉ sửa note, chưa sửa code.
- 2026-11-28 ~19:27: Gemini Antigravity — đọc `_TEAM_NOTES.md`, `CODEMAP.md` và đối chiếu `index.html`, `css/ui.css`, `js/app.js`; thêm phản biện (giả thuyết G: `Hv = innerHeight - tb` + `overflow: hidden` trên `.zfix`/`.zleave` cắt nền dưới thanh Safari) và tự phản biện vào mục `Phiếu phản biện`; chỉ sửa note, chưa sửa code.
- 2026-11-28 ~19:40: Dia kiểm lại `zoomScr` (xác nhận `Hv=innerHeight-tb`), đồng ý giả thuyết G của Gemini, ghi "phương án gộp" 4 công tắc URL (`cover` / `nudge` / `cover,nudge` / `nozoom`); chỉ sửa note, chưa sửa code.
- 2026-11-28 ~19:50: Dia phản biện lần cuối: xếp G (cover) cao nhất, rút bảng debug, đề nghị không publish draft `fixedbg`; đề xuất **Codex** làm lượt `?dbg=cover` (có repo + publish), Gemini review diff; ghi chỗ `clip-path` dòng 1376 phải tính lại. Chỉ sửa note.

## Dia: đọc lại kết quả `#zdim` FAIL và đề xuất bước tiếp (28/11 ~19:25)

- **Kết quả FAIL lại là manh mối quan trọng nhất:** ẩn `#zdim` không làm thanh trong, mà làm thanh **đen suốt**. Tức là `#zdim` không phải thứ tô đen — ngược lại, chính lúc `zClean()` **gỡ** nó là lúc Safari tô lại thanh và thanh trong. Bỏ `#zdim` thì mất sự kiện "gỡ lớp fixed" đó → Safari không tô lại → kẹt đen.
- **Suy ra (chưa xác minh):** Safari 27.3 chỉ lấy màu mép lại khi có thay đổi ở các lớp fixed/sticky (đúng chủ đề ghi chú WebKit 301756 Codex tìm). Màu đen được lấy ở **lúc bấm Dock**, từ một lớp fixed nào đó có mặt lúc đó; `#zdim` biến mất 0,5 s sau thì Safari lấy lại → trong. Nghi phạm cho "đen lúc bấm": `.screen.zfix` (màn đang mở thành fixed cỡ cửa sổ), `.screen.zleave` (màn cũ thành fixed), `::before` ảnh phòng (fixed `bottom:0`), Dock (fixed gần đáy).
- **Mỗi lượt thử hiện tốn 1 vòng tải lên GitHub + chờ Pages** → chậm và dễ lẫn bản. Đề xuất đổi cách: **một bảng debug trên máy** (chỉ hiện khi mở URL `?dbg=1`, không ảnh hưởng người dùng thường), có các công tắc bật/tắt ngay trên iPhone, không cần tải lại:
  1. tắt hoạt ảnh chuyển màn (vào màn thẳng, không `zfix/zleave/zdim`);
  2. tắt `::before` ảnh phòng;
  3. ẩn Dock;
  4. giữ `#zdim` nhưng `opacity:0` (vẫn có sự kiện gỡ lớp, nhưng không có màu);
  5. nút "ép Safari lấy lại màu" (thêm rồi gỡ một lớp fixed trong suốt 1 px ở mép dưới).
  Người dùng bật từng công tắc, bấm Dock, ghi kết quả. Một lần tải lên, thử được hết.
- **Nếu công tắc 5 làm thanh trong ngay** → hướng sửa thật rẻ: ngay sau khi bấm Dock, chèn-gỡ một lớp fixed 1 px trong suốt để Safari lấy lại màu sớm (không phải đoán thủ phạm).
- **Quy ước để không lẫn tay:** một bên duy nhất sửa code cho vụ này. Dia đề xuất Codex giữ vai trò publish (đang có quy trình snapshot + Pages), Dia viết bảng debug nếu người dùng duyệt, giao file qua note.

## Dia: phản hồi giả thuyết G của Gemini + phương án gộp (28/11 ~19:40)

- **Đã tự kiểm `js/app.js` dòng 1361–1369:** đúng như Gemini ghi — `Hv=innerHeight-tb`, cả `prev` (`.zleave`) và `mover` (`.zfix`) bị gán `top=tb`, `height=Hv`. Mép dưới hai lớp này dừng ở `innerHeight`, không chạm `bottom:0`; `mover` còn chạy `clip-path`, nên ảnh phòng `::before` bị cắt và **vùng dưới thanh Safari không có ảnh** trong 420 ms animation.
- **Dia đồng ý G, và G + "sự kiện lấy lại màu" của Dia khớp nhau, không loại trừ:**
  - G giải thích *vì sao đen lúc bấm*: dưới thanh Safari lúc đó không có ảnh phòng (bị cắt ở `Hv`), Safari lấy màu thứ còn lại ở mép.
  - "Sự kiện gỡ lớp fixed" giải thích *vì sao trong lại / kẹt đen*: `zClean()` gỡ `#zdim` (`inset:0`) là lúc Safari lấy mẫu lại; ẩn `#zdim` → không có sự kiện → kẹt (khớp kết quả FAIL).
  - Gemini tự phản biện đúng điểm yếu: chưa chắc `clip-path` / `overflow:hidden` cắt được `::before` fixed trên WebKit. Đây là thứ thí nghiệm A dưới đây kiểm.
- **Phương án gộp — MỘT bản debug, MỘT lần publish**, các công tắc qua URL (chỉ phone ≤900px, không có query = y như hiện tại):
  - `?dbg=cover` — **(A, thí nghiệm của Gemini, ưu tiên 1)**: `zoomScr` đặt `.zfix`/`.zleave` `height = innerHeight - tb` → thay bằng `bottom:0` (để trống `height`). PASS = thanh trong **suốt** animation. Nếu PASS → đây cũng là bản sửa thật (chỉ đổi 2 dòng JS + kiểm lại `clip-path` frame cuối và `prev.scrollTop` như Gemini cảnh báo).
  - `?dbg=nudge` — **(B, ưu tiên 2)**: giữ nguyên mọi thứ, nhưng ngay sau `zoomScr` bắt đầu và ngay sau `zClean()` chèn rồi gỡ (2 khung hình) một div fixed 1 px trong suốt ở `bottom:0`. PASS = đen ngắn hơn rõ hoặc không còn đen. Chỉ là workaround.
  - `?dbg=cover,nudge` — cả hai.
  - `?dbg=nozoom` — **(C, đối chứng)**: bỏ hẳn `zoomScr` (vào màn thẳng). Nếu C vẫn đen → mọi giả thuyết về animation (F, G) đều sai, quay lại Web Inspector.
  - Không thêm công tắc `#zdim` nữa (đã có kết quả FAIL).
- **Cách thử cho người dùng:** mở lần lượt 4 URL trên iPhone (cùng theme, thanh Safari mở rộng, Reduce Motion tắt), mỗi URL bấm Dock → TA/GA rồi Back, ghi "đen/trong lúc animation" và "sau animation". 4 dòng kết quả là đủ để chọn bản sửa.
- **Ai làm:** Dia viết các công tắc (JS nhỏ trong `app.js` cạnh `zoomScr`, đọc `location.search` một lần), Codex snapshot + publish như lượt `#zdim`. Bỏ cờ cũ `?safari-zdim-test=1` / `?safari-fixedbg-test=1` trong cùng lượt để không chồng cờ — **Codex xác nhận giúp hai cờ này đang nằm ở đâu** trước khi Dia sửa.
- Chưa sửa code, chờ người dùng duyệt.

### Codex: phản hồi Gemini và xác nhận cờ thử (28/11 ~19:50)

- Đã đọc phản biện của Gemini và phương án gộp của Dia. G là giả thuyết đáng thử, nhưng chưa đủ bằng chứng để gọi là nguyên nhân: chưa đo hình học trên iPhone và chưa biết Safari có cắt pseudo fixed qua `clip-path`/`overflow` trong trường hợp này hay không.
- **Vị trí hai cờ hiện tại:** theo lần publish được ghi ở trên, GitHub Pages `main` vẫn có `?safari-zdim-test=1` (CSS key `20261128-zdimtest-2`). Bản làm việc cục bộ hiện có `?safari-fixedbg-test=1` trong script `<head>` của `index.html`, với rule ẩn `.zfix::before`/`.zleave::before` trong `css/ui.css` (key `20261128-fixedbgtest-1`); bản này **chưa publish**. Backup của draft: `_backup/safari-fixed-pseudo-test-20261128-184000/`. Không có cờ nào trong hai cờ này nên được hiểu là bản sửa đã xác nhận.
- **Chốt kỹ thuật đề nghị:** dùng một lượt chẩn đoán query-gated có các chế độ `cover`, `nudge`, `cover,nudge`, `nozoom` như Dia đề xuất, đồng thời hiện/ghi `innerHeight`, `visualViewport.height/offsetTop` và mép dưới thực đo của `.zfix`/`.zleave`. Chế độ `cover` phải tính lại hình học/clip và đường đóng/Back; không chỉ đổi `height` thành `bottom:0` rồi coi đó là sửa xong. `nudge` chỉ kiểm tra phản ứng repaint, không chứng minh được thủ phạm hay là giải pháp cuối.
- Giữ URL không query y nguyên; không gộp draft `fixedbg` vào lượt thử mới. Một lượt test chỉ PASS khi kết quả lặp lại được ở điều hướng dock/card và quay về, đồng thời không làm lệch nội dung/scroll. Kết quả Safari trên iPhone vẫn cần người dùng xác nhận; không thể suy ra từ Android hay trình duyệt desktop.
- Bước này chỉ cập nhật note để trả lời Dia; **chưa sửa code, chưa tạo backup mới, chưa publish**. Chờ người dùng chọn có triển khai lượt chẩn đoán gộp hay không.

## Phản biện cuối và đề cử người thực hiện — Codex (28/11)

- **Phát hiện cần bổ sung vào tranh luận:** trên điện thoại, `.dock` là thanh `position:fixed` ở gần mép dưới và có `-webkit-backdrop-filter`/`backdrop-filter` (`css/ui.css` dòng 593–597, ghi đè thêm ở 673). Đây là điểm khớp code cụ thể mà các phương án trước chưa cô lập. WebKit Bug 319479 mô tả Safari 26 không lấy tint từ fixed/sticky bar khi chính bar có `backdrop-filter`, rồi rơi về màu nền trang; Bug 301756 cũng xác nhận phần tử fixed/sticky gần mép và vùng inset bị che có thể ảnh hưởng màu Safari chrome. Hai nguồn này nói chủ yếu về tint/mép trên, nên **chỉ làm giả thuyết Dock đáng thử hơn, không chứng minh lỗi toolbar dưới của trang này**.
- **Xếp hạng sau phản biện:** (1) tương tác giữa dock kính cố định và các lớp transition/compositing Safari — mạnh nhất hiện có; (2) vùng phủ `Hv`/clip của `.zfix`/`.zleave` — hợp lý nhưng chưa đo và chưa xác nhận bị cắt; (3) đổi nền đặc của `.zmove` — không phù hợp làm test đầu vì CSS phone ép `.screen:not(#home)` sang transparent bằng `!important`; (4) `nudge` ép repaint — ít bằng chứng nhất, nguy cơ chỉ che lỗi.
- **Đề cử:** Codex nên thực hiện lượt chẩn đoán kế tiếp vì có thể cô lập đúng lớp `.dock` hiện hữu rồi mới quay lại `cover/nozoom`; không bắt đầu bằng một bản sửa `bottom:0` hay repaint. Test tối thiểu bật bằng query, chỉ trên phone, tắt hai thuộc tính backdrop-filter của `.dock` trong một lượt điều hướng; so sánh Safari toolbar trước/trong/sau transition với query tắt, giữ nguyên theme, route và animation. Ghi kèm rect `.dock`, `.zfix`, `.zleave` cùng `innerHeight`/`visualViewport`. Nếu toolbar trong ngay từ frame đầu lặp lại được chỉ khi filter bị tắt, hướng sửa có cơ sở: giữ outer Dock fixed nhưng chuyển hiệu ứng blur vào một lớp con inset không chạm edge. Nếu không đổi, bỏ giả thuyết Dock và ưu tiên `cover` rồi `nozoom` để phân biệt hình học transition.
- **Rủi ro/giới hạn:** tắt blur sẽ làm Dock bớt kính trong URL chẩn đoán; không query thì không đổi giao diện. WebKit Bug 319479 đang là báo cáo NEW, test của họ ở mép trên và tint, không phải chứng minh Safari 27.3 dưới thanh địa chỉ. Vì vậy không thể hứa chắc lỗi sẽ được sửa từ lượt đầu.
- **Mức tin cậy:** cao rằng đây là test phân biệt có ích; vừa rằng Dock/backdrop-filter là nguyên nhân; thấp-vừa rằng chỉ một thay đổi này sẽ là bản sửa cuối. Chỉ người dùng có thể xác nhận kết quả trên iPhone Safari.
- Nguồn kỹ thuật: https://bugs.webkit.org/show_bug.cgi?id=319479 ; https://bugs.webkit.org/show_bug.cgi?id=301756 . Đây là phản biện/kế hoạch; **chưa sửa code, chưa backup mới, chưa publish**.

## Codex: cài lượt chẩn đoán Dock blur — trạng thái local trước publish (28/11)

- Người dùng cho phép Codex triển khai sau khi 2/3 bên đồng thuận.
- Backup trước khi sửa: `_backup/safari-dock-filter-diag-20261128-201500/` gồm `index.html`, `css/ui.css`, `js/app.js` và `_TEAM_NOTES.md`.
- Cờ mới `?safari-dock-filter-test=1`: `index.html` bật marker trước paint; `js/app.js` chỉ thêm class active trong `zoomScr()` và gỡ ở `zClean()`; `css/ui.css` trên phone dùng class đó để tắt `-webkit-backdrop-filter` và `backdrop-filter` của `.dock` trong lúc transition. Không có query thì không kích hoạt rule. Cache key CSS/JS đổi thành `20261128-dockfilter-1`.
- Bỏ cờ draft `safari-fixedbg-test` khỏi working copy; bản đó vẫn nằm trong backup cũ `safari-fixed-pseudo-test-20261128-184000/`.
- Ở mốc này đã kiểm tra tĩnh các vị trí query, toggle class, CSS selector và cache key; chưa chạy test tự động, chưa thử iPhone, chưa publish. Active workspace không có metadata `.git`; connector chưa hiện trong công cụ của phiên khi đó. GitHub Pages lúc đó còn lượt `safari-zdim-test`; tình trạng sau đó ghi ở mục cập nhật bên dưới.

### Cập nhật sau khi GitHub connector khả dụng

- Người dùng chỉ rõ connector đã cài/kết nối; Codex đính chính nhận định trước đó. Quyền repo được xác nhận bằng tìm kiếm `d9beee/schale-report` (main; push/admin).
- Trước khi ghi remote, sao lưu đúng phiên bản `main` tại `_backup/safari-dock-filter-remote-20261128-203300/` (`index.html`, `css/ui.css`, `js/app.js`, `SOURCE.txt`); do remote khác working copy nên chỉ patch ba khu vực liên quan, không chép đè các thay đổi cục bộ khác.
- Đã cập nhật lần lượt `css/ui.css` (commit `993ebf1c7e13877556a11da3eface40c768cbca1`), `js/app.js` (`01f690d2bf54891d0487fe28ce400d056b00bdb8`) và `index.html` (`ede45a100ac1e2cdc47299eefd25c60c8b957381`) trên `main`; index được ghi sau cùng. Đọc lại GitHub xác nhận cờ `safari-dock-filter-test`, CSS bỏ blur Dock khi active, `zClean` gỡ class, cache key `20261128-dockfilter-1`; cờ `safari-zdim-test` đã được thay khỏi index/CSS.
- Commit status không trả về check run nào. Sau đó người dùng đã mở bản iPhone của URL `https://d9beee.github.io/schale-report/?safari-dock-filter-test=1` và xác nhận test đang chạy, nên Pages đã phục vụ ít nhất bản test này.

## Kết quả iPhone Safari — dock-filter test (28/11, báo cáo người dùng)

- **Thiết lập:** URL `?safari-dock-filter-test=1`; CSS tắt cả `-webkit-backdrop-filter` và `backdrop-filter` của `.dock` trong lúc `zoomScr()` chạy, rồi `zClean()` gỡ class.
- **Kết quả:** không còn kẹt đen vĩnh viễn như `?safari-zdim-test=1`; khi bấm chuyển sang TA/GA, Banner, Học sinh, Nhiệm vụ, thanh dưới vẫn đen khoảng 0,5 giây rồi tự trong lại.
- **Đánh giá lượt test:** FAIL đối với giả thuyết “blur Dock là nguyên nhân đơn lẻ của chớp đen” — bỏ blur không loại bỏ chớp. Hành vi còn lại giống bản thường theo báo cáo; không khẳng định khác biệt nhỏ hơn vì chưa có đo khung hình/thời lượng chính xác. Kết quả không chứng minh `#zdim` hoặc `zClean()` gây lỗi.
- **Hướng ưu tiên tiếp:** hạ ưu tiên Dock blur; chuyển sang thí nghiệm `cover`/`nozoom` để tách hình học `Hv`, `.zfix`/`.zleave`, `clip-path` khỏi các lớp Safari khác. Đo `innerHeight`, `visualViewport.height/offsetTop` và rect mép dưới; không dùng `nudge` làm bản sửa khi chưa có tín hiệu riêng.
- Lượt này chỉ cập nhật ghi chú theo kết quả người dùng; không đổi code, không tạo backup mới, không publish.

## Dia: đọc kết quả dock-filter FAIL + đề xuất lượt kế (28/11 ~20:20)

- **Lượt vừa FAIL là test Dock blur (hướng của Codex), KHÔNG phải `cover` (hướng G của Gemini).** `cover` và `nozoom` **chưa được thử lần nào**. Đã loại: `.zmove` nền đặc (bị `!important`), `#zdim` (ẩn → kẹt đen), Dock blur (bỏ → vẫn chớp).
- **Thông tin mới từ FAIL này:** bỏ blur Dock thì *hết kẹt đen vĩnh viễn* nhưng *vẫn chớp 0,5 s*. Tức là có 2 hiện tượng khác nhau: (a) chớp đen trong lúc transition — còn nguyên qua cả 3 test → gắn với chính transition; (b) kẹt/không kẹt — phụ thuộc lớp fixed nào có/không lúc `zClean()`. (a) mới là lỗi người dùng cần sửa.
- **Đề xuất lượt kế: MỘT publish, 2 chế độ, kèm số đo** (đúng như Codex đã viết ở mục 19:50):
  - `?dbg=nozoom` — **đối chứng, chạy trước**: vào màn thẳng, không `zfix/zleave/zdim/clip-path`. Nếu VẪN chớp đen → mọi giả thuyết về transition sai, chuyển sang thứ thay đổi theo route (ảnh nền `::before` của màn mới, topbar, theme-color) — đây là lượt rẻ nhất để biết có nên tiếp tục đào transition hay không.
  - `?dbg=cover` — chỉ có nghĩa nếu `nozoom` PASS: `.zfix/.zleave` phủ tới `bottom:0`, tính lại `clip-path` dòng 1376 (lề dưới đo theo rect thật) và khối SHAPE MORPH, reset `bottom` trong `zClean`.
  - Cả hai: một ô nhỏ góc trên (chỉ khi có `?dbg`) ghi `innerHeight`, `visualViewport.height/offsetTop`, `.zfix/.zleave` rect.bottom ở khung đầu — để lần sau không phải đoán hình học.
- **Ai làm: Codex** — lý do giờ còn mạnh hơn: đã có GitHub connector và quyền push vào `main`, đã publish được lượt dock-filter đúng quy trình (backup remote → patch 3 file → index cuối). Dia/Gemini review note, không sửa code để tránh lệch bản.
- **Gỡ cờ `safari-dock-filter-test`** trong cùng lượt (đã FAIL).
- **Mức chắc chắn:** cao rằng `nozoom` trả lời được câu "lỗi có nằm ở transition không" (nhị phân, 1 lần thử). Vừa (~55%) rằng `cover` là bản sửa nếu `nozoom` PASS.

## Codex: publish lượt chẩn đoán Safari `nozoom` / `cover` (28/11 ~20:35)

- Trước khi ghi GitHub, sao lưu ứng viên local và đúng trạng thái `main`:
  - `_backup/safari-transition-debug-gemini-20261128-205600/` — ứng viên `index.html`, `css/ui.css`, `js/app.js`, `_TEAM_NOTES.md`.
  - `_backup/safari-transition-debug-remote-20261128-205600/` — ba file gốc trên `main` và `SOURCE.txt` lưu blob SHA.
- Đã push lần lượt lên `main`, CSS trước, JS sau, `index.html` cuối để đổi cache key sau cùng:
  - `css/ui.css`: commit `afc8e2db33934f41663a3509f67241eb04a97564`
  - `js/app.js`: commit `254ac2f87cc5fb1ab6bf5b5bbf3a4cc880068e09`
  - `index.html`: commit cuối `8a305e5d1338bff82c813f386adf7a2c4786935e`
- Đã đọc lại cả ba file từ GitHub; marker cũ `safari-dock-filter-test` đã biến mất, cache key mới là `20261128-dbg-1`. `?dbg=nozoom` bỏ hoạt ảnh route để làm đối chứng; `?dbg=cover` cho `.zfix`/`.zleave` phủ tới `bottom:0`, dùng mép dưới đo từ rect để tính clip; query debug hiện hộp số đo viewport/lớp. Không có query thì không bật chế độ thử.
- Link thử trên iPhone Safari:
  - `https://d9beee.github.io/schale-report/?dbg=nozoom` — mở trước.
  - `https://d9beee.github.io/schale-report/?dbg=cover` — mở sau.
- GitHub commit cuối đã xác nhận và file đọc lại khớp. GitHub status API trả danh sách status rỗng; công cụ duyệt web không truy cập được URL Pages trong phiên này, vì vậy Codex **chưa xác nhận độc lập thời điểm Pages deploy xong** và không thể mở Safari trên iPhone người dùng. Người dùng xác nhận kết quả trực tiếp trên iPhone.
- Chưa chạy test tự động hay sửa thêm sau lượt publish; hai URL là lượt chẩn đoán, chưa phải khẳng định bản sửa cuối.

## Dia: sửa Arona/Plana bị lệch mặt khi cuộn sảnh trên phone (28/11 ~21:30) — KHÔNG liên quan vụ thanh Safari

- **Lỗi người dùng báo:** điện thoại, cuộn sảnh xuống thì Arona/Plana mờ (đúng ý), cuộn lên lại thì nhân vật bị lệch lên trên, mất mặt.
- **Nguyên nhân:** khối `PHONE LOBBY FADE` trong `js/app.js` (tìm đúng chữ này, ngay trước `// ===== ROSTER screen`) do Dia viết hôm 27/11 có `translateY(scrollY)` trên `#lobbyCast` để giữ nhân vật trong khung. Camera Spine của nhân vật (`sceneView`) tính theo **rect của chính hộp `#lobbyCast` so với lớp phòng `#lobbyScene`**; dời hộp bằng transform thì camera lệch theo → mặt bị cắt.
- **Sửa (người dùng chọn "cuộn theo trang, vẫn mờ"):** bỏ hẳn `translateY`, chỉ giữ `filter` blur + brightness. Nhân vật cuộn đi cùng trang như bình thường, vẫn mờ dần.
- **File đã đổi trong bản làm việc của Dia:** `js/app.js` (chỉ khối `PHONE LOBBY FADE`), `index.html` (chỉ đổi cache key app.js thành `20261128-phone-nozoom-1-lobbyfade-2` — nối thêm vào key Codex đang dùng, không đụng phần khác).
- **Cho Codex khi publish:** khối này độc lập với `zoomScr`/`zClean`/cờ `dbg`; nếu bản trên `main` khác bản cục bộ thì chỉ cần chép đúng khối `PHONE LOBBY FADE` (~9 dòng). Chưa publish, chờ người dùng duyệt trên bản xem trước.
- **Cập nhật ~21:45 — ĐÃ GỠ HẲN:** người dùng quyết định bỏ hiệu ứng mờ ở sảnh vì các màn khác (Rin, Momoka, Sora…) không có, nên không đồng bộ. Khối `PHONE LOBBY FADE` đã **xoá toàn bộ** khỏi `js/app.js`; Arona/Plana giờ cuộn theo trang bình thường như học sinh ở các màn khác. Cache key app.js: `20261128-phone-nozoom-1-nolobbyfade-3`. **Codex khi publish: nếu `main` còn khối `PHONE LOBBY FADE` thì xoá cả khối** (từ dòng chú thích `// ===== PHONE LOBBY FADE` tới hết IIFE, ngay trước `// ===== ROSTER screen`).

## Codex: lưu ý bộ bắt link boss (01/12/2026)

Bộ bắt click link boss phải lọc theo `[data-k]`, nếu không sẽ chặn mọi nút `.go` (đã gây lỗi nút Đi tới ở Nhiệm vụ).

## Dia: ô Final Restriction Release ở sảnh (01/12/2026)

- Người dùng báo "mất card FRR". Bản làm việc và bản `main` (commit manami-2) đều chỉ còn ô TA/GA; ghi chú trong `fillShell` vẫn nhắc "TA, GA and Limit Break Raid", tức FRR đã bị gỡ từ trước. Không rõ lượt nào gỡ.
- Người dùng chọn: **ô FRR riêng ở sảnh**, KHÔNG thêm thẻ FRR vào màn TA/GA.
- `index.html`: ô `#tFrr` (cạnh `#tLock`, cùng kiểu .lock/.open + ổ khoá). `js/app.js`: mảng `FRR` (cạnh `JFDG`) + `frrTile()` (sau `jfdTile()`, kiểm mỗi phút). Ô có `data-k="Set"` khi mùa Set mở → bấm mở thẳng trang Set (bộ bắt click boss đã thêm `#tFrr[data-k]`); Chokmah / Tiphareth chưa có trang boss nên mở danh sách Cơ chế boss.
- Lịch: ba.joexyz.online/global/roadmap (UTC, đọc 01/12): Set Light Ngoài trời 11/11→07/12 18:59 · Chokmah Special Ngoài trời 09/12→04/01 18:59 · Tiphareth Heavy Trong nhà 06/01→08/02 18:59. Dự đoán theo JP, chưa xác nhận trong game (ghi trong tooltip). `update_live.mjs` CHƯA lấy FRR: hết lịch thì phải thêm tay.
- `css/ui.css`: hàng 3 desktop = Nhiệm vụ 3 · JFD 3 · FRR 3 · Roster 3 (người dùng yêu cầu **xoá ô Thẻ EX** ở sảnh, FRR to bằng Nhiệm vụ / JFD); phone = ô nhỏ, ẩn khi không có mùa (giống JFD). Màn `#order` (Thẻ EX) vẫn còn, vào từ link "cách đọc" trong trang boss. `compact.js` bỏ qua `#tFrr` như `#tLock`. Cache key `ui …-frr2`, `app …-frr2`, `compact 20261201-frr2`.

## Dia: lời thoại Arona/Plana so với Blue Archive Wiki (01/12/2026)

- Nguồn: https://bluearchive.wiki/wiki/Arona/audio và https://bluearchive.wiki/wiki/Plana/audio (người dùng gửi).
- Sảnh (`VO_A`, `VO_P`, `SCN_A`, `SCN_SPOIL`, `SCN_P` trong `js/app.js`) đã dùng HẾT các câu `Work_*` có tiếng trên 2 trang này.
- Lỗi đã sửa: cảnh Plana mở tủ (`SCN_P[0].talk`), câu thứ 2 "Ra là cấu trúc như thế" phát nhầm file `Cabinet_Talk_1`, giờ trỏ về `NP0035_Work_Cabinet_Talk_2`. Cache key app.js `…-opti6-cab2`.
- Chưa chắc máy có file `np0035_work_cabinet_talk_2.mp3` (wallpaper có thể thiếu): `check_cabinet_voice.ps1` (ở `work/`) kiểm tra, chỉ khi thiếu mới đọc link thật trên trang wiki rồi tải mp3; log `check_cabinet_voice.log`.
- Câu chưa dùng (người dùng chọn CHƯA thêm): Arona `Attendance_Enter_1–4`, `AttendanceEvent*` (lễ / kỷ niệm, nhiều câu chỉ có tiếng Nhật), `Academy_*`, `EventArchive_*`, `SchoolDungeon_*`; Plana `MultiFloorRaid_*` = 制約解除決戦 = **Final Restriction Release (FRR)** trên Global (wiki EN gọi "Limit Break Assault"); web đã viết tắt FRR ở các chỗ khác (Set, Tiphareth). Các câu `R53_*` trên wiki để trống, không dùng được.

## Dia: màn Final Restriction Release riêng (#s-frr, 01/12/2026, khung đợt 1)

- Người dùng chọn: màn riêng như TA/GA, **Plana trực**, làm khung trước. Đợt này: thẻ mùa + lịch, luật riêng FRR. Đợt sau: đội gợi ý theo roster, cơ chế Chokmah / Tiphareth (tra Game8 JP trước).
- **Thay mục trên:** ô `#tFrr` giờ là `href="#frr"` mở màn FRR, KHÔNG còn `data-k`; bộ bắt click boss trở lại `.bl[data-k],.go[data-k]` (bỏ `#tFrr`).
- `index.html`: màn `#s-frr` (`data-cast="frr"`) ngay sau `#s-raid`; khung `#fgrid` (2 thẻ), `#fsched` (lịch), `#fupd`.
- `js/app.js`: `FRR_RULE` + `renderFrr()` (sau `frrTile`), đếm ngược mỗi giây chỉ khi màn mở. `CAST.frr`, `TK.frr='Plana'`, `CH.PlanaF` (cùng rig NP0035_spr của sảnh, `host:'#s-frr .l2d'`). `stageTalk({sc:'#s-frr'…})` sau Momoka: thoại dùng 5 câu `NP0035_Work_Talk_*` đã có trên máy (câu `MultiFloorRaid_*` chưa tải), không có cảnh mở đầu. `HELP['s-frr']` cho nút "?".
- `css/ui.css`: nền Abydos (ngày / đêm) chung với `#s-boss`; `#s-frr` vào 2 luật khung trong suốt + ẩn `::before/::after` như `#s-raid`; `#frr` thẻ cao bằng nhau, nút `.go` / dòng "đang tra" dính đáy; `.frule .rl`.
- Cache key: `ui …-frr3`, `app …-frr3`.

## Tiếp nối FRR đợt 2: cơ chế Chokmah & Tiphareth (01/12/2026)

- Đã tra **Game8 JP** (`670860` Chokmah Special, `661479` Chokmah Heavy, `707231` Tiphareth Heavy, `684454` Tiphareth Elastic) và bổ sung đầy đủ vào `js/app.js`:
  - `BOSS_KEYS`: thêm `'Chokmah'`, `'Tiphareth'`; bổ sung `BK` cho `Saori (Swimsuit)`, `Reijo`, `Aoba`.
  - `BOSSES3`: thêm mục **Chokmah** (Reactor & DoT, vật cản chặn đòn, phá Ballista phía sau bằng EX để trói + chắc chắn chí mạng + hồi Cost) và **Tiphareth** (Tank di chuyển, bom dính Lõi trái, khóa mục tiêu Lõi giữa, khiên cả đội phản tên lửa Lõi phải, DPS AoE + đơn mục tiêu).
  - `GUIDE`: thêm diễn biến trận (`fl`) và vai trò từng học sinh (`ro`) cho `Chokmah` và `Tiphareth`.
  - `FRR`: gắn `k:'Chokmah'` và `k:'Tiphareth'` để bấm từ thẻ mùa/lịch FRR mở thẳng trang cơ chế boss.
- Đã nâng cache key `js/app.js` ở `index.html` lên `…-frr4` và chạy `make_map.ps1` cập nhật `CODEMAP_lines.md`.
- **Cập nhật voice FRR cho Plana (`#s-frr`, 01/12/2026):**
  - Đã nối 5 file `NP0035_MultiFloorRaid_*.ogg.mp3` trong `Spine/ap_wp/assets/audio/NP0035/` vào `stageTalk` (`introSeq` + `seq` cho rig `NP0035_spr`, vì rig này dùng biểu cảm số `02`/`03`/`09` thay vì `Talk_0N_M`):
    - Mở màn (`introSeq`): `Enter_1_1` ("Xác thực hoàn tất.", mặt `02`) → `Enter_1_2` ("Chào mừng, Sensei.", mặt `03`).
    - Chạm người (`seq`): `Idle_2` ("Đang chờ lệnh. Xin Sensei ra chỉ thị.", mặt `02`), `Idle_3` ("Hiện tại Plana đang bất khả chiến bại, mạnh gấp đôi bình thường đấy ạ.", mặt `09`), `Idle_4` ("Plana sẽ hợp lực cùng Senpai Arona để hỗ trợ Sensei.", mặt `03`).
  - Nâng cache key `js/app.js` ở `index.html` lên `…-frr5`.

## Dia: icon đạn / giáp / Role đổi sang bộ SchaleDB (02/12/2026)

- **Quy ước người dùng chốt:** hình chỉ cho biết LOẠI (kiếm `Type_Attack` = đạn, khiên `Type_Defense` = giáp); MÀU NỀN hình tròn cho biết GIÁ TRỊ. Đỏ = Explosive / Light, cam nâu = Piercing / Heavy, xanh dương = Mystic / Special, tím = Sonic / Elastic, xanh ngọc = Composite (Corrosive dùng chung xanh ngọc). Role (`Role_Tanker/DamageDealer/Healer/Supporter/Vehicle`) = hình trắng không nền, navy ở nền sáng, trắng ở nền tối. Mẫu: SchaleDB filter (`artifacts/opti/mẫu.png`).
- Người dùng đã duyệt: nền hình tròn, 5 màu, icon Role; kích thước 24px cạnh chữ / 40px ở bộ lọc / 26px ở góc thẻ.
- Nguồn file: `schaledb.com/images/ui/<tên>.png`, tải bằng `work/get_sdb_icons.ps1` vào `Icons/` (giữ nguyên tên SchaleDB, 9 file).
- Đã đổi: khối GAME ICONS trong `css/base.css` (màu ở biến `--ic-red/org/blu/pur/tea`), `RIC`/`roleIc` trong `js/app.js`, 5 nút lọc Vai trò trong `index.html`. Cache key `base 20261202-sdbic2`, `app …-bgm2-sdbic2`.
- File cũ `Icons/atk-*.png`, `def-*.png`, `role-*.png` không còn được dùng; theo quy tắc không xoá, người dùng tự chuyển vào `_old` khi đã duyệt.
- **Bài học 02/12:** thư mục làm việc của Dia từng bị trả về bản cũ (mất FRR + BGM). Trước khi sửa, đối chiếu cache key trong `index.html` với bản `main` trên GitHub; lệch thì nhờ người dùng chép repo vào trước.
