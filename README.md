# tab1 — nhân rộng mẫu tab Nhiệm vụ (nhóm A) + điện thoại hiện hết mục tab
Nền: main uxg1 0251d13 (21/12/2026). Cache d=20261221-tab1.

## File chép đè (đúng đường dẫn trong repo)
- index.html -> index.html
- css/ui.css -> css/ui.css
- js/app.js -> js/app.js
- DESIGN.md -> DESIGN.md
- CODEMAP.md -> CODEMAP.md
- _TEAM_NOTES.md -> _TEAM_NOTES.md (nguyên file, chép đè)

## File mới
Không có file mới trong repo. css/base.css không sửa (chỉ bump cache d= trong index.html).
Thư mục shots/ là ảnh nghiệm thu, không chép vào repo.

## Nội dung
Thanh tab chính nhóm A thành khối liền mạch kiểu game: hai đầu thẳng đứng, vách ngăn trong nghiêng -12 độ, đoạn lấp đầy 46px PC/48px điện thoại, bo 14px bốn góc, chọn navy/chữ vàng, cross-fade thay slab mot1. Điện thoại hiện hết mục, không vuốt ngang: Nhiệm vụ lưới 3x2 đủ 6 tab, tuần Banner lưới 5 cột đủ 10 tuần, popup học sinh 2x2, rank 6 bậc một hàng. Nhóm B giữ rãnh cũ chờ tab2.

## Kiểm sau khi chép
Mở localhost: Học sinh (rank/chế độ/boss/giáp), Banner tuần, PvP, Boss, Người mới, Roster, Nhiệm vụ, popup học sinh; điện thoại kiểm Nhiệm vụ đủ 6 tab và Banner đủ mọi tuần không vuốt ngang. iPhone Safari thật là kiểm cuối. npm run check chưa chạy được trên máy kiểm nghiệm (thiếu node_modules/stylelint).
