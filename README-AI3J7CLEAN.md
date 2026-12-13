# ai3-j7clean — Quét AI j7x6 sạch 100%, một nút duy nhất

Nền: ai2-j7x6 trên `dc83daa`. Khóa cache `d=20261213-ai3j7clean` (js/app.js). Không file mới vào repo. Chưa push.

## File chép vào repo (chép đè đúng đường dẫn)

| File trong gói | Đích trong repo |
|---|---|
| `index.html` | `index.html` (gốc repo) |
| `js/app.js` | `js/app.js` |
| `DESIGN.md` | `DESIGN.md` (gốc repo) |
| `CODEMAP.md` | `CODEMAP.md` (gốc repo) |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (gốc repo, nguyên file chép đè) |

`README-AI3J7CLEAN.md` và `anh-nghiem-thu/` không chép vào repo. Sau khi chép: Ctrl+F5, mở Roster chỉ còn một nút **Quét AI j7x6** (hai nút Quét video + Quét AI (beta) đã gỡ).

**Khôi phục hai nút cũ nếu chọn lại:** chép lại gói ai2-j7x6 (index.html + js/app.js của gói đó) là hai nút Quét AI (beta) + Quét AI j7x6 (thử) quay lại; nút Quét video cũ nằm trong index.html trước ai3.

## Bản này sạch ở đâu (dịch sát kit j7x6)

Logic quét dịch từng hàm từ `ba_scanner/roster_scanner.py` + `onnx_detector.py` + `students.py`:

- Probe ROI 0,4 giây / 25% / 55% thời lượng, thấy thẻ roster grid là coi như không phải Basic Info; frame scale rộng tối đa 1280 như FFmpeg kit (ảnh đơn 1600).
- Seek từng mốc cố định, fps kit 5 / 3,2 / 2,4 / 1,8 theo độ dài, tối đa 300 giây / 560 frame thô / 300 nhóm.
- Gộp nhóm nameplate MAD < 7,0, giữ frame nét nhất theo Laplacian variance, ROI validity đúng ngưỡng kit (trắng ≥175, navy ≤145), không loại nhóm 1 frame.
- Cắt tên/sao-UE/skill/gear đúng `_extract_detail_features`; CNN batch 32 học sinh/lô, decode + ngưỡng low_conf đúng kit.
- OCR tên theo lô: sheet đánh số 100+j, PSM 6, parse dòng đánh số, dự phòng từng em PSM 7. Không còn multi-crop PSM 8/strip dự phòng của nhà.
- Khớp tên đúng `_resolve_ocr_student`: normalize kit, SequenceMatcher ratio, candidates bỏ từ cuối, ngưỡng **0,72** (bỏ ngưỡng 0,62 + chặn mơ hồ của nhà).
- Gộp trùng đúng `_merge_video_detections`: grade theo số phiếu/rank, skill/gear lấy đa số.
- **Kit không đọc level**: cột Lv trong bảng rà soát giữ giá trị roster hiện tại, sửa tay nếu cần. Đây là khác biệt lớn nhất so ai1/ai2 (hai bản nhà có OCR level).

Vỏ web còn lại (không phải logic quét): popup/bảng rà soát/Áp dụng/Xuất dữ liệu kiểm, seek chờ frame decode thay FFmpeg, ONNX Runtime Web WASM + Tesseract.js thay native, danh sách tên roster của trang thay students_cache của kit. Chưa roster grid/portrait index (Basic Info không dùng). Code scanner cũ còn chết trong `js/app.js` chờ quyết định cuối, không xóa ồ ạt.

Credit **j7x6** (https://github.com/j7x69/) + AGPL-3.0 giữ nguyên trong popup/Credits.

## So sánh để Sensei chọn lần cuối

| Bản | Video 216 em | Mẫu 48 em | Ghi chú |
|---|---|---|---|
| ai1 Quét AI (beta) nhà | 100 hàng, 274 giây (VM) | 41 hàng, 113 giây (VM) | Phát 1×, MAD 3,5, OCR từng em |
| ai2 j7x6 (thử) lai | 209 hàng, 542 giây (VM); **213/216, hơn 2 phút (máy Sensei)** | 47 hàng, 421 giây (VM) | Pipeline kit + cứu hộ nhà (ôm glyph, PSM 8, ngưỡng 0,62, OCR level) |
| **ai3 j7clean sạch** | **Chờ Sensei test máy thật** | Chờ Sensei test | Sạch kit, không cứu hộ nhà, không đọc Lv |
| Python nguồn j7x6 | Hơn 176 em / 55 giây (Sensei relay, chưa rõ máy/video) | Gear 143/144 trên 48 frame tĩnh | Native FFmpeg+ONNX+Tesseract |

## Smoke test đã chạy (Chromium VM, 13/12/2026)

- Đoạn cắt 20 giây đầu video 216 em: **17/20 nhóm** nhận diện đúng tên (Hanako (Swimsuit)… Haruka), bỏ qua 3 khung, 96 giây trên VM yếu. OCR lô sạch chạy được.
- Ảnh đơn Yuuka: **0 hàng** — crop tên rộng đúng kit + PSM 7 duy nhất làm Tesseract.js trả rỗng với tên ngắn (ai2 cứu được nhờ ôm glyph + PSM 8 của nhà). Đây là giá của bản sạch trên trình duyệt; Tesseract native của nguồn có thể đọc được.
- Giao diện 430×932 + 412×915 + 1440 sáng/tối: một nút Quét AI j7x6 không tràn, popup/credit đọc rõ, ảnh trong `anh-nghiem-thu/`.
- Chưa đo dài VM 216/48 em vòng này theo lệnh ưu tiên gói; chưa kiểm Safari iPhone/Quantum2 (seek Safari là rủi ro chính).

## Cách Sensei test

Chép 5 file, Ctrl+F5, quét lại video 216 em bằng nút Quét AI j7x6, ghi số hàng + thời gian + xuất dữ liệu kiểm gửi lại. So thẳng với ai2: 213/216, hơn 2 phút. Sạch mà recall tụt sâu thì phần cứu hộ nhà trong ai2 là thứ đáng giữ; sạch mà ngang ai2 thì dùng bản sạch cho gọn, ghi credit j7x6.
