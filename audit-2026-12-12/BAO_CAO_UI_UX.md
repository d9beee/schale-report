# Báo cáo audit UI/UX — Schale Report

**Ngày audit:** 12/12/2026  
**Người nhận:** AI Argent (handoff để sửa code)  
**Phạm vi:** UI v2 đang hoạt động (`index.html` + `css/ui.css` + `js/app.js`), đối chiếu `DESIGN.md` bản cập nhật 12/12/2026.  
**Không nằm trong phạm vi:** các trang legacy còn sót trong `css/base.css`, nội dung chữ, dữ liệu game, hiệu năng tải ảnh.

> Tài liệu này **chỉ báo cáo**, chưa sửa source. Mọi vị trí `file:line` là trạng thái repo tại thời điểm audit.

---

## 1. Kết luận nhanh

UI v2 đã đi đúng hướng “rãnh tab liền mạch”, nhưng **bản thân `.pvtabs` — mẫu chuẩn được DESIGN chỉ định — đang vi phạm chính quy chuẩn đó** (cao 44px, bo 10px, chữ 13px). Các rãnh mới copy nguyên lỗi này, nên lỗi lan ra toàn bộ Tier, Người mới, Boss, Banner, PvP.

Hai lỗi nặng nhất về khả năng sử dụng:

1. **Bộ lọc học sinh** đang chọn bằng nền đảo theme + viền `transparent`, không có viền `--sky`; ở theme tối trạng thái đảo ngược hoàn toàn.
2. **Chữ STRIKER / SPECIAL** trong bộ lọc không đạt 4.5:1 ở cả hai theme, có tổ hợp chỉ **2.90:1**.

Ngoài ra, tab Tier quấn thành 2 hàng ở 430px thay vì một hàng cuộn ngang, và bộ lọc Vị trí đã mất icon mảng FRONT / MIDDLE / BACK.

**Thứ tự sửa đề xuất:** chốt component rãnh chung → sửa bộ lọc (viền + tương phản) → sửa tab Tier → trả icon Vị trí → tăng vùng bấm → dọn radius/font lẻ → nghiệm thu 430×932 & 412×915, cả sáng/tối.

---

## 2. Phương pháp đo

- Đọc toàn bộ `DESIGN.md`, đặc biệt §3 (chữ), §4 (bo góc), §6 (nút/tab), §7 (icon), §9 (bố cục), §12 (truy cập).
- Đo computed style + `getBoundingClientRect()` trên Chromium, iframe đúng **430×932** (iPhone 14 Pro Max) và **412×915** (Galaxy Quantum2).
- Ảnh chụp ở 430×932, theme sáng; thêm một ảnh theme tối cho bộ lọc, một ảnh Roster, một ảnh 412×915 cho tab Tier.
- Đối chiếu chéo markup tĩnh trong `index.html` và markup sinh động trong `js/app.js`.
- **Chưa kiểm chứng WebKit/Safari thật.** Các kết luận hình học và màu sắc là của Chromium; phần `backdrop-filter`, `100dvh`, bo góc trên iOS vẫn cần chạy lại trên WebKit.

---

## 3. Bảng ưu tiên

| ID | Mức | Vấn đề | Bằng chứng | Chuẩn | Ảnh |
|---|---|---|---|---|---|
| P1-01 | P1 | Bộ lọc đang chọn: viền `transparent`, không có `--sky`; theme tối đảo màu | `css/ui.css:2602`, `css/ui.css:2611-2612` | §6 fil1 | 01, 02 |
| P1-02 | P1 | STRIKER / SPECIAL không đạt tương phản 4.5:1 | `css/ui.css:2609-2616` | §12 | 01, 02 |
| P1-03 | P1 | Rãnh tab dùng bo **10px** — mức bo thứ 4 ngoài hệ | `css/ui.css:1202`, `2409`, `2583`, `2588`, `2593` | §4 | 01–05 |
| P1-04 | P1 | Rãnh cao **44px**, tab con 38px, chữ 13px (chuẩn 40 / 34 / 13.5) | `css/ui.css:2409-2413`, `2583-2585`, `2620-2621` | §6 | 01–04 |
| P1-05 | P1 | Tab Tier quấn 2 hàng ở 430px **và 412px**, không cuộn ngang | `css/ui.css:174`, `:797`, `:1202-1206` | §6, §9 | 01, 07 |
| P1-06 | P1 | Bộ lọc Vị trí mất icon mảng game, chỉ còn chữ | `index.html:377` | §7 | 01, 07 |
| P2-01 | P2 | `#bf` và `#rfil` chọn một nhưng vẫn là chip nghiêng rời, chưa vào rãnh liền | `index.html:456`, `index.html:475` | §6 | 05, 06 |
| P2-02 | P2 | 4 vùng bấm nhỏ hơn 44px | `css/ui.css:1171`, `1627`, `1669`, `2396` | §12, §9 | 03, 05 |
| P2-03 | P2 | Còn 6 cỡ chữ lẻ ngoài 5 token | nhiều dòng, xem P2-03 | §3 | 03 |
| P2-04 | P2 | Bo góc lẻ 10 / 12 / 16 / 18px trên surface | `css/ui.css:2521`, `2531`, `2562`; `css/base.css:178` | §4 | 04 |

