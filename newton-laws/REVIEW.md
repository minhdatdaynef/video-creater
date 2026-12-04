# Review — Ba Định Luật Newton (`newton-laws`)

## Creative calls & unbuilt storylines
- **Built:** Option A (*Một khối vật lý xuyên suốt 3 định luật*) theo phong cách bản vẽ kỹ thuật mực cobalt trên giấy ngà kẻ ô (`#F4EFE6`, `#15295E`, `#E04826`, `#0F766E`). Dùng cùng một khối `2 kg` đi từ cú rơi của quả táo (Hook) qua cả 3 định luật đến sơ đồ tổng kết.
- **Not built:** Option B (*Chuyện cốc cà phê trên chuyến tàu sáng*) và Option C (*Nhịp bảng đen vật lý*), đã lưu trong `STORYLINES.md`.

## Measured vs looked at
- **Measured (`hyperframes check --json`):** 0 lỗi lint, 0 lỗi runtime, 0 lỗi layout, 47/47 mẫu kiểm tra tương phản đạt chuẩn (`contrast: ok`), 0 cảnh báo `line_unread`, `dead_stretch`, `text_below_floor` hay `first_frame_empty`.
- **Looked at (`snapshot --review` & `snapshot --at`):** Đã kiểm tra trực quan contact sheet và từng khung cắt cảnh. Đã sửa toàn bộ lỗi phát hiện khi xem ảnh:
  1. `hook.html`: Chống xuống dòng nhãn `g = 9.8 m/s²` và `VẬT MẪU m` trong khối `2 kg`.
  2. `law1.html`: Chuyển nhãn trong khối từ `v = 0` sang `v = const` khi khối bắt đầu trượt thẳng đều ở `4.25s`.
  3. `law2.html`: Hạ thanh quỹ đạo `.l2-trail` xuống sát đường ray và thêm nền giấy cho nhãn `20 N` để không bị đè nét, đồng thời giữ tỉ lệ quãng đường 2:1 (`880px` vs `440px`) với gia tốc thực `power2.in`.
  4. `law3.html`: Đặt hai vector `F₁₂ = +30 N` và `F₂₁ = -30 N` vào vùng giấy trống phía trên bức tường với khung nền trắng riêng để không chồng chữ lên tường tối màu.
  5. `outro.html`: Thay 3 thẻ giống nhau bằng sơ đồ trục duy nhất gắn với khối `2 kg`, giữ `scaleX: 0.35` và khối hiện sẵn từ frame `t = 0` của cảnh để chuyển cảnh không bị trống.
- **Not heard (sound):** Bản xuất hiện tại không có âm thanh (`film_silent` giữ có chủ đích theo `references/sound.md` §3 vì chưa có tài khoản HeyGen hoặc model BGM/TTS cục bộ). Có thể thêm nhạc nền/giọng đọc bằng thẻ `<audio id="bgm" data-start="0" data-volume="0.25" src="assets/bgm.mp3"></audio>` trong `index.html`.

## Weakest shot & future improvements
- Chuyển cảnh giữa `hook` và `law1` (t=3s) và giữa `law1` và `law2` (t=10.5s) là cắt cảnh thẳng trên cùng nền giấy kẻ ô; nếu có thêm thời gian có thể làm hiệu ứng biến hình liên tục (camera pan/morph) trực tiếp giữa các đường ray và thêm voiceover tiếng Việt qua TTS + hiệu ứng âm thanh nhẹ khi chạm tường ở Định luật III.
