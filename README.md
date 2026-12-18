# ski6 — thanh kéo hết đè rãnh tab + 4 tab dãn hết rãnh (nền df7f52b ski5)

ski5 đã push ở `df7f52b` nên gói này làm trên nền đó, không thay gói nào chưa push.

## Chép đè (không có file mới)
- `index.html` → gốc repo (cache `css/ui.css?d=20261218-ski6`)
- `css/ui.css` → `css/`
- `DESIGN.md`, `_TEAM_NOTES.md` → gốc repo (team notes nguyên file)

`shots/` là ảnh nghiệm thu, KHÔNG chép vào repo.

## Nội dung
1. Thanh kéo popup (cao 24px, absolute mép trên) không còn đè rãnh tab: bản hai cột (≥761px)
   `.gtabs` chừa `padding-top:32px` (trước 12px — viên kéo chồng lên mép rãnh 2,5px, vùng kéo
   chồng 12px; sau: viên kéo cách rãnh 17,5px, vùng kéo cách 8px, đo PC 1440 cả 4 tab).
   Điện thoại giữ nguyên: dải chân dung đã tách thanh kéo khỏi tab.
2. Bốn tab chia đều lấp hết rãnh tới sát nút ×, chữ căn giữa (`#gtabs .seg button{flex:1 1 0}`).
   Trước: tab dồn trái, trống ~151px trong rãnh vì rule rãnh chung chứa ID trong `:is()` nên
   `flex:none` thắng mọi rule `.gtabs`. Sau: mỗi tab 133,9px ở PC 1440, rãnh cách nút × 3,7px
   (bounding box nghiêng, gap khai 8px). Điện thoại lưới 2×2 lấp hết bề ngang (mỗi ô 170,2px
   ở 412, 179px ở 430).
3. Card tab Kỹ năng vẫn dãn cột phải (mép phải 12px như ski5), kéo đóng + nút × giữ nguyên.

## Nghiệm thu
Playwright Chromium PC 1440×900 + Android 412×915 + Chromium 430×932, sáng/tối: khoảng cách
thanh kéo–rãnh tab đúng cả 4 tab, kéo đóng (điện thoại) và nút × chạy, tràn ngang 0, 0 lỗi JS,
ảnh crop đã mở xem. WebKit VM lượt này không khởi động được (thiếu libgstreamer hệ thống) —
iPhone thật là kiểm chứng Safari cuối. `npm run check` chưa chạy (thiếu node_modules máy kiểm).