---

## 4. Ảnh hiện trạng

### 4.1. Học sinh — theme sáng

![Học sinh theme sáng 430x932](01-hoc-sinh-sang.png)

1. Tab Tier cao 44px, bo 10px, quấn 2 hàng.
2. Pill đang chọn: nền navy nhưng viền transparent, không có `--sky`.
3. STRIKER đỏ trên nền navy: 3.13:1.
4. Hàng Vị trí chỉ còn chữ, mất mảng icon.

### 4.2. Học sinh — theme tối

![Học sinh theme tối 430x932](02-hoc-sinh-toi.png)

1. Pill đang chọn đảo thành nền trắng, không có viền `--sky`.
2. STRIKER đỏ trên nền trắng: 3.52:1.
3. Tab vẫn 44px / bo 10px.

### 4.3. PvP

![PvP theme sáng 430x932](03-pvp.png)

1. Rãnh PvP: 44px, bo 10px, chữ tab 13px.
2. Nút info chỉ 30×30px.
3. Nhãn 10.5px ngoài thang chữ.

### 4.4. Người mới

![Người mới theme sáng 430x932](04-nguoi-moi.png)

1. Rãnh Người mới: 44px, tab con 38px, chữ 13px.
2. Thẻ bước bo 10px + nghiêng −6°, ngoài hệ bo/nút.
3. Ô tích 44px nhưng bo 12px.

### 4.5. Cơ chế Boss

![Cơ chế boss theme sáng 430x932](05-boss.png)

1. Lọc loại boss chọn một vẫn là 3 chip rời có gap.
2. Dải icon boss: nút 48px, vượt chuẩn tab 40px.
3. Nút Boss trước/sau chỉ 36×36px.

### 4.6. Roster — bộ lọc chọn một

![Roster theme sáng 430x932](06-roster.png)

1. `#rfil` chọn một nhưng vẫn là 4 chip nghiêng rời: nền rãnh trong suốt, gap 8px, mỗi chip tự bo 6px.

### 4.7. Học sinh — 412×915

![Học sinh 412x915](07-hoc-sinh-412.png)

1. Tab Tier vẫn quấn 2 hàng tại 412×915: cao 86px, không cuộn ngang.

> Ảnh được chụp qua harness iframe nội bộ, chỉ dùng làm bằng chứng; không phải ảnh thiết kế mong muốn.

---

## 5. Chi tiết lỗi

### P1-01 — Bộ lọc đang chọn thiếu viền `--sky`, theme tối bị đảo

**Hiện trạng**

```css
/* css/ui.css:2599 */
#sfil .fb{ ... background:rgba(255,255,255,.72)!important;color:var(--navy)!important;
           border:1px solid rgba(30,52,86,.16)!important}

/* css/ui.css:2602 */
#sfil .fb.on{background:#23262e!important;color:#fff!important;border-color:transparent!important}

/* css/ui.css:2611-2612 */
html[data-theme=dark] #sfil .fb{background:#23262e!important;color:#fff!important;border-color:transparent!important}
html[data-theme=dark] #sfil .fb.on{background:#fff!important;color:#23262e!important}
```

**Sai ở đâu**

- DESIGN §6 fil1 yêu cầu: pill bo tròn, nền tối, chữ đậm 800, **đang chọn có viền `--sky`**.
- Code hiện tại: đang chọn **bỏ viền** (`transparent`), không hề dùng `--sky`.
- Theme sáng: pill thường nền trắng → đang chọn nền navy.
- Theme tối: pill thường nền navy → đang chọn nền trắng. Tức là **cùng một trạng thái “chọn” nhưng đảo màu giữa hai theme**, trái với quy ước “cùng ý nghĩa, cùng hướng tương phản”.
- Ảnh 01 và 02 cho thấy rõ: không có tín hiệu viền, người dùng chỉ còn phân biệt bằng đảo nền.

