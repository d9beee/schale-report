# Bộ kiểm tra tự động cho Schale Report

Mục đích: biến các luật trong DESIGN.md thành kiểm tra máy làm, để AI Agent và bạn không vô tình phá luật.

## Bộ này kiểm tra gì

| Lớp | Công cụ | Bắt được |
|---|---|---|
| CSS | Stylelint (`npm run lint:css`) | màu / cỡ chữ / bo góc tự đặt thay vì token; `align-items:start`; `clip-path: polygon`; `var(--...)` không tồn tại |
| Luật riêng | `tools/check-rules.mjs` (`npm run rules`) | vàng chanh chỉ ở `.go`; sửa `css/` hoặc `js/` mà quên đổi `index.html` (?v=) và `_TEAM_NOTES.md` |
| Giao diện thật | Playwright + axe (`npm run test:e2e`) | lỗi tiếp cận WCAG 2.2 AA (tương phản, aria-label…) ở 2 theme; tràn ngang; vùng bấm < 44px trên điện thoại; viewport chặn zoom |

Thiết bị đo: iPhone 14 Pro Max 430×932 (WebKit), Android 412×915, tablet 820×1180, laptop 1280×800.

## Cài đặt (làm một lần)

1. Chép toàn bộ file trong gói này vào **thư mục gốc repo** (giữ nguyên cấu trúc thư mục). Nếu đã có `.gitignore`, gộp nội dung vào.
2. Cài Node.js bản 22 LTS (nodejs.org).
3. Mở terminal ở thư mục repo:
   ```
   npm install
   npx playwright install chromium webkit
   ```
   Commit cả `package-lock.json` (CI cần file này).
4. **Ghi trạng thái đã qua cổng điều khoản** (để bài kiểm tra không kẹt ở màn "Trượt để vào sảnh"). Mở 2 terminal:
   - Terminal 1: `npm run serve`
   - Terminal 2: `npm run state` rồi làm theo hướng dẫn hiện ra (vào tới sảnh, chọn roster mẫu, nhấn Enter).
   Commit `tests/state.json`.
5. **Ghi "mức nền" lần đầu**: `npm run baseline` (mất vài phút). Lệnh này ghi lại các lỗi hiện có vào `tests/baseline/*.json`. Từ đó, kiểm tra chỉ báo đỏ khi có lỗi **mới hoặc tệ hơn**. Commit các file baseline.
6. **Hạ ngưỡng cảnh báo CSS**: chạy `npm run lint:css`, xem dòng tổng ("N problems"). Mở `package.json`, đổi `--max-warnings 9999` thành đúng số N. Mỗi lần dọn bớt, hạ số này xuống theo.
7. Chạy thử `npm run check`. Nếu có lỗi đỏ ngay ở bước `viewport không chặn phóng to`, đó là **cố ý**: sửa thẻ `<meta name="viewport">` (bỏ `user-scalable=no` và `maximum-scale=1.0`).

## Dùng hằng ngày với GitHub Desktop

1. **Current Branch → New Branch** (không làm việc thẳng trên `main`).
2. Cho AI sửa. Yêu cầu AI chạy `npm run check` và dán kết quả.
3. Commit → **Publish branch** → **Branch → Create Pull Request**.
4. Đợi dấu ✓ của job `check` trên trang PR, mở link xem thử của Cloudflare trên điện thoại thật, rồi Merge.
5. Trong Settings của repo, bật **Branch protection** cho `main` và yêu cầu job `check` phải qua (tùy gói / loại repo).

## Khi nào dùng `npm run baseline`

Chỉ khi lỗi **giảm** (bạn vừa sửa bớt) để khóa mức tốt hơn, hoặc khi bạn chủ động chấp nhận một lỗi tạm. **Không** chạy nó chỉ để làm CI hết đỏ. Nhớ ghi lý do vào `_TEAM_NOTES.md`.

## Lưu ý quan trọng

- **Phần Playwright chưa được chạy thử trong môi trường soạn gói này** (không tải được trình duyệt). Stylelint và `check-rules` đã chạy thật trên CSS mẫu; các file test đã kiểm tra cú pháp và Playwright liệt kê được 136 test. Lần chạy đầu trên máy bạn có thể cần chỉnh nhỏ.
- **Ép theme bằng giờ giả** (`page.clock.setFixedTime`) chỉ đúng nếu app đọc `Date` để chọn Arona/Plana và cập nhật `meta[name=theme-color]`. Nếu bài kiểm tra báo "Ép theme không thành công", xem `tests/helpers.js`. Khi bạn thêm chế độ theme thủ công (lưu vào localStorage), nên đổi cách ép theme sang chế độ đó. Tạm thời có thể đặt `THEME_GUARD=off`.
- **Không chạy `stylelint --fix` một cách mù quáng**: tự sửa màu/cỡ chữ sang token có thể chọn nhầm token.
- `999px` trong CSS hiện bị cảnh báo vì DESIGN.md muốn dùng `var(--r-pill)`.
- Các file này nằm ở gốc repo nên cũng được Cloudflare Pages phục vụ công khai. Không nguy hiểm, nhưng hãy kiểm tra **Build command** của Pages vẫn để trống.
- Đã kiểm chứng trong gói: `playwright.config.js` đọc được, phiên bản Stylelint 18, Playwright 1.66, axe-core/playwright 4.14. Nếu sau này nâng phiên bản mà lỗi, hãy báo cho mình.

## Tùy chọn: chạy kiểm tra nhanh trước khi commit (Husky)

GitHub Desktop có chạy Git hook, nhưng cho phép bỏ qua (Bypass Commit Hooks), nên đây chỉ là dây an toàn:
```
npm i -D husky
npx husky init
```
Rồi sửa file `.husky/pre-commit` thành một dòng: `npm run lint`.
