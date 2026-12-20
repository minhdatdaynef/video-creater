# KHUNG NỘI DUNG & KHO 60 CHỦ ĐỀ — KÊNH WIREDBIAS (ĐÃ CHỐT)

> **File nguồn cố định (Master Framework):** Mọi video sản xuất tiếp theo cho kênh **WiredBias** (`@WiredBias`, YouTube Shorts) đều phải chọn từ **3 nhóm × 20 chủ đề** bên dưới và tuân thủ đúng quy chuẩn khung này (không tự nghĩ chủ đề rời rạc ngoài khung khi chưa hoàn thành vòng test).

---

## 0. KHUNG VẬN HÀNH & QUY CHUẨN SẢN XUẤT (LOCKED)

1. **Nhịp sản xuất luân phiên 3 nhóm (1 tuần = 3 tập):**
   - **Tập thứ 1 trong tuần — Nhóm 1 (*Bẫy hành vi & Kinh tế học hành vi*):** kéo **Share / Save** + mở đường CPM cao.
   - **Tập thứ 2 trong tuần — Nhóm 2 (*Tâm lý bản thân & Giao tiếp*):** đánh trúng *"That's so me"* → kéo **Comment / Tag / Shorts Shares**.
   - **Tập thứ 3 trong tuần — Nhóm 3 (*Thí nghiệm thật & Cơ chế não/cơ thể*):** tăng uy tín khoa học → kéo **Watch Time & Follow**.
2. **Định dạng kỹ thuật chuẩn (`frame.md` v2 — Kurzgesagt-tuned):**
   - **Khung hình:** Dọc `9:16` (`1080×1920`, `30 fps`), vùng an toàn YouTube Shorts (`left: 120px`, `width: 760px`, khối chữ `288..680`, khối sơ đồ `720..1240`).
   - **Độ dài tối ưu:** `60–75 giây` (tối thiểu `1 phút / 60s`, chuẩn mục tiêu `1 phút 15 giây / 75s`; cấu trúc 6–7 beat, mỗi **8–12s** có **1 mini-hook / đổi nhịp thị giác**, không để màn hình tĩnh quá `3s` trừ câu chốt cuối `>= 2s`).
   - **Bảng màu theo khái niệm (tối đa 3 màu + mực/cảnh):** nền `#FAF9F6` (đúng 1 beat cao trào nền than `#111111`), mực `#111111`, `hot #D9381E` (nguyên nhân/vấn đề/trước), `cool #0F766E` (kết quả/đáp án/sau), `metric #1D4ED8` (mọi con số).
   - **Đồ họa & Motion:** Không nhân vật/mặt người; mỗi beat 1 ẩn dụ SVG dựng từng mảnh (*progressive reveal*, stagger `0.06–0.12s`); chữ hạ cánh đứng yên tuyệt đối; hỗ trợ **Loop Ending** hoặc **câu kích comment** ở giây cuối.
   - **Quy trình render tốc độ cao (Hướng B — Snapshot + FFmpeg Assembly):**
     1. Dựng đầy đủ HTML/SVG/GSAP trong HyperFrames và chạy `hyperframes check --json --safe-zone shorts --timeout 90000` để đảm bảo 0 lỗi layout/contrast/safe-zone/overlap.
     2. **Nhịp chụp 2 tầng (giữ Hook bén, giảm Chrome capture):**
        - **5 giây Hook đầu (`0–5s`):** chụp dày **`1.0–1.5s / tấm`** (3–4 mốc chuyển + câu sốc hiện ngay Frame 0) để giữ `Viewed vs. Swiped away > 70%`.
        - **Phần thân (`5s–cuối`):** chụp mỗi **`4–5 giây 1 tấm`** (`~17–20` tấm PNG tổng cộng thay cho 2.250 tấm).
     3. Dùng `ffmpeg` ghép chuỗi PNG mốc (`1080×1920`, `30 fps`), tự động thêm **SFX `pop` ở mỗi điểm chuyển slide + BGM trầm nhẹ** (file `bgm.mp3` hoặc nhịp xung clock nhẹ bằng `ffmpeg`) và trộn 7 đoạn giọng đọc `edge-tts` (`en-US-AndrewNeural --rate=+6%`).
