GOAL:    Người xem vừa đọc 4 nguyên tắc đàm phán vừa nhìn thấy cơ chế minh họa trực quan (không chứa người) qua biểu đồ, cân đòn bẩy, cây quyết định và bản tóm tắt email.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    30 s x 30 fps = 900 frames (silent local render)
LOOK:    ground #FAF9F6 (cảnh 1,2,3,5) và colour-flood #111111 (cảnh 4);
         ink #111111 (sáng) / #FAF9F6 (tối), accent #D9381E / #FF5A36, metric #1D4ED8 / #60A5FA;
         display Montserrat 900 at 74-112px, body Montserrat 600 at 36-42px, metrics JetBrains Mono 700 at 76-96px;
         illustrations: crisp SVG diagrams 4-6px stroke, flat fills, hard offset shadow 8px 8px 0px rgba(17,17,17,0.12)
OBJECTS: Bong bóng thoại vs Tờ đề xuất (Hook), Cân đòn bẩy Cá nhân vs Đội ngũ (Law 1),
         Biểu đồ cột + Đồng hồ cắt lát + Thanh mốc tiến độ (Law 2), Cây quyết định rẽ 2 nhánh A/B (Law 3),
         Thẻ Email 3 dòng + Dấu mộc ĐÃ CHỐT (Law 4)
MOTION:  enter power4.out (10-16f); vector draw/scale power3.out (12-18f); bounce back.out(1.4) chỉ cho dấu mộc/icon; landed titles hold dead still
SHOTS:   Hook (0-3.2s) | Shift (3.2-9.6s) | Numbers (9.6-16.0s) | Options (16.0-22.8s) | Close (22.8-30.0s)
BANNED:  hình người/nhân vật/avatar, glow/neon/particles, 3 card giống hệt nhau, chữ <28px, chữ rung/thở sau khi hạ cánh
QA:      Kiểm tra không đè chữ lên hình SVG ở cả 5 cảnh; kiểm tra tương phản nền tối cảnh 4
