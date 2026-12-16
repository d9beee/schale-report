# ban4 — viết lại toàn bộ đánh giá Banner Global + Shimiko S/cân nhắc + arrow4

Nền: `c75ded8`. **Gói cộng dồn duy nhất cần chép** — gộp shimiko2 và arrow4 (chưa gói nào push), đừng chép riêng hai gói đó.

## Chép đè 4 file (không có file mới trong repo)

| File trong gói | Chép vào |
|---|---|
| `js/app.js` | `js/app.js` |
| `css/ui.css` | `css/ui.css` |
| `index.html` | `index.html` |
| `_TEAM_NOTES.md` | `_TEAM_NOTES.md` (nguyên file, chép đè) |

Thư mục `anh-nghiem-thu/` chỉ để xem, không chép vào repo.

## 1. Viết lại đánh giá Banner Global

Sensei: một số câu ngắn quá đọc chưa hiểu. Rà 41 câu trong `BAN`: 29 câu dưới 100 ký tự (ngắn nhất Seia (Swimsuit) 23 ký tự). Viết lại **36 câu** theo một khuôn:

1. Kit làm gì, nói bằng lời thường, kèm cost/hệ số có nguồn.
2. Đất dụng boss/nội dung nào, kèm % đội top JP từ `data/usage.js` (15/12/2026).
3. Vì sao verdict đó.
4. Cần UE mấy, limited/thường trực, ưu tiên trong cửa sổ.

**Tier/verdict/limited giữ nguyên toàn bộ.** 5 câu đã dài sẵn (Kisaki, Shiroko (Swimsuit), Reijo, Urara, Shimiko) giữ nguyên. Sau sửa câu ngắn nhất 381 ký tự. Nguồn: WHY/Game8 trong repo, usage.js, AppMedia/Kamigame/Wikiru cho kit thiếu; số không kiểm chứng được thì không ghi.

Hai điểm đáng chú ý:

- Kamigame chấm Tsukuyo 9,0/10 (tank Kaiten/Hovercraft), trái tier A Game8 và % dùng raid gần 0 — câu mới nêu cả hai phía, verdict giữ bỏ qua.
- Ibuki (Swimsuit): câu cũ "Không cần UE" sửa mềm thành không bắt buộc UE cao, UE2 kéo dài buff là đẹp.

Ví dụ trước/sau — Rio: "Chép EX của đồng đội, có mặt gần như mọi raid." → "Buffer slot Special độc nhất: EX 2 cost chép thẻ EX của 1 Striker đồng đội thành thẻ dùng thêm một lần, thẻ chép rẻ hơn bản gốc 1 cost, kèm tăng 51,4% ATK cho người đó trong 20 giây… Raid JP gần như trận nào cũng có: Hod 98,5%, Binah giáp Heavy 95,8%… Hàng Fest, nên quay vì không ai thay được cơ chế chép EX; UE2 là đẹp, UE1 dùng tạm vẫn ổn."

## 2. Shimiko (Magical): tier S, Cân nhắc

Research 17/12, Sensei chốt: Game8 JP tier S; Kamigame 8,5/10 hạng A tạm thời; AppMedia B, khuyên quay 2/5 nếu không nâng UE3–UE4, nhưng xếp vào đội Kaiten giáp Light Torment phase 1 cùng Yakumo; Wikiru DPS diện rộng hàng đầu Kaiten phase 1. YuzuTrends chưa có % sử dụng (Kaiten JP mở 16/12) nên không ghi số %. Thường trực, ưu tiên Pyroxene cho Suzumi/Reisa (Magical) limited trước.

## 3. arrow4 (đã duyệt đẹp)

Nút mũi tên mở rộng cách icon Góp ý 4px, vòng tròn 20px, vùng bấm vẫn 44px.

Khóa cache: `js/app.js?d=20261217-ban4` đuôi `-ban4`; `css/ui.css?d=20261216-arrow4`.

## Nghiệm thu

- Playwright Android 412×915: Banner Global cửa sổ 23-03 hiện câu mới của Suzumi/Reisa/Shimiko/Ui, Shimiko "Cân nhắc · Tier S", không lỗi console (ảnh `banner-23-03-android412.png`, đã mở xem).
- Kiểm tra bằng script: đủ 41 câu, câu ngắn nhất 381 ký tự, `node --check js/app.js` đạt.
- arrow4 đã nghiệm thu riêng PC/Android 412/WebKit 430, đóng/mở, sáng/tối.

Chưa kiểm: iPhone thật của Sensei.