3. **Đầu ra & Lịch đăng chuẩn Mỹ/Châu Âu (`1 video/ngày`):**
   - Mã nguồn HyperFrames (`index.html`, `compositions/*.html`, `frame.md`, `SPEC.md`, `STORYLINES.md`, `timeline.json`).
   - File video MP4 sạch (`1080×1920`, `30fps`) kèm voiceover + SFX/BGM qua [build_option_b.ps1](.agents/skills/yt-shorts-swiss-vector/scripts/build_option_b.ps1).
   - Bộ `thumbnails/` + file `DANG-BAI-TAP-0X.md` + luôn gửi thẳng trọn bộ thông số YouTube Studio + Hashtags ngay trong tin nhắn báo kết quả.
   - **Lịch Schedule chuẩn Mỹ/EU (giờ VN UTC+7):** T2–T7 đặt lịch **`01:30 – 03:00` sáng VN** (giao thoa tối Châu Âu `19:30–21:00 CET` + chiều-tối Mỹ `13:30–18:00 EST`); Chủ Nhật **`20:00 – 22:00` tối VN** (sáng CN Mỹ `08:00–10:00 AM EST`). Tần suất **`1 video/ngày`** (hoặc tối đa `2/ngày` cách nhau >= `6–8h` sau khi kênh ổn định).
4. **Kim chỉ nam Viết Kịch bản theo các Leader Ngành (BẮT BUỘC cho mọi tập sắp tới — CẤM mở đầu kiểu sách giáo khoa *"In 1951, psychologists..."*):**
   - **Nhóm 1 (*Bẫy hành vi, Tiền bạc & Thiết kế thao túng*) — Leader chuẩn: *Design Theory* (`3.4M` views), *Nerdwriter1* (`1.8M` views), *Practical Psychology* (`2.8M` views) + tốc độ *Business Decoded Daily*:**
     - *Góc đứng:* Đứng hẳn về phía người xem để **lật tẩy & cảnh báo** (*"How Brands/Apps Control Your Mind"*, *"Trick You"*, *"Scam"*, *"Watch Out For"*).
     - *Cấu trúc:* `0–3s` chỉ thẳng vào món đồ/giá/giao diện quen thuộc (`$9.99`, nút `Cancel`, menu bỏ `$`) → vạch cơ chế tâm lý/UI → đưa **1 bằng chứng thật** → **cao trào nền than** phơi bày quy mô hệ thống → **mẹo tự vệ ngay lập tức**.
   - **Nhóm 2 (*Tâm lý bản thân, Đọc vị & Giao tiếp*) — Leader chuẩn: *The School of Life*, *Psych2Go*, *TopThink* + phong cách *TikTok Micro-Habits*:**
     - *Góc đứng:* Chạm đúng hiệu ứng *"Ủa, tưởng chỉ có mình bị?!"* (*Barnum Effect* + ngôi `"you"` gần gũi, không phán xét).
     - *Cấu trúc:* `0–3s` gọi tên 1 thói quen/nỗi lo thầm kín (`rút điện thoại màn hình trống`, `nghiền ngẫm 3 AM`, `thích người phớt lờ mình`) → phân biệt *ảo giác cảm xúc vs. cơ chế bảo vệ của não* → chốt bằng **câu hỏi tự soi** kéo Share/Comment (`"Literally me"`).
   - **Nhóm 3 (*Lỗi não bộ, Giấc ngủ & Thí nghiệm thật*) — Leader chuẩn: *PBS BrainCraft*, *Veritasium*, *AsapSCIENCE*:**
     - *Góc đứng:* Nghịch lý khoa học đời thường + **thử nghiệm trực tiếp ngay trên màn hình** (*interactive micro-test*).
     - *Cấu trúc:* `0–3s` đặt câu đố / nghịch lý / bài test `5 giây` → để sơ đồ SVG kiểm chứng ngay lúc xem → giải thích sinh học não bộ tối giản → **Loop Ending** nối ngược về câu mở đầu để kéo Replay.
