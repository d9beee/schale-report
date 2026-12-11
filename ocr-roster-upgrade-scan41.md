You are working on \*\*Schale Report\*\* (`schalerp.pages.dev`), a client-side Vietnamese static web app for Blue Archive Global. Your task is to upgrade the browser-based Video Roster OCR Scanner (located inside the Roster IIFE in `app.js` — see `scanRun`, `scanCalGear`, `gearIconMatch`, `badgeWhole`, `digitScore`) so that it accurately and fastly scans landscape roster screen recordings across \*\*Desktop, iOS, and Android\*\* devices.



\### Strict Technical \& Environment Constraints

1\. \*\*100% Client-Side \& Lightweight:\*\* Pure vanilla JavaScript + `Tesseract.js` (loaded lazily from CDN) + HTML5 `<canvas>` / `ImageData`. \*\*NO backend server\*\* and \*\*NO OpenCV.js\*\* or heavy WASM computer-vision libraries.

2\. \*\*DO NOT Read Binary Image Files:\*\* Do NOT attempt to open, inspect, or read image assets (`Icons/gear/\*.webp`, `Icons/bond-gear/\*.webp`, `Icons/badge-tier/\*.webp`) using file-reading tools. Load and process them strictly via standard browser `<img>` elements drawn onto offscreen `<canvas>` contexts at runtime.

3\. \*\*Preserve Existing App Conventions:\*\*

&#x20;  - Keep all copyright headers (`/\*! Schale Report ...` and `const SR\_ID=...`) intact.

&#x20;  - Maintain compatibility with `window.BONDGEAR` and gear categories in `data/gear-cat.js`.

&#x20;  - Bump cache-bust query parameters in `index.html` using `d=YYYYMMDD-scan41` alongside the existing `v=...-scan41` suffix.

&#x20;  - Append a concise summary entry to the top of `\_TEAM\_NOTES.md` documenting your changes and any traps discovered.



\---



\### Context \& Lessons from Previous Iterations (`scan1`–`scan40`)

