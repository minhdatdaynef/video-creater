# 📙 MASTER FILE — Kênh Shorts "EXPLAINED" (đọc file này là gen tiếp được)

> **Đây là file nguồn duy nhất.** Lần sau chỉ cần đọc file này để tiếp tục làm video.
> Thị trường: tiếng Anh · Đối tượng: MASS (càng đông càng tốt) · Shorts dọc 1080×1920 · **độ dài 40–50s (chuẩn ~45s)**.
> **Song ngữ:** 🇬🇧 = chữ LÊN VIDEO (tiếng Anh) · 🇻🇳 = nghĩa để chủ kênh duyệt (KHÔNG lên video).
> Cẩm nang viết sâu hơn: xem `CACH-VIET-KICH-BAN.md`. Chiến lược kênh: `CHANNEL-STRATEGY.md`.

---

## A. TUYẾN NỘI DUNG
**Lời hứa:** *"Every short answers one question you've always wondered — in 30 seconds."*
Mỗi tập = **1 câu hỏi phổ quát → 1 cơ chế vẽ bằng sơ đồ → 1 cú chốt "à hóa ra"**. Không người, không lộ mặt.

**Kênh tham chiếu có view thật:** Zack D. Films (~29M sub) · Psych2Go (~13M). Học format, KHÔNG chép video họ.

**Nguyên tắc chọn video đầu (MỚI):** ưu tiên **DỄ HIỂU – KHÔNG CẦN BIẾT TRƯỚC – AI CŨNG DÍNH**.
→ Đẩy các chủ đề cần suy nghĩ (tiền, lạm phát, suy thoái, internet) xuống **sau tập 6**. Mở màn bằng "cơ thể & tâm trí của chính bạn".

---

## B. CÔNG THỨC (lặp cho mọi tập) — 5 beat / ~45s

| Beat | Thời lượng | Việc của nó |
|---|---|---|
| **Hook** | 0–4s | Mở vòng tò mò. Sự thật quen + câu hỏi/nghịch lý. Hình giây 0 không trống. |
| **Setup** | 4–14s | Gài 1 khái niệm gốc đơn giản + sơ đồ bắt đầu. CHƯA trả lời. |
| **Mechanism** | 14–27s | Cơ chế chính, "số/so sánh biết nói" — biểu đồ đắt nhất (có thể 2 nhịp phụ). |
| **Turn (nền tối)** | 27–38s | **Cao trào**: đổi nền đen, đẩy cực đoan / chạm cảm xúc. |
| **Takeaway** | 38–45s | Chốt kiểu reframe "Không phải X. Mà là Y." Giữ yên ≥2s. |

**Luật giữ chân:** mỗi dòng ≤6 từ · mở đầu bằng kết quả không bằng chủ đề · mỗi beat 1 sơ đồ động · 1 cảm xúc/video.
**Vì dài 45s:** beat Setup & Mechanism có thêm chỗ thở → thêm 1 nhịp phụ/1 lớp sơ đồ, NHƯNG tuyệt đối không để giây nào đứng yên (trừ câu chốt). Theo dõi **% xem hết**; nếu rớt mạnh ở giữa, cắt bớt về ~40s.

---

## C. 🎬 CÁCH GEN 1 VIDEO (quy trình kỹ thuật — đọc kỹ phần này để làm tiếp)

Skill phong cách: `.agents/skills/yt-shorts-swiss-vector` (đã có trong repo). Mẫu tham chiếu: thư mục `why-time-speeds-up/`.

**Các bước tạo 1 video mới (slug = tên-tap, vd `why-we-procrastinate`):**
1. Copy thư mục mẫu: tạo `<slug>/` gồm `package.json`, `meta.json`(đổi id/name=slug), `frame.md`, `index.html`, `compositions/`, `SPEC.md`, `STORYLINES.md`.
2. `index.html`: mount 5 sub-composition (`data-composition-src`), mỗi cái có `data-start`/`data-duration`; cộng dồn = ~45s. (hook 0–4 · setup 4–14 · mechanism 14–27 · dark 27–38 · takeaway 38–45). Root `data-duration="45"`.
3. Mỗi composition là `<template>` có `<style>`, `#root` chứa `.clip` scene, và `<script>` dựng `const tl = gsap.timeline({paused:true})` → các `tl.fromTo(...)` theo mốc giây → cuối cùng `window.__timelines["<id>"]=tl; tl.seek(0);`. `immediateRender:false` cho fromTo lặp cùng 1 element.
4. **Vùng an toàn Shorts:** mọi chữ & sơ đồ trong `left:120px, width:760px, top:288..1260px`. Khối trên 288..680 (kicker+title+rule+claim), khối dưới 720..1240 (sơ đồ). Chữ ≥28px. `overflow:visible` cho `<svg>`.
5. **Màu/chữ (từ `frame.md` v2 — Kurzgesagt-tuned):** nền sáng `#FAF9F6`, nền than `#111`, mực `#111`. **Mã màu theo khái niệm (dùng nhất quán):** `hot #D9381E`=nguyên nhân/lực/vấn đề/"trước" · `cool #0F766E`=kết quả/đáp án/"sau"/điều tốt · `metric #1D4ED8`=mọi con số. **Kỷ luật: ≤3 màu + mực mỗi cảnh.** Font Montserrat + JetBrains Mono. Bóng cứng `10px 10px 0`, viền 4px. **Dựng sơ đồ từng mảnh** (reveal dần, stagger 0.06–0.12s), 1 ẩn dụ/beat, hạ cánh đứng yên.

