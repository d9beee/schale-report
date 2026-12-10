# Shiro & Kuro — toàn văn dữ liệu trên Schale Report

> Xuất từ dữ liệu đang chạy trên trang (repo schale-report, `js/app.js`) ngày 10/12/2026. Đây là toàn bộ nội dung mục Cơ Chế Boss của Shiro & Kuro: tổng quan, bảng chỉ số, hồ sơ, bộ chiêu (bản chi tiết + đơn giản), diễn biến trận và ghi chú vai trò.

## 1. Tổng quan

- **Giáp:** Giáp Special
- **Đạn boss dùng:** Piercing
- **Địa hình:** Đô thị · Trong nhà
- **Thời lượng trận:** 4:00
- **Độ khó (đánh giá của trang):** Hơi dễ
- **Thuộc:** Slumpia

## 2. Bảng chỉ số

| Độ khó | HP Phase 1 · Shiro | ATK Shiro | HP Phase 2 · Kuro | ATK Kuro |
|---|---|---|---|---|
| Normal | 280.000 | 600 | 320.000 | 600 |
| Hard | 550.000 | 950 | 600.000 | 950 |
| Very Hard | 675.000 | 1.400 | 735.000 | 1.400 |
| Hardcore | 1.200.000 | 1.600 | 1.330.000 | 1.600 |
| Extreme | 4.500.000 | 3.700 | 6.000.000 | 3.700 |

Chỉ số cố định: DEF 700 · Crit RES 100 · Crit DMG RES 5.000 — cố định từ Normal tới Extreme

## 3. Giới thiệu

2 phase nối tiếp: Phase 1 Shiro (đường phố) → Phase 2 Kuro (nhà thi đấu). Insane nổi tiếng ức chế hơn Torment vì bom rơi ngẫu nhiên; Torment cố định tọa độ bom. Lunatic chưa ra mắt.

## 4. Hồ sơ boss

**Nguồn gốc.** Công viên giải trí Slumpia đóng cửa vì khó khăn tài chính. Có tin đồn đến nửa đêm, búp bê và các trò chơi lại chạy và tấn công người.

**Sức mạnh.** Shiro là chuột trắng đứng trên quả bóng xiếc, ném bom in mặt hề; Kuro là quạ đen đội mũ chóp, cầm gậy phép. Thiết kế dựa theo Arona và Plana.

Nguồn hồ sơ: Blue Archive Wiki — https://bluearchive.fandom.com/wiki/Shiro_and_Kuro

## 5. Học sinh chìa khóa & vai trò

- **Aris (Armed)** — DPS Mystic chủ lực Đô thị, đi cùng Kei.
- **Kei** — Hào quang hỗ trợ tối ưu cho Aris (Armed).
- **Wakamo** — DPS Mystic chủ lực Trong nhà.
- **Yuuka (Track)** — Khiên dày chống đàn quạ + kéo đội vào vùng an toàn.
- **Hoshino (Armed)** — Đặt vật cản dội bóng; Torment cần ≥ 96.000 HP vật cản để bật kép.
- **Airi** — Làm chậm Kuro cho boss tự đâm xe; Lv1 cũng dùng được ở đội dọn cuối.
- **Shizuko** — Đặt vật cản bật bóng, canh đúng vòng cảnh báo.
- **Serina** — Kéo chủ lực mỏng vào vùng an toàn sau Slot 2 ở Phase 2.

## 6. Ghi chú đội hình

Vật cản trong roster của bạn: Hoshino (Armed), Kirino (Swimsuit). Né Kuro: Yuuka (Track), Eimi (Swimsuit). Dọn cuối trận Phase 2: Airi.

## 7. Bộ chiêu & cơ chế (11 thẻ, theo đúng thứ tự hiển thị trên trang)

### 1. Dokkaan! · ドッカァーン！！ (Shiro)

- **Mức độ:** Bắt buộc · **Loại:** EX Skill · **Icon:** `Icons/boss/Shiro/SKILLICON_SHIROKURO_EXSKILL01.webp`
- **Ảnh minh họa:** `Video/boss/ShiroKuro/p1-bombs.webp`, `Video/boss/ShiroKuro/p1-bombs-targeting.webp`

**Chi tiết:**

