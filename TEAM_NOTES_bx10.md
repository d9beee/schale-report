# Mục _TEAM_NOTES.md cho bx10 — dán lên trên cùng (trên mục weap2, hoặc trên bx9 nếu chưa dán weap2)

## 08/12/2026 · bx10: icon boss ở 2 danh sách lịch lệch trái sau khi scale 1:1
- **Vấn đề:** icon boss nhỏ trước tên boss trong hàng lịch "Lịch TA / GA Global sắp tới" (`#s-raid`) và "Lịch FRR Global sắp tới" (`#s-frr`) bị kéo sang trái khỏi cột chữ của thẻ, từ khi chủ trang scale `Boss_Icon` thành 1:1.
- **Nguyên nhân:** cả 2 danh sách đều dùng chung markup `bossImg(k,'Icon','bsi')` trong `.lsched .ls b`; rule gốc `.bsi` (ui.css dòng 63) còn giữ `margin:-3px 6px 0 -4px` — khoản bù từ thời icon còn rộng ngang. Icon vuông rồi thì `-4px` trái / `-3px` trên chỉ còn tác dụng kéo lệch (dải chọn boss ở `#teams` đã được canh giữa tương tự ở bxc1, nhưng rule của dải đó có scope riêng nên không chạm tới hàng lịch).
- **Đã làm:** khối **bx10** cuối `css/ui.css`: `.lsched .ls b .bsi{margin:0 6px 0 0}` — bỏ lệch trái/trên, mép trái icon thẳng với dòng mode ở trên và dòng ngày ở dưới, giữ khoảng 6px trước tên boss. Chỉ áp cho hàng lịch; dải boss `#teams`, thẻ chính `.lci` và popup không đổi. `js/app.js`, `js/bossfit.js`, `css/base.css` không sửa.
- `?v=`: chỉ `css/ui.css` thêm `-bx10` (đuôi mới `…-bx9-weap1-bx10`).
- **Kiểm tra:** diff bản sửa chỉ gồm khối bx10 + dòng `?v=`; specificity của selector mới (3 class + 1 element) thắng rule gốc `.bsi`. Chưa kiểm tra hình ảnh trực tiếp trên repo gốc — cần mở localhost 2 màn `#s-raid` / `#s-frr` xem icon thẳng cột ở cả desktop, mobile và 2 theme.
