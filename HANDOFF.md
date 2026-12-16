# HANDOFF · đọc file này đầu tiên khi mở phiên mới

Schale Report: web hỗ trợ Blue Archive Global, tiếng Việt, giao diện giống sảnh trong game. Web đồng hành cùng AI, hướng tới người chơi casual — nội dung là tham khảo, không phải chân lý.
- Repo: github.com/d9beee/schale-report
- Trang chạy: **Cloudflare Pages `schalerp.pages.dev`** (push `main` là tự đăng lại). GitHub Pages không còn là trang chính.

File này chỉ giữ phần bền vững: cách làm việc, bản đồ dữ liệu, bẫy. Trạng thái và việc cụ thể nằm ở:
- `_TEAM_NOTES.md` (gốc repo): nhật ký mọi thay đổi, mới nhất ở trên. **Mỗi lần sửa phải ghi vào đây.**
- `DESIGN.md` (gốc repo): ngôn ngữ thiết kế và token.
- `CODEMAP.md` / `CODEMAP_lines.md`: bản đồ code. `CODEMAP_lines.md` tạo lại bằng `make_map.ps1` (gốc repo) — **ai đang làm thì người đó chạy lại sau khi sửa**. **Tra CODEMAP trước khi đặt tên hàm / biến mới**: trùng tên với hàm có sẵn sẽ làm cả `app.js` không chạy, sảnh trắng (lỗi `stuRow` ngày 04/12).

## Đọc trước khi làm (điều kiện tối thiểu, áp cho mọi agent)

Trước mọi việc sửa Schale Report, theo thứ tự: **HANDOFF này → `DESIGN.md` → `CODEMAP.md` → mục liên quan trong `_TEAM_NOTES.md`**. Không ngoại lệ. Sửa bố cục xong phải tự mở trang thật chụp / đo kiểm chứng (cả 430×932 và 412×915 nếu có yếu tố điện thoại), không chỉ test DOM.

## Team và người chốt cuối

- Team gồm nhiều người / agent cùng sửa một repo: **Sensei (chủ trang), Claude, AntiGravity, Codex, Dia và Muse**.
- **Không có người chốt cuối cố định:** gần cuối ngày, ai đang làm việc với Sensei thì người đó chốt cuối — đối chiếu lại repo trên web, chạy `make_map.ps1`, cập nhật `_TEAM_NOTES.md`.
- Sensei là người **tự push** lên GitHub. Agent trả file đã sửa + ghi rõ đường dẫn đích; Sensei chép vào repo, kiểm tra localhost, tự push.
- Vì nhiều người cùng sửa: **trước khi sửa phải đối chiếu bản mới nhất trên GitHub** (pull về), không sửa trên bản cũ. **Không robocopy đè cả thư mục** — từng làm mất bản sửa chưa đồng bộ của Dia (04/12).

## Cách làm việc

- Luôn trả lời tiếng Việt. Làm từng vòng nhỏ; việc nhỏ tự quyết, thay đổi lớn / bố cục / tên gọi quan trọng thì hỏi Sensei bằng câu hỏi trắc nghiệm trước.
- Không để code chết hay code trùng. Comment ngắn, bằng tiếng Anh.
- Mỗi lần sửa CSS/JS phải tăng khóa cache trong `index.html`. **Luật khóa cache (Dia chốt):** chỉ chèn khóa `d=` riêng của lần sửa trước `v=` (vd `css/ui.css?d=20261209-iss7&v=…`), **không thay nguyên chuỗi `?v=`** — từng làm mất đuôi của người khác và trả URL cũ vào cache. Đuôi `v=` của mình thì nối tiếp, không xóa đuôi cũ.
- Giao kết quả: **đính kèm file ngay trong tin nhắn** + ghi rõ từng file chép vào đường dẫn nào trong repo + **`_TEAM_NOTES.md` nguyên file đã cập nhật để chép đè** (không giao trích đoạn bắt Sensei tự dán). Khi `_TEAM_NOTES.md` vượt ~150 dòng, người chốt cuối ngày rút gọn: gộp các vòng lặp của cùng một tính năng, giữ mọi bẫy và quy tắc; bản đầy đủ để lịch sử git.
- Phải chạy được ở ≤900px và cả hai theme sáng / tối.
- Script `.ps1`: chỉ ký tự ASCII, có ghi log, không xóa file (chuyển vào `_old`), đưa lệnh một dòng: `cd "…"; powershell -ExecutionPolicy Bypass -File .\x.ps1`.
- Dấu bản quyền **d9beee** (README, `.meta-line`, meta trong `<head>`, comment `/*!` đầu file, `SR_ID` trong `app.js`): **không bao giờ xóa**. Chưa mở mã nguồn: không thêm LICENSE khi chưa được yêu cầu.
- Không nhắc tới cái tên mà Sensei đã cấm (Sensei biết đó là tên nào).
- Không ghi nguồn / credit cho bộ icon RidhonPota; chỉ ghi chung "icon cộng đồng".
- **Điều khoản (`#tos`):** mỗi lần sửa nội dung điều khoản phải **tăng phiên bản lưu trữ** (`ba_terms_v1` → `ba_terms_v2`…) để màn điều khoản hiện lại cho mọi người đồng ý lại (Sensei chốt 10/12/2026).

