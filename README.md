# clog15 — Changelog 1.5 (14/12/2026)

Nền: `d03bab3` (gacha13, bản Sensei vừa push). Không có file mới.

## Chép vào repo (chép đè đúng đường dẫn)

- `index.html` → gốc repo (chỉ đổi khóa cache `d=20261214-clog15`, đuôi `-clog15`)
- `js/app.js` → `js/app.js` (thêm mục 1.5 lên đầu `CLOG`)
- `CODEMAP.md` → gốc repo (thêm dòng tra cứu Changelog)
- `_TEAM_NOTES.md` → gốc repo (nguyên file, chép đè)

`shots/` là ảnh nghiệm thu, **không chép vào repo**. `README.md` này cũng không chép.

## Nội dung 1.5

- Nhấn mạnh quét roster AI từ ảnh chụp/video quay màn hình: cảm ơn + ghi công **j7x6** (AGPL-3.0), số đo 213/216, rà/sửa tay trước khi Lưu, bảng log báo lỗi.
- Thử gacha mở phong bì: ví mô phỏng 24.000 reset mỗi ngày, pity 100 50/50, lượt 200 nhận thẳng, cắt miệng túi, nắm mép nghiêng hé 3★ mép hồng.
- Phần nhỏ ghi ngắn: nhập Pyroxene đang có trong dự báo, tối ưu/sửa lỗi giao diện, dữ liệu tự cập nhật + rà soát đánh giá theo phản hồi.
- Cuối mục: cảm ơn cộng đồng, web vẫn đồng hành cùng AI, vẫn tìm người kiểm duyệt Raid / Cơ Chế Boss.

## Nghiệm thu

- Chromium PC 1440×900 sáng, Chromium Android 412×915 tối, WebKit 430×932 sáng: popup Changelog mở đúng Bản 1.5 14/12/2026 ở đầu danh sách, đủ chữ j7x6/213 em/gacha/kiểm duyệt Raid, không tràn ngang. Ảnh trong `shots/` đã mở xem.
- `node --check js/app.js` đạt. `npm run check` chưa chạy (thiếu node_modules trên máy kiểm nghiệm).
- Lưu ý ngoài gói: lúc kiểm nghiệm thấy lỗi console cũ về âm lượng BGM (`volume` âm rất nhỏ khi fade) ở Chromium, không liên quan changelog, chưa sửa trong gói này.
