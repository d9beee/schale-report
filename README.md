# Gói uxg1 — kỷ luật CTA/trạng thái (cộng dồn font1)

Nền: `main` mob2 `96bf3b9` + font1 (Nunito Sans, chưa push). **Chép gói uxg1 này thay font1 — không chép font1 riêng nữa.** Cache `d=20261221-uxg1`, đuôi `v=` nối `-uxg1` giữ `-font1`. Giữ `ba_terms_v1`.

## File chép đè (đúng đường dẫn trong repo)

- `index.html` → `index.html`
- `DESIGN.md` → `DESIGN.md`
- `CODEMAP.md` → `CODEMAP.md`
- `_TEAM_NOTES.md` → `_TEAM_NOTES.md` (nguyên file đã cập nhật, chép đè)
- `css/base.css` → `css/base.css`
- `css/ui.css` → `css/ui.css`
- `js/app.js` → `js/app.js`

## File mới (chưa có trên main, chép thêm)

- `fonts/OFL.txt` → `fonts/OFL.txt`
- `fonts/nunito-sans-latin.woff2` → `fonts/nunito-sans-latin.woff2`
- `fonts/nunito-sans-latin-italic.woff2` → `fonts/nunito-sans-latin-italic.woff2`
- `fonts/nunito-sans-vietnamese.woff2` → `fonts/nunito-sans-vietnamese.woff2`
- `fonts/nunito-sans-vietnamese-italic.woff2` → `fonts/nunito-sans-vietnamese-italic.woff2`

## Không chép vào repo

- `README.md` (file này) và toàn bộ `shots/` — chỉ để xem nghiệm thu.

## Nội dung gói

- DESIGN §2/§6/§8/§9: một loại hành động chính vàng mỗi màn; chi phí/hạn/trạng thái trong thẻ-nút; badge chỉ việc thật; khóa hai mức xem trước; cột trực 30:70 có chủ đích.
- Nhiệm vụ: Hoàn thành tất cả hạ hệ phụ, Đi tới từng hàng giữ vàng.
- Mẫu tab Nhiệm vụ theo game (chỉ `#tkTabs`, chờ duyệt mới nhân rộng): một khối liền mạch lấp đầy chiều cao, hai đầu ngoài cùng thẳng đứng, cả bốn góc bo rõ 14px, chỉ vách ngăn trong nghiêng, chọn navy/chữ vàng, chấm đỏ trên mép trên tab còn việc chưa xong; hệ tab còn lại giữ màu Arona/Plana.
- Banner: chip verdict Nên quay hết bị phóng thành nút vàng (class `.vd.pull`).
- JFD: nút Thông tin hạ hệ phụ kính, vùng bấm điện thoại 44px.
- Popup roster: Roster trống vàng trở lại (trước bị rule `.bnav button` đè mất vàng, cả hai nút trắng), Xem roster mẫu hệ phụ.
- Dock điện thoại: gỡ badge tĩnh 216 học sinh.
- Cộng dồn font1: Nunito Sans tự host toàn trang.

## Kiểm localhost trước khi push

1. Mở trang, qua cổng điều khoản nếu hiện; sảnh chữ Nunito Sans, dấu tiếng Việt đúng.
2. Nhiệm vụ: thanh tab một khối liền mạch, hai đầu ngoài cùng thẳng đứng, cả bốn góc bo rõ, chỉ vách ngăn trong nghiêng, tab đang chọn navy chữ vàng, chấm đỏ trên tab còn việc; bấm chuyển tab đầu/giữa/cuối, tích hết một mục nhỏ xem chấm mục đó tắt. Điện thoại vuốt thanh tab tới cuối: mép phải đoạn cuối thẳng đứng, góc phải trên+dưới bo. Nút Đi tới vàng từng hàng; kéo xuống chân, Hoàn thành tất cả là nút kính phụ.
3. Banner Global: chip Nên quay nhỏ màu xanh lá nhạt cạnh tên Kokoro, không còn nút vàng khổng lồ.
4. Joint Firing Drill: nút Thông tin kính trắng/xám nghiêng, bấm mở popup mùa; điện thoại nút cao vừa ngón tay.
5. Xóa `ba_rbase` trong localStorage rồi tải lại sảnh: popup roster chỉ Roster trống vàng, nút mẫu kính.
6. Điện thoại: Dock không còn badge 216 ở Học sinh; badge TA/Banner/Nhiệm vụ vẫn hiện khi có việc.
7. Sáng/tối và 412/430 không tràn ngang. iPhone Safari thật là kiểm cuối.
