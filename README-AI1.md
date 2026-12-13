# ai1 — Quét học sinh bằng AI beta

Nền: `origin/main` tại `de27fd2` (gacha11). Khóa cache: `d=20261213-ai1-gacha11`.

## Chép đè (đúng đường dẫn trong repo)

- `index.html`
- `css/ui.css`
- `js/app.js`
- `DESIGN.md`
- `CODEMAP.md`
- `_TEAM_NOTES.md` (nguyên file, chép đè)

## File mới — phải chép riêng, dễ sót nhất

- `models/ai-scanner/roster_detector.onnx` (10,67 MB)
- `models/ai-scanner/skill_gear_cnn.onnx` (0,76 MB)
- `LICENSE-AGPL-3.0.txt`
- `NOTICE-AI-SCANNER.md`

Thư mục `anh-nghiem-thu/` chỉ để xem, **không chép vào repo**.

## Credit / giấy phép

Model và phương pháp quét của **j7x6** (https://github.com/j7x69/), dùng với sự cho phép cho Schale Report, theo AGPL-3.0. Credit đã có trong popup AI, mục Credits, `NOTICE-AI-SCANNER.md` và DESIGN mục 20. Phạm vi AGPL ghi cho thành phần AI scanner + model đi kèm; chưa tuyên bố đổi giấy phép toàn bộ Schale Report.

## Kiểm tra sau khi chép

1. Mở localhost, vào Roster, bấm **Quét AI (beta)** cạnh Quét video cũ.
2. Thử một ảnh chụp Basic Info trước (nhanh), rồi video quay chi tiết học sinh, lướt chậm mỗi em dừng khoảng 1 giây.
3. Lần đầu cần mạng để tải khoảng 11 MB model + runtime; video/ảnh xử lý trên máy, không tải lên.
4. Rà soát bảng kết quả, sửa ô viền vàng / nhãn "chưa chắc", rồi mới Áp dụng. Scanner cũ vẫn dùng bình thường.
5. Kiểm trên iPhone thật (Safari) và Galaxy Quantum2: tốc độ, nóng máy, popup không tràn. Đây là phần máy kiểm nghiệm chưa thay được.

## Số đo thật (Chromium, video iPhone mẫu 53,4 giây / 48 em)

- Nhận diện 41 hàng: 40 em đúng + 1 khung chuyển cảnh gán nhầm Maki; bỏ qua 2 khung không rõ tên.
- Trên 36 em thuộc benchmark 44 em: gear đúng 105/108 ô, skill 144/144 ô, Lv đúng hết.
- Kit Python trên 48 frame tĩnh: gear 143/144, skill 176/176. Không gọi đây là độ chính xác tổng quát: mới một video/một thiết bị, toàn Lv90/5 sao, gear chính chưa có T2.
- Giao diện đã chụp kiểm 430×932 và 412×915, sáng/tối (thư mục `anh-nghiem-thu/`).
- `npm run lint`: 14 lỗi / 438 cảnh báo, là nợ cũ (align-items:start, token màu); khối ai1 chỉ thêm cảnh báo màu cố định của nhãn "chưa chắc". `npm run rules`: 8 vi phạm vàng nợ cũ, không có vi phạm mới.

## Chưa làm trong vòng này

- Roster grid / Student List bằng AI.
- Đo mù desktop/Android, học sinh cấp thấp/ít sao, gear EMPTY/T2.
- Thay scanner cũ làm mặc định.