**Hướng sửa**

Chốt một nền pill tối cho **cả hai theme** (đúng chữ “nền tối”), dùng `--sky` làm tín hiệu chọn:

```css
#sfil .fb{
  background:#23262e!important;color:#fff!important;
  border:1px solid rgba(255,255,255,.18)!important;
}
#sfil .fb.on{
  border-color:var(--sky)!important;
  box-shadow:0 0 0 1px var(--sky) inset!important; /* nếu cần dày hơn 1px */
}
html[data-theme=dark] #sfil .fb.on{background:#23262e!important;color:#fff!important}
```

- Không đảo nền giữa hai theme.
- Viền `--sky` là tín hiệu chọn duy nhất, đúng §6.
- Nếu Sensei muốn giữ nền sáng ở theme sáng thì vẫn **bắt buộc** có viền `--sky` khi chọn; nhưng khi đó phải kiểm tra lại toàn bộ cặp màu chữ.

**Nghiệm thu:** `getComputedStyle(selected).borderColor` phải là giá trị `--sky`; chụp lại cả hai theme, viền phải nhìn thấy rõ trên nền pill.

---

### P1-02 — STRIKER / SPECIAL không đạt 4.5:1

**Hiện trạng**

```css
/* css/ui.css:2609-2616 */
#sfil .fb[data-g="k"][data-v="1"]{color:#d92b36!important}      /* STRIKER */
#sfil .fb[data-g="k"][data-v="0"]{color:#1f7fe0!important}      /* SPECIAL */
html[data-theme=dark] #sfil .fb[data-g="k"][data-v="1"]{color:#ff3b47!important}
html[data-theme=dark] #sfil .fb[data-g="k"][data-v="0"]{color:#2e9bff!important}
```

**Số đo tương phản**

| Theme | Trạng thái | STRIKER | SPECIAL |
|---|---|---|---|
| Sáng | Đang chọn (nền `#23262e`) | **3.13:1** | **3.72:1** |
| Sáng | Chưa chọn (nền trắng) | 4.58:1 | **3.85:1** |
| Tối | Đang chọn (nền trắng) | **3.52:1** | **2.90:1** |
| Tối | Chưa chọn (nền `#23262e`) | **4.30:1** | 5.22:1 |

Cả 4 tổ hợp “đang chọn” đều dưới 4.5:1; SPECIAL ở theme tối chỉ 2.90:1.

**Hướng sửa**

Giữ màu ngữ nghĩa (đỏ = STRIKER, xanh = SPECIAL) nhưng chọn lại sắc độ đủ tương phản trên nền tối:

```css
#sfil .fb[data-g="k"][data-v="1"]{color:#ff8a94!important} /* 6.71:1 trên #23262e */
#sfil .fb[data-g="k"][data-v="0"]{color:#8ecbff!important} /* 8.74:1 trên #23262e */
```

Nếu vẫn muốn nền trắng khi chọn ở theme tối thì phải dùng cặp màu đậm hơn (ví dụ `#b3121f`, `#0060b8`) và đo lại. **Không dùng chung một mã màu cho hai nền khác nhau.**

**Nghiệm thu:** mọi cặp `color` / `background` của pill đạt ≥ 4.5:1; kiểm tra bằng DevTools contrast hoặc script trong §7.

---

### P1-03 — Bo 10px là mức bo thứ 4

**Hiện trạng**

Cùng một giá trị `10px` lặp ở:

- `css/ui.css:1202` — `.ttabs`, `.gtabs .seg`, `.useg`
- `css/ui.css:2409` — `.pvtabs`
- `css/ui.css:2583` — `#s-new .nw-tabs`
- `css/ui.css:2588` — `#bw`, `.inv-tabs`, `#teams.bx .bsel`
- `css/ui.css:2593` — `#uboss`, `#uarm`
- `css/ui.css:2507` — `.scn-box` (thêm một biến thể)
- `css/ui.css:2562` — `#s-new .nw-step` (thân thẻ)

**Sai ở đâu**

DESIGN §4 chỉ cho **3 mức bo**: 22 / 14 / 999, cộng ngoại lệ 6px cho nút nghiêng và 27% cho icon game. `10px` là mức thứ tư, không có trong hệ. Vì `.pvtabs` đang là “mẫu chuẩn” được copy, lỗi này nhân bản sang 6 cụm UI.

**Hướng sửa**

- Rãnh tab dùng `border-radius: var(--r-md)` (14px).
- Tab con bên trong giữ `6px` theo §6.
- Thân thẻ/surface dùng `var(--r-md)` hoặc `var(--r-lg)`, không tự đặt số.