Shiro đặt **2–4 quả bom nổ chậm**: **400–700% ATK** (Insane **900–1.100%**). Số bom và sát thương tăng theo thanh ATG: bắt đầu **2 quả, ×1 sát thương**; sau 1 phút thành **3 quả, ×1,5**; sau 2 phút là **4 quả, ×2** — nhìn thanh ATG là biết (0–1 vạch: 2 quả; 1–2 vạch: 3 quả; 3 vạch: 4 quả). Rải bom nạp **+20% ATG** cho Shiro; **choáng Shiro là ATG reset về 0**, chu kỳ bom quay lại từ 2 quả ×1. Chu kỳ chiêu cố định: cứ **2 lần rải bom → 1 lần lăn bóng**. **Bom trắng** (Torment: **1.800–3.000% ATK**) đẩy lùi học sinh theo đường thẳng từ tâm vòng AoE; bom có thể **rơi chồng lên nhau** nên dính 2 quả cùng lúc là ăn trọn cả 2 lần sát thương + hất văng. Từ Insane trở xuống vị trí rơi **ngẫu nhiên** (ít nhất 1 quả nhắm vào học sinh), dính 2 quả chồng nhau gần như chắc chắn hạ DPS. **Cơ chế ẩn:** bom đã thả xuống sân **vẫn nổ bình thường dù Shiro bị choáng**. Đòn thường của Shiro cũng ném bom đơn vào mục tiêu ngẫu nhiên.

**Cách xử lý:**

Công cụ né bom chủ lực là **Yuuka (Track)**: EX của cô **kéo cả đội trong vùng chọn tới vị trí chỉ định kèm khiên** — vừa thoát điểm nổ vừa có khiên đỡ đòn, dùng được ở cả 2 phase (Phase 2 khiên còn chống đàn quạ). Thiếu Yuuka (Track) thì dùng EX tự dịch chuyển, hoặc **Serina** kéo từng người ra (phương án rẻ, cứu 1 mục tiêu — và hồi máu của cô bị cắt 80% ở boss này nên giá trị chính là cú kéo). Insane: chấp nhận RNG — ưu tiên đội tốc độ cao, né thay vì dựng vật cản. Torment: tọa độ bom **cố định**, học thuộc vị trí là né được hết. Xếp đội giãn vừa phải để tránh ăn AoE chồng nhau nhưng vẫn nằm trong vòng buff.

**Bản đơn giản:**

Đặt **2–4 bom nổ chậm 400–700% ATK** (Insane 900–1.100%), tăng theo ATG: **2 quả ×1 → 3 quả ×1,5 (sau 1 phút) → 4 quả ×2 (sau 2 phút)**. Chu kỳ **2 lần rải bom → 1 lần lăn bóng**. Bom đã thả vẫn nổ dù boss choáng; **choáng là ATG reset**, bom quay về 2 quả ×1.

**Cách xử lý (đơn giản):**

**Yuuka (Track)** kéo cả đội + khiên là cách né chính; không có thì Serina kéo từng người hoặc EX tự dịch chuyển. Torment học thuộc tọa độ bom là né sạch.

### 2. Roll and Roll! · 転がれ転がれー！ (Shiro)

- **Mức độ:** Bắt buộc · **Loại:** EX Skill · **Icon:** `Icons/boss/Shiro/SKILLICON_SHIROKURO_EXSKILL02.webp`
- **Ảnh minh họa:** `Video/boss/ShiroKuro/p1-roll-balls.webp`, `Video/boss/ShiroKuro/p1-roll-safe-edge.webp`, `Video/boss/ShiroKuro/p1-roll-safe-top.webp`

**Chi tiết:**

Shiro lăn bóng lớn gây **600% ATK** (Insane **1.500%**, Torment **5.000%**) theo đường thẳng: Extreme trở xuống lăn **1 làn**, Insane/Torment lăn **2 làn cùng lúc**. Bóng gây **300% ATK lên vật cản** (Torment chỉ **200%**); vật cản còn nguyên thì bóng **dội ngược về Shiro**, nạp mạnh thanh Groggy và từ Insane, Shiro **nhận thêm 50% sát thương trong 40 giây**. Mục tiêu đang bị giảm tốc trúng bóng nhận thêm **600.000** (Torment **1.000.000**) sát thương chuẩn. Đang gồng lăn bóng mà bị làm đầy Groggy thì chiêu bị **hủy**. Vẫn có 2 điểm an toàn ngay trong vùng cảnh báo: **mép ngoài cùng của bản đồ** (phần thừa ngoài làn) và **sát mép trên của làn** — bóng bắt đầu lăn từ giữa làn nên không chạm tới.