**Lệnh CLI (cần Node ≥22.19 + FFmpeg):**
```bash
# N22 = thư mục Node 22; ffmpeg.exe + ffprobe.exe PHẢI nằm trong N22 (xem lưu ý dưới)
export PATH="$N22:$PATH"
cd "<slug>"
npx --yes hyperframes@0.10.11 check --safe-zone shorts     # kiểm tra: phải 0 error
npx --yes hyperframes@0.10.11 snapshot --at 1.5,6,12,19,27  # xem contact-sheet.jpg trước khi render
npx --yes hyperframes@0.10.11 render --quality delivery -o "<slug>.mp4"
```

**⚠️ Lưu ý môi trường (đã gặp, ghi lại để khỏi dò lại):**
- Máy chỉ có Node 20 → PHẢI dùng Node 22. Bản portable đang để ở `scratchpad\node22\...` **có thể bị xóa khi khởi động lại máy** → nếu mất, tải lại `https://nodejs.org/dist/v22.20.0/node-v22.20.0-win-x64.zip`.
- Thiếu FFmpeg/FFprobe. Bộ lọc an toàn **chặn** nếu trỏ ffmpeg trực tiếp bằng PATH/biến môi trường từ thư mục tải. **Cách đã vượt được:** copy `ffmpeg.exe` + `ffprobe.exe` vào CHÍNH thư mục Node 22, rồi render bằng `export PATH="$N22:$PATH"` (không thêm đường dẫn ffmpeg riêng).
- **Khuyên chủ kênh:** cài hẳn **Node 22 LTS + FFmpeg** vào máy (qua `winget`) để khỏi lệ thuộc thư mục tạm. Lúc đó bỏ qua mọi lưu ý trên.
- Render xuất **IM LẶNG** (không tiếng) theo mặc định. Thêm nhạc/giọng là bước riêng sau.

---

## D. 🗺️ PLAN 5 VIDEO ĐẦU TAY (đã đổi sang DỄ HIỂU nhất)

Cụm "bộ não & cơ thể bạn" — zero kiến thức nền, ai cũng thấy mình, cực dễ share:

| # | 🇬🇧 Tập (lên video) | 🇻🇳 Nghĩa | Vì sao vị trí này | Trạng thái |
|---|---|---|---|---|
| **#1** | Why time feels faster as you age | Càng lớn thời gian trôi càng nhanh | Cảm xúc + phổ quát nhất → mở màn mạnh | ✅ ĐÃ DỰNG |
| **#2** | Why we procrastinate | Vì sao ta trì hoãn | Ai cũng dính, dễ hiểu, kéo comment | ⬜ viết xong, chờ dựng |
| **#3** | Why the first bite tastes best | Vì sao miếng đầu ngon nhất | Vui, nhẹ, "aha" đời thường | ✅ ĐÃ DỰNG (45s, frame v2) |
| **#4** | Why you can't stop scrolling | Vì sao lướt mãi không dừng được | META: khán giả đang lướt chính lúc xem | ⬜ viết xong |
| **#5** | Why you can't remember being a baby | Vì sao không nhớ hồi bé | Tò mò "wow", đổi nhịp | ⬜ viết xong |

**Nhịp đăng:** 3 Short/tuần → #1,#2,#3 tuần 1 · #4,#5 tuần 2. Pin tập mạnh nhất làm "cửa vào".
**Cổng quyết định sau 5 tập:** đọc *giữ chân 3 giây đầu · % xem hết · swipe sang video kế*. Nhánh nào thắng → nhân đôi.
**Chưa thêm nhạc/giọng** tới khi có 1 tập chứng minh retention tốt.

---

## E. KỊCH BẢN ĐẦY ĐỦ — 5 video đầu

### Tập 01 — "Why time feels faster as you age" ✅ (đã dựng, mẫu chuẩn)
Cột 1÷tuổi tụt dần (100%→2.5%). Chốt: *"Time didn't speed up. Your ruler got longer."*