**Nghiệm thu:** quét toàn bộ `border-radius` computed; chỉ còn 22 / 14 / 999 / 6 / 27% / 50% (avatar, chấm tròn).

---

### P1-04 — Rãnh 44px, tab con 38px, chữ 13px

**Hiện trạng**

```css
/* css/ui.css:2409-2413 */
.pvtabs{display:flex;gap:4px;margin:12px 10px 0;padding:3px 6px;border-radius:10px; ...}
.pvtab{flex:1;min-height:38px; ... font-size:13px; ...}

/* css/ui.css:2583-2585 */
#s-new .nw-tabs{ ... padding:3px 6px;border-radius:10px; ...}
#s-new .nw-tab{flex:1;min-height:38px; ... font-size:13px; ...}

/* css/ui.css:2620-2621 */
#tier .useg,#tier .ttabs{ ... min-height:44px; ...}
#tier .useg button,#tier .ttabs button{min-height:38px!important; ...}
```

**Số đo thực tế**

| Thành phần | Cao | Tab con | Chữ |
|---|---|---|---|
| `.pvtabs` (PvP) | **44px** | 38px | 13px |
| `#nwTabs` (Người mới) | **44px** | 38px | 13px |
| `.ttabs` (Tier) | 44px/hàng, 2 hàng | 38px | 13px |
| `.bsel` (Boss) | 54px (icon 48px) | — | — |

DESIGN §6: **cao 40px**, tab trong rãnh **34px + 3px + 3px = 40px**, chữ **13.5px**.

**Hướng sửa**

Chốt biến chung, không lặp số:

```css
:root{
  --trk-h:40px;    /* cả rãnh */
  --trk-tab:34px;  /* tab con */
  --trk-pad:3px;
  --trk-r:var(--r-md);
}
```

- Bỏ `min-height:44px` ở `#tier`.
- Đổi tab con 38 → 34px.
- Đổi `font-size:13px` → `13.5px` cho `.pvtab`, `.nw-tab`, `.ttabs button`.
- Boss `.bsel` đang 54px vì icon 48px: cần quyết định hoặc thu icon về 34–36px, hoặc ghi nhận đây là “dải icon” chứ không phải tab chữ. Ít nhất không để nó tự nhận class rãnh tab.

**Nghiệm thu:** mọi rãnh đo được `40 ± 1px`; tab con `34 ± 1px`; computed `font-size` của tab là `13.5px`.

---

### P1-05 — Tab Tier quấn nhiều hàng ở 430px

**Hiện trạng**

```css
/* css/ui.css:174 */
.ttabs{display:flex;flex-wrap:wrap}

/* css/ui.css:797 */
:is(... .ttabs){flex-wrap:wrap}
```

Đo tại 430px và 412px: `#ttabs` đều cao **86px** — tức 2 hàng. Ở một số màn có thể 3 hàng.

**Sai ở đâu**

DESIGN §6 yêu cầu **một rãnh liền mạch, một hàng**; §9 yêu cầu kiểm tra ở 430×932. Quấn hàng làm rãnh mất tính “liền mạch”, đẩy nội dung xuống và phá nhịp dọc.

**Hướng sửa**

```css
.ttabs{
  flex-wrap:nowrap!important;
  overflow-x:auto;
  scrollbar-width:none;
  -webkit-overflow-scrolling:touch;
}
.ttabs::-webkit-scrollbar{display:none}
.ttabs button{flex:none}
```

Lưu ý: `#tier .ttabs button{min-width:58px}` đang hỗ trợ; giữ nguyên và thêm `flex:none`.

**Nghiệm thu:** tại 430px, `#ttabs` cao **40px**, `scrollWidth > clientWidth` (cuộn được), `scrollHeight === clientHeight`.

---

### P1-06 — Bộ lọc Vị trí mất icon mảng game

**Hiện trạng**

```html
<!-- index.html:377 -->
<div class="fr"><b>Vị trí</b>
  <button ... data-g="p" data-v="F"><span>FRONT</span></button>
  <button ... data-g="p" data-v="M"><span>MIDDLE</span></button>
  <button ... data-g="p" data-v="B"><span>BACK</span></button>
```

Trong khi đó tài nguyên đã có sẵn:

- `Icons/game/pos-front.png`
- `Icons/game/pos-middle.png`
- `Icons/game/pos-back.png`

Và `js/app.js:312` đã có hàm `posIc()` dùng đúng các file này cho badge học sinh.

**Sai ở đâu**