**Cách xử lý:**

Ở Torment, bật bóng là nguồn sát thương + Groggy chính — xem thẻ Vật cản & ngưỡng bật bóng. Ở Insane trở xuống, bài đánh nhanh thường **né bóng thay vì bật** để dành ô cho buff sát thương.

**Bản đơn giản:**

Bóng **600% / 1.500% / 5.000% ATK**, Insane+ lăn 2 làn. Gặp vật cản thì **dội ngược**: nạp Groggy, Shiro +50% sát thương nhận vào 40 giây. Có 2 điểm an toàn trong vùng cảnh báo: **mép ngoài bản đồ** và **sát mép trên làn**.

**Cách xử lý (đơn giản):**

Torment: dựng vật cản bật bóng. Insane trở xuống: né bóng, ưu tiên tốc độ.

### 3. Vật cản & ngưỡng bật bóng

- **Mức độ:** Bắt buộc · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Shiro.png (icon boss)`
- **Ảnh minh họa:** `Video/boss/ShiroKuro/p1-cover-groggy-gauge.webp`

**Chi tiết:**

Chỉ vật thể nhóm **Cover** mới bật được bóng — **xe tăng của Iroha không bật được**. Chênh lệch quyết định nằm ở sát thương bóng đánh vật cản: **Insane 300% ATK** (quá cao, không vật cản nào bật kép cả 2 bóng được) nhưng **Torment chỉ 200% ATK**. Bật kép cả 2 bóng ở Torment cần vật cản **≥ khoảng 96.000 HP**: Armed Hoshino Lv90 UE40 full đầu tư mới đạt **93.479 HP** vật cản, phải ghép thêm 1–2 Special đầu tư tốt truyền HP mới qua ngưỡng (khả thi từ UE30–UE40 tùy dàn Special).

**Cách xử lý:**

Đặt vật cản **lùi về sau một chút** so với điểm bóng rơi (đặt ngay điểm rơi bóng dễ đi xuyên qua không nảy), và làm mới vật cản trước đợt bóng kế nếu đã hư. Dùng **Shizuko/Shimiko**: chỉ đặt **sát trước mặt Shiro ngay khi vòng cảnh báo lăn bóng hiện lên** — đặt sớm là Striker tự chạy tới núp sau vật cản rồi chết chung, hoặc hút nhầm Bom Vàng. Shizuko cần tối thiểu **2★, Lv.40, EX1** (Extreme) mới bật nổi 1 quả bóng.

**Bản đơn giản:**

Chỉ vật cản nhóm Cover mới bật bóng (xe tăng Iroha thì không). Torment bật kép cần vật cản **≥ 96.000 HP**; Insane 300% ATK lên vật cản nên **không bật kép được**. Shizuko bật được bóng từ **2★, Lv.40, EX1** (Extreme).

**Cách xử lý (đơn giản):**

Đặt vật cản lùi sau điểm bóng rơi; Shizuko/Shimiko đặt sát mặt Shiro đúng lúc vòng cảnh báo hiện.

### 4. It’s a Rush! · 突進だぁ！！！ (Kuro)

- **Mức độ:** Bắt buộc · **Loại:** EX Skill · **Icon:** `Icons/boss/Shiro/SKILLICON_SHIROKURO_EXSKILL03.webp`
- **Ảnh minh họa:** `Video/boss/ShiroKuro/p2-charge-prop.webp`, `Video/boss/ShiroKuro/p2-charge-atg-patterns.webp`, `Video/boss/ShiroKuro/p2-charge-opening-patterns.webp`

**Chi tiết:**

Kuro gọi các **đoàn xe/trò chơi công viên** lao theo đường thẳng: **400–700% ATK** (Insane/Torment **500–850%**), tăng theo thanh ATG — **gấp đôi khi ATG đầy**. Mở trận Kuro luôn đi đúng **6 mẫu xe cố định theo thứ tự** (xem ảnh 3 — 6 ô đọc trái → phải, trên → dưới): **①** 2 bánh kem trước mặt Kuro, lao chéo xuống góc dưới-trái; **②** 2 bánh kem lệch hẳn sang phải, lao chéo xuống dưới-trái, đường lao thấp hơn mẫu ①; **③** 2 bánh kem ở phía nam, hai đường lao cắt nhau thành chữ X giữa sân; **④** 1 ngựa gỗ + 1 bánh kem phía nam, nhiều đường lao song song quét chéo từ góc trên-trái xuống; **⑤** 1 ngựa gỗ phía tây + 1 bánh kem góc dưới-trái, đường lao đan thành lưới quanh tâm sân; **⑥** 2 ngựa gỗ phía nam + 1 bánh kem phía tây, hai đường lao dọc từ phía bắc xuống cắt một dải ngang qua tâm. ATG đầy thì lặp vô hạn **3 mẫu** tới khi choáng đầy và ATG reset. Nhiều xe trúng cùng người thì sát thương + đẩy lùi **cộng dồn**. Quỹ đạo xe **hoàn toàn cố định, không ngẫu nhiên**. Hai tương tác ngược rất mạnh: (1) ép **Groggy đầy đúng lúc xe vừa được gọi mà chưa lao** thì **toàn bộ xe biến mất** — ngược hẳn bom của Shiro; (2) Kuro **tự va phải xe của mình** sẽ nạp mạnh Groggy, chịu **+50% sát thương nhận vào 40 giây** (Insane+), và nếu đang bị giảm tốc còn tự ăn thêm **600.000 / 1.000.000** sát thương chuẩn (xem thẻ Mẹo Airi).

**Cách xử lý:**

Học thuộc quỹ đạo cố định và xếp đội vào **vùng an toàn** (thẻ Vùng an toàn & xếp vị trí). Canh nhịp Groggy để **xóa đoàn xe nguy hiểm nhất** thay vì choáng bừa. Chặn xe bằng vật triệu hồi: **Peroro của Hifumi, xe đẩy của Shizuko, ụ súng của Utaha** — đỡ được đòn nhưng tốn ô DPS.

**Bản đơn giản:**

Xe lao theo **quỹ đạo cố định**, 500–850% ATK ở Insane+, **gấp đôi khi ATG đầy**. Mở trận 6 mẫu cố định; ATG đầy thì lặp 3 mẫu tới khi choáng. Ép choáng đúng lúc xe vừa gọi → **xe biến mất**. Kuro tự đâm xe: +Groggy, +50% sát thương nhận vào.

**Cách xử lý (đơn giản):**

Đứng vào vùng an toàn; giữ nhịp Groggy để xóa đợt xe khó nhất. Vật triệu hồi (Peroro Hifumi, xe Shizuko, ụ Utaha) chặn được xe.

### 5. Bom băng & phạt làm chậm

- **Mức độ:** Cẩn thận · **Loại:** Hiệu ứng · **Icon:** `Icons/boss/effects/Debuff_MoveSpeed.webp`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Từ **Insane**, Shiro thả thêm **bom băng**: **1.000–1.800% ATK**, **giảm 80% tốc độ di chuyển và 40% ATK trong 40 giây**. Mục tiêu đang bị giảm tốc mà trúng **bóng lăn hoặc đoàn xe** sẽ nhận thêm **600.000 sát thương chuẩn** (Torment: **1.000.000**) — gần như chết ngay. Tọa độ bom băng ngẫu nhiên ở Insane, **cố định ở Torment**.

**Cách xử lý:**

**Giải debuff làm chậm ngay lập tức** cho người bị dính, hoặc dùng EX dịch chuyển né khỏi đường bóng/xe cho tới khi hết 40 giây. Đừng để DPS chủ lực đứng yên trong làn bóng khi đang bị làm chậm.

**Bản đơn giản:**

Bom băng (Insane+): **−80% tốc chạy, −40% ATK, 40 giây**. Đang bị làm chậm mà trúng bóng/xe: thêm **600.000 / 1.000.000** sát thương chuẩn.

**Cách xử lý (đơn giản):**

**Giải làm chậm ngay**; chưa giải được thì né khỏi làn bóng và đoàn xe.

### 6. Bom vàng dính (Torment)

- **Mức độ:** Cẩn thận · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Shiro.png (icon boss)`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Chỉ có ở **Torment**: bom vàng gây **700% ATK**, **choáng 4 giây**, bán kính cực hẹp, không đẩy lùi. Bom **tự động gắn vào đơn vị hoặc vật thể đứng gần Shiro nhất** và **không né được bằng kỹ năng tự dịch chuyển** (kể cả EX của Izuna).

