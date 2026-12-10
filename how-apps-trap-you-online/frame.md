---
version: 2.0
name: Swiss Vector Explainer — YouTube Shorts (9:16) · Kurzgesagt-tuned for EXPLAIN
description: >
  Hệ thống thiết kế motion-graphics cho Shorts dọc 1080x1920, chuyên cho video GIẢI THÍCH.
  Nền giấy ấm Swiss editorial xen 1 beat nền than; chữ sans hình học sắc; số monospace;
  sơ đồ SVG phẳng viền cứng, bóng offset cứng. Mượn kỷ luật màu + độ mượt + "1 ẩn dụ/cảnh"
  của Kurzgesagt, nhưng KHÔNG nhân vật, KHÔNG nền tối toàn bộ, KHÔNG glow/particles.
unit: khung hình — 1080x1920 (9:16 YouTube Shorts, 30 fps)
principle: 1 câu hỏi · 1 ẩn dụ/beat · dựng sơ đồ từng mảnh · mã màu theo khái niệm · hạ cánh rồi đứng yên

colors:
  ground: "#FAF9F6"          # nền giấy sáng (mặc định)
  ground-dark: "#111111"     # nền than cho 1 beat cao trào
  card: "#FFFFFF"
  card-dark: "#1C1C1E"
  ink: "#111111"             # mực trung tính (khung, chữ chính)
  ink-on-dark: "#FAF9F6"
  muted: "#52525B"
  muted-on-dark: "#A1A1AA"
  # --- MÃ MÀU THEO KHÁI NIỆM (Kurzgesagt-style, dùng nhất quán) ---
  hot: "#D9381E"             # NÓNG = nguyên nhân / lực / vấn đề / "trước"
  hot-on-dark: "#FF5A36"
  cool: "#0F766E"            # LẠNH = kết quả / đáp án / "sau" / điều tốt
  cool-on-dark: "#2DD4BF"
  metric: "#1D4ED8"          # SỐ = mọi con số, %, phép đo
  metric-on-dark: "#60A5FA"
  border-subtle: "#E4E4E7"

typography:
  kicker:  { fontFamily: "JetBrains Mono", px: 30, weight: 700, tracking: "0.08em", upper: true }
  title:   { fontFamily: "Montserrat", px: 72, weight: 900, lineHeight: 1.08, tracking: "-0.03em" }
  hook:    { fontFamily: "Montserrat", px: 80, weight: 900, lineHeight: 1.06, tracking: "-0.035em" }
  claim:   { fontFamily: "Montserrat", px: 52, weight: 800, lineHeight: 1.2, tracking: "-0.025em" }
  body:    { fontFamily: "Montserrat", px: 34, weight: 600, lineHeight: 1.35 }
  metric:  { fontFamily: "JetBrains Mono", px: 64, weight: 700, lineHeight: 1.05 }
  label:   { fontFamily: "Montserrat", px: 30, weight: 700 }   # nhãn trên sơ đồ
  tag:     { fontFamily: "JetBrains Mono", px: 28, weight: 700, tracking: "0.04em" }

spacing:
  canvas-w: 1080
  canvas-h: 1920
  safe-left: 120
  safe-right: 200
  safe-width: 760
  safe-top: 288
  safe-bottom: 1280
  text-block: "288..680"     # kicker + headline + rule + claim
  stage-block: "720..1240"   # 1 sơ đồ (chiếm ~55% chiều cao khung)
  rule-height: 5
  card-radius: 14
  card-border: 4
  shadow-hard: "10px 10px 0px rgba(17,17,17,0.12)"

motion:   # chuẩn "mượt kiểu Kurzgesagt" — mọi tập dùng chung
  enter:        "power4.out, 0.28–0.42s"      # chữ/khối vào
  draw-scale:   "power3.out, 0.4–0.7s"        # vẽ/scale sơ đồ (scaleX/scaleY từ 0)
  physics:      "power2.in"                    # vật rơi/tăng tốc thật
  spring:       "back.out(1.4), chỉ cho dấu mộc/icon chốt"
  stagger:      "0.06–0.12s giữa các phần cùng nhóm"
  settle:       "sau khi hạ cánh, GIỮ YÊN tuyệt đối (không thở/rung)"
  beat-gap:     "không để >3s không có chuyển động (trừ câu chốt giữ ≥2s)"
---

# Swiss Vector Explainer — Kurzgesagt-tuned, chuyên EXPLAIN

## A. Luật BẤT BIẾN (mọi video)