DESIGN §7: “Vị trí: tấm FRONT / MIDDLE / BACK của game, hình chữ nhật bo góc.” Hiện tại bộ lọc chỉ còn chữ, mất đặc trưng nhận diện bằng hình.

**Hướng sửa**

Thêm `img.psic` vào ba nút, dùng đúng file có sẵn:

```html
<button ...><img class="psic" src="Icons/game/pos-front.png" alt=""><span>FRONT</span></button>
```

CSS cho pill hiện hành:

```css
#sfil .fb .psic{
  height:24px;width:auto;flex:none;
  border-radius:var(--icr); /* 27%, đúng ngoại lệ icon game */
  object-fit:cover;object-view-box:inset(4%);
}
```

Lưu ý cascade: `css/base.css:343-344` có `.fb:has(.psic){border-radius:7px!important}`. Vì `#sfil .fb` là ID + class nên vẫn thắng, nhưng nên kiểm tra computed để chắc chắn pill vẫn bo 999px và ảnh không bị kéo giãn.

**Nghiệm thu:** cả 3 nút có `img.psic` tải thành công (`naturalWidth > 0`), cao 24px, pill vẫn 40px; chụp lại theme sáng + tối.

---

### P2-01 — `#bf` và `#rfil` chọn một nhưng vẫn là chip rời

**Hiện trạng**

```html
<!-- index.html:456 — Roster -->
<div class="filters" id="rfil">
  <button class="on" data-f="all">Tất cả</button>
  <button data-f="no">Chưa có</button>
  <button data-f="noue">Chưa UE</button>
  <button data-f="ed">Đã sửa</button>
</div>

<!-- index.html:475 — Boss -->
<div class="filters bxtab" id="bf" aria-label="Loại boss">
  <button class="on" data-a="all">Tất cả</button>
  <button data-a="ta">TA · GA</button>
  <button data-a="frr">FRR</button>
</div>
```

**Sai ở đâu**

DESIGN §6 đã chốt quy tắc phân biệt:

- **Chọn một** = tab nghiêng trong **rãnh liền mạch**.
- **Chọn nhiều** = viên thuốc bo tròn.

`#bf` và `#rfil` là chọn một (`class="on"`, không có set nhiều giá trị) nhưng vẫn là các chip nghiêng rời: phần tử cha có `background:transparent`, `gap:8px`, mỗi chip tự bo `6px`. Ảnh 05 và 06 cho thấy các nút chỉ *trông giống* một khối vì nền sáng trùng màu, nhưng cấu trúc không phải rãnh liền và không có nền rãnh chung.

**Hướng sửa**

Bọc hoặc style chúng như rãnh chung; không copy thêm một biến thể `.pvtabs` mới. Nên thêm class chung, ví dụ `.trk`, rồi áp cho `.pvtabs`, `.ttabs`, `.nw-tabs`, `.bsel`, `#bf`, `#rfil`.

**Nghiệm thu:** `#bf` và `#rfil` có nền rãnh liền, cao 40px, chỉ nút `.on` có nền `--btn-on`; không còn gap lộ nền giữa các nút.

---

### P2-02 — Bốn vùng bấm nhỏ hơn 44px

| Thành phần | Kích thước đo | Dòng |
|---|---|---|
| `#gmx` (đóng gallery) | 32×32 | `css/ui.css:1171` |
| `.pvinfo` (info PvP) | 30×30 | `css/ui.css:2396` |
| `.bxq` (info boss nhỏ) | 22×22 | `css/ui.css:1669` |
| `.bxar` (trước/sau boss) | 36×36 | `css/ui.css:1627` |

DESIGN §12: vùng bấm trên điện thoại **≥ 44px**; §9 nhắc lại trong checklist 900px.

**Hướng sửa**

Không phóng to icon thị giác; mở rộng **hit area**:

```css
#gmx{width:44px!important;height:44px!important} /* hoặc ::after inset:-6px */
.pvinfo{width:44px;height:44px}
.bxar{width:44px;height:44px}
.bxq{position:relative}
.bxq::after{content:"";position:absolute;inset:-11px}
```

Với `#gmx`, kiểm tra lại vị trí trong `.gtabs` để không đẩy layout; có thể giữ 32px thị giác + pseudo-element 44px.

**Nghiệm thu:** mọi button trong màn chính có `rect.width >= 44 && rect.height >= 44`, hoặc có pseudo-element phủ ≥ 44px.

---

### P2-03 — Cỡ chữ lẻ ngoài 5 token

DESIGN §3 chỉ cho **11.5 / 13 / 14.5 / 17 / 22** (nút 13.5). Còn sót:

