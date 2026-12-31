# Schale Report — pkgE5 (31/12/2026)

Nền: origin/main `f885da2` (pkgD2). Cache mới: `d=20261231-pkgE5`
(zip pkgE…pkgE4 đã phát, bản này thay thế hẳn, đừng chép các bản cũ).
Chép đè đúng đường dẫn trong repo:

- `index.html` → `index.html`
- `css/ui.css` → `css/ui.css`
- `js/app.js` → `js/app.js`
- `_TEAM_NOTES.md` → `_TEAM_NOTES.md` (nguyên file, chép đè)

**File xóa khỏi repo:** `README-pkgD2.md` ở gốc repo (xóa hẳn, không chép lại).

Không có file mới. Bốn file chỉ đọc (CODEMAP.md, DESIGN.md, HANDOFF.md,
AGENTS.md) không nằm trong zip.

## Nội dung

- Nhiệm vụ: số đếm chính/badge/tile/thoại Ayumu chỉ đếm việc đang cần làm
  (hằng ngày, hằng tuần, mùa/banner đang mở), tách khỏi việc chuẩn bị
  tương lai và bước UE dài hạn; tab giữ đếm x/y từng loại, không dấu đỏ.
  "Hoàn thành tất cả" không tích việc tương lai nữa. Thêm việc Final
  Restriction Release, việc hằng tuần, việc đánh JFD khi mùa đang mở;
  lịch hết hạn hiện dòng báo cần cập nhật thay tab 0/0 im lặng. Bước UE
  chờ bước trước khóa tích, tab đang xem được nhớ sau tải lại. Chân +
  nút ghim đáy khung. Vẽ lại mỗi phút không phá focus bàn phím; nhãn ô
  tích kèm tên việc.
- Người mới: "Xem mức sử dụng" mở đúng chế độ Mức sử dụng raid. Bước vé
  Fest hết hạn 15/12/2026 thành tham khảo, không bắt tích. Desktop giai
  đoạn 1 vừa một màn, giai đoạn 2/3 hết trống nửa khung. Back giữ chỗ đọc.
- Sảnh: Sensei chốt 20:00 31/12/2026 "ở sảnh không thêm cái gì nữa nha,
  cho về như cũ đi" — thẻ số liệu roster pkgE từng thêm đã gỡ, Sảnh về như
  trước Gói E. Chỉ giữ sửa không thêm phần tử: thoại người trực nhắc cả
  GA đang mở, changelog chưa đọc không ẩn cụm Góp ý/MomoCall/Người mới,
  mũi tên mở cụm vùng bấm 44×44.
- Cài đặt (gộp lỗi Checker pkgD2 KHÔNG ĐẠT): focus chuyển đồng bộ theo
  view đích (list→nút ×, mục con→nút ‹), bỏ chờ timer 260ms từng để focus
  nằm trên nút ẩn/rơi về BODY; nút ‹ bỏ transition visibility để hiện
  cùng frame với view.
- Vòng pkgE3 (Checker Gói E KHÔNG ĐẠT 2 lỗi): khung Nhiệm vụ cao đúng phần
  màn còn lại, danh sách cuộn trong khung, chân không còn sticky đè tab/
  hàng việc ở đầu trang; đổi Eligma cập nhật khóa bước UE ngay không cần
  tải lại (chữ ký danh sách gồm khóa/chờ/mô tả).
- Vòng pkgE5 (Checker pkgE4 KHÔNG ĐẠT): điện thoại màn Nhiệm vụ dải người
  trực gọn 38dvh, khung vừa phần trên dock, chân gọn một hàng — vào từ
  Sảnh qua dock là thấy và bấm được nút Hoàn thành tất cả ngay, không
  cần cuộn trang.

## Đã kiểm / chưa kiểm

Đã tự lọc Playwright desktop 1440 + Android 412×915 + WebKit thật
430×932, sáng/tối, bấm thật: đếm việc đang cần làm 0/6, Hoàn thành tất
cả chỉ tích việc tới hạn, bước UE chờ khóa + nhập Eligma quá trần bị
chặn, tab Nhiệm vụ nhớ sau tải lại, focus qua vòng vẽ lại 60 giây, giả
lập JFD/FRR đang mở và lịch hết hạn 2028, Người mới ba giai đoạn vừa
khung desktop + vé Fest tham khảo + mức sử dụng + Back giữ chỗ, Sảnh
về như cũ không thẻ số liệu + changelog chưa đọc/mũi tên lệch ±14px/
thoại nhắc GA, đường thật Sảnh→dock Nhiệm vụ scrollY=0 chân/nút trên
dock 412/430 sáng/tối, tràn ngang 0, 0 lỗi trang. Ảnh nghiệm thu gửi trên chat, không
đóng vào zip.
Chưa kiểm iPhone Safari thật và chưa chạy trọn `npm run check`.