**Cách xử lý:**

Dụ bom bằng vật đặt gần Shiro hơn toàn bộ Striker: **ụ súng của Utaha**, **Peroro của Hifumi**, hoặc vật cản Shimiko/Shizuko đặt làm mồi — choáng trúng vật triệu hồi thì đội không mất người.

**Bản đơn giản:**

Torment: bom vàng **700% ATK + choáng 4 giây**, tự dính vào đơn vị **gần Shiro nhất**, không né bằng dịch chuyển được.

**Cách xử lý (đơn giản):**

Đặt ụ súng Utaha hoặc Peroro của Hifumi gần Shiro hơn Striker để **hút bom**.

### 7. Lethargy & đàn quạ (Kuro)

- **Mức độ:** Cẩn thận · **Loại:** EX Skill · **Icon:** `Icons/boss/Shiro/SKILLICON_SHIROKURO_EXSKILL04.webp`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

**Lethargy:** gây 100% ATK và **giảm 80% tốc chạy trong 40 giây** lên 1 mục tiêu; **Torment đánh 2 mục tiêu cùng lúc**, thứ tự dính đòn phụ thuộc khoảng cách đứng gần boss (dịch chuyển đội hình liên tục có thể làm đảo thứ tự). Nhưng sát thương giết người chính ở Phase 2 lại là **đòn thường đàn quạ** từ trượng Kuro nhắm mục tiêu ngẫu nhiên: ATK của Kuro nhảy từ 3.500 (Extreme) lên **13.000 (Insane)** và **18.000 (Torment)**, quạ **xuyên cả vùng an toàn** — Kuroko có thể gục chỉ sau khoảng 5 phát đánh thường.

