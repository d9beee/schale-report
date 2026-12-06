# Schale Report — ghi chú nhóm

Rút gọn ngày 06/12/2026 (bản đầy đủ cũ nằm trong lịch sử git của repo). Mới nhất ở trên. Mỗi mục: việc đã làm + **bẫy** cần nhớ. Mỗi lần sửa phải ghi thêm một mục ngắn vào đây.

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
