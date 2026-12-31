# Gói F (pkgF) — seo4 + headers + soft-404 + tải đầu

Nền: pkgE5 đã push live (cache `d=20261231-pkgE5`). Cache mới: `d=20261231-pkgF`
(`js/app.js` + `css/ui.css` cùng đổi khóa; app.js nối thêm `-pkgF` vào đuôi `v=`).
Bốn file chỉ đọc (DESIGN/HANDOFF/CODEMAP/AGENTS) không sửa, không có trong zip. Chưa push.

## Chép đè / thêm mới

Chép đè (giữ nguyên đường dẫn trong repo):

- `index.html`
- `js/app.js`
- `css/ui.css`
- `sitemap.xml`
- `functions/api/roster.js`
- `_TEAM_NOTES.md` (nguyên file)

File mới:

- `_headers` (gốc repo — Cloudflare Pages đọc file này khi deploy)
- `404.html` (gốc repo — Pages tự trả trang này kèm mã 404 cho đường dẫn không tồn tại)
- `Icons/brand/favicon-light.png`
- `Icons/brand/favicon-dark.png`
- `README-pkgF2.md` (file này, gốc repo)

Xóa khỏi gốc repo nếu còn: `README-pkgE5.md` (README gói trước).
Không xóa `google-site-verification`, canonical, robots.txt, JSON-LD — gói này giữ nguyên cả bốn.

## Nội dung

1. **seo4 favicon/sitemap:** `setFav` không vẽ canvas `data:` nữa, chỉ đổi `href` giữa
   hai PNG thật 192×192 sáng/tối (logo SCHALE đen nền trắng / trắng nền đen, đúng hình
   canvas cũ vẽ). Favicon tĩnh trong `<head>` trỏ `favicon-light.png`; og:image khai thêm
   type/width/height 180. `sitemap.xml` lastmod 2026-12-23 → 2026-12-31.
   Sau khi push: nộp lại `sitemap.xml` trong Search Console (không dùng hạn ngạch từng URL),
   hôm sau mới bấm Yêu cầu lập chỉ mục một lần; đừng bấm lặp cùng URL trong ngày.
2. **Security headers + cache (`_headers`):** CSP liệt kê đúng nguồn ngoài đang dùng thật
   (jsdelivr + artifactcdn cho Chart.js, Tesseract/ONNX + wasm/blob worker cho scanner,
   audio MomoCall của Joe, ảnh dự phòng wikitide, redirect Discord), frame-ancestors/X-Frame
   DENY, nosniff, Referrer-Policy, Permissions-Policy tắt camera/mic/vị trí/thanh toán/USB,
   HSTS 1 năm, COOP same-origin-allow-popups. Cache: HTML revalidate; css/js/fonts immutable
   1 năm (URL có khóa `d=`/`v=`); `data/*` revalidate (bot cập nhật); ảnh/BGM/Spine/video/models
   7 ngày — thay file trùng tên có thể mất tối đa 7 ngày mới hiện với khách cũ.
   `functions/api/roster.js` mọi response kèm `Cache-Control: no-store`.
   Lưu ý: thêm nguồn ngoài mới (CDN/script/ảnh/audio) phải thêm vào CSP trong `_headers`
   cùng gói, không là trình duyệt chặn.
3. **Soft-404:** `404.html` tiếng Việt, nút về sảnh, `noindex`, theo sáng/tối của hệ thống.
   Đường dẫn lạ trả 404 thật thay vì 200 kèm trang chủ. Site đi bằng hash nên không màn nào
   cần fallback đường dẫn.
4. **Tải đầu:** `data/gacha.js` + `data/gear-cat.js` thôi nạp lúc mở trang, nạp lười khi
   bấm thử gacha (lỗi mạng/200 rỗng thì báo + bấm lại được, không cache promise hỏng);
   `gear-cat.js` bỏ khỏi vòng đầu — đường quét cũ dùng nó không còn nút vào giao diện
   (scanner hiện tại không dùng GEARCAT), loader vẫn giữ trong code quét cũ;
   script cuối body thêm `defer` (thứ tự thực thi giữ nguyên); BGM đã tắt tiếng/vol 0 thì
   không tải file nhạc, mở tiếng mới tải; preload ảnh phòng mọi màn bỏ qua khi trình duyệt
   bật tiết kiệm dữ liệu/mạng 2g. Không đổi hành vi còn lại.

