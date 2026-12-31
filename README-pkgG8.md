# pkgG8 — Gói G: Học sinh + Cài đặt + Hướng dẫn

Nền: pkgF2 `770876c` (live, CI xanh). Cache `d=20270101-pkgG8`, đuôi `v=` của
`js/app.js` nối `-pkgG-pkgG2`. Vòng sửa Checker pkgG KHÔNG ĐẠT:
Roster tìm "Hoshino Tank" nay ra đúng hàng Hoshino (Armed) nhờ alias
dạng Tank/Dealer trong `stuMatch`; guide Nhiệm vụ sửa "Kế hoạch Đầu
tư" + "Nút Hoàn thành tất cả". Không chép pkgG/pkgG2/pkgG3/pkgG4/pkgG5/pkgG6/pkgG7. Vòng pkgG8: cột nút Roster đều thật minmax(0,1fr). Vòng pkgG7: icon giáp sheet boss đều, mọi boss có đĩa. Vòng pkgG6: sửa câu JFD meta gãy sau clean. Vòng pkgG5: nút Roster điện thoại lưới 3 cột đều, Bắt đầu lại trọn hàng cuối. Vòng pkgG4: gộp hàng nút Roster điện thoại, Bắt đầu lại ngoài cùng. Vòng pkgG3: Bản quyền bổ sung AppMedia + Wikiru, viết lại câu clean cụt/trùng nhãn Ikumi/Mami/Azusa, thẻ mở đầu, đội Drum. Sensei cho phép Maker làm trên repo pkgF2 00:18
01/01/2027. Chưa push — chờ Checker độc lập mới lọc, Sensei chép + kiểm
localhost + tự push.

## File chép đè (đúng đường dẫn trong repo)

| File trong zip | Chép vào |
|---|---|
| `index.html` | `index.html` |
| `css/ui.css` | `css/ui.css` |
| `js/app.js` | `js/app.js` |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (nguyên file, chép đè) |

Không có file mới. Bốn file chỉ đọc (DESIGN/HANDOFF/CODEMAP/AGENTS) không
sửa, không nằm trong zip.

## Đã sửa

1. **Tìm học sinh khớp từng từ** (REPORT 11 lỗi 4): "Hina Dress" ra
   Hina (Dress), "Shiroko Terror" ra Shiroko*Terror, "Hoshino Tank" ra
   dạng Tank — cả màn Học sinh lẫn Roster; không kết quả có dòng báo
   (Roster thêm `#rEmpty`, Học sinh dùng `#stuEmpty` sẵn có).
2. **Chữ vàng nền trắng** (11 lỗi 2): tắt vỏ nghiêng `::before` của
   `.uchips` đúng hai hàng tab `#uboss/#uarm`; ô đầu "Tất cả các boss" /
   "Gộp cả 3 giáp" navy chữ vàng đọc rõ.
3. **Sheet boss điện thoại đủ giáp GA** (11 lỗi 3): đĩa giáp + aria-label
   từ `USAGE.bs[].arms`; KAITEN có đĩa giáp đỏ/tím + ghi giáp gốc,
   Binah tím/đỏ/vàng, Goz vàng/gốc/đỏ…
4. **Cài đặt hai tab đồng bộ** (17 lỗi 3): nghe sự kiện `storage` khóa
   `ba_settings`; tab kia đổi theme/người trực là tab này theo ngay,
   hết ghi đè im lặng.
5. **Bản quyền bổ sung nguồn** (17 lỗi 4): YuzuTrends (dữ liệu Plana
   Stats), Blue Archive Fandom, Pyroxene Planner 3.0.
6. **Hướng dẫn cập nhật màn hiện tại** (18 lỗi 4): Sảnh Theo giờ/Thủ công
   + cụm góc, TA/GA/FRR bỏ "nút vàng/nút ?", PvP bỏ Refresh, Kế hoạch
   Đầu tư đúng tên, Nhiệm vụ ô tích, Học sinh Tất cả/Roster + hai chế độ,
   Roster đồng bộ Discord, Cơ chế boss tab + dải icon + ‹ ›, JFD ba thẻ.
7. **Web clean** (Sensei bổ sung 00:22 01/01/2027): gỡ hết credit/tên
   nguồn tham khảo ngoài mặt trang, chỉ giữ thông số/ngày/điểm với nhãn
   trung tính (tier JP, dữ liệu JP, Điểm JP x/10, đội mẫu); bản quyền +
   nguồn chỉ còn trong Cài đặt → Bản quyền & nguồn. Giữ dấu © d9beee và
   credit j7x6 + AGPL-3.0 trong popup quét AI (nghĩa vụ giấy phép);
   lịch sử Changelog và comment code giữ nguyên. Điều khoản tăng khóa
   `ba_terms_v2` nên mọi người thấy lại màn điều khoản một lần.

## Tự lọc Maker (Playwright, localhost nền pkgG)

- 6 cấu hình 1440×900 / Android 412×915 / WebKit thật 430×932 × sáng/tối:
  tìm 3 câu tự nhiên ra đúng 1 thẻ, tìm không ra có dòng báo, ô chọn
  boss/giáp không còn vỏ trắng (computed `::before` = none, nền
  navy/trắng đúng theme), sheet boss đủ đĩa giáp, Roster tìm + dòng báo
  rỗng, Credits đủ 4 nguồn, 0 page error, tràn ngang 0 — 87 PASS.
- Hai tab cùng context: tab 1 đặt Thủ công·Tối·Plana, tab 2 theo ngay;
  bấm nút theme ở tab 2 giữ nguyên Plana, tab 1 theo ngược lại — PASS.
- Hướng dẫn 10 màn bấm icon i thật, chữ khớp màn hiện tại — 11 PASS.
- Ảnh nghiệm thu gửi trên chat, không đóng vào zip.
- Chưa kiểm: iPhone Safari thật, trọn `npm run check`, đăng nhập Discord
  thật. Ngoài phạm vi: WHY/Stats research, các lỗi còn lại của
  REPORT 11/17/18 (gồm câu "dữ liệu chỉ nằm trên trình duyệt" ở đầu màn
  Roster — mục 13, chưa sửa trong gói này).

## Summary copy GitHub

pkgG8 (Muse): Gói G — tìm học sinh khớp từng từ không cần ngoặc (Học sinh +
Roster, có dòng báo rỗng), hết chữ vàng nền trắng hàng chọn boss/giáp,
sheet boss điện thoại đủ biến thể giáp GA (KAITEN hết mất đĩa), Cài đặt hai
tab đồng bộ theme/người trực qua storage event, Bản quyền bổ sung
YuzuTrends/Plana Stats/Fandom/Pyroxene Planner, hướng dẫn cập nhật theo
màn hiện tại, gỡ credit nguồn khỏi mặt trang (web clean, bản quyền dồn vào Cài đặt). Cache d=20270101-pkgG8.