5. **Vòng lặp Audit Bắt Buộc Trước Khi Render (`Creator ↔ Anti-Linear Critic` — chi tiết tại [TWO-AGENT-WORKFLOW.md](file:///c:/Data/agency%20project/.agents/TWO-AGENT-WORKFLOW.md)):**
   - Mọi tập mới sau khi chọn từ bảng 60 chủ đề **KHÔNG được dựng TTS/HTML ngay từ nháp đầu tiên**, mà phải đi qua vòng lặp:
     `shorts-content-creator` viết bản Phi Tuyến Tính (`24–32` nhịp SVG, body `<= 2.6s/khung`) → `anti-linear-critic` **chạy lại Audit 5 cửa ải** (soi `0–5s` không spoil, xóa vùng chết `14–35s`, check AI clichés, kiểm tra Seam-Loop `<= 0.2s`) → nếu **`REVISE` (`< 9/10`)** thì trả về Creator sửa và **Audit lại từ đầu** cho tới khi đạt **`PASS` (`>= 9/10`)** mới được phép render qua `build_option_b.ps1`.

---

## TRẠNG THÁI ĐÃ DỰNG HIỆN TẠI (CẬP NHẬT LIÊN TỤC)
- ✅ **Tập 01 (tiền nhiệm):** `why-time-speeds-up/` — *Why time feels faster as you age* (30s, chuẩn cũ, không tiếng) — trùng hướng với `#50`.
- ✅ **Tập 03 (chuẩn mới):** `why-first-bite/` — *Why the first bite tastes best* (45s, `frame.md` v2, có giọng đọc `why-first-bite-andrew.mp4`, kèm `DANG-BAI-TAP-03.md`) — cùng họ cơ chế với `#6`.
- ✅ **Tập 04 / Tập A (`#1` — Nhóm 1):** `why-you-cant-stop-scrolling/` — *Why You Can't Stop Scrolling* (75s / `1p15s`, `frame.md` v2, có giọng đọc `why-you-cant-stop-scrolling-andrew.mp4`, kèm `DANG-BAI-TAP-04.md`).
- ✅ **Tập 05 / Tập B (`#2` — Nhóm 1):** `why-casinos-have-no-clocks/` — *Why Casinos Have No Clocks or Windows* (68s / `1p08s`, `frame.md` v2 Hướng B + SFX/BGM, có giọng đọc `why-casinos-have-no-clocks-andrew.mp4`, kèm `DANG-BAI-TAP-05.md`).
- ✅ **Tập 06 (`#21` — Nhóm 2):** `why-you-stay-up-late/` — *Why You Stay Up Late Even When Exhausted* (66s / `1p06s`, `frame.md` v2 Hướng B + SFX/BGM, có giọng đọc `why-you-stay-up-late-andrew.mp4`, kèm `DANG-BAI-TAP-06.md`).
- ✅ **Tập 07 (`#41` — Nhóm 3):** `why-7-people-lied-asch-experiment/` — *7 Actors Lied to Test 1 Person's Eyes* (67s / `1p07s`, `frame.md` v2 Hướng B + SFX/BGM, có giọng đọc `why-7-people-lied-asch-experiment-andrew.mp4`, kèm `DANG-BAI-TAP-07.md`).
- ✅ **Tập 08 (`#4` — Nhóm 1):** `why-medium-popcorn-exists/` — *Why the Medium Popcorn Costs Almost as Much as Large* (75s / `1p15s`, `frame.md` v2 Hướng B + SFX/BGM, có giọng đọc `why-medium-popcorn-exists-andrew.mp4`, kèm `DANG-BAI-TAP-08.md`).
- ✅ **Tập 09 (`#7` — Nhóm 1):** `why-losing-hurts-twice/` — *Why You Hate Losing $20 More Than Winning $20* (73s / `1p13s`, `frame.md` v2 Hướng B + SFX/BGM, có giọng đọc `why-losing-hurts-twice-andrew.mp4`, kèm `DANG-BAI-TAP-09.md`).
- ✅ **Tập 10 (`#16` — Nhóm 1 | Non-Linear Audit `9.2/10 PASS`):** `how-apps-trap-you-online/` — *How Apps Trap Your Credit Card in 1 Tap* (`61.1s`, `29` khung SVG, Seam-Loop, `how-apps-trap-you-online-andrew.mp4`, kèm `DANG-BAI-TAP-10.md`).
- ✅ **Tập 11 (`#24` — Nhóm 2 | Non-Linear Audit `9.3/10 PASS` · Bản mới Hybrid Doodle Mascot `24fps` liên tục):** `why-you-check-phone-alone/` — *Why You Pretend to Check Your Phone Walking Alone* (`48.83s`, `24 fps` chuyển động liên tục, Seam-Loop, `why-you-check-phone-alone-andrew.mp4`, kèm `DANG-BAI-TAP-11.md`).
- ✅ **Tập 12 (`#6` — Nhóm 1 | Non-Linear Audit `9.4/10 PASS` · Hybrid Doodle Mascot `24fps` liên tục):** `why-milk-costs-80/` — *Why You Went for Milk and Spent $80* (`50.2s`, `24 fps` chuyển động liên tục, Seam-Loop, `why-milk-costs-80-andrew.mp4`, kèm `DANG-BAI-TAP-12.md`).
- ✅ **Tập 13 (`#42` — Nhóm 3 | Non-Linear Audit `9.3/10 PASS` · Hybrid Doodle Mascot `24fps` liên tục):** `why-doors-erase-memory/` — *Why Walking Through a Door Erases Your Brain* (`52.21s`, `24 fps` chuyển động liên tục, Seam-Loop, `why-doors-erase-memory-andrew.mp4`, kèm `DANG-BAI-TAP-13.md`).
- ⬜ **Đã có kịch bản phác sẵn chờ dựng:** Nhóm 1 (`#8` trong `SCRIPTS-NHOM1-BAY-HANH-VI.md`) và `#22` (*Why Procrastination Isn't Laziness* — Tập 02 cũ).

---

## NHÓM 1: Bẫy Hành Vi, Tiền Bạc & Thiết Kế Đánh Lừa Não (20 tập — chuẩn YouTube Shorts)
*Mục tiêu: Dựa theo các chủ đề triệu view thực tế trên YouTube (*Menu Engineering, Supermarket Traps, Behavioral Economics*) — ai đi ăn, đi siêu thị, mua hàng hay lướt điện thoại cũng gặp.*

| # | 🇬🇧 Tiêu đề / Hook chính | 🇻🇳 Ý chính & Tên hiệu ứng | Sơ đồ SVG gợi ý (`frame.md` v2) |
|---|---|---|---|
| **1** | **Why You Can't Stop Scrolling** *(✅ Đã dựng — Tập 04)* | Phần thưởng ngẫu nhiên (*Variable Ratio Schedule*) | Thanh dopamine bật vọt ở ô `?` ngẫu nhiên vs `100%` |
| **2** | **Why Casinos Have No Clocks or Windows** *(✅ Đã dựng — Tập 05)* | Mất cảm nhận thời gian (*Temporal Distortion*) | Mặt đồng hồ mất kim + đèn đứng yên lúc 2PM vs 3AM |
| **3** | **The Dollar Sign Trick Restaurants Use on Menus** *(YouTube Viral)* | Xóa ký hiệu `$` giảm nỗi đau chi tiêu (*Menu Engineering*) | Hai dòng menu: `$24.00` (đỏ) vs `24` (sạch) → tăng mức gọi món |
| **4** | **Why the Medium Popcorn Costs Almost as Much as Large** *(✅ Đã dựng — Tập 08)* | Hiệu ứng mồi nhử (*Decoy Effect* — Ariely) | 3 cột giá `$4` / `$7` (mồi) / `$7.50` đẩy chọn `Large` |
| **5** | **The 1-Cent Trick Stores Use to Hack Your Brain** *(Shorts Viral — Business Decoded)* | Hiệu ứng chữ số bên trái (*Left-Digit Bias* — `.99`) | Thanh số `$10.00` tụt 1 xu thành `$9.99`, não chỉ khóa cột trái `9` |
| **6** | **Why You Went for Milk and Spent $80** *(✅ Đã dựng — Tập 12)* | Thiết kế mê cung siêu thị (*Gruen Effect*) | Hybrid Doodle Mascot + Sơ đồ lối đi & xe đẩy 2X |
| **7** | **Why You Hate Losing \$20 More Than Winning \$20** *(✅ Đã dựng — Tập 09)* | Ác cảm mất mát (*Loss Aversion* — Kahneman) | Hai cột đối xứng: `1× JOY (+$20)` vs `2× PAIN (-$20)` |
| **8** | **Stop Finishing Bad Movies (The Sunk Cost Trap)** *(Shorts Hook)* | Ngụy biện chi phí chìm (*Sunk Cost Fallacy*) | `60 MIN GONE` kéo thêm `60 MIN WASTED TOO` thành `120 MIN` |
| **9** | **Why Free Samples Make You Spend More** | Quy luật đáp trả (*Reciprocity Rule* — Cialdini) | Cân đòn bẩy: nhận `FREE $1` → bên kia tự đặt `BUY $25` |
| **10** | **Why "Only 2 Left" Makes You Buy Instantly** | Hiệu ứng khan hiếm (*Scarcity Principle*) | Thanh tồn kho tụt `10 → 2` làm thanh nhu cầu nhảy vọt |
| **11** | **Why Grocery Carts Keep Getting Bigger** *(Shorts Viral)* | Áo giác giỏ trống (*Empty-Cart Bias*) | Xe đẩy `2×` size trông trống trơn khiến não ép bỏ thêm hàng |
| **12** | **Why "Free Shipping" Beats a \$5 Discount** | Sức mạnh số 0 (*Zero-Price Framing*) | So sánh 2 giỏ: `$20 + $5 ship` vs `$25 + FREE ship` |
| **13** | **Why Too Many Choices Freeze Your Brain** | Nghịch lý lựa chọn (*Paradox of Choice* — Jam Study) | Gian hàng `24` lựa chọn bán ít hơn hẳn gian hàng `6` lựa chọn |
| **14** | **Why Stores Put Expensive Brands at Eye Level** *(Shorts Viral)* | Vùng tâm điểm kệ hàng (*Bullseye Zone*) | Kệ ngang mắt `$$$` vs kệ dưới cùng `$` rẻ hơn 40% |
| **15** | **Why Supermarkets Play Slow Music Under 72 BPM** *(Shorts Viral)* | Nhịp chậm giữ chân (*Slow-Tempo Pacing*) | Nhạc `< 72 BPM` kéo tốc độ đi chậm `38%` → doanh thu tăng |
| **16** | **How Apps Trap Your Credit Card in 1 Tap** *(✅ Đã dựng — Tập 10)* | Bẫy giao diện *Roach Motel, Confirmshaming & Forced Continuity* | Nút `START FREE` 1s vs `CANCEL` 20 clicks + `11%→42%` + ngày 6 im bặt |
| **17** | **Why Small Floor Tiles Make You Shop Slower** *(Shorts Viral)* | Ảo giác tốc độ xe đẩy (*Tile Vibration Trick*) | Gạch nhỏ kêu `click-click` nhanh khiến bạn tưởng mình đi quá vội |
| **18** | **Why Fast Food Uses Red and Yellow Everywhere** | Tâm lý học màu sắc & nhịp gấp (*Color Arousal*) | Khung đỏ/vàng đẩy nhịp ăn nhanh vs xanh giữ ngồi lâu |
| **19** | **Why You Blindly Click "Accept All" in 0.5 Seconds** *(Shorts Hook)* | Kiệt sức quyết định (*Decision Fatigue*) | Pin tập trung cạn dần qua 20 pop-up → bấm bừa nút sáng |
| **20** | **Why Sale Tags Always Show a Crossed-Out Price** | Tương phản giá (*Price Contrast Bias*) | Số `$120` gạch ngang đỏ làm số `$79` bật sáng xanh |

---

## NHÓM 2: Tâm Lý Bản Thân, Đọc Vị & Giao Tiếp (20 tập — Tuyến *Mind Hacks* YouTube Shorts)
*Mục tiêu: Dựa trực tiếp trên các tuyến YouTube Shorts `100k–1M+` về tâm lý đời thường, thói quen và giao tiếp — mở đầu bằng câu đọc vị hoặc thách thức trực diện bằng ngôi "you".*

| # | 🇬🇧 Tiêu đề / Hook chính | 🇻🇳 Ý chính & Tên hiệu ứng | Sơ đồ SVG gợi ý (`frame.md` v2) |
|---|---|---|---|
| **21** | **Why You Stay Up Late Even When Exhausted** *(✅ Đã dựng — Tập 06)* | Trì hoãn giờ ngủ trả thù (*Revenge Bedtime Procrastination*) | Thanh `8h–22h` thuộc về việc/học; `23h–2h` là ô tự do duy nhất |
| **22** | **You're Not Lazy: Your Brain Is Dodging Fear** *(Shorts Viral)* | Né cảm xúc khó chịu (*Emotional Regulation*) | Cân đòn bẩy: `Stress bắt đầu` nặng hơn `Lợi ích` → chia nhỏ `2 min` |
| **23** | **Why Your Brain Won't Shut Up at 2 AM** *(Shorts Viral)* | Vòng lặp nghiền ngẫm (*Rumination Loop*) | Tiếng ồn ban ngày che sóng; đêm yên tĩnh → suy nghĩ lặp vô tận |
| **24** | **Why You Pretend to Check Your Phone Walking Alone** *(✅ Đã dựng — Tập 11)* | Hiệu ứng tâm điểm (*Spotlight Effect / Phone Shield*) | Bài test `2 shoes` → `<50% vs 2X` → tín hiệu `STAY AWAY` → `0 HEADS TURN` |
| **25** | **Why People Mirror Your Body Language When They Like You** *(Shorts Viral)* | Hiệu ứng tắc kè hoa (*Chameleon Effect*) | Hai biểu tượng tư thế tự đồng bộ góc nghiêng sau `10s` nói chuyện |
| **26** | **Why Your Brain Won't Let You Forget 1 Unfinished Task** *(Shorts Hook)* | Hiệu ứng Zeigarnik (*Zeigarnik Effect*) | Hai hàng "tab": việc `DONE` đóng gọn, việc `OPEN` nhấp nháy chiếm RAM |
| **27** | **Why People Who Know Least Act Most Confident** *(Shorts Viral)* | Hiệu ứng Dunning-Kruger (*Dunning-Kruger Effect*) | Đường cong kinh nghiệm: đỉnh "Mt. Stupid" ở đầu vs "Valley of Despair" |
| **28** | **Why Hearing a Lie 3 Times Makes It Feel True** *(Shorts Hook)* | Hiệu ứng ảo giác sự thật (*Illusion of Truth Effect*) | Câu nói lặp `1× → 2× → 3×` biến thanh "Quen thuộc" thành "Sự thật" |
| **29** | **Why Asking for a Small Favor Makes People Like You** *(Shorts Hook)* | Hiệu ứng Ben Franklin (*Ben Franklin Effect*) | Vòng lặp nhận thức: `Tôi đã giúp X` → não tự hợp lý hóa `Vì tôi quý X` |
| **30** | **Why Your Brain Only Trusts Facts That Agree With You** *(Shorts Viral)* | Thiên kiến xác nhận (*Confirmation Bias*) | Bộ lọc giữ `100%` tin hợp ý và chặn `0%` bằng chứng trái chiều |
| **31** | **Why First Impressions Are Almost Impossible to Erase** *(Shorts Hook)* | Hiệu ứng hào quang (*Halo Effect*) | Một điểm sáng đầu tiên phủ màu lên toàn bộ 5 ô tính cách phía sau |
| **32** | **Why 1 Negative Comment Hurts More Than 10 Compliments** *(Shorts Viral)* | Thiên kiến tiêu cực (*Negativity Bias*) | Cân đòn bẩy: `10` lời khen xanh vẫn nhẹ hơn `1` lời chê đỏ |
| **33** | **Why Hearing Something Often Makes You Like It** *(Shorts Hook)* | Hiệu ứng tiếp xúc thuần túy (*Mere Exposure Effect*) | Số lần gặp `1 → 5 → 10` nâng thanh thiện cảm từ `MEH` lên `LIKE` |
| **34** | **Why You Suddenly See Something Everywhere** *(Shorts Viral)* | Ảo giác tần suất (*Baader-Meinhof Phenomenon*) | Bộ lọc radar tắt 99% xung quanh, chỉ khóa đúng mẫu vừa chú ý |
| **35** | **Why People Freeze When Someone Needs Help in a Crowd** *(Shorts Hook)* | Hiệu ứng người ngoài cuộc (*Bystander Effect*) | Trách nhiệm `100%` khi 1 mình bị chia nhỏ thành `10%` giữa 10 người |
| **36** | **Why Mixed Signals Make People Obsess** *(Shorts Viral)* | Củng cố ngắt quãng (*Intermittent Reinforcement*) | Phản hồi đều `100%` → bình tĩnh; lúc có lúc mất → nghĩ nhiều gấp 2× |
| **37** | **Ask for Too Much First: The Weird Persuasion Trick** *(Shorts Hook)* | Chiến thuật cửa-trước-mặt (*Door-in-the-Face*) | Yêu cầu lớn `100` bị từ chối → yêu cầu `20` ngay sau trông nhỏ hẳn |
| **38** | **How One Tiny Favor Unlocks a Huge "Yes"** *(Shorts Hook)* | Chiến thuật chân-trong-cửa (*Foot-in-the-Door*) | Bậc thang 3 nấc: cam kết nhỏ `5%` mở khóa `50%` và `100%` |
| **39** | **Why 4 Seconds of Silence Feels So Uncomfortable** *(Shorts Viral)* | Áp lực khoảng lặng (*4-Second Silence Rule*) | Thanh đếm `0s → 4s` không âm thanh đẩy áp lực buộc bên kia nói tiếp |
| **40** | **Why Being Left Out Physically Hurts Your Brain** *(Shorts Viral)* | Đau xã hội trùng đau thể xác (*Social Pain / dACC*) | 2 tín hiệu `Physical Pain` & `Rejection` hội tụ vào cùng 1 vùng não |

---

## NHÓM 3: Lỗi Hệ Thống Não Bộ, Bài Test 5 Giây & Thí Nghiệm Thật (20 tập — Tuyến *Brain Glitch* YouTube Shorts)
*Mục tiêu: Học trực tiếp từ các YouTube Shorts triệu view dạng "Your brain has a glitch" và "Try this 5-second test" — tò mò tột độ, trực quan qua SVG và có Loop Replay.*

| # | 🇬🇧 Tiêu đề / Hook chính | 🇻🇳 Ý chính & Tên hiệu ứng/Thí nghiệm | Sơ đồ SVG gợi ý (`frame.md` v2) |
|---|---|---|---|
| **41** | **7 Actors Lied to Test 1 Person's Eyes** *(✅ Đã dựng — Tập 07)* | Thí nghiệm tuân thủ Asch 1951 (*Asch Conformity*) | 7 ghế chọn sai vạch `A`; ghế cuối `YOU` phân vân rồi đổi theo |
| **42** | ✅ **Why Walking Through a Door Erases Your Brain** *(Shorts Viral · Tập 13)* | Hiệu ứng ngưỡng cửa (*Doorway Effect*) | Khung cửa cắt đứt dòng dữ liệu "Event Model" và reset sang tab mới (`why-doors-erase-memory/`) |
| **43** | **The Weird Reason You Hate Your Own Recorded Voice** *(Shorts Viral)* | Dẫn truyền qua xương (*Bone Conduction*) | Hai đường âm: ngoài không khí vs rung qua xương sọ tạo âm trầm giả |
| **44** | **Try Not to Yawn While Watching This** *(Shorts Viral)* | Nơ-ron gương & làm mát não (*Mirror Neurons*) | Tín hiệu `YAWN` từ điểm `1` lan truyền qua chuỗi node `2 → 3 → 4` |
| **45** | **Try This 5-Second Brain Glitch Test** *(Shorts Interactive)* | Hiệu ứng Stroop (*Stroop Interference Effect*) | Chữ `RED` tô màu xanh làm phản xạ đọc nhảy từ `0.4s` lên `1.1s` |
| **46** | **Why a Chair in the Dark Looks Like a Person** *(Shorts Viral)* | Ảo giác nhận diện mối nguy (*Pareidolia / Predictive Brain*) | 90% bóng tối + 1 đường viền → não tự vẽ thành "NGƯỜI" để phòng vệ |
| **47** | **Why Songs Get Stuck in Your Head on Repeat** *(Shorts Viral)* | Vòng lặp bài hát (*Earworm / Zeigarnik Audio Loop*) | Đoạn điệp khúc thiếu nốt kết → não tự tua đi tua lại để tìm đoạn kết |
| **48** | **Why You Forget Everything You Studied by Tomorrow** *(Shorts Viral)* | Đường cong quên (*Ebbinghaus Forgetting Curve*) | Đường nhớ tụt `100% → 20%` sau 24h vs ôn lặp lại giữ ở `85%` |
| **49** | **Why Your Brain Ignores Your Own Nose** *(Shorts Hook)* | Thích nghi cảm giác (*Sensory Adaptation*) | Tín hiệu đứng yên `100%` bị bộ lọc gạch xuống `0%` vì không đổi |
| **50** | **Why Déjà Vu Happens in Less Than 1 Second** *(Shorts Hook)* | Lỗi định tuyến trí nhớ (*Memory Routing Glitch*) | Tín hiệu hiện tại đi nhầm đường vào thư mục `PAST` trước khi qua `NOW` |
| **51** | **Why 3 Seconds of Danger Feels Like 30 Seconds** *(Shorts Hook)* | Não ghi mật độ ký ức dày hơn (*Amygdala Encoding*) | Trục 3 giây: bình thường ghi `3` mốc, lúc nguy hiểm ghi `15` mốc |
| **52** | **Why You Feel Your Phone Buzz When It Didn't** *(Shorts Viral)* | Rung ảo (*Phantom Vibration Syndrome*) | Ma sát nhẹ bị bộ lọc nhạy quá mức gắn nhầm nhãn `ALERT` |
| **53** | **Why 1 Hour of Gaming Feels Like 5 Minutes** *(Shorts Viral)* | Chú ý hướng ngoại vs hướng nội (*Time Perception*) | Khi cột `Focus` đầy `100%`, đồng hồ bị phớt lờ vs lúc chán nhìn giờ liên tục |
| **54** | **Your Favorite Childhood Memory Might Be Fake** *(Shorts Viral)* | Ký ức tái tạo (*Reconstructive Memory*) | Mỗi lần mở file ký ức là 1 lần lưu đè thêm chi tiết mới sai lệch |
| **55** | **Why "Don't Think of a Pink Elephant" Fails** *(Shorts Interactive)* | Quá trình trớ trêu (*Ironic Process Theory*) | Bộ kiểm tra phải giữ ảnh "con voi" trong RAM để kiểm xem bạn quên chưa |
| **56** | **Why Your Brain Is Drunk for 15 Minutes Every Morning** *(Shorts Viral)* | Quán tính giấc ngủ (*Sleep Inertia*) | Thang sóng não từ `Deep Delta` nhảy đột ngột sang `Awake` gây trễ `15 min` |
| **57** | **Why You Can't Tickle Yourself** *(Shorts Interactive)* | Dự đoán vận động (*Cerebellum Cancellation*) | Tiểu não gửi tín hiệu hủy `Cancel` đúng bằng lực tay bạn tự tạo |
| **58** | **Why Two People Hear Completely Different Words** *(Shorts Interactive)* | Não suy đoán âm thanh (*Auditory Caching*) | Cùng 1 sóng âm, bộ lọc kỳ vọng của não chia ra 2 kết quả khác nhau |
| **59** | **Your Brain Can Only Handle 150 Real Friends** *(Shorts Hook)* | Con số Dunbar (*Dunbar's Number*) | Vòng tròn đồng tâm: lõi `5` · thân `15` · giới hạn não `150` · ngoài bị tràn |
| **60** | **Why 90% of Your Dreams Self-Delete in 5 Minutes** *(Shorts Viral)* | Tắt lưu trữ dài hạn lúc REM (*Norepinephrine Drop*) | Công tắc `SAVE TO DISK` chuyển `OFF` lúc mơ → `90%` file tự xóa khi tỉnh |