| Cỡ | Vị trí |
|---|---|
| 10px | `css/ui.css:701` (badge dock), `2406` (`.pvk`) |
| 10.5px | `css/ui.css:1863`, `1868`, `2392` (`.pvbadge`) |
| 11px | `css/ui.css:2401` (`.pvdates`), `2449` |
| 12px | `css/ui.css:1124`, `1130`, `2445` |
| 12.5px | `css/ui.css:1109`, `1212`, `1866`, `2344`, `2408`, `2435`, `2440` |
| 19px | `css/ui.css:2407` (`.pvv`) |

**Hướng sửa**

- Nhãn nhỏ 10 / 10.5 / 11 → `var(--fs-xs)` (11.5).
- 12 / 12.5 → `var(--fs-sm)` (13).
- 19 → `var(--fs-lg)` (17) hoặc `var(--fs-xl)` (22) tùy vai trò; không thêm cỡ trung gian.

**Nghiệm thu:** computed `font-size` chỉ thuộc tập `{11.5, 13, 13.5, 14.5, 17, 22}`.

---

### P2-04 — Bo góc lẻ trên surface

| Selector | Bo | Dòng |
|---|---|---|
| `#s-new .nw-step` | 16px, có override 10px | `css/ui.css:2521`, `2562` |
| `#s-new .nw-chk` | 12px | `css/ui.css:2531` |
| `.bpage` (legacy) | 18px | `css/base.css:178` |

**Hướng sửa**

- `.nw-step` → `var(--r-md)` (14px); bỏ override 10px.
- `.nw-chk` → `var(--r-md)` hoặc `6px` nếu là nút nghiêng; không dùng 12px.
- `.bpage` là legacy: chỉ sửa nếu vẫn còn render trong UI v2; nếu không, ghi nhận và bỏ khỏi phạm vi.

---

## 6. Lộ trình sửa cho AI Argent

> Làm đúng thứ tự. Không sửa từng màn riêng lẻ trước khi chốt component chung, vì sẽ tiếp tục nhân bản lỗi.

### Bước 0 — Chuẩn bị (không đổi giao diện)

- [ ] Tạo nhánh riêng; xác nhận không ghi đè các thay đổi chưa commit của Sensei.
- [ ] Ghi lại baseline: chụp 430×932 và 412×915, cả `data-theme=light` và `dark`, cho Tier / PvP / Người mới / Boss.
- [ ] Chạy script kiểm tra computed style (mục 7) và lưu output baseline.

### Bước 1 — Chốt component rãnh chung (P1-03, P1-04)

- [ ] Thêm biến `--trk-h`, `--trk-tab`, `--trk-pad`, `--trk-r` vào `:root` (`css/ui.css`, đầu file hoặc block token hiện có).
- [ ] Tạo selector dùng chung `.trk` (hoặc danh sách selector) thay vì copy `.pvtabs` 6 lần.
- [ ] Sửa `.pvtabs` trước: cao 40px, bo `var(--r-md)`, tab con 34px, chữ 13.5px.
- [ ] Áp cùng hình học cho `.ttabs`, `.gtabs .seg`, `.useg`, `#s-new .nw-tabs`, `#bw`, `.inv-tabs`, `.bsel`, `#uboss`, `#uarm`.
- [ ] Giữ tab con bo 6px; thêm `flex:none` cho tab con.

**Kiểm tra:** `.pvtabs` và `#nwTabs` đo đúng 40/34/13.5; không còn 44/38/13.

### Bước 2 — Sửa bộ lọc học sinh (P1-01, P1-02)

- [ ] Đổi `#sfil .fb.on{border-color:transparent}` thành viền `--sky`.
- [ ] Bỏ đảo nền ở theme tối; dùng một nền pill tối cho cả hai theme.
- [ ] Đổi màu STRIKER / SPECIAL sang cặp đạt ≥ 4.5:1 trên nền pill.
- [ ] Giữ icon vai trò và chữ; kiểm tra icon có bị invert sai khi nền đổi không.
- [ ] Chụp lại ảnh 01/02 và đo contrast.

**Kiểm tra:** selected borderColor = `--sky`; 4 cặp màu chính ≥ 4.5:1.

### Bước 3 — Tab Tier một hàng (P1-05)

- [ ] Bỏ `flex-wrap:wrap` cho `.ttabs` trong danh sách reset toàn cục (`css/ui.css:797`).
- [ ] Đặt `flex-wrap:nowrap`, `overflow-x:auto`, ẩn scrollbar.
- [ ] Thêm `flex:none` cho `.ttabs button`.
- [ ] Đo lại tại 430 và 412.

