GOAL:    Người xem hiểu trực quan bản chất nhân-quả của 3 định luật Newton qua chuyển động liên tục của cùng một khối vật lý m trên mặt bàn thí nghiệm kỹ thuật.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    30 s x 30 fps = 900 frames (silent local render; âm thanh có thể thêm sau qua <audio> hoặc HeyGen/TTS)
LOOK:    ground #F4EFE6 với lưới kỹ thuật 48px (1px rgba(21,41,94,0.08)) và trục chuẩn 2px;
         ink #15295E, secondary ink #475569;
         accents: #E04826 (vector lực F và điểm nhấn), #0F766E (vector phản lực -F và kết luận);
         display face Montserrat 800/900 at 68-96px (-0.03em tracking), body Montserrat 600 at 32-38px, formula JetBrains Mono 700 at 40-64px;
         medium: bản vẽ kỹ thuật mực cobalt trên giấy ngà, viền 3-4px, bóng đổ cứng 6px 6px 0px rgba(21,41,94,0.14), không glow/blur shadow
OBJECTS: Quả táo đỏ (#E04826, cuống #0F766E), thước đo chia vạch mm/cm, khối thí nghiệm vuông 2kg và 4kg (viền #15295E 4px, nhãn đậm),
         tấm thảm kéo (ĐL I), 2 đường ray so sánh song song (ĐL II), bức tường đệm lò xo đàn hồi + cặp vector mũi tên đối xứng F12 / F21 (ĐL III)
MOTION:  enter: power4.out (12-16 frames); object impact/physics: power2.in (tăng tốc thực) và linear (chuyển động thẳng đều);
         spring: back.out(1.3) chỉ dùng cho nảy cơ học nhẹ; exit: power3.in (8-10 frames)
SHOTS:   Shot 1 (f0-f90, 0-3.0s): Hook — Quả táo rơi xuống thước đo trên bàn và hóa thành khối 2 kg; tiêu đề "Ba quy luật chi phối mọi chuyển động"
         Shot 2 (f90-f315, 3.0-10.5s): Định luật I (Quán tính) — Giật nhanh tấm thảm, khối 2 kg đứng im; đẩy nhẹ 1 lần, khối trượt thẳng đều
         Shot 3 (f315-f570, 10.5-19.0s): Định luật II (F = m·a) — Cùng lực đẩy 20 N, khối 2 kg tăng tốc gấp đôi khối 4 kg trên 2 đường ray song song
         Shot 4 (f570-f795, 19.0-26.5s): Định luật III (Lực & Phản lực) — Khối 2 kg lao vào tường đàn hồi, cặp vector đỏ/xanh bằng nhau bật ngược chiều F12 = -F21
         Shot 5 (f795-f900, 26.5-30.0s): Kết — Tóm tắt một trục liên kết 3 trạng thái và câu chốt giữ yên >= 2.2s
BANNED:  nền tối/đen trống với hạt bay lơ lửng, glow/neon, gradient tím/xanh, glass cards, 3 card giống nhau xếp ngang thay cho minh họa vật lý,
         chữ nhỏ <28px, chữ rung/thở sau khi hạ cánh, khung hình đầu tiên trống trơn, logo ghim góc
QA:      f5 (hook frame đầu không trống), f50 (táo thành khối 2kg + chữ), f165 (thảm trượt mà khối đứng im), f260 (trượt thẳng đều),
         f430 (so sánh 2kg vs 4kg đang tăng tốc), f665 (va chạm tường với 2 mũi tên đối xứng), f850 (khung kết rõ nét ở 1080p và 360px)
