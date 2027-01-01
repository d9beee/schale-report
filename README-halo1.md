# halo1 — Xóa vòng tròn trong suốt quanh avatar đội FRR

Nền: taga1 `3917473` (origin/main 01/01/2027). Cache: `d=20270101-halo1`
(chỉ ui.css; app.js không đổi nên không tăng khóa app.js). Chưa push — chờ
Checker độc lập ĐẠT rồi Sensei chép, kiểm localhost, tự push.

## Chép từng file (chép đè đúng đường dẫn trong repo)

| File trong zip | Chép tới |
|---|---|
| `index.html` | `index.html` (gốc repo) |
| `css/ui.css` | `css/ui.css` |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (gốc repo, nguyên file chép đè) |
| `README-halo1.md` | chỉ đọc, không chép vào repo |

File mới trong repo: **không có**. Bốn file chỉ đọc
(`DESIGN.md`/`HANDOFF.md`/`CODEMAP.md`/`AGENTS.md`) không sửa, không vào zip.
Ảnh nghiệm thu không đóng vào zip, gửi kèm trên chat.

## Việc trong gói

Sensei bắt lại 22:14 01/01/2027: đội gợi ý FRR (6 Striker / 4 Special) vẫn
còn vòng tròn trong suốt bao quanh icon học sinh. Gốc lỗi không phải vòng
avatar (đã bỏ ở ui2c/ui3) mà là nền pill của khung bọc `.jc` sót lại: rule
chip tên JFD/FRR có selector ID nên thắng `background:none` của avatar-only,
khung không còn tên nên nền trắng trong suốt (tối 6%, sáng 55%) bo pill
thành vòng mờ.

Sửa tận khối canonical trong `css/ui.css`: nền pill chỉ còn cho chip tên
`#s-jfd .jc`; khung avatar FRR giữ nguyên padding nên avatar, badge
vai/đạn/địa hình và vùng bấm đứng yên 0px. Chip tên JFD giữ nguyên nền.

## Kiểm thử trên máy Sensei

1. Chép 3 file theo bảng trên.
2. Mở trang localhost của Sensei, vào đúng địa chỉ có đuôi `#frr`
   (ví dụ `http://127.0.0.1:8000/index.html#frr` nếu Sensei chạy cổng 8000).
3. Nhìn khung **Đội gợi ý** (6 Striker / 4 Special), cả theme sáng và tối:
   quanh avatar không còn vòng tròn mờ, badge S/A và đĩa đạn/giáp giữ nguyên
   vị trí. Bấm một avatar vẫn mở popup học sinh.

## Tự lọc của Maker

Playwright desktop 1440×900 / Android 412×915 / WebKit thật 430×932,
sáng + tối, đo trước/sau cùng harness: **92 phép đo đạt hết** — nền khung
avatar FRR về trong suốt cả 6 cấu hình, tọa độ khung/avatar/badge lệch 0px
so với trước, bấm avatar mở sheet, regression JFD (chip tên giữ nền, đo
bằng probe vì JFD đang giữa mùa) + TA/GA, tràn ngang 0, 0 console/page
error (voice/BGM load-cancelled khi chuyển màn là lành, file có thật).
Chưa kiểm iPhone Safari thật, chưa trọn `npm run check` (clone thiếu
node_modules).

## Summary copy GitHub

halo1 (Muse): xóa vòng tròn trong suốt quanh avatar đội FRR — nền pill
khung .jc chỉ còn cho chip tên JFD, avatar/badge đứng yên 0px