## Không push

`_old/`, `_backup/`, `_src/`, `*.ps1` (trừ `make_map.ps1`), `*.log`, `*.backup-*`, `spr_test.html`, `Spine/spr_test/`, `bgm_test.html`, `error/`, `HANDOFF.md`, `icon_export.html`, `Icons/favicon.svg` (bản thử bị loại), `Icons/apple-touch-icon-black.png` (dự phòng, trang không dùng)

Ảnh lỗi người dùng gửi nằm trong thư mục `error/`. Khóa site `locked.html` đã **bỏ hẳn** (09/12) — đừng gắn lại.

## Bản đồ dữ liệu và workflow tự động

| Workflow | Lịch (giờ VN) | Việc | File sinh ra |
|---|---|---|---|
| `live.yml` "Update live data" | **07:00 mỗi ngày** | Kéo API Joe (`ba.joexyz.online`) → lịch banner Global dự đoán + raid; tải ảnh học sinh còn thiếu; job `tier` mở / cập nhật PR khi tier Game8 đổi | `data/live.js`, `data/tier.js` |
| `pyro-update.yml` "Update Pyroxene data" | **Thứ Ba 09:00** | Tải Sheet Pyroxene Planner 3.0 → `scripts/extract_pyro.py` → dự báo Pyroxene; chỉ commit khi dự báo đổi thật | `data/pyro.js` |
| `usage-update.yml` "Update raid usage data" | **Thứ Ba 09:30** | Kéo feed YuzuTrends → `scripts/extract_usage.py` → mức sử dụng raid JP | `data/usage.js` |

- **Không sửa tay** các file dữ liệu sinh tự động: `data/live.js`, `data/tier.js`, `data/pyro.js`, `data/usage.js`, `data/weapons.js` (sinh từ `Icons/weapons/weapons.csv`). Muốn đổi thì sửa nguồn / script sinh rồi chạy lại.
- **Đánh giá sơ bộ banner vẫn viết tay**: workflow chỉ kéo lịch + thông tin cơ bản; học sinh mới vào trang sẽ hiện "Chưa đánh giá" tới khi có người viết vào `BAN` trong `js/app.js`. Đây là việc định kỳ mỗi khi Joe thêm cửa sổ banner mới.
- **Bẫy Actions — pin SHA:** repo bật chính sách bắt mọi action phải pin bằng **mã SHA đầy đủ**; dùng tag (`actions/checkout@v4`) là workflow chết ngay từ cửa (vụ pyro/usage, 10/12/2026). Mẫu đúng xem `live.yml`: `actions/checkout@11d5960a326750d5838078e36cf38b85af677262 # v4.4.0`.
- Repo im lặng ~60 ngày thì GitHub có thể tạm dừng workflow theo lịch — vào tab Actions bật lại.
- Cron dự phòng `schale-pyro-update` của Muse (mỗi 14 ngày, thứ Ba 09:00) vẫn bật **tới khi** `pyro-update.yml` có commit tự động đầu tiên sau bản sửa pin SHA; thấy commit bot rồi thì tắt cron.

## Luật nguồn dữ liệu và viết nội dung