**Cách xử lý:**

Trụ bằng **khiên** (khiên của Yuuka (Track) rất dày, chống quạ tốt) và né chiêu diện rộng, đừng trông cậy vào hồi máu (bị giảm 80% — xem thẻ Horror of Slumpia). Chủ lực mỏng như Kuroko cần **Ako hồi máu đúng nhịp** và né sạch sát thương xe (0 hit) mới sống nổi qua đàn quạ.

**Bản đơn giản:**

**Lethargy:** −80% tốc chạy 40 giây, Torment đánh **2 mục tiêu**. Đàn quạ đánh thường ATK **13.000 / 18.000**, xuyên vùng an toàn.

**Cách xử lý (đơn giản):**

Trụ bằng **khiên và né**; chủ lực mỏng cần Ako hồi đúng nhịp.

### 8. Horror of Slumpia & thông số nền

- **Mức độ:** Cẩn thận · **Loại:** Passive · **Icon:** `Icons/boss/Shiro/SKILLICON_SHIROKURO_PASSIVESKILL01.webp`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

**Horror of Slumpia** (nội tại, Insane+): giảm **80% lượng hồi máu (REC)** của toàn đội, **không giải được** — healer thuần gần như mất tác dụng. **Thông số nền:** DEF chỉ **700**, Accuracy 1.300, Evasion 100, Crit RES 100; nhưng Insane+ có **Crit DMG RES 8.000** nên rào cản sát thương nằm ở chí mạng, không phải giáp. HP tách pha: Insane **10.000.000 + 10.000.000**, Torment **35.000.000 + 45.000.000**. **Lunatic chưa ra mắt** — chưa có bảng số liệu chính thức tính đến 12/2026.

**Cách xử lý:**

Ưu tiên **buff Crit/Crit DMG và Guaranteed Crit** (Mika là ví dụ điển hình) hơn giảm DEF; trụ bằng khiên + né thay vì hồi máu. Theo giáp × địa hình: Special — **Armed Aris + Kei** (Đô thị, 1 đội Torment), Wakamo + Kuroko (Trong nhà); Light — S.Iroha / Dress Hina; Heavy — U.Neru / Mika; Elastic — S.Mika / Nozomi + Hikari. Khung Special đội 1: **Kisaki + Rio**; buff Crit ưu tiên S.Nagisa, Dress Aru, S.Ibuki trước Ako.