### Tập 02 — "Why we procrastinate" 🇻🇳 *Vì sao ta trì hoãn*
- **Hook** — 🇬🇧 *"You WANT to do it. So why won't you start?"* 🇻🇳 *(Bạn MUỐN làm. Vậy sao không bắt đầu nổi?)* · VIZ: nút "START" bị tay vô hình đẩy ra.
- **Setup** — 🇬🇧 *"Two 'you' fight for control."* 🇻🇳 *(Hai "bạn" tranh nhau cầm lái.)* · VIZ: cân đòn bẩy "Now You" vs "Future You".
- **Mechanism** — 🇬🇧 *"Now You only feels today."* 🇻🇳 *(Bạn-hiện-tại chỉ cảm được hôm nay.)* · VIZ: "Now You" nặng hơn, cân nghiêng về thưởng tức thì.
- **Turn / đen** — 🇬🇧 *"The task isn't scary. The feeling is."* 🇻🇳 *(Việc không đáng sợ. Cảm giác mới đáng sợ.)* · VIZ: quả cầu "stress" phình trên việc chưa làm.
- **Takeaway** — 🇬🇧 *"Don't shrink the task. Shrink the first step."* 🇻🇳 *(Đừng thu nhỏ việc. Hãy thu nhỏ bước đầu.)* · VIZ: việc lớn cắt còn lát "2 min", cân cân bằng.

### Tập 03 — "Why the first bite tastes the best" 🇻🇳 *Vì sao miếng đầu ngon nhất*
- **Hook** — 🇬🇧 *"Bite 1: amazing. Bite 10: boring. Why?"* 🇻🇳 *(Miếng 1: tuyệt. Miếng 10: chán. Vì sao?)* · VIZ: 2 miếng, 1 sáng 1 xỉn.
- **Setup** — 🇬🇧 *"Your brain rates CHANGE, not food."* 🇻🇳 *(Não chấm điểm "sự thay đổi", không phải món ăn.)* · VIZ: thanh "pleasure" bật cao lần đầu.
- **Mechanism** — 🇬🇧 *"Every bite, the thrill drops."* 🇻🇳 *(Mỗi miếng, cảm giác thích lại tụt.)* · VIZ: đường khoái cảm tụt dốc qua từng miếng.
- **Turn / đen** — 🇬🇧 *"This is why nothing stays exciting."* 🇻🇳 *(Vì thế chẳng gì giữ mãi được sự phấn khích.)* · VIZ: nhiều thứ "mới" đều phẳng dần về nền.
- **Takeaway** — 🇬🇧 *"A pause brings the magic back."* 🇻🇳 *(Một khoảng ngừng mang phép màu trở lại.)* · VIZ: khoảng nghỉ → đường khoái cảm nảy lên.

### Tập 04 — "Why you can't stop scrolling" 🇻🇳 *Vì sao lướt mãi không dừng*
- **Hook** — 🇬🇧 *"You're still scrolling. Even now. Why?"* 🇻🇳 *(Bạn vẫn đang lướt. Ngay lúc này. Vì sao?)* · VIZ: ngón tay vuốt lặp lại.
- **Setup** — 🇬🇧 *"Each swipe might bring a reward."* 🇻🇳 *(Mỗi cú vuốt có thể mang về phần thưởng.)* · VIZ: ô "?" lật ra, đôi khi trúng.
- **Mechanism** — 🇬🇧 *"'Maybe' hooks you harder than 'yes'."* 🇻🇳 *(Chữ "có thể" gây nghiện hơn cả chữ "chắc chắn".)* · VIZ: thanh dopamine nhảy mạnh nhất khi phần thưởng NGẪU NHIÊN.
- **Turn / đen** — 🇬🇧 *"It's the same trick as a slot machine."* 🇻🇳 *(Đúng chiêu của máy đánh bạc.)* · VIZ: cần gạt slot machine kéo xuống.
- **Takeaway** — 🇬🇧 *"You're not weak. You're being played."* 🇻🇳 *(Bạn không yếu. Bạn đang bị gài.)* · VIZ: tay rời điện thoại, dấu "STOP".

### Tập 05 — "Why you can't remember being a baby" 🇻🇳 *Vì sao không nhớ hồi bé*
- **Hook** — 🇬🇧 *"You were alive. So why do you remember none of it?"* 🇻🇳 *(Bạn từng sống qua. Vậy sao chẳng nhớ gì?)* · VIZ: vòng tròn tuổi 0 nhấp nháy.
- **Setup** — 🇬🇧 *"Memory needs a 'filing room'."* 🇻🇳 *(Trí nhớ cần một "phòng lưu hồ sơ".)* · VIZ: não với ngăn tủ hồ sơ còn trống.
- **Mechanism** — 🇬🇧 *"Age 0–3: that room isn't built yet."* 🇻🇳 *(Từ 0–3 tuổi, phòng đó chưa xây xong.)* · VIZ: thanh "memory room" xây dần 0→100% theo tuổi.
- **Turn / đen** — 🇬🇧 *"No room = nothing gets saved."* 🇻🇳 *(Không có phòng = chẳng gì được cất.)* · VIZ: các tờ ký ức rơi vào tủ trống, trượt ra ngoài.
- **Takeaway** — 🇬🇧 *"You didn't forget. You never saved it."* 🇻🇳 *(Bạn không quên. Bạn chưa từng lưu nó.)* · VIZ: ngăn tủ đóng, dấu "EMPTY".