1. **Nền & tương phản:** mặc định nền giấy `#FAF9F6` + mực `#111111`. Đúng **1 beat cao trào** đổi sang
   **nền than `#111111`** (chữ `#FAF9F6`, dùng `hot-on-dark` / `cool-on-dark`). Không bao giờ nền tối toàn video.
2. **Stack an toàn dọc:** mọi chữ & sơ đồ trong `left:120 · width:760 · top:288..1260`.
   - Khối chữ (288..680): kicker → headline đậm → kẻ ngang 5px → claim (≤6 từ/dòng).
   - Khối sơ đồ (720..1240): **đúng 1 sơ đồ/beat**, chiếm ~55% chiều cao.
3. **Không người / không mặc định rẻ tiền:** không mặt người, không glow/neon/particles, không gradient tím-xanh,
   không glass card, không 3 card giống hệt xếp ngang thay cho sơ đồ thật.
4. **Sàn dễ đọc:** mọi chữ cần đọc ≥28px. Mỗi dòng giữ ít nhất `0.5s + 0.3s × số_từ`.

## B. Nâng cấp theo KURZGESAGT (4 luật mới — đây là phần "chuyên Explain")

5. **KỶ LUẬT MÀU — tối đa 3 màu + mực/cảnh.** Không bao giờ nhiều hơn. Một cảnh = mực trung tính + 1 màu khái niệm
   (hot HOẶC cool) + tối đa 1 màu số. Thừa màu = rối = mất "premium".
6. **MÃ MÀU THEO KHÁI NIỆM (nhất quán toàn kênh):**
   - `hot #D9381E` = **nguyên nhân · lực · vấn đề · trạng thái "trước" · cái xấu**.
   - `cool #0F766E` = **kết quả · đáp án · trạng thái "sau" · cái tốt · lời khuyên**.
   - `metric #1D4ED8` = **mọi con số**.
   Người xem học được bảng màu này sau vài tập → hiểu nhanh hơn. (Đây là bí quyết Kurzgesagt.)
7. **DỰNG SƠ ĐỒ TỪNG MẢNH (progressive reveal):** không hiện cả sơ đồ một lúc. Vẽ từng phần đúng lúc lời nhắc tới nó
   (trục → cột 1 → nhãn → cột 2 …), stagger 0.06–0.12s. Mắt đi theo tay kể chuyện → giữ chân tốt hơn.
8. **MỘT ẨN DỤ/BEAT + KHOẢNG THỞ:** mỗi beat chỉ 1 hình ẩn dụ, nhiều whitespace, chữ to, ít chi tiết.
   Nếu thấy chật → bỏ bớt chi tiết, đừng thu nhỏ chữ.

## C. Chuẩn chuyển động (mượt, không giật — xem khối `motion` ở trên)
- Vào: `power4.out` 0.28–0.42s. Vẽ/scale sơ đồ: `power3.out` 0.4–0.7s (scaleX/scaleY từ 0, `transform-origin` đúng mép).
- `back.out(1.4)` **chỉ** cho dấu mộc/icon chốt — không lạm dụng nảy.
- Vật lý thật (rơi, tăng tốc): `power2.in`. Chuyển động đều: `linear`.
- **Hạ cánh là đứng yên** — không có chữ thở/rung sau khi vào. Không khoảng chết >3s.

## D. Thành phần dựng sẵn
- **rule:** kẻ ngang 5px `ink` (hoặc `ink-on-dark`) dưới tiêu đề, scaleX 0→1.
- **strike-bar:** 8–10px `hot`, gạch đè điều sai (scaleX 0→1).
- **underline-bar:** 9–12px `hot`, gạch chân từ khóa câu chốt (scaleX 0→1).
- **diagram-card:** nền `card`, viền 4px `ink`, bóng cứng `10px 10px 0`, `overflow:visible` cho `<svg>`.
- **Từ vựng sơ đồ cho Explain:** cột so sánh · cân đòn bẩy · đồng hồ/timeline · cây rẽ nhánh · mũi tên luồng/vòng lặp ·
  thanh tiến độ · thẻ đóng dấu. Chọn cái khớp cơ chế, mã màu theo luật 6.

## E. Checklist thiết kế trước khi render
- [ ] ≤3 màu + mực trong mỗi cảnh? (luật 5)
- [ ] Màu dùng đúng nghĩa hot/cool/metric? (luật 6)
- [ ] Sơ đồ reveal từng mảnh, không bung một lúc? (luật 7)
- [ ] Đúng 1 ẩn dụ/beat, nhiều khoảng thở, chữ ≥28px? (luật 8)
- [ ] Chuyển động mượt, hạ cánh đứng yên, không khoảng chết?
- [ ] Đúng 1 beat nền than ở cao trào?
