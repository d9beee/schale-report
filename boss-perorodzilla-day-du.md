# Perorodzilla — toàn văn dữ liệu trên Schale Report

> Xuất từ dữ liệu đang chạy trên trang (repo schale-report, `js/app.js`) ngày 10/12/2026. Đây là toàn bộ nội dung mục Cơ Chế Boss của Perorodzilla: tổng quan, bảng chỉ số, hồ sơ, bộ chiêu (bản chi tiết + đơn giản), diễn biến trận và ghi chú vai trò.

## 1. Tổng quan

- **Giáp:** Giáp Special
- **Đạn boss dùng:** Mystic
- **Địa hình:** Ngoài trời · Trong nhà
- **Thời lượng trận:** 4:00
- **Độ khó (đánh giá của trang):** Hơi khó
- **Thuộc:** Library of Lore

## 2. Bảng chỉ số

| Độ khó | HP | ATK |
|---|---|---|
| Normal | 380.000 | 400 |
| Hard | 1.100.000 | 650 |
| Very Hard | 1.600.000 | 900 |
| Hardcore | 2.500.000 | 1.400 |
| Extreme | 8.000.000 | 6.000 |

Chỉ số cố định: DEF 4.000 · Crit RES 100 · Crit DMG RES 5.000 — cố định từ Normal tới Extreme

## 3. Giới thiệu

Không chia phase: vòng lặp cố định Gọi Peroro → Laser → Aqua Ball → Hút Peroro (2 đợt) → Tia nhiệt. Đổi đội: vòng lặp và ATG reset, Groggy đã tích giữ nguyên.

## 4. Hồ sơ boss

**Nguồn gốc.** Vật thể khổng lồ xuất hiện ở vùng biển gần D.U., mang hình thú bông Momo Friends từng chìm xuống biển.

**Sức mạnh.** Nhại Godzilla: tia Hyper Spiral Heat Vision mô phỏng Atomic Heat Beam, nhạc nền tên "Oxygen Destroyer" theo vũ khí từng hạ Godzilla.

Nguồn hồ sơ: Blue Archive Wiki — https://bluearchive.fandom.com/wiki/Perorodzilla

## 5. Học sinh chìa khóa & vai trò

- **Makoto (Swimsuit)** — DPS Mystic chính khi đánh trong nhà.
- **Hoshino (Armed)** — DPS Mystic chính khi đánh ngoài trời.
- **Kanoe** — Tự giải debuff bằng EX.
- **Natsu** — Giải debuff laser.
- **Mari** — Khiên + giải 1 debuff cho Tank.
- **Reisa** — Tank tự giải debuff bằng EX.
- **Hifumi** — Peroro triệu hồi làm mồi hứng laser.

## 6. Bộ chiêu & cơ chế (9 thẻ, theo đúng thứ tự hiển thị trên trang)

### 1. Incandescent Eye Laser · 白熱眼光

- **Mức độ:** Bắt buộc · **Loại:** EX Skill · **Icon:** `Icons/boss/Perorodzilla/SKILLICON_PEROROZILLA_EXSKILL01.webp`
- **Ảnh minh họa:** `Video/boss/Perorodzilla/skill1-eye-laser.webp`

**Chi tiết:**

Laser bắn vào **người gần nhất** ngay sau khi Peroro mới xuất hiện (tối đa ~3 lần/trận): **DoT 90% ATK trong 10 giây + giảm 9.999 DEF trong 60 giây**. **Insane+:** hết 10 giây mà debuff chưa được giải, boss quét thêm **hình nón 250% ATK** phía sau mục tiêu. **Torment:** mục tiêu đầu chịu **100% ATK DoT**, tia lan sang **2 người gần nhất** (20% / 10% ATK DoT, không dính trừ DEF) và đòn quét kèm **−50% ATK trong 40 giây**. **Lunatic:** laser đánh **toàn bộ học sinh và vật triệu hồi** (40% ATK DoT; mục tiêu chính vẫn 100% + trừ 9.999 DEF). **Cơ chế ẩn:** mục tiêu chính gục hoặc biến mất trước khi hết 10 giây thì debuff mất theo, boss **không quét** nữa.

**Cách xử lý:**