**Bản đơn giản:**

Nội tại Insane+: **hồi máu −80%, không giải được**. DEF chỉ 700 nhưng **Crit DMG RES 8.000** — ưu tiên Crit hơn giảm DEF. **Lunatic chưa ra mắt**.

**Cách xử lý (đơn giản):**

Special: Armed Aris + Kei / Wakamo + Kuroko; khung hỗ trợ **Kisaki + Rio**. Trụ bằng khiên, đừng dựa vào healer.

### 9. Dòng thời gian Phase 1

- **Mức độ:** Mẹo · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Shiro.png (icon boss)`
- **Ảnh minh họa:** `Video/boss/ShiroKuro/p1-timeline-first-bombs.webp`

**Chi tiết:**

Shiro bắt đầu ở **làn giữa**, mỗi phút đổi sang làn kế tiếp (giữa → trái → phải); **choáng Shiro lúc nào là đổi làn ngay lúc đó**, các mốc giờ dưới đây sẽ lệch. Mốc giờ theo đồng hồ đếm ngược 4:00 — làn giữa: **3:40** rải 2 bom đầu (nhẹ, ít nguy hiểm), **3:23** rải tiếp 2 bom, **3:06 lăn bóng lần 1** (thả vật cản trong khoảng 3:10 → 3:06). Làn trái: **2:35** rải 3 bom ×1,5 (dễ phủ kín cả đội nếu đứng tụm), **2:15** rải tiếp 3 bom, **1:59 lăn bóng lần 2** (thả vật cản sau 2:05). Làn phải: **1:30** rải 4 bom ×2, **1:12** rải tiếp 4 bom, **0:55 lăn bóng lần 3** (thả vật cản sau 1:00). Phút cuối (1:00 → 0:00): đội đúng cấp thường đã choáng Shiro trong phút trước nên chu kỳ bom quay về đầu — dồn hết DPS; chưa choáng thì ưu tiên sống sót, bào máu cho đội sau.

**Cách xử lý:**

Chuẩn bị sẵn ít nhất 1 chiêu dời đội ngay từ đầu trận. Chưa mang vật cản thì từ mốc 3:23 phải bắt đầu dời học sinh khỏi làn giữa; mang vật cản thì canh đúng khoảng thả (sau 3:10 / 2:05 / 1:00) để bóng dội ngược thay vì đè chết đội.

**Bản đơn giản:**

Shiro đổi làn mỗi phút (giữa → trái → phải); choáng là đổi làn ngay. Bom **3:40, 3:23** → bóng **3:06**; bom **2:35, 2:15** → bóng **1:59**; bom **1:30, 1:12** → bóng **0:55**.

**Cách xử lý (đơn giản):**

Thả vật cản ngay trước mỗi lần lăn bóng (sau 3:10 / 2:05 / 1:00); không có vật cản thì dời đội khỏi làn từ mốc 3:23.

### 10. Mẹo Airi · Kuro tự hủy

- **Mức độ:** Mẹo · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Shiro.png (icon boss)`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Hiệu ứng phạt làm chậm áp dụng cho **chính Kuro**: khi Kuro đang dính làm chậm mà tự va phải đoàn xe, boss tự nhận thêm **600.000 (Insane) / 1.000.000 (Torment)** sát thương chuẩn mỗi lần, cộng thêm Groggy và debuff +50% sát thương nhận vào. **Airi bản gốc ngay cả ở Lv1** cũng làm chậm được — một đội dọn cuối trận gồm Airi + 1 tank hoặc phần dư đội hình tự gây **4–6 triệu sát thương**, có trường hợp gánh tới ~10 triệu HP còn lại.

**Cách xử lý:**

Giữ Airi cho **đội dứt điểm cuối** khi Kuro còn dưới ~4–6 triệu máu. Canh EX của Airi **ngay trước khi xe lao trúng Kuro**; đừng tiêu Airi ở các đội trước.

**Bản đơn giản:**

Kuro bị làm chậm mà tự đâm xe: tự ăn **600.000 / 1.000.000** sát thương chuẩn mỗi lần. **Airi Lv1** cũng kích được, dọn 4–6 triệu máu cuối.

