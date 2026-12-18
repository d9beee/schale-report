# ski3 — dịch nốt toàn bộ mô tả kỹ năng + kỹ năng dạng 2 (nền 71f2dcc ski2)

Tab "Kỹ năng" popup học sinh, gói 3: dịch nốt 434 mô tả còn lại và bổ sung
kỹ năng dạng 2. **Chưa gắn giao diện** — trang chạy như cũ, gói UI là ski4.

## Cách chép

Chép cả cây thư mục trong zip đè lên repo, giữ nguyên cấu trúc:

Chép đè (5 file):
- `data/skills.js` → `data/`
- `tools/gen_skills.py` → `tools/`
- `tools/skill-desc-vi.json` → `tools/`
- `DESIGN.md` → gốc repo
- `_TEAM_NOTES.md` → gốc repo (nguyên file)

File mới phải chép riêng (2 icon, vào thư mục đã có `Icons/skill/`):
- `Icons/skill/COMMON_SKILLICON_SUMMON.webp`
- `Icons/skill/SKILLICON_CH0334_EXSKILL.webp`

Không đụng CSS/JS trang nên không tăng khóa cache; giữ `ba_terms_v1`.
Chép xong nhớ `git add` cả 2 icon mới khi push.

## Nội dung

- Dịch nốt 434 mô tả còn cờ `vi:0` (EX/Basic/Sub của 123 em ngoài nhóm
  ưu tiên + 49 GearPublic + 16 kỹ năng vật triệu hồi) và 26 kỹ năng dạng 2
  mới: độ phủ tiếng Việt **1.079/1.513 (71%) → 1.539/1.539 (100%)**.
- Rà EX đổi dạng: SchaleDB JSON có trường `ExtraSkills` chứa kỹ năng dạng 2
  (ski2 khai tay Kokoro/Rana vì chưa thấy trường này; ski3 bỏ khai tay,
  generator đọc thẳng). Tổng 28 kỹ năng dạng 2 của 18 em, gồm Toki
  (tia Abi-Eshuh cost 5), Kisaki (Swimsuit) cost 0, Ibuki (Swimsuit),
  Neru (School), Hina (Dress) 3 nốt, Mika (Swimsuit)/Rabu/Aris (Armed),
  Basic dạng 2 của Toki/Shiroko*Terror/Utaha (Cheer Squad). Dữ liệu sinh
  thành danh sách `x` trong kỹ năng cha; bản dịch ở khóa `exx/basicx/gearx`
  trong `tools/skill-desc-vi.json`.
- Vật triệu hồi nhiều kỹ năng (Sena 2 kỹ năng trùng tên, Reisa (Magical) 3)
  nay dịch dạng danh sách theo thứ tự; khóa gốc Hoshino (Armed) chép bản
  dịch Dealer (khóa gốc là bản ghi Dealer).
- Generator tải SchaleDB kèm User-Agent trình duyệt (thiếu là 403).

## Kiểm chứng

- `python tools/gen_skills.py --check` đạt: 285 khóa, 1.539/1.539 mô tả
  tiếng Việt, 154 icon đủ file, chỗ trống thông số khớp Parameters kể cả
  kỹ năng dạng 2 và vật triệu hồi, mẫu Toramaru 377% / Kokoro / Rana /
  Toki 1153% / Kisaki 2500 / Ibuki 60,7% / Neru 1469%.
- `node --check data/skills.js` đạt.
- Rà dịch bằng script: 457/457 mô tả mới khớp chỗ trống `<?n>` và thẻ
  thuật ngữ với gốc, nhãn đúng từ điển, không sót tiếng Anh; đối chiếu
  mẫu ngẫu nhiên với gốc đạt.

## Còn lại cho ski4 (gắn UI)

- Gắn tab Kỹ năng vào popup, đổi tên tab cũ thành "Nâng cấp", thanh kéo
  cấp, tooltip thuật ngữ, nạp lười `data/skills.js`, nghiệm thu
  PC/Android 412/WebKit 430 sáng/tối.
- Kỹ năng dạng 2 không cost có dãy thông số 10 giá trị (hào quang khi
  triệu hồi Hatsune Miku/Izumi (New Year)/Azusa (Racing), Kurumi
  Iron Defense): UI quyết thanh kéo theo cấp nào.
- Thẻ Normal Attack: 7 em có câu viết tay, 186 em sinh thẻ gọn từ dữ
  liệu hit/băng đạn, 92 em Support không có đòn thường.
- Bẫy định dạng thông số khi hiển thị đã ghi ở DESIGN mục 21
  (`20s`, `1.5&times;`, mảnh câu tiếng Anh, thẻ `<kb:1>`).