**Giải debuff là bắt buộc**, 3 lớp: Tank tự giải bằng EX — **Kanoe, Natsu, Reisa**; Tank thường (Yuuka, Hoshino, Mine, Eimi, Marina) phải đi cùng người giải hộ — **Mari** (giải 1 debuff + khiên), **Chinatsu** (EX từ Lv3), **Rumi** (EX Lv5). Hoặc dùng **vật triệu hồi làm mồi**: Peroro của **Hifumi**, vật triệu hồi của Akari, Kikyou hứng laser rồi biến mất là triệt tiêu cả trừ DEF lẫn đòn quét. Torment: đẩy hỗ trợ giáp Special (Kayoko (New Year)) ra **xa nhất hàng sau** để né lan sét — Lunatic thì không né được. Laser luôn bắn theo **mốc cố định** sau khi Peroro xuất hiện — đặt mồi triệu hồi **trước** mốc đó là hứng trọn đòn.

**Bản đơn giản:**

Laser vào người gần nhất: **DoT + giảm 9.999 DEF 60 giây**. Insane+ chưa giải kịp → **quét nón 250%**. Torment lan 3 người, Lunatic đánh toàn sân.

**Cách xử lý (đơn giản):**

**Bắt buộc giải debuff:** Kanoe, Natsu, Reisa (tự giải) hoặc Mari, Chinatsu, Rumi giải hộ; Peroro của Hifumi làm mồi cũng triệt được đòn quét. Laser bắn theo mốc cố định, đặt mồi trước là kịp.

### 2. Summon & Absorb Perorominions · ペロロミニオン

- **Mức độ:** Bắt buộc · **Loại:** EX Skill · **Icon:** `Icons/boss/Perorodzilla/SKILLICON_PEROROZILLA_EXSKILL03.webp`
- **Ảnh minh họa:** `Video/boss/Perorodzilla/strat1-pos1-arisu-wave1.webp`, `Video/boss/Perorodzilla/strat1-next-set-angle.webp`

**Chi tiết:**

Mỗi vòng lặp có **2 đợt gọi Peroro**: Extreme trở xuống **7 con** (4 + 3), Insane **10 con**, Torment/Lunatic **12 con**. Big Peroro có **DEF bằng boss** (4.000; Insane+ 6.000–7.000) và kháng Crit DMG 50–80%. Sau Aqua Ball mỗi đợt, boss **hút toàn bộ Peroro** trên sân: **+50% ATG** mỗi đợt, và mỗi con **đã gục** cộng **1/7 (Extreme trở xuống) · 1/10 (Insane) · 1/12 (Torment+)** thanh Groggy. Vòng lặp cố định theo đồng hồ: Gọi Peroro → Laser → Aqua Ball → Hút (Đợt 1) → Gọi Peroro → Laser → Aqua Ball → Hút (Đợt 2) → Tia nhiệt → lặp lại.

**Cách xử lý:**

**Bơm Groggy rồi rút lui:** đội phụ đánh hết Đợt 1 và đầu Đợt 2 để đẩy Groggy lên 50%–gần đầy cho đội chủ lực vào ăn 2 lần choáng. **Sống còn:** phải chờ boss **hút xong** mới được Forfeit — rút trước khi hút là **mất Groggy của đợt đó**. Đổi đội thì vòng lặp reset về Đợt 1, ATG về 0%, **Groggy đã tích giữ nguyên**.

**Bản đơn giản:**

2 đợt gọi Peroro mỗi vòng: **7 / 10 / 12 con** theo độ khó. Hút Peroro: **+50% ATG**/đợt; mỗi con đã gục nạp **1/7 · 1/10 · 1/12** thanh choáng.

**Cách xử lý (đơn giản):**

Đội phụ **bơm Groggy trước** cho đội chính. Chỉ Forfeit **sau khi boss hút xong**, rút sớm là mất Groggy.

### 3. Truyền sát thương & Minion bất tử

