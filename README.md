# Gói clog16+viet2+srch1+ski1 — chép một lần, thay gói trước

Nền repo: `c294bca`. Gói này **cộng dồn** clog16 (Changelog 1.6) + viet2 (câu Rin) + srch1 (màu chữ ô tìm học sinh) + **ski1 (nền dữ liệu/icon/từ điển cho tab Kỹ năng popup học sinh, chưa gắn giao diện)**. Chép gói này thay gói `schale-report-clog16-viet2-srch1.zip` và các gói riêng trước đó; **đừng chép lại gói cũ sau gói này**.

## File chép đè (đã có trong repo)

| File trong gói | Chép vào |
|---|---|
| `index.html` | gốc repo (Credits ghi thêm SchaleDB là nguồn dữ liệu/icon kỹ năng) |
| `css/base.css`, `css/ui.css` | `css/` |
| `js/app.js` | `js/` |
| `DESIGN.md` | gốc repo (thêm mục 21 tab Kỹ năng) |
| `_TEAM_NOTES.md` | gốc repo (nguyên file, chép đè) |

`bai-facebook-1.6.md` là bài đăng Facebook soạn sẵn, không chép vào repo. `shots/` là ảnh nghiệm thu srch1, không chép.

## File MỚI phải chép thêm (ski1)

| File trong gói | Chép vào |
|---|---|
| `data/skills.js` | `data/` (dữ liệu kỹ năng sinh tự động, chưa nạp vào trang) |
| `tools/gen_skills.py` | `tools/` (script sinh lại `data/skills.js`) |
| `tools/skill-desc-vi.json` | `tools/` (bản dịch mô tả tiếng Việt, dịch dần các gói sau) |
| `tools/skill-terms-vi.json` | `tools/` (từ điển thuật ngữ + ánh xạ icon) |
| `get_skill_icons.ps1` | gốc repo (tải lại icon kỹ năng khi cần) |
| `Icons/skill/*.webp` (152 file) | `Icons/skill/` (thư mục mới) |

## ski1 gồm gì

- `data/skills.js`: 285 khóa học sinh (282 em hiện tại + Hoshino (Armed) dạng Tank/Dealer + Shimiko (Magical) cờ `jpOnly`), đủ Normal/EX/Basic/GearPublic/Enhanced/ES+/Sub + kỹ năng vật triệu hồi, thông số mọi cấp, Cost theo cấp, tầm/thời lượng, icon. Nguồn SchaleDB, đã ghi ở Credits.
- Độ phủ dịch mô tả hiện tại: **600/1.511 (39%)** — 8 em mẫu + mẫu câu Enhanced/ES+ dùng chung. Phần chưa dịch mang cờ `vi:0`; gói gắn UI sau này không đăng nguyên tiếng Anh đó.
- Từ điển đủ 156 thuật ngữ; icon trạng thái: sure 65, likely 60, missing 19, unsure 12 (chi tiết trong `_TEAM_NOTES.md`).
- Trang chạy như cũ: chưa gắn giao diện tab Kỹ năng, không đổi CSS/JS nên không tăng khóa cache. Cache cũ giữ nguyên: base/ui `d=20261218-srch1`, app.js `d=20261218-clog16-viet2`.

## Chạy lại khi dữ liệu đổi

```powershell
cd "<thư mục repo>"; python tools\gen_skills.py --check
cd "<thư mục repo>"; powershell -ExecutionPolicy Bypass -File .\get_skill_icons.ps1
```

Script sinh dữ liệu tự tải SchaleDB, báo độ phủ dịch và kiểm tra icon/thông số. Icon kỹ năng phải tải từ schaledb.com kèm User-Agent trình duyệt (thiếu là 403); đừng lấy từ GitHub SchaleDB vì thiếu 50 icon mới.

## Kiểm chứng ski1

`gen_skills.py --check` đạt: 282 em khớp danh sách trang, đủ 5 loại kỹ năng, chỗ trống thông số khớp Parameters, 152 icon tham chiếu đều có file, Aru (Dress) EX tối đa 83,4%, Iroha EX cost 8→6. `node --check data/skills.js` đạt.

## Việc còn lại cho gói sau

1. Dịch dần toàn bộ mô tả EX/Basic/Sub/GearPublic trong `tools/skill-desc-vi.json` (chạy lại script sau mỗi đợt).
2. Kiểm chứng: mô tả "Back to Surface!" của Kokoro, cấp kỹ năng Toramaru gắn Basic hay EX, icon cho 19 thuật ngữ thiếu + 12 thuật ngữ chưa chắc.
3. Gói gắn UI: tab Kỹ năng vào popup thật (thanh kéo cấp, gạt ES/ES+ và Basic+, tooltip thuật ngữ), đổi tên tab cũ thành "Nâng cấp", nghiệm thu PC + Android 412 + WebKit 430 sáng/tối.

Chép xong Ctrl+F5, kiểm Changelog 1.6, câu Rin và ô tìm học sinh theme sáng như gói trước, rồi push.
