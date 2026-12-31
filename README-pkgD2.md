# Schale Report — pkgD2 (31/12/2026)

Nền: origin/main `aee4b28` (pkgC). Cache mới: `d=20261231-pkgD2`.
Chép đè đúng đường dẫn trong repo:

- `index.html` → `index.html`
- `css/ui.css` → `css/ui.css`
- `js/app.js` → `js/app.js`
- `_TEAM_NOTES.md` → `_TEAM_NOTES.md` (nguyên file, chép đè)

Không có file mới. Bốn file chỉ đọc (CODEMAP.md, DESIGN.md, HANDOFF.md,
AGENTS.md) không nằm trong zip.

## Nội dung

- Biểu đồ Phân bố tier × UE có dataset UE4, tổng cột đủ roster; canvas có
  nhãn chữ cho trình đọc màn hình.
- Gacha tuần chồng đợt vào được Recollection/Fest 6% (mặc định Fest, có
  hàng chọn đợt để quay lại đợt thường); lưới thẻ chọn banner cột trái hết
  bị cắt góc, họ lưới vỏ nghiêng tương tự được dự trữ đệm mép.
- MomoCall hai tab qua mốc 02:00 không ghi đè/mất lượt, một ngày một em;
  tải dữ liệu lỗi báo rõ kèm nút Thử lại, không cần tải lại trang.
- A11y: focus vào/giữ trong/trả về cho popup hồ sơ, Lọc, Chọn boss, Cài
  đặt, Changelog, #apop; aria-pressed cho tab/hàng chọn; vòng focus avatar.
- Sheet Cài đặt nội dung giãn đầy khung, nền đặc không xuyên trang; cột
  trái Boss desktop hết cụt đáy; ô POSITION điện thoại hết sát mép.

## Đã kiểm / chưa kiểm

Đã tự lọc Playwright desktop 1440 + Android 412×915 + WebKit thật
430×932, sáng/tối: Fest 13–20/04/2027 + đổi đợt + quay x10, chart UE4
5 em tổng 216, MomoCall hai tab qua 02:00 + tải lỗi/thử lại, focus
trap/return, Cài đặt đầy khung 0px header, Boss hai cột cùng đáy,
POSITION trong ô, tràn ngang 0, 0 page error. Chart.js CDN trong VM bị
chặn nên dataset kiểm bằng stub ghi lại config, chưa xem biểu đồ vẽ thật.
Chưa kiểm iPhone Safari thật và chưa chạy trọn `npm run check`.

## Vòng pkgD2 (Checker KHÔNG ĐẠT 4 lỗi)

- Thẻ lưới gacha khóa chiều cao tự nhiên + đệm mép 14px, hết cắt góc 412
  Fest và hết khoảng trống dưới nhãn Đang tuyển dụng.
- Nền đặc Cài đặt thắng cả chế độ lite trên điện thoại.
- Focus giữ trong Cài đặt cả khi bấm ‹ về danh sách.
- Chia lại 5 cột ô thông số, pill STRIKER trong ô TYPE ở 412.
Đã tự lọc lại đúng trạng thái Checker tái hiện: 412 sáng/tối + WebKit 430
Fest 14/04/2027, Cài đặt lite + setBack hai chiều, hồ sơ 412/430.