- **Mức độ:** Bắt buộc · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Perorodzilla.png (icon boss)`
- **Ảnh minh họa:** `Video/boss/Perorodzilla/skill2-reflect-damage.webp`, `Video/boss/Perorodzilla/strat1-bkarin-narrow-cone.webp`, `Video/boss/Perorodzilla/strat1-max-hits.webp`, `Video/boss/Perorodzilla/strat1-bad-angle.webp`

**Chi tiết:**

Toàn bộ Big Peroro và Small Peroro đều **bất tử, miễn nhiễm khống chế** và **truyền 100% sát thương nhận vào sang boss** — đánh Peroro là đánh boss. Dưới 50% HP, Big Peroro **gục** nhưng không biến mất: về 0% HP vẫn truyền tiếp sát thương nếu trúng EX diện rộng hoặc đòn đa nhịp. **Concentrated Attack ẩn:** con nào gục, đòn thường của học sinh **tự chuyển sang con chưa gục**; muốn dồn vào con đã gục phải chủ động gắn Concentrated Attack lên nó. Quét sạch sân thì tuyến đầu **tự lao lên áp sát boss**, dễ lệch tầm DPS tầm xa và chiêu hình nón. Boss nhổ bóng gọi Peroro và Peroro di chuyển ngang đều **đẩy lùi** học sinh đứng gần (không gây sát thương). **Thông số boss:** DEF 4.000 (Extreme trở xuống) → 6.000–7.000 (Insane+), kháng Crit DMG 50% → 80%; HP Torment **44.000.000**, Lunatic **176.000.000**.

**Cách xử lý:**

Mang **AoE kèm giảm DEF hoặc xuyên DEF** để tận dụng truyền sát thương: Kasumi, Kikyou giảm DEF diện rộng; Hoshino (Armed) xuyên 85% DEF. Đừng phí khống chế lên Peroro. Canh vị trí DPS hình nón (Hanako (Swimsuit), Karin (Bunny)) vì đội hình bị đẩy lùi và tự lao lên làm lệch góc bắn. **Khóa vị trí:** chủ động hạ Peroro ở đúng vị trí mong muốn — con đã gục nằm yên tại chỗ, các đợt sau canh góc bắn ổn định hơn hẳn.

**Bản đơn giản:**

Peroro **bất tử, truyền 100% sát thương sang boss** — kể cả khi đã gục. Đòn thường tự tránh con đã gục; boss DEF **6.000–7.000**, kháng Crit DMG **80%** ở Insane+.

**Cách xử lý (đơn giản):**

Đánh Peroro = đánh boss: dùng **AoE + giảm/xuyên DEF** (Kasumi, Kikyou, Hoshino (Armed)). Hạ Peroro ở vị trí đẹp để khóa góc cho DPS nón hẹp.

### 4. Groggy & Small Peroro · Trạng thái choáng

- **Mức độ:** Bắt buộc · **Loại:** EX Skill · **Icon:** `Icons/boss/Perorodzilla/SKILLICON_PEROROZILLA_EXSKILL04.webp`
- **Ảnh minh họa:** `Video/boss/Perorodzilla/skill3-stunned-mini-peros.webp`, `Video/boss/Perorodzilla/strat2-frame-perfect-hitbox.webp`

**Chi tiết:**

Groggy đầy 100%: boss **choáng 20 giây** và gọi **5 Small Peroro** đứng cụm dày trước mặt, **DEF chỉ 2.000** và vẫn truyền 100% sát thương lên boss — đây là **cửa sổ dồn sát thương lớn nhất trận**. **Lunatic:** khi vào choáng, boss **đẩy lùi toàn bộ học sinh về vị trí đội hình chuẩn**, giúp các chiêu hình nón quét trọn cả 5 Small Peroro. **Khung chuyển giao:** ngay khoảnh khắc Groggy đầy, Big Peroro đã gục và 5 Small Peroro vừa xuất hiện **cùng tồn tại trong tích tắc** — AoE tung đúng khoảnh khắc này trúng cả hai lớp (Arisu tối đa **7 hit**).

**Cách xử lý:**

Trong 20 giây choáng, **tung ít nhất 2 EX diện rộng** vào cụm Small Peroro. Chuẩn bị sẵn Cost và buff giảm DEF trước khi Groggy đầy; kết hợp đội phụ bơm Groggy (thẻ Triệu hồi & Hút Peroro) để đội chủ lực ăn **2 lần choáng trong 1 lượt**.

**Bản đơn giản:**

Choáng đầy: boss **choáng 20 giây** + gọi **5 Small Peroro DEF 2.000** truyền 100% sát thương — cửa sổ dồn damage chính. Đúng khoảnh khắc choáng, AoE còn trúng thêm cả Big Peroro đã gục.

**Cách xử lý (đơn giản):**

Giữ Cost để **tung ít nhất 2 EX AoE** trong lúc choáng.

### 5. Shiny Perorominion · Peroro phát sáng

- **Mức độ:** Cẩn thận · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Perorodzilla.png (icon boss)`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Từ **Insane** trở lên, mỗi đợt gọi Peroro có **Shiny Big Peroro** phát sáng, liên tục **di chuyển ngang** qua lại giữa các hàng. Khi bị đánh gục (dưới 50% HP), nó **phát nổ hình tròn** gây **sát thương chuẩn bỏ qua giáp** lên các Peroro xung quanh: **200.000** (Insane) · **250.000** (Torment) · **350.000** (Lunatic). Mỗi con trúng nổ lại **truyền 100% lượng nổ đó lên boss** — nổ trúng càng nhiều con, boss mất máu càng nhiều.