**Kiểm tra:** `#ttabs` cao 40px, cuộn ngang được, không xuống hàng.

### Bước 4 — Trả icon Vị trí (P1-06)

- [ ] Thêm `img.psic` vào 3 nút trong `index.html:377`.
- [ ] Style `.psic` trong `#sfil .fb` cao 24px, bo `--icr`, `object-view-box:inset(4%)`.
- [ ] Kiểm tra `naturalWidth > 0` cho cả 3 ảnh.
- [ ] Kiểm tra pill vẫn 40px và không bị base.css ép bo 7px.

### Bước 5 — Rãnh cho `#bf` / `#rfil` (P2-01)

- [ ] Áp `.trk` cho hai nhóm.
- [ ] Đảm bảo chỉ nút `.on` có nền `--btn-on`, không còn gap lộ nền.
- [ ] Kiểm tra `#rfil` trên màn Roster (chưa có ảnh baseline).

### Bước 6 — Vùng bấm (P2-02)

- [ ] `#gmx` → hit area 44px.
- [ ] `.pvinfo` → 44px.
- [ ] `.bxar` → 44px.
- [ ] `.bxq` → pseudo-element 44px.
- [ ] Kiểm tra không làm lệch hàng tab hoặc header.

### Bước 7 — Dọn radius và font (P2-03, P2-04)

- [ ] Thay toàn bộ cỡ chữ lẻ bằng token gần nhất.
- [ ] Thay bo 10/12/16/18px trên surface bằng `--r-md` / `--r-lg`.
- [ ] Quyết định số phận `.bpage` legacy: sửa hoặc loại khỏi báo cáo.

### Bước 8 — Nghiệm thu cuối

- [ ] Chạy checklist mục 7 ở **430×932** và **412×915**.
- [ ] Chạy lại cả **light** và **dark**.
- [ ] Kiểm tra bàn phím: Tab, Enter/Space, Esc; focus ring thấy rõ.
- [ ] Kiểm tra WebKit thật (iPhone/Safari) hoặc Playwright WebKit; ghi rõ kết quả.
- [ ] Tăng cache-bust `?d=` trong `index.html` và ghi `_TEAM_NOTES.md`.
- [ ] Đính kèm ảnh trước/sau vào PR.

---

## 7. Checklist nghiệm thu

### 7.1. Hình học

- [ ] Mọi rãnh tab cao **40px** (sai số ±1).
- [ ] Tab con trong rãnh cao **34px**.
- [ ] Chữ tab **13.5px**, weight 800.
- [ ] Rãnh không quấn hàng tại 430px; `scrollWidth > clientWidth`.
- [ ] Không còn `border-radius: 10px` trong computed style của UI v2.
- [ ] Chỉ còn bo 22 / 14 / 999 / 6 / 27% / 50%.

### 7.2. Màu và tương phản

- [ ] Pill lọc đang chọn có viền `--sky` ở cả hai theme.
- [ ] Không còn đảo nền selected giữa light/dark.
- [ ] STRIKER / SPECIAL ≥ 4.5:1 ở mọi trạng thái.
- [ ] Chữ thường trên kính ≥ 4.5:1.

### 7.3. Vùng bấm và nội dung

- [ ] `#gmx`, `.pvinfo`, `.bxar`, `.bxq` ≥ 44px hit area.
- [ ] Bộ lọc Vị trí có đủ 3 ảnh `pos-*.png`.
- [ ] `#bf`, `#rfil` nằm trong rãnh liền, không phải chip rời.

### 7.4. Kích thước màn hình

- [ ] 430×932 — không tràn ngang, không cắt chữ, tab 1 hàng.
- [ ] 412×915 — như trên.
- [ ] ≤900px — dock, bento, sheet hoạt động đúng §9.
- [ ] Xoay ngang / thanh địa chỉ Safari co giãn không che nút.

### 7.5. Script kiểm tra nhanh (dán vào DevTools)

