# perf1 — trần Spine sảnh tự thích ứng 60→30fps điện thoại + dừng hẳn Spine khi ẩn + lite đo ở sảnh

Nền: main `b7811ef` (tab3). Sensei chốt 21/12/2026 16:25 nhóm A + trần Spine điện thoại; bản 16:53 trần cố định 30fps mọi màn ≤900px bị Sensei bắt là phạt oan iPhone 14 Pro Max (dùng bình thường, chỉ Quantum2 lag), chốt 17:30 sửa thành tự thích ứng. **Bản này thay bản perf1 16:53, cùng tên zip, cùng cache `d=20261221-perf1`. Đã chép bản cũ thì chép đè lại 6 file dưới đây và Ctrl+F5.**

Chưa trần DPR, chưa giảm blur — chỉ xét thêm nếu Quantum2 thử perf1 vẫn nóng.

## Chép các file sau (ghi đè đúng đường dẫn trong repo)

| File trong zip | Chép vào |
|---|---|
| `index.html` | `index.html` (gốc repo) |
| `js/app.js` | `js/app.js` |
| `js/boot.js` | `js/boot.js` |
| `DESIGN.md` | `DESIGN.md` (gốc repo) |
| `CODEMAP.md` | `CODEMAP.md` (gốc repo) |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (gốc repo, nguyên file chép đè) |

## File mới

Không có file mới trong repo. Thư mục `shots/` là ảnh nghiệm thu, không chép vào repo.

## Nội dung gói

- Điện thoại ≤900px: hai canvas Spine sảnh (phòng + Arona/Plana) bắt đầu trần **60fps**. Trang đo nhịp vẽ thật của canvas phòng sau cổng chạm-vào + yên 2,5 giây, cửa sổ 2 giây liên tục khi ở sảnh (rời sảnh/ẩn tab reset cửa sổ): **hai cửa sổ liên tiếp dưới 45fps** thì trần tự hạ **30fps** giữ suốt phiên, không nâng lại. Máy khỏe như 14 Pro Max giữ 60fps; giám sát liên tục nên máy biên nóng lên giảm xung sau vài phút vẫn tự hạ được.
- Máy đã bị hạ trần được nhớ **7 ngày** (`ba_spine30` trong localStorage) để lần vào sau bắt đầu thẳng 30fps, không phải chịu lại vài giây đo; hết 7 ngày đo lại từ 60. Trần hiện tại xem ở `document.documentElement.dataset.spineFps` trong console.
- Hạ 30 không tự bật lite. Lite mode (tắt blur kính) chỉ bật khi ở trần 30 mà Spine phòng vẽ dưới 24fps hai cửa sổ 2 giây, hoặc nhịp khung trang dưới 45fps hai mẫu liên tiếp khi đứng ở sảnh. Máy khỏe 60fps và máy yếu ngồi đúng trần 30 đều không bị lite báo oan.
- `?lite=0` vào địa chỉ: tắt lite, ép trần 60fps và xóa ghi nhớ máy yếu (lối thoát kiểm thử). `?lite=1` ép bật lite xem thử.
- Animation/thoại đúng tốc độ thật ở cả 60 lẫn 30fps và khi chuyển trần giữa chừng, không nạp lại texture. Máy tính không trần, giao diện/cuộn/chạm không bị trần.
- Spine không nhìn thấy (sang màn khác, ẩn tab trình duyệt, học sinh trực chờ sau cảnh phòng) dừng hẳn vòng vẽ, quay lại chạy tiếp tại chỗ. Rig thoại màn khác cũng dừng khi ẩn.
- Ảnh phòng các màn chỉ preload lúc trình duyệt rảnh, không tranh băng thông lúc mới vào sảnh. BGM giữ nguyên.
- Cache `d=20261221-perf1`.

## Kiểm tra sau khi chép (localhost, rồi hai máy thật)

1. Mở localhost, Ctrl+F5, vào sảnh: Arona/Plana + phòng hiện và cử động như cũ, chạm học sinh, chạm ô sang Banner rồi quay lại sảnh — học sinh chạy tiếp ngay, không nạp lại từ đầu.
2. **iPhone 14 Pro Max:** vào sảnh phải mượt như trước, không bị khóa 30fps. Đứng sảnh vài phút, vuốt/chạm ô.
3. **Quantum2:** lần đầu vào sảnh vài giây đầu có thể còn nặng (đang đo ở trần 60), rồi tự hạ 30 và mượt/nguội dần; đóng mở lại trang thì vào thẳng 30 ngay. Đứng sảnh khoảng 5 phút so độ giật và độ nóng với bản cũ, chuyển màn khác vài phút rồi quay lại.
4. Nếu Quantum2 vẫn nóng/giật rõ sau khi đã hạ 30: báo lại để xét trần DPR canvas 2,0.

## Nghiệm thu phía Muse (21/12/2026, bản tự thích ứng)

- Nhánh máy yếu, Android 412×915 đầy đủ (máy kiểm nghiệm SwiftShader ~6,3fps): bắt đầu trần 60, tự hạ 30 sau hai cửa sổ đo và ghi `ba_spine30`, lite bật sau đó; tải lại trang bắt đầu thẳng trần 30; `?lite=0` ép 60, xóa ghi nhớ, ở sảnh 11 giây không hạ/không lite.
- Nhánh máy khỏe mô phỏng bằng thu nhỏ canvas sảnh 45×60 (không ship): đo 58,9fps, giữ trần 60 qua các cửa sổ đo, không lite, không ghi nhớ yếu.
- Android 412 sáng/tối, PC 1440×900 sáng/tối: sảnh đúng, tràn ngang 0, tab chọn theme tối trắng/navy của tab3 còn nguyên, rời sảnh và ẩn tab khung Spine sảnh = 0, quay lại/hiện lại chạy tiếp. Ảnh trong `shots/` đã mở xem.
- WebKit 430 lượt này không khởi động được trên máy kiểm nghiệm (cả hai bản đều lỗi launch); ảnh WebKit trong `shots/` là của bản perf1 16:53, bản sửa không đổi CSS/giao diện. iPhone Safari thật là kiểm cuối.
- Máy kiểm nghiệm không có GPU thật nên fps tuyệt đối thấp; số fps/nóng thật chờ 14 Pro Max + Quantum2 của Sensei.
- `npm run check` chưa chạy được trên máy kiểm nghiệm (`stylelint: not found`, thiếu `node_modules`, như các gói trước).
