# Schale Report — pkgC (31/12/2026)

Nền: origin/main `4032f25` (pkgB). Cache mới: `d=20261231-pkgC`.
Chép đè đúng đường dẫn trong repo:

- `index.html` → `index.html`
- `css/ui.css` → `css/ui.css`
- `js/app.js` → `js/app.js`
- `_TEAM_NOTES.md` → `_TEAM_NOTES.md` (nguyên file, chép đè)

Không có file mới. Bốn file chỉ đọc (CODEMAP.md, DESIGN.md, HANDOFF.md,
AGENTS.md) không nằm trong zip.

## Nội dung

- Grab vuốt-đóng không còn che tâm nút ×/nút chính ở mọi popup/sheet;
  MomoTalk điện thoại tâm "Mở hết" bấm được, vuốt grab vẫn đóng.
  Ngoại lệ gacha khi quay và điều khoản giữ nguyên.
- Lớp trong suốt #mbx không còn chặn chạm học sinh ở Sảnh điện thoại;
  thẻ Góp ý nằm ngay dưới cụm icon.
- Sheet Cài đặt điện thoại khóa một chiều cao, chuyển mục/trạng thái
  ×/tiêu đề/‹/hàng chế độ lệch 0px; nền sheet gần đục.
- Tên boss trong lịch TA/GA và FRR đọc trọn ở desktop/412/430, pill
  giáp/đạn xuống hàng riêng.
- Cụm pager ‹ 1/18 › Cơ chế boss thẳng line với máng tab.
- Footer bỏ câu roster viết cứng.

## Đã kiểm / chưa kiểm

Đã tự lọc Playwright desktop 1440 + Android 412×915 + WebKit thật
430×932, sáng/tối, bấm thật tâm ×/nút chính, vuốt grab, đo 0px,
tràn ngang 0. Chưa kiểm iPhone Safari thật và chưa chạy trọn
`npm run check`.