- Thứ tự nguồn: **JP Game8 → wiki / SchaleDB → Global**. Ghi nguồn + ngày; không đoán URL; số chưa kiểm chứng được thì nói rõ là chưa kiểm chứng, **không bịa**.
- **Banner Global và Cơ Chế Boss là hai mục dễ bị cộng đồng bắt lỗi nhất** (Sensei chốt 10/12/2026): bắt buộc research kỹ, đối chiếu nhiều nguồn trước khi trả kết quả — ưu tiên **YuzuTrends** (dữ liệu sử dụng raid JP), kèm Game8 JP, SchaleDB / Joe, Fandom, guide cộng đồng (vd Causew). Hai nguồn lớn trái nhau ở một cơ chế thì **hỏi Sensei, không tự trộn**.
- **Game8 (tier):** bên kia cho phép dùng tới khi họ yêu cầu gỡ; họ yêu cầu thì gỡ. Không tự ý bỏ nguồn khi chưa hỏi.
- Viết đánh giá banner (rút từ Issue #7): chỉ gọi "Buffer + hệ đạn" khi em đó buff **hiệu quả của chính hệ đạn đó** (Kayoko (New Year) = Mystic, Hikari = Sonic, Kasumi (Swimsuit) = Piercing); buffer thường thì không cần nêu màu đạn. Gợi ý raid phải xét **cả giáp của học sinh với đạn của boss** (Striker giáp Special vào boss đánh Mystic là bị khắc), không chỉ đạn học sinh với giáp boss. Học sinh **chưa ra mắt thì không gán tier / verdict đoán mò** — ghi nhận xét tạm trung thực, có kit thật (SchaleDB) thì mô tả kit.
- Từ ngữ: banner học sinh dùng **tuyển dụng / chiêu mộ**, không dùng "bán / mua". Xưng hô thoại người trực phân tầng theo vai (Sensei chốt 16/12/2026, viet1): **Arona/Plana tự xưng tên, gọi "Sensei"** (Plana gọi Arona là **Arona-senpai**, không gọi chị; Arona gọi Plana-chan); **Rin/Aoi xưng "em", gọi "thầy"**; **Ayumu/Sora/Momoka xưng "em", gọi "Sensei"** (Ayumu gọi Rin-senpai nhưng Momoka-chan/em ấy vì Ayumu là senpai của Momoka; Momoka gọi Rin-senpai). Học sinh khác nói với Sensei mặc định xưng "em"; chỉ nhân vật thù địch / không thiện cảm mới xưng "tôi". Câu nhắc việc ở sảnh phải tách giọng Arona/Plana, không dùng chung "em… nhé".
- Tên mục / tính năng phải **liếc qua là biết đúng thứ mình cần** (vd tên chốt "Banner sau sẽ có bao nhiêu Pyroxene?", không dùng tên kiểu "Pyroxene Planner").

## Bẫy đắt giá (đừng lặp lại)

- **TDZ lúc nạp trang:** mã chạy trong lúc `app.js` đang nạp không được gọi hàm đụng `const` / `let` khai báo phía sau file (vụ `FSEL`: chết cả script, Spine không load). Luôn dùng helper `LS.get / LS.set`, không đọc ghi `localStorage` trần (chết ở origin mờ). Test phải gồm **nạp lại trang với trạng thái đã lưu**.
- **`.cast` có `pointer-events:none`:** phần tử tương tác nằm trong `.cast` phải tự khai `pointer-events:auto`.
- **`.scard` là overlay tuyệt đối trên ảnh:** không chèn phần tử in-flow vào thẻ học sinh (làm thẻ cao thêm, phá mọi neo sao / đĩa / tên).
- **Phần tử cố định trong hàng flex** phải khai `flex:none` / `flex-shrink:0`, không là WebKit bóp méo (vụ nút ✕ thành ellipse).
- **`backdrop-filter` ở phần tử cha biến nó thành khung chứa của con `position:fixed`** — fixed trong `.live` neo theo khung, không theo viewport.
- **Đuôi bong bóng / nhãn:** không vẽ bằng border-triangle chạm mép hình tròn (hở rãnh hai bên); hàn liền bằng hình cùng màu chồng vào thân.
- **"Bảng Stats" của boss là hiện đủ bảng** (độ khó · HP · ATK), đừng tự rút gọn thành vài chỉ số. Bố cục trang boss xem `DESIGN.md` §13.
- **Hộp "Cách xử lý" trong thẻ boss:** `noteKeys` biến mọi tên học sinh trong hộp thành chip counter — không nêu tên học sinh ở đó nếu không phải counter thật; ví dụ "ai không nên mang" để ở phần chi tiết.
- **Tên học sinh trong dữ liệu trang là key chuẩn** cho chip / popup (vd "Mine (Pop Idol)", "Yuuka (Track)") — viết tắt hoặc viết trần là sinh chip sai em.
- **iOS:** âm lượng qua Web Audio `GainNode` (`setV` / `getV`), không dùng `audio.volume`. Tên file nhạc / ảnh **không dấu cách**.
- **Thẻ học sinh trên điện thoại tắt `backdrop-filter`** (hơn 200 lớp blur làm giật).

## Việc đang treo (chi tiết ở `_TEAM_NOTES.md` và danh sách goal)

- **PvP:** Sensei hẹn sửa mà chưa nhớ ra sửa gì — chờ Sensei nói rõ khi bắt đầu.
- **Hòm thư góp ý:** Sensei tự tìm cách làm lại vụ hết lắc / hết nhãn sau lần mở đầu — agent không tự sửa.
- **Shiro & Kuro:** nhận định "Phase 2 cứ ném đội vào là qua" giữ ngoài trang, chờ kiểm chứng.
- **Icon info chìm ở theme sáng:** đã duyệt cách khắc phục (đĩa nền mờ + viền cho nút info) — chờ làm.
- **Icon info lệch ở bản máy tính:** chờ Sensei chụp màn hình khu vực đó để đo.
- **Mục Học sinh:** đã chốt hiện toàn bộ học sinh (kể cả chưa sở hữu) + điền BIO / "Vì sao mạnh" còn thiếu — chờ chốt bố cục rồi làm.
- **Góp ý nội dung:** qua Issue GitHub của repo (ai rảnh GitHub thì xử lý) và Hòm thư trên web; **không làm nút report riêng từng hạng mục**.
