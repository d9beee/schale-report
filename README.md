# Gói ski2 — dịch mô tả đợt 1 + sửa generator triệu hồi/EX2 (18/12/2026)

Nền: `086d249` (ski1 đã push). Chưa gắn giao diện popup, trang chạy như cũ.

## Cách chép

Chép đè đúng đường dẫn trong repo (không có file mới):

| File trong gói | Chép vào |
|---|---|
| `data/skills.js` | `data/skills.js` |
| `tools/gen_skills.py` | `tools/gen_skills.py` |
| `tools/skill-desc-vi.json` | `tools/skill-desc-vi.json` |
| `DESIGN.md` | `DESIGN.md` (gốc repo) |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (gốc repo, nguyên file chép đè) |

Không đụng CSS/JS trang nên không tăng khóa cache; không sửa điều khoản nên giữ `ba_terms_v1`.

## Nội dung

- Dịch mô tả đợt 1: 477 mô tả EX/Basic/Sub/GearPublic của nhóm tier SS+/SS/S/A + banner Global sắp tới + meta raid top 50. Độ phủ tiếng Việt: 600/1.511 (39%) → **1.079/1.513 (71%)**. Còn 434 mô tả chưa dịch (cờ `vi:0`) để ski3: EX/Basic/Sub của 123 em ngoài nhóm ưu tiên, 49 GearPublic, 16 kỹ năng vật triệu hồi.
- Kỹ năng vật triệu hồi theo **cấp EX** người triệu hồi: generator cắt Parameters còn 5 giá trị, `max:5`, cờ `lvlBy:"ex"` (Toramaru tối đa 377%, không phải 531%).
- Thêm EX2 khai tay trong `MANUAL_EX2` (SchaleDB JSON chỉ có dạng 1): Kokoro “Back to Surface!” (cost 2, 36,4→69,2%/15 giây, nguồn Wikiru) và Rana “1-byte Burst” (cost 5, 161→453%, nguồn SchaleDB/Fandom), kèm bản dịch tiếng Việt.
- DESIGN mục 21 cập nhật quy ước trên + bẫy định dạng thông số khi gắn UI.

## Kiểm chứng

- `python tools/gen_skills.py --check` đạt (gồm kiểm Toramaru 279→377%, EX2 Kokoro/Rana, triệu hồi `max:5`/`lvlBy:"ex"`, 152 icon đủ file).
- `node --check data/skills.js` đạt.
- Rà dịch bằng script: 477/477 mô tả khớp chỗ trống `<?n>` và thẻ thuật ngữ với gốc, nhãn đúng từ điển `skill-terms-vi.json`, không sót câu tiếng Anh trong phần đã dịch; đối chiếu mẫu ngẫu nhiên với mô tả gốc.

## Chỗ gốc mơ hồ, đã dịch sát gốc (rà lại ở ski3/gói gắn UI nếu cần)

- Tâm vòng tròn không nêu trong gốc ở nhiều kỹ năng (dịch trung tính “trong vòng tròn” hoặc “quanh điểm chỉ định” theo ngữ cảnh).
- EX biến thể theo mục tiêu được chọn (Mika (Swimsuit), Aris (Armed), Rabu): gốc không liệt kê từng biến thể, không tự bổ sung.
- Shimiko (Magical) Basic: gốc ghi giảm kháng sát thương chí mạng của đồng đội trong vòng tròn — nghe như đánh đổi, nên đối chiếu nguồn khác trước khi đăng.
- Thông số dạng mảnh câu tiếng Anh (`one/two`, `1 debuff`, Eimi (Swimsuit)…) và thẻ `<kb:1>` khoảng cách đẩy/kéo (Mine/Aoba): khâu hiển thị phải định dạng/dịch, xem DESIGN mục 21.
- EX đổi dạng của Toki, Kisaki (Swimsuit), Ibuki (Swimsuit)… chưa khai EX2, để gói sau rà.
