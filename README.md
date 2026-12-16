# arrow4 — nút mũi tên cách icon Góp ý 4px, vòng tròn nhỏ một nửa

Nền: `c75ded8`. **Thay hẳn arrow1–arrow3** (chưa gói nào được chép/push) — chỉ chép arrow4.

## Chép đè 3 file (không có file mới trong repo)

| File trong gói | Chép vào |
|---|---|
| `css/ui.css` | `css/ui.css` |
| `index.html` | `index.html` |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (nguyên file, chép đè) |

Thư mục `anh-nghiem-thu/` chỉ để xem, không chép vào repo.

## Đã sửa gì

- Nút mũi tên nằm sát icon Góp ý: cột nút Góp ý thu từ 88px về đúng 40px bằng icon (phần trống 48px bên phải icon là thứ đẩy nút ra xa trước đây), gap cụm 4px. Mũi tên ở **x=56**, cách mép phải icon đúng **4px**.
- Vòng tròn xám nhỏ một nửa: **40px → 20px**, chữ mũi tên thu theo (`--fs-xs`), tâm nút giữ nguyên độ cao cũ.
- Vùng bấm vẫn **44px** bằng lớp trong suốt quanh vòng tròn (DESIGN §6), nên vòng tròn nhỏ nhưng bấm trên điện thoại không khó hơn trước.
- Nhãn "Góp ý" giữ nguyên vị trí; mở rộng ra Changelog/Người mới ở x=98/208, nhãn không chồng, cụm mép phải 296.
- Khóa cache: `css/ui.css?d=20261216-arrow4` trong `index.html`.

## Nghiệm thu Playwright (đã mở xem ảnh trong `anh-nghiem-thu/`)

PC Chromium 1440×900, Android Chromium 412×915, WebKit 430×932 — đóng/mở, sáng/tối, đủ 6 cảnh:

- Mũi tên 20×20 tại x=56, icon Góp ý x=12–52, khoảng icon→mũi tên đúng 4px ở mọi cảnh.
- Nhãn không chồng khi mở rộng, không tràn ngang, không lỗi console.

Chưa kiểm: iPhone thật của Sensei (WebKit trên máy kiểm nghiệm đã đạt; Safari thật là kiểm chứng cuối, nhất là cảm giác bấm vòng tròn 20px).
