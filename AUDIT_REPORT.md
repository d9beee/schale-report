# audit1 — rà soát code thừa / lỗi / tối ưu (11/12/2026)

Gốc: clone mới nhất `github.com/d9beee/schale-report`, HEAD `b3e2759` (commit ghi scan51 nhưng code đã chứa scan52: khóa cache `d=20261211-scan52`, có `lastBadgeGlyph`/`glMedian`). Đã đọc HANDOFF (bản docs1 mới nhất) → DESIGN → CODEMAP → team notes (bản gộp scan47–52) trước khi sửa. Không đụng nội dung đánh giá banner/boss, bố cục đã chốt, hành vi scanner, file dữ liệu sinh tự động. Không tăng `ba_terms_v*`: nội dung điều khoản không đổi, chữ dự phòng duy nhất thêm vào ("Chưa có lịch banner mới") đã có sẵn nguyên văn trong `renderBan`.

## File trong gói → đích chép vào repo

| File | Đích |
|---|---|
| `index.html` | gốc repo |
| `css/base.css`, `css/ui.css` | `css\` |
| `js/app.js` | `js\` |
| `BG/Event_Main_Stage_Bg_60000.webp`, `BG/Angel_24_Store.webp` | `BG\` (file mới; hai file `.png` cũ giữ nguyên trong repo, trang không còn tham chiếu — xóa hay giữ tùy Sensei) |
| `_TEAM_NOTES.md` | gốc repo, chép đè nguyên file (nền bản gộp scan47–52 + mục audit1 trên cùng) |

Khóa cache: `base.css?d=20261211-audit1&v=…` (giữ nguyên đuôi `v=` cũ), `ui.css?d=20261211-scan52-audit1`, `app.js?d=20261211-scan52-audit1&v=…-scan52-audit1`.

## Lỗi đã sửa (js/app.js, index.html)

1. **Lịch banner cạn → crash toàn trang.** `renderBan` có guard `!BAN.length` nhưng `fillShell` (ô Banner ở sảnh) và `status` của Sora (màn Banner) thì không: `BAN[curBan(now)]` undefined khi mọi cửa sổ đã qua (cửa sổ viết tay cuối hết 06/04/2027, còn lại trông vào live.js) → crash lúc nạp, giết các block phía sau. Đã guard cả hai chỗ, ô sảnh hiện "Chưa có lịch banner mới". Kiểm chứng: ép `BAN.length=0` rồi gọi `fillShell()` — chạy êm, đúng chữ dự phòng.
2. **`data/live.js` thiếu field → crash sớm.** `LV.raids`/`LV.banners` không guard trong khi `LV.jfd` đã guard đúng mẫu. Đã đồng bộ `LV&&LV.raids`, `LV&&LV.banners`.
3. **Meta `theme-color` không tồn tại.** Script inline trong `<head>` và `setThm` đều ghi vào `meta[name="theme-color"]` nhưng head không có meta này → màu thanh trình duyệt không bao giờ theo theme. Đã thêm meta; kiểm chứng: theme tối `#1E222D`, ép sáng `#6CC4FF`.
4. **Rò listener `awGuard`.** Mỗi câu thoại gắn 3 listener lên element audio lấy từ pool dùng chung, không bao giờ gỡ → tích lũy vô hạn trong phiên dài. Nay listener tự gỡ khi `ended`/`pause`/hết giờ dự phòng.
5. **Hash méo `#%` giết `route()`.** `decodeURIComponent` không bọc try ở 5 chỗ. Thêm helper `decHash` dùng chung. Kiểm chứng: nạp trang với `#%` — 10 ô sảnh hiện đủ, không lỗi console.

## Code thừa đã xóa