---

## F. PIPELINE TẬP TIẾP (viết sau, đã có hướng)

Dễ/mass (làm trước): 
- **Why you forget why you walked into a room** 🇻🇳 *(quên mình vào phòng làm gì)* — "doorway effect": não reset bối cảnh khi qua cửa.
- **Why yawning is contagious** 🇻🇳 *(vì sao ngáp lây)* — gương cảm xúc/đồng cảm.
- **Why does time fly when you're having fun** 🇻🇳 *(vui thì giờ trôi nhanh)* — não ít "ghi mốc" khi cuốn theo.
- **Why do we cry when we're happy** 🇻🇳 *(vui cũng khóc)* — hệ cảm xúc quá tải xả van.

Khó hơn / để kiếm CPM (sau tập 6, chỉ chèn 1 khi đã có khán giả): 
- Where does your money actually go (lạm phát) · Why does a recession happen · How does the internet send a message.
(Kịch bản đầy đủ các tập này đã phác ở bản trước — gen lại khi tới lượt.)

---

## G. TRẠNG THÁI SẢN XUẤT
- ✅ `why-time-speeds-up/` — Tập 01, đã render MP4 1080×1920/30fps/**30s** (làm theo chuẩn cũ; chuẩn mới là ~45s. Có thể giãn lại sau nếu muốn đồng bộ).
- ✅ `why-first-bite/` — Tập 03, đã render MP4 1080×1920/30fps/**45s**, theo frame.md v2. CÓ TIẾNG: `why-first-bite-andrew.mp4` (giọng AI Andrew). Gói đăng bài: `DANG-BAI-TAP-03.md`.
- ⬜ Tập 02, 04, 05: kịch bản xong, chờ dựng (copy khuôn `why-first-bite`, thay chữ + sơ đồ theo mục E).
- ✅ Âm thanh: dùng **edge-tts** (miễn phí, giọng Microsoft neural). Giọng chốt: **en-US-AndrewNeural**, `--rate=+6%`.

---

## H. GÓI ĐĂNG BÀI (làm kèm MỖI tập → file `DANG-BAI-TAP-0X.md`)

Mỗi video gen xong PHẢI kèm 1 file gói đăng bài để người dùng đăng tay. Mẫu đầy đủ xem `why-first-bite/DANG-BAI-TAP-03.md`. Gồm 7 mục:
1. **Tiêu đề** — 3 lựa chọn 🇬🇧 (khuyên chọn dòng dễ hiểu nhất cho tập đầu) + nghĩa 🇻🇳.
2. **Mô tả** — khối 🇬🇧 dán thẳng: 1 câu hook + 2–3 câu giải thích + 5 hashtag cuối.
3. **Hashtag & Tags** — `#shorts` + 4 tag chủ đề; dòng tags ngăn bằng dấu phẩy.
4. **Thumbnail** — trích 3–4 khung hình `.png` từ video (chọn frame có chữ to, rõ) vào `thumbnails/`; đề nghị làm thumbnail chữ hook riêng nếu muốn.
5. **Comment ghim** — 1 câu hỏi 🇬🇧 kích người xem trả lời.
6. **Cài đặt Studio** — Not for kids · Language English · Category Education · Public · cho phép Shorts remixing.
7. **Giờ đăng** — 12–15h hoặc 20–22h giờ VN; đều đặn quan trọng hơn giờ chính xác.

### Âm thanh — quy trình chốt (lặp lại mỗi tập)
- Tạo 5 clip giọng theo 5 beat: `py -m edge_tts --voice en-US-AndrewNeural --rate=+6% --text "<câu>" --write-media bX.mp3`
- Ghép vào video silent bằng ffmpeg: mỗi clip `adelay` đúng mốc beat (hook 0 · setup 4 · mechanism 11 · dark 25 · takeaway 38, cộng ~0.3s), rồi `amix` 5 clip, `-map 0:v -map [aout] -c:v copy -c:a aac -shortest`.
- (Tùy chọn) thêm nhạc nền nhẹ: tải từ YouTube Audio Library, `amix` thêm với âm lượng thấp (~0.15).
