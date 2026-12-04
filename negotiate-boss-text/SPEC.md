GOAL:    Người xem nắm ngay 4 nguyên tắc đàm phán hiệu quả với cấp trên chỉ qua chuyển động chữ thuần túy (không chứa người hay nhân vật).
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    30 s x 30 fps = 900 frames (silent local render)
LOOK:    Swiss editorial kinetic typography;
         ground #FAF9F6 (sáng) luân phiên colour-flood #111111 (cảnh 4);
         ink #111111 (trên sáng) và #FAF9F6 (trên tối), muted #52525B / #A1A1AA;
         accent #D9381E (trên sáng) và #FF5A36 (trên tối), số liệu #1D4ED8;
         display Montserrat 900 at 84-136px (-0.035em tracking), body Montserrat 600 at 40-54px, metrics JetBrains Mono 700 at 88-112px;
         no cards/boxes, chỉ dùng chữ thuần, thanh gạch ngang đỏ 8px và đường kẻ phân tách 2-6px
OBJECTS: 100% pure text, typographic rules, strike-through bars, typographic underline highlights (không người, không avatar, không icon minh họa)
MOTION:  enter: power4.out (10-16 frames); strike/underline reveal: scaleX power3.out (10-12 frames); exit: power3.in (6-9 frames); landed titles hold dead still
SHOTS:   Shot 1 (f0-f96, 0-3.2s): hook — "ĐỪNG NÓI: EM MUỐN." bị gạch đỏ -> "HÃY ĐỀ XUẤT."
         Shot 2 (f96-f288, 3.2-9.6s): shift — Nguyên tắc 1: Đổi từ "Em làm rất chăm" sang "Đội ngũ tiết kiệm 15% thời gian."
         Shot 3 (f288-f480, 9.6-16.0s): numbers — Nguyên tắc 2: Bỏ "Khá tốt · Sắp xong" -> "+24% / -3 giờ / Thứ Sáu"
         Shot 4 (f480-f684, 16.0-22.8s): options — Nguyên tắc 3 (nền #111111): Bỏ "Có hay Không" -> Phương án A vs Phương án B
         Shot 5 (f684-f900, 22.8-30.0s): close — Nguyên tắc 4: "Tóm tắt 3 dòng sau cuộc họp." -> "Đàm phán giỏi là giúp cấp trên dễ gật đầu." (giữ yên >= 2.5s)
BANNED:  hình người/nhân vật/avatar/biểu tượng khuôn mặt, nền đen có glow/neon/particles, 3 card giống nhau xếp hàng,
         chữ nhỏ <28px, chữ rung/thở sau khi hạ cánh, khung đầu tiên trống, pill chips "01 / 02", logo ghim góc
QA:      f5 (frame đầu có chữ rõ), f45 (gạch đỏ + HÃY ĐỀ XUẤT), f180 (cảnh 1 sau đổi góc nhìn),
         f390 (3 cột số liệu), f580 (nền tối Phương án A/B), f840 (câu kết giữ yên)