## Đo trước–sau (localhost, Playwright, boot xong + 1 giây)

- Request vòng đầu: 1440 sáng 90 → 88, Android 412 tối 91 → 88, WebKit 430 sáng 96 → 94
  (mỗi vòng bớt đúng 2 request gacha/gear; favicon đổi từ `data:` sang file PNG nên +0 request ròng ở phần đó).
- Byte vòng đầu xấp xỉ không đổi (~22,5MB desktop / ~26,3MB WebKit ở localhost không nén,
  phần nặng nhất là texture Spine sảnh tải trùng và BGM WebKit — ngoài phạm vi gói này);
  lợi ích byte thật nằm ở cache `_headers` cho lần vào sau và BGM tắt tiếng không tải nhạc.
- DOM ~30.288 node, 0 page error cả trước/sau.

5. **CI xanh (bổ sung sau CI pkgE5 `58caea7` fail 4 test, cùng 4 lỗi từ pkgD2):**
   gốc chung là link tên boss `.lsched .ls .bl` cao 20px trên điện thoại (pkgC bỏ hàng
   tên 44px vì link đã phủ cả thẻ bằng `::after`, nhưng hộp của chính link vẫn 20px).
   Sửa thật, không nâng baseline: điện thoại (≤900px) hàng tên boss `min-height:44px`,
   tên căn giữa; máy tính giữ nguyên 20px cho vừa một màn. Kết quả: layout FRR
   android+iphone về đúng baseline 1 (nút ? topbar), a11y live iphone sáng/tối về
   đúng baseline target-size 13 (13 pill giáp/đạn cũ), không ghi nợ baseline mới. Chạy trọn e2e tại chỗ còn lộ layout banners iphone 24>23 do nút "Xem thêm" `.bmore` cao 27px trên điện thoại — sửa thật `min-height:44px` (nút này chỉ hiện ≤900px), layout banners/live/frr android+iphone chạy lại đạt 6/6.

6. **pkgF2 sửa Checker KHÔNG ĐẠT (2 lỗi CSP):** `media-src` thêm `data:` cho clip câm
   prime voice cú chạm đầu; `img-src` thêm `https://cdn.discordapp.com` cho avatar
   Discord. Kèm nhẹ: favicon hai bản cùng emblem, PNG alpha góc trong suốt;
   lazy gacha/gear trả 200 rỗng cũng reset để bấm lại được; `.bmore` chữ căn giữa 44px.

## Kiểm tra

Tự lọc Playwright 1440 + Android 412 + WebKit thật 430, sáng/tối, soi toàn khung:
favicon file sáng/tối + đổi theme, thẻ SEO còn nguyên, gacha/gear không nằm vòng đầu,
gacha bấm thật mở được, Nhiệm vụ/Học sinh regression, BGM tắt tiếng không tải nhạc,
trang 404, 0 page error, tràn ngang 0. `_headers`/404-status kiểm bằng máy chủ mô phỏng
đúng luật Pages ở localhost vì python http.server không đọc `_headers`;
hiệu lực thật chỉ xác nhận được sau khi Sensei push + Cloudflare deploy.
Tự lọc pkgF2: CSP 6 cấu hình 1440/412/WebKit430 sáng/tối chạm thật prime voice 0 violation, avatar Discord mock nạp thật 0 violation, gacha 200-rỗng bấm lại mở được.
CI tại chỗ: `npm run lint` đạt (0 error, 510 warning cũ), 4 test CI từng fail chạy lại đạt cả 4; trọn e2e xem báo cáo giao.
Chưa kiểm: iPhone Safari thật, đăng nhập Discord thật,
Search Console nhận favicon/tên site mới.

Ngoài phạm vi/ghi nợ: research WHY/Stats; SRI + ghim phiên bản Chart.js artifactcdn
(REPORT-19 T8 phần nguồn ngoài); rate-limit API phía dashboard Cloudflare.