**Cách xử lý:**

**Săn Shiny (Shiny Hunting):** dồn sát thương hạ Shiny **đúng lúc nó lướt vào tâm cụm Peroro** để vụ nổ lan tối đa — bào khoảng **10 triệu HP** mỗi lần, kể cả bằng đội phụ lệch hệ hoặc DPS đơn mục tiêu. Canh khung hình rất quan trọng: với Hoshino (Armed) ở Đợt 2, mốc chuẩn là **39,6 giây**; nếu đòn đơn mục tiêu trước đó chí mạng quá nhiều làm Shiny gục sớm thì phải đánh lại.

**Bản đơn giản:**

Shiny (Insane+) đi ngang liên tục; bị hạ là **nổ sát thương chuẩn 200.000–350.000** lên Peroro xung quanh, và phần nổ đó **truyền hết lên boss**.

**Cách xử lý (đơn giản):**

**Hạ Shiny ngay khi nó vào giữa cụm Peroro** để nổ lan nhiều con nhất.

### 6. Aqua Ball · 泡沫

- **Mức độ:** Cẩn thận · **Loại:** EX Skill · **Icon:** `Icons/boss/Perorodzilla/SKILLICON_PEROROZILLA_EXSKILL02.webp`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Boss bắn **thủy cầu 400% ATK** vào người gần nhất. Ghi là đơn mục tiêu nhưng thực tế có **bán kính nổ AoE nhỏ tại điểm rơi** — học sinh đứng tụm quanh Tank cũng dính. **Lunatic:** Aqua Ball kèm thêm **giảm 9.999 DEF trong 60 giây** như laser. Phân biệt với đòn thường (phun búp bê Peroro ngẫu nhiên vào người gần nhất): Aqua Ball có động tác **rướn người ngửa ra sau lâu hơn** và viên đạn **lớn hơn rõ rệt**.

**Cách xử lý:**

Đừng để cả đội đứng tụm sát Tank. Ở Lunatic, người trúng Aqua Ball cũng cần được **giải debuff trừ DEF** như trúng laser.

**Bản đơn giản:**

**400% ATK** vào người gần nhất, có **AoE nhỏ tại điểm rơi**. Lunatic: kèm **giảm 9.999 DEF 60 giây**.

**Cách xử lý (đơn giản):**

Tách đội hình khỏi Tank; Lunatic thì giải trừ DEF cho người trúng như trúng laser.

### 7. Hyper Spiral Glare Beam · ハイパースパイラル熱視線

- **Mức độ:** Cẩn thận · **Loại:** EX Skill · **Icon:** `Icons/boss/Perorodzilla/SKILLICON_PEROROZILLA_EXSKILL05.webp`
- **Ảnh minh họa:** `Video/boss/Perorodzilla/skill4-cutscene.webp`, `Video/boss/Perorodzilla/skill4-range-limit.webp`

**Chi tiết:**

