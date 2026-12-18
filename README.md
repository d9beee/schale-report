# ski4 — gắn giao diện tab Kỹ năng vào popup học sinh (nền bdd4c46 ski3)

## Chép vào repo (toàn bộ chép đè đúng đường dẫn, KHÔNG có file mới)
- `index.html` → gốc repo (4 tab Cơ bản/Kỹ năng/Nâng cấp/Meta & Raid, cache `d=20261218-ski4`)
- `js/app.js` → `js/` (khối ski4: nạp lười `data/skills.js`, thẻ kỹ năng, kéo cấp, tooltip)
- `css/ui.css` → `css/` (một khối sạch cuối file)
- `DESIGN.md`, `CODEMAP.md`, `_TEAM_NOTES.md` → gốc repo (nguyên file, chép đè)

Thư mục `shots/` là ảnh nghiệm thu, **không chép vào repo**.

## Có gì mới
- Popup học sinh đủ 4 tab; tab cũ "Kỹ năng & trang bị" đổi tên "Nâng cấp" (nội dung giữ nguyên), điện thoại rãnh tab lưới 2×2.
- Tab Kỹ năng đầy đủ cho người mới: thẻ Normal gọn để đầu (92 em không đòn thường ghi rõ), EX, Basic gạt Basic+ (trang bị yêu thích), Enhanced gạt ES/ES+ chung cấp, Sub, kỹ năng dạng 2 sau thẻ cha, thẻ vật triệu hồi theo cấp EX.
- Thanh kéo cấp + −/+ + nhãn Lv, mặc định tối đa, Tất cả Lv1/Tối đa; Hoshino (Armed) gạt Tank/Dealer.
- Thuật ngữ gạch chân + icon, màu buff/debuff/chỉ số/đặc biệt, tooltip rê chuột/chạm/focus.
- Dạng 2 không cost dãy 10 giá trị (hào quang Miku/Izumi (New Year)/Azusa (Racing), Kurumi Iron Defense): thanh kéo riêng Lv1–10, không gán bừa cho cấp EX/Basic.
- `data/skills.js` nạp lười khi mở tab lần đầu; icon chỉ tải của em đang mở.

## Nghiệm thu
Playwright Chromium PC 1440×900 + Android 412×915, WebKit 430×932, sáng/tối: 167 kiểm tra đạt (Aru/Rio/Kokoro/Serina/Yuuka/Iroha/Hoshino/Toki/Miku, kéo cấp, gạt ES+/GearPublic/dạng, tooltip, đổi tab, đóng/mở), không tràn ngang, vùng bấm ≥44px, 0 lỗi JS. iPhone thật là kiểm chứng Safari cuối.

## Còn lại
- Thuật ngữ thiếu icon (19) hiện không icon, chưa chắc icon (12) hiện icon ứng viên — chờ Sensei bổ sung/xác nhận (danh sách `iconState` trong `tools/skill-terms-vi.json`).
- Gói phát hành: changelog + bài Facebook.