```js
(() => {
  const px = n => Math.round(n * 10) / 10;
  const rows = [];
  const tracks = document.querySelectorAll(
    '.pvtabs,.ttabs,.nw-tabs,#bw,.inv-tabs,.bsel,#uboss,#uarm,#bf,#rfil'
  );
  tracks.forEach(el => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    rows.push({
      sel: el.id || el.className,
      w: px(r.width), h: px(r.height),
      radius: cs.borderRadius,
      wrap: cs.flexWrap,
      scrollable: el.scrollWidth > el.clientWidth
    });
  });
  const sizes = [...new Set(
    [...document.querySelectorAll('button, .fb, .pvtab, .nw-tab, .ttabs button')]
      .map(el => getComputedStyle(el).fontSize)
  )].sort();
  const selected = document.querySelector('#sfil .fb.on');
  return {
    tracks: rows,
    fontSizes: sizes,
    selectedBorder: selected && getComputedStyle(selected).borderColor,
    selectedBg: selected && getComputedStyle(selected).backgroundColor,
    selectedColor: selected && getComputedStyle(selected).color
  };
})()
```

Kỳ vọng: `h ≈ 40`, `radius = 14px` (rãnh) hoặc `6px` (tab con), `wrap = nowrap`, `fontSizes` chỉ chứa các token hợp lệ, `selectedBorder` là màu `--sky`.

### 7.6. Script đo contrast

```js
(() => {
  const lum = c => {
    const [r, g, b] = c.match(/[0-9a-f]{2}/gi)
      .map(h => parseInt(h, 16) / 255)
      .map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * r + .7152 * g + .0722 * b;
  };
  const hex = c => '#' + c.match(/\d+/g).slice(0, 3)
    .map(n => (+n).toString(16).padStart(2, '0')).join('');
  const ratio = (a, b) => {
    const l1 = lum(hex(a)), l2 = lum(hex(b));
    return +((Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05)).toFixed(2);
  };
  return [...document.querySelectorAll('#sfil .fb')].map(el => {
    const cs = getComputedStyle(el);
    return {
      text: el.textContent.trim(),
      on: el.classList.contains('on'),
      fg: cs.color,
      bg: cs.backgroundColor,
      ratio: ratio(cs.color, cs.backgroundColor)
    };
  });
})()
```

Kỳ vọng: mọi `ratio ≥ 4.5`. Lưu ý script đọc `backgroundColor` trực tiếp; nếu nền là gradient/alpha, đo bằng DevTools trên màu nền cuối cùng.

---

## 8. Ghi chú cho AI Argent

1. **Đừng sửa `.pvtabs` như một màn riêng.** Nó là mẫu chuẩn; sửa nó trước rồi lan ra.
2. **Đừng copy CSS rãnh vào từng screen.** Tạo một selector chung; nếu không, lỗi 10px/44px sẽ quay lại lần sau.
3. **Cẩn thận cascade `base.css`:** `.live button{border-radius:999px}` và `.fb:has(.psic){border-radius:7px!important}` có thể thắng selector class. Dùng scope ID hoặc bổ sung vào danh sách reset trong `ui.css` như cách `#s-pvp .pvtab` đã làm.
4. **Không đảo màu selected giữa hai theme.** “Đang chọn” phải là cùng một tín hiệu (viền `--sky`), không phải “đổi sang màu đối lập”.
5. **Không chỉnh màu chữ bằng cảm giác.** Đo bằng script/DevTools; đặc biệt STRIKER/SPECIAL.
6. **Giữ nguyên công việc chưa commit của Sensei.** Kiểm tra `git status` và diff trước khi sửa các dòng đã có thay đổi.
7. **Sau khi sửa:** tăng `?d=` cho `ui.css`/`app.js` trong `index.html`, ghi `_TEAM_NOTES.md`, và đính kèm ảnh trước/sau.
8. **WebKit vẫn là điểm mở.** Chromium đã đo; iPhone thật hoặc Playwright WebKit phải được chạy trước khi coi là xong.

---

## 9. Phụ lục — Tệp bằng chứng

| Tệp | Nội dung |
|---|---|
| `01-hoc-sinh-sang.png` | Tier light, tab 2 hàng, filter selected, contrast, position |
| `02-hoc-sinh-toi.png` | Tier dark, filter đảo màu, contrast |
| `03-pvp.png` | Rãnh PvP 44px, nút info 30px, nhãn 10.5px |
| `04-nguoi-moi.png` | Rãnh Người mới, thẻ bước bo 10/16px, ô tích 12px |
| `05-boss.png` | `#bf` chip rời, dải icon 48px, nút 36px |
| `06-roster.png` | `#rfil` 4 chip rời, nền rãnh trong suốt, gap 8px |
| `07-hoc-sinh-412.png` | Tab Tier 2 hàng tại 412×915, cao 86px |

**Nguồn đo:** Chromium, iframe 430×932 và 412×915, `devicePixelRatio` 1.5.  
**Chưa đo:** WebKit/Safari thật (bao gồm `backdrop-filter`, `100dvh`, thanh địa chỉ co giãn).