ATG đạt 100% (sau pha hút Peroro Đợt 2), boss bắn **tia nhiệt 300% ATK lên toàn đội** kèm đoạn cắt cảnh, học sinh bị choáng trong lúc đòn diễn ra. Tia có **giới hạn tầm**: học sinh được kéo xuống **cực nam bản đồ** sẽ nằm ngoài tầm bắn. Đòn chia **2 hit**. Từ Extreme trở xuống đòn này **không one-shot**, nhưng phải giữ đội đầy máu khi thanh ATG gần đầy. Học sinh **giáp Special máu giấy** (Kayoko (New Year) là ví dụ điển hình) thường **không sống nổi ở Torment+**. Sau đòn này vòng lặp quay lại từ đầu.

**Cách xử lý:**

**Kéo học sinh nguy hiểm xuống cực nam bản đồ** để ra khỏi tầm tia — không kịp kéo tay từng người thì dùng chiêu dời đội: **Yuuka (Track)** cắm cờ kéo 3 đồng minh về điểm chỉ định kèm khiên, **Mine (Pop Idol)** dựng Stage Set kéo 3 đồng minh theo. Canh **heal chen giữa 2 hit** để cứu người sắp gục. Không né kịp thì **cấp khiên cho cả đội trước khi ATG đầy** và giữ healer diện rộng để hồi sau đòn.

**Bản đơn giản:**

ATG 100%: **300% ATK toàn đội**, chia 2 hit. Kéo học sinh xuống **cực nam bản đồ** là ra khỏi tầm tia.

**Cách xử lý (đơn giản):**

**Né xuống cực nam** (kéo tay, hoặc **Yuuka (Track)** / **Mine (Pop Idol)** dời cả đội), heal chen giữa 2 hit; không kịp thì khiên cả đội trước đòn.

### 8. Burning Perorodzilla · Nội tại bùng cháy

- **Mức độ:** Cẩn thận · **Loại:** Passive · **Icon:** `Icons/boss/Perorodzilla/SKILLICON_PEROROZILLA_PASSIVESKILL01.webp`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Nội tại chỉ có ở **Torment và Lunatic**: tăng vĩnh viễn **hiệu quả sát thương Mystic** cho cả boss và Peroro — **+50%** ở Torment, **+200%** ở Lunatic. Vì mọi chiêu của boss từ Insane đều là Mystic, học sinh mặc **giáp Special nhận sát thương gấp 2–3 lần** ở Lunatic — hỗ trợ giáp Special như **Kayoko (New Year)** là nhóm dễ gục nhất.

**Cách xử lý:**

Hạn chế mang hỗ trợ **giáp Special** vào đội đánh dài hơi ở Lunatic. Bù lại, TA mặc định boss giáp Special nên **DPS Mystic** vẫn là sát thương chính đánh boss; GA thì boss xoay giáp Light / Heavy / Special / Elastic theo mùa, chọn DPS theo giáp của mùa.

**Bản đơn giản:**

Torment+: boss và Peroro **+50% (Torment) / +200% (Lunatic) hiệu quả Mystic** — giáp Special ăn đòn gấp 2–3 lần ở Lunatic.

**Cách xử lý (đơn giản):**

Né hỗ trợ giáp Special ở Lunatic; DPS đánh boss vẫn ưu tiên theo giáp mùa GA / Special ở TA.

### 9. Địa hình & hướng đội hình

- **Mức độ:** Mẹo · **Loại:** Cơ chế · **Icon:** `BlueArchive_TA_GA_Bosses_HD/Boss_Icon/Perorodzilla.png (icon boss)`
- **Ảnh minh họa:** chưa có

**Chi tiết:**

Hai địa hình chơi khác nhau: **Ngoài trời** — Hoshino (Armed) dạng Attack là DPS chủ lực (xuyên 85% DEF, tầm chiêu khớp bố cục Peroro). **Trong nhà** — Hoshino (Armed) chỉ có thích ứng địa hình **D**; chủ lực là Makoto (Swimsuit) hoặc trục Iroha + Ibuki. Khung đội chuẩn mọi độ khó: **1 Tank giải debuff + 1 giảm DEF diện rộng/xuyên DEF + 1–2 AoE DPS**; hỗ trợ hồi Cost kiểu Rio + Seia giúp các EX giá cao (Hoshino (Armed), Hasumi (Swimsuit)) xoay vòng.

**Cách xử lý:**