- `pcA`/`pcD` (app.js): 2 khai báo duy nhất trong ~1.955 khai báo có đúng 1 lần xuất hiện toàn repo. Kèm CSS `.pc*` chết theo.
- `banPrune(new Date())` lặp 3 dòng giống hệt → còn 1.
- Key `ba_test` ghi mỗi lần nạp không bao giờ xóa → thêm `LS.del` và xóa ngay sau khi test quyền ghi.
- **CSS chết ~120 selector, giảm ~8,3 KB raw** (base.css 30.650→25.622 B, ui.css 222.199→219.000 B): nhóm boss/guide cũ (`.boss*`, `.guide*`, `.legend3`, `.bhero/.bpor/.bico`, `.bxg`, `.bxjp`), PvP/layout cũ (`.duo`, `.pmeta`, `.ptier`, `.pteam`, `.pwhy`, `.pone`, `.srv`, `.lgrid.pg`), lẻ tẻ (`.wrap`, `.halo`, `.opn/.opl`, `.subhead`, `.schale`, `.ghead`, `.uhot`, `.hasg`, `.stars`, `.aro/.aro-btn` trong print). Bằng chứng: grep theo ngữ cảnh class thật (class="…", template string, classList, selector JS) = 0; các class sinh động (`.d1–.d7`, `.p1–.p3`, `.gA/.gS`, `.spine-player*`, `.bxmtx`…) đã loại trừ thủ công. Danh sách `:is(…)` trộn sống/chết chỉ tỉa tên chết.
- Rule trùng/bị đè hoàn toàn: hai bản `.sec-head h2` sớm (bản đầy đủ phía sau bao hết), `@keyframes pyroSway` cũ 38–52° + `transform:rotate(45deg)` (bản −7–7° phía sau thắng toàn cục), khối `@media ≤900px .apop:has(.bxpop)` trùng nguyên văn, `border-bottom:0` chết trong `.clog-ls button`, biến `--cy2` không ai dùng, khối lift `.utier .scard` của use4 (use6 đã reset đè; giữ lại phần reset vì đĩa đạn/giáp ở usage card thấp hơn power card 1px theo chủ đích reset).
- `<div class="card"></div>` rỗng trong `#bInfo`.

## Tối ưu

- **Hai ảnh nền PNG nặng nhất → WebP q82:** `Event_Main_Stage_Bg_60000.png` 1.353.182→114.776 B (nạp ngay ở sảnh qua `--room` của ô UE), `Angel_24_Store.png` 944.896→94.684 B (nền màn Banner). Tổng giảm ~2,09 MB. Ảnh gốc mờ đục hoàn toàn (alpha 255) nên bỏ kênh alpha không đổi hình; đã chụp màn Banner kiểm chứng nền WebP hiện đúng.
- `loading="lazy" decoding="async"` cho 19 `<img>` ở các màn ẩn (icon info/pyro/recheck, lọc vai trò/vị trí, footer, changelog); giữ eager cho boot + topbar.

## Cố ý không đụng (và lý do)

- `css/ui.css.backup-loading-safari-20261128-155910` (102 KB, không ai nạp): bản rollback, Sensei quyết xóa hay giữ.
- `data/bio.js`, `data/boss_icons.json`, `data/student_status.json`: không file nào tham chiếu, không tốn băng thông; xóa là quyết định dọn repo của Sensei/team.
- `window.GEAR=GEAR0` chưa ai đọc nhưng comment ghi để dành cho "Kế hoạch Đầu tư"; 9 entry emoji trong `MAP` (icons.js) giữ làm bảng tra.
- Render lười roster/boss, lazy-load `usage.js`/`weapons.js`, `defer` cụm script, gộp handler input Eligma, tách badge `renderTasks`, bỏ `banClamp` mỗi giây: lợi ích thật nhưng chạm giả định DOM-sẵn-có/TDZ/deep-link, cần vòng đo + test riêng — không làm tiện tay trong gói này.
- 83 selector bị đè một phần (lớp base.css dưới ui.css): xóa đúng về cascade nhưng churn lớn, mất fallback nếu ui.css lỗi.
- Minify CSS: nên bật ở tầng Cloudflare (giữ comment trong source theo DESIGN), không sửa source.

## Kiểm chứng

Chromium headless shell (`~/.cache/ms-playwright`), trang thật qua http local, trước và sau sửa cùng một harness:

- Viewport 1440×900, 430×932, 412×915; theme tối theo giờ + ép sáng bằng `setThm('light')` (màu theme-color đổi đúng cả hai).
- Không `pageerror` mới ở mọi cấu hình; lỗi còn lại giống hệt mốc gốc: CDN Chart.js bị chặn mạng trong môi trường kiểm nghiệm (`ERR_TUNNEL_CONNECTION_FAILED`) và BGM `ERR_ABORTED` khi chuyển màn — không liên quan gói này.
- Nạp lại trang với trạng thái đã lưu (`ba_terms_v1`, `ba_stumode='u'`, `ba_pvptab`) — không TDZ, 10 ô sảnh đủ.
- Hash `#%`, `BAN` rỗng, nền WebP màn Banner: đạt (chi tiết ở mục Lỗi).
- Chụp màn hình sảnh + Banner ở cả ba viewport, hai theme; bố cục/icon không lệch so với mốc gốc.
- Giới hạn: WebKit không chạy được trên máy này (thiếu lib hệ thống) nên iPhone Safari thật vẫn là bước kiểm cuối của Sensei; desktop chuyển màn bằng hash trong harness có độ trễ zoom sẵn có từ trước (giống hệt mốc gốc, không phải lỗi mới).
