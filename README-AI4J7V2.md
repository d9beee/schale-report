# ai4-j7v2 — gắn j7x6-clean-scanner-v2 của nguồn vào web (gói khẩn)

Nền: ai3-j7clean trên `dc83daa`. Khóa cache `d=20261213-ai4j7v2` (js/app.js). Không file mới vào repo, chưa push.

## File chép vào repo (chép đè đúng đường dẫn)

| File trong gói | Đích trong repo |
|---|---|
| `index.html` | `index.html` (gốc repo) |
| `js/app.js` | `js/app.js` |
| `DESIGN.md` | `DESIGN.md` (gốc repo) |
| `CODEMAP.md` | `CODEMAP.md` (gốc repo) |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (gốc repo, nguyên file chép đè) |

`README-AI4J7V2.md` và `anh-nghiem-thu/` không chép vào repo. Sau khi chép: Ctrl+F5, Roster chỉ còn một nút **Quét AI j7x6**.

## Bản này là gì

Nguồn j7x6 rà code sạch mình xuất và gửi lại `j7x6-clean-scanner-v2.js`; logic v2 nhúng nguyên văn vào `js/app.js` (chỉ thêm tiền tố tên `j7` tránh trùng), vỏ popup/bảng rà soát/Áp dụng/export giữ của ai3, export ghi `engine:'ai-j7v2'`. Thay đổi v2 so ai3 sạch:

- Seek theo sự kiện, tránh kẹt timeout ở video iPhone VFR.
- FPS lấy mẫu 5 (video ≤60 giây) / 4 (dài hơn), bỏ trần 560 frame — video 216 em/184 giây lấy khoảng 736 frame.
- OCR tên thử lại đa ngưỡng 150/195 phóng 3× khi lô PSM 6 + đơn PSM 7 chưa khớp, khớp mờ có kiểm tra biên mơ hồ, ngưỡng vẫn 0,72.
- Kit vẫn không đọc Lv: cột Lv giữ giá trị roster hiện tại.

## Cách test so sánh

Quét lại video 216 em bằng nút Quét AI j7x6, ghi số hàng + thời gian + xuất dữ liệu kiểm, so:

| Bản | Video 216 em (máy Sensei) |
|---|---|
| ai2 lai (pipeline kit + cứu hộ nhà + Lv) | 213/216, hơn 2 phút |
| ai3 sạch (kit gốc) | 173/216, 1 phút 58 giây |
| ai4 v2 (nguồn sửa) | chờ Sensei đo |

Smoke Chromium VM trước khi đóng gói: clip 20 giây đầu video 216 ra 14 hàng (ai3 cùng clip 17 hàng — v2 mất Rio/Wakamo/Fuuka (New Year)/Iori, thêm Aru; máy VM yếu, chỉ là smoke), giao diện 430×932 + 412×915 + 1440 sáng/tối một nút không tràn, popup/credit j7x6 rõ. Chưa đo dài VM theo lệnh gói khẩn.