\- \*\*What works:\*\* 2-out-of-3 majority voting across \*\*Gear Level\*\*, \*\*Tier Badge (`T1–T10`)\*\*, and \*\*Gear Icon\*\* (matched against the student's 3 fixed gear categories from 90 icons in `Icons/gear/`), requiring badge or icon agreement before locking `T10` (because Tesseract frequently misreads gear levels as `70`).

\- \*\*What failed (DO NOT repeat):\*\*

&#x20; - Do NOT let ZNCC on raw white-background static badge templates (`Icons/badge-tier/t1.webp`–`t10.webp`) act as the sole/primary classifier (accuracy dropped from 12/15 to 6/15 because in-game badges sit on dark pill backgrounds).

&#x20; - Do NOT enforce strict 3/3 agreement or auto-lock `T8+` solely from gear level OCR.

&#x20; - Do NOT disable gear icon matching on Slot 3 for bond-gear students; instead, mask out the bond-gear overlap region on the canvas before cropping Slot 3.

&#x20; - Do NOT upscale blurry low-resolution video crops to match high-res templates; always downscale high-res templates to match the video ROI size.



\---



\### Required Improvements (Implement All 6 Pillars)



\#### 1. Cross-Platform Auto-Anchoring \& Single-Frame Calibration (Desktop, iOS, Android)

\- \*\*Problem:\*\* Hardcoded desktop coordinates (e.g., badge X at `.537/.610/.682`) break on iOS (e.g., `.532/.596/.659`) and Android aspect ratios (16:9, 19.5:9 with notch/Dynamic Island, 20:9, tablets) or varied DPR/letterboxing. Asking users to manually drag 10 parallelogram boxes causes too much friction.

\- \*\*Solution:\*\*

&#x20; - Implement \*\*automatic UI landmark/badge-anchor detection\*\* using luminance edge/template matching on the stable `"Stats"` / equipment section header bar (and/or the 3 equipment card borders) to dynamically compute the exact equipment row origin `(x, y)` and card pitch `dx` for any aspect ratio or screen resolution.

&#x20; - Replace the 10-box manual calibration UI with \*\*zero-config auto-anchoring\*\* by default, plus \*\*at most ONE optional unified proportional grid/frame\*\* (with auto-detected initial placement) that the user can nudge only if auto-anchor confidence is low or if they want manual fine-tuning. Persist any user override keyed by video aspect ratio.



\#### 2. Hierarchical Gating \& Luma-Weighted ZNCC with Template Downscaling

\- \*\*Hierarchical Gating:\*\* Use the scanned \*\*Student Level\*\* and \*\*Gear Level\*\* caps (`T1=10, T2=20, T3=30, T4=40, T5=45, T6=50, T7=55, T8=60, T9=65, T10=70`) to hard-prune impossible tiers before scoring badges and icons. Keep \*\*2/3 majority voting\*\* and require badge or icon confirmation for `T10`.

\- \*\*Luma ZNCC + Downscaling:\*\* Mobile screen recordings use YUV 4:2:0 chroma subsampling, which smears blue/red channels while keeping luminance sharp. Compute ZNCC on a luminance-weighted feature map (`0.65 \* Luma + 0.35 \* Red`) and \*\*downscale\*\* reference templates (`Icons/gear/`, `Icons/badge-tier/`) to the exact pixel dimensions of the video ROI (preserving aspect ratio) rather than upscaling video crops.



\#### 3. Fix `T8` / `T9` / `T10` ±1 Tier Confusion

\- \*\*Gear Level Digit Template Matching:\*\* Replace or supplement Tesseract OCR on tiny `Lv.60` / `Lv.65` / `Lv.70` crops with fast, deskewed (\~13.5° italic) digit template matching specifically disambiguating `60`, `65`, and `70` (plus lower caps), eliminating false `70` reads.

\- \*\*T10 Width \& Hue/Saturation Masking:\*\* Disambiguate `T10` from `T8`/`T9` by measuring the horizontal ink-width aspect ratio of the badge text (`"T10"` is measurably wider than `"T8"`/`"T9"`) and applying a hue/saturation difference mask to separate the cyan/blue badge ink from the dark pill background and underlying gear icon art.



\#### 4. Bond Gear Slot-3 Isolation (`window.BONDGEAR`)

\- When the detected student is in `window.BONDGEAR` (63 students with a 4th bond gear slot whose `T2` badge sits right next to Slot 3's right edge, e.g., Eimi), automatically paint a neutral gray (`#9ea4ab`) mask over the 4th-slot overlap zone on the offscreen working canvas \*\*before\*\* cropping Slot 3's icon, badge, and level ROIs—even when using auto-anchoring without manual boxes.



\#### 5. Dark-Pill Badge Normalization \& IndexedDB Sample Learning

\- Fix the white-background template vs. dark-pill video mismatch by extracting foreground ink masks (normalized contrast/binarization) rather than raw background pixels when comparing against `Icons/badge-tier/`.

\- Upgrade sample learning from `localStorage` (`ba\_badgelearn`) to \*\*IndexedDB\*\* (with automatic migration from `ba\_badgelearn` if present): store high-confidence dark-pill badge patches harvested intra-video (`scan18`) and user-corrected patches from the review table (capped per tier, e.g., 12–16 samples/tier), and include them in ZNCC scoring on subsequent scans.



\#### 6. Mobile Performance \& Frame-Sampling Optimization (Prevent Timeouts on iOS/Android)

\- Eliminate redundant Tesseract OCR calls: reuse a single initialized worker, use fast canvas luma-difference frame gating to skip blurred swipe frames and avoid re-running full OCR once a stationary student's fields have reached consensus, and batch/binarize name + level crops cleanly so a 30–60 second mobile screen recording processes smoothly without browser freezes or timeouts.



\---



\### Verification Checklist

1\. Verify zero console errors and clean syntax across desktop and mobile viewport emulation.

2\. Confirm auto-anchoring dynamically adapts to both 16:9 (Desktop) and 19.5:9 / 20:9 (iOS/Android) video dimensions without requiring manual 10-box setup.

3\. Confirm Bond Gear students (e.g., Eimi) have their 4th-slot `T2` masked out so Slot 3 is not polluted.

4\. Update cache-bust tags in `index.html` (`d=20261211-scan41` / `-scan41`) and record the technical summary in `\_TEAM\_NOTES.md`.