**Cách xử lý (đơn giản):**

Để dành Airi cho đội cuối; canh EX ngay trước lúc xe đâm trúng Kuro.

### 11. Vùng an toàn & xếp vị trí

- **Mức độ:** Mẹo · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Shiro.png (icon boss)`
- **Ảnh minh họa:** `Video/boss/ShiroKuro/p2-safe-spot-top-right.webp`, `Video/boss/ShiroKuro/p2-arisu-corner.webp`

**Chi tiết:**

**Slot 1 và Slot 4** là vùng an toàn tự nhiên: xếp học sinh tầm bắn **650/750** vào hai slot này sẽ tránh được bom ở Phase 1 và đứng vào điểm mù của đoàn xe ở Phase 2 — đơn vị tầm 650+ ở Slot 4 gần như **không cần di chuyển suốt Phase 2** (Aris bản gốc luôn xếp Slot 4). Điểm mù kinh điển thứ hai nằm **ngay sau Slot 2** (tâm hình ngôi sao trên sàn): miễn nhiễm toàn bộ đoàn xe của Kuro. Phase 2 còn một điểm an toàn nữa ở **góc trên-phải bản đồ**: kéo cả đội lên đó (bằng EX dời đội như nồi cà ri của Fuuka) là né được gần như mọi tổ hợp xe; Asuna và Izuna tự lên đó được một mình. Aris ở Slot 4 phải dùng EX ít nhất 1 lần để lùi hẳn vào góc mới hoàn toàn an toàn. AI của game có cơ chế **dây thun**: học sinh bị kéo đi sẽ tự chạy về đúng tầm bắn mặc định và tự tản ra nếu đứng quá khít.

**Cách xử lý:**

Canh kích hoạt Yuuka (Track), S.Shizuko hoặc Mimori sao cho học sinh **vừa gom vào ô an toàn — hoặc còn đang trên đường chạy** — đúng khoảnh khắc bom nổ/xe qua (kỹ thuật đón điểm nổ). **Michiru** chỉ cần EX 1 lần là thoát vùng sát thương tới hết trận; **Izuna** cần tọa độ chính xác từng pixel. **Asuna** cũng tự dịch chuyển rẻ, vừa né bom vừa giữ DPS — EX của Asuna và Izuna còn “đẩy” được DPS bất động ra khỏi vùng bom. S.Nonomi hay bước lên khi nạp đạn quanh mốc 2:40–2:50 — canh EX của chính cô để ngắt bước đi vào vùng bom. Lưu ý: giáo án Shizuko/Shimiko **không tương thích** với S.Mimori (buff tốc đánh làm lệch nhịp di chuyển). **Đội mồi Groggy:** đội phụ bật bóng nạp Groggy 75–90% ở Phase 1 rồi rút lui (đừng choáng sớm) để đội chính vào choáng ngay. Thanh Groggy **giữ nguyên khi đổi đội**; có thể nhét thêm 1 DPS không phải Mystic (vd Iori) để bào máu mà không nạp đầy thanh choáng quá sớm. GA: qua một màu ở độ khó cao nhất, rồi vào lại độ khó thấp của màu đó và **rút lui để bảo lưu điểm**.

**Bản đơn giản:**

Tầm **650/750 → Slot 1 và Slot 4**; điểm mù sau Slot 2 miễn nhiễm đoàn xe. Phase 2: **góc trên-phải** né gần hết xe; Aris ở Slot 4 dùng EX 1 lần để lùi hẳn vào góc. Đội phụ **bơm Groggy 75–90%** rồi rút cho đội chính.

**Cách xử lý (đơn giản):**

Canh EX kéo đội để học sinh **đang chạy qua ô an toàn đúng lúc** bom nổ/xe qua; Asuna/Izuna tự dịch chuyển rẻ, còn đẩy được DPS bất động khỏi vùng bom. Shizuko/Shimiko kỵ đi cùng S.Mimori.

## 8. Diễn biến trận

1. Phase 1 Shiro: chu kỳ 2 lần rải bom → 1 lần lăn bóng. Bom đã thả vẫn nổ dù Shiro choáng; bóng gặp vật cản sẽ dội ngược, Shiro +50% sát thương nhận vào 40 giây.
2. Insane ức chế hơn Torment: bom trắng/xanh rơi ngẫu nhiên ở Insane, Torment cố định tọa độ. Bóng đánh vật cản 300% ATK ở Insane (không bật kép được), 200% ở Torment — bật kép cần vật cản ≥ 96.000 HP.
3. Bị làm chậm mà trúng bóng/xe là ăn thêm 600.000 (Torment 1.000.000) sát thương chuẩn: giải làm chậm ngay. Bom vàng (Torment) tự dính vào đơn vị gần Shiro nhất — dụ bằng ụ súng Utaha hoặc Peroro của Hifumi.
4. Phase 2 Kuro: đoàn xe quỹ đạo cố định; ép Groggy đầy đúng lúc xe vừa gọi sẽ xóa sạch xe. Đòn thường đàn quạ ATK 13.000/18.000 xuyên cả vùng an toàn, hồi máu lại bị giảm 80% — trụ bằng khiên.
5. Mẹo Airi: làm chậm Kuro ngay trước khi xe lao tới để boss tự đâm, mỗi lần tự ăn 600.000–1.000.000 sát thương chuẩn — đội dọn cuối trận chỉ cần Airi Lv1.
6. Xếp tầm bắn 650/750 vào Slot 1 và Slot 4; điểm mù sau Slot 2 miễn nhiễm đoàn xe. Đội mồi Groggy Phase 1 nạp 75–90% rồi rút để đội chính vào choáng ngay. GA: qua màu ở độ khó cao nhất rồi vào lại độ khó thấp và rút lui để bảo lưu điểm.
7. Dòng thời gian Phase 1: bom 3:40, 3:23 → bóng 3:06; bom 2:35, 2:15 → bóng 1:59; bom 1:30, 1:12 → bóng 0:55 (xem thẻ Dòng thời gian Phase 1). Choáng Shiro lúc nào là đổi làn ngay lúc đó.
8. Bài đánh nhanh: giết Shiro trước khi bom lên 4 quả ×2 để còn thời gian bào Kuro — Koharu hồi cả đội mà không cần tank; đổi lại dính RNG bom xấu là mất lượt.

## 9. Ảnh minh họa đang có trong repo (`Video/boss/ShiroKuro/`)

- `Video/boss/ShiroKuro/p1-bombs-targeting.webp`
- `Video/boss/ShiroKuro/p1-bombs.webp`
- `Video/boss/ShiroKuro/p1-cover-groggy-gauge.webp`
- `Video/boss/ShiroKuro/p1-roll-balls.webp`
- `Video/boss/ShiroKuro/p1-roll-safe-edge.webp`
- `Video/boss/ShiroKuro/p1-roll-safe-top.webp`
- `Video/boss/ShiroKuro/p1-timeline-first-bombs.webp`
- `Video/boss/ShiroKuro/p2-arisu-corner.webp`
- `Video/boss/ShiroKuro/p2-charge-atg-patterns.webp`
- `Video/boss/ShiroKuro/p2-charge-opening-patterns.webp`
- `Video/boss/ShiroKuro/p2-charge-prop.webp`
- `Video/boss/ShiroKuro/p2-safe-spot-top-right.webp`

## 10. Nguồn tham khảo & lưu ý

- Nội dung từ cẩm nang Sensei cung cấp + file bổ sung xu hướng dùng học sinh (YuzuTrends), đối chiếu bổ sung guide của Causew — gồm bảng Stats 2 phase, thang bom theo ATG, thẻ Dòng thời gian Phase 1 và 6 mẫu xe mở trận của Kuro (ảnh gốc Twitter đính trong thẻ It's a Rush!).
- **Lunatic của Shiro & Kuro chưa ra mắt** tính đến 12/2026 — trang không ghi số liệu Lunatic cho boss này.
- Strat#4 (S.Mashiro stall) không đưa lên trang theo quyết định của Sensei ngày 10/12/2026 (bản thân Causew cũng không khuyến nghị).
- Ảnh chiêu: 14 ảnh đã chèn (thư mục `Video/boss/ShiroKuro/`); còn thiếu ảnh 01 (banner), 09 (bảng đội mẫu), 12 + 21 (meme) — đều không phải ảnh chiêu.