Theo độ khó: **Extreme trở xuống** 1 đội cơ bản là đủ, chưa cần Cleanser. **Insane** bắt buộc Tank tự giải debuff hoặc cặp Cleanser. **Torment** hoặc 1 đội tối ưu điểm (Kanoe + DPS chủ lực + Rio, Seia, Kisaki, Kayoko (New Year) đứng cuối hàng), hoặc chia 2–3 đội bơm Groggy. **Lunatic** cần ít nhất **4 đội đầu tư** luân phiên Tank (Kanoe, Natsu, Reisa, Yuuka/Marina + Cleanser); đừng nâng quá tay HP của Marina kẻo nội tại bất tử không kịp kích hoạt.

**Bản đơn giản:**

Ngoài trời: **Hoshino (Armed)**. Trong nhà: **Makoto (Swimsuit)** hoặc Iroha + Ibuki. Khung chuẩn: Tank giải debuff + giảm DEF + AoE DPS.

**Cách xử lý (đơn giản):**

Insane+ bắt buộc có cách giải debuff; Lunatic chuẩn bị **ít nhất 4 đội** luân phiên.

## 7. Diễn biến trận

1. Vòng lặp cố định theo đồng hồ: Gọi Peroro → Laser → Aqua Ball → Hút Peroro (Đợt 1) → Gọi Peroro → Laser → Aqua Ball → Hút Peroro (Đợt 2) → Tia nhiệt 300% toàn sân.
2. Peroro bất tử, truyền 100% sát thương sang boss: AoE kèm giảm DEF/xuyên DEF là sát thương chính.
3. Laser giảm 9.999 DEF: bắt buộc giải debuff (Kanoe, Natsu, Reisa tự giải; Mari, Chinatsu, Rumi giải hộ) hoặc dùng vật triệu hồi của Hifumi làm mồi.
4. Săn Shiny (Insane+): hạ con phát sáng đúng lúc nó vào tâm cụm Peroro, vụ nổ chuẩn 200.000–350.000 truyền hết lên boss.
5. Bơm Groggy bằng đội phụ rồi rút lui — chỉ Forfeit sau khi boss hút xong. Groggy đầy: choáng 20 giây + 5 Small Peroro DEF 2.000, tung ít nhất 2 EX.
6. ATG đầy là tia nhiệt 300% ATK cả đội, không né được: cấp khiên trước. Lunatic: hỗ trợ giáp Special (Kayoko (New Year)) dễ gục, hạn chế mang vào đội đánh dài.

## 8. Ảnh minh họa đang có trong repo (`Video/boss/Perorodzilla/`)

- `Video/boss/Perorodzilla/skill1-eye-laser.webp`
- `Video/boss/Perorodzilla/skill2-reflect-damage.webp`
- `Video/boss/Perorodzilla/skill3-stunned-mini-peros.webp`
- `Video/boss/Perorodzilla/skill4-cutscene.webp`
- `Video/boss/Perorodzilla/skill4-range-limit.webp`
- `Video/boss/Perorodzilla/strat1-bad-angle.webp`
- `Video/boss/Perorodzilla/strat1-bkarin-narrow-cone.webp`
- `Video/boss/Perorodzilla/strat1-max-hits.webp`
- `Video/boss/Perorodzilla/strat1-next-set-angle.webp`
- `Video/boss/Perorodzilla/strat1-pos1-arisu-wave1.webp`
- `Video/boss/Perorodzilla/strat2-frame-perfect-hitbox.webp`

## 9. Nguồn tham khảo & lưu ý

- Nội dung gộp từ 2 cẩm nang tiếng Việt Sensei cung cấp (bản NamuWiki + bản cẩm nang đầy đủ), đối chiếu bổ sung guide của Causew (Blue Archive General Raid Strategy Guide) — gồm bảng Stats, mẹo khóa vị trí Peroro, khung chuyển giao Groggy và thẻ Tia nhiệt viết lại theo Causew (tia có giới hạn tầm, né được bằng cách kéo xuống cực nam — khác bản NamuWiki cũ).
- 11 ảnh gameplay của Causew đã chèn vào các thẻ chiêu (thư mục `Video/boss/Perorodzilla/`).
- Số liệu độ khó trong bảng Stats phủ Normal → Extreme theo guide Causew; chỉ số Insane+ (DEF 6.000–7.000) ghi trong thẻ cơ chế theo dữ liệu trang hiện có.
