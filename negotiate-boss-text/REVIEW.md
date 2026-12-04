# Review — Đàm phán hiệu quả với cấp trên (`negotiate-boss-text`)

## Creative calls & unbuilt storylines
- **Built:** Option A (*Lật ngược cuộc họp 1-1 bằng chữ biến hình*) — 100% thuần typography theo phong cách Swiss editorial poster (`#FAF9F6` luân phiên colour-flood `#111111`, nhấn `#D9381E` / `#FF5A36` / `#1D4ED8`), không chứa hình người hay nhân vật.
- **Not built:** Option B (*Đếm ngược 5 giây trước cửa phòng họp*) và Option C (*Chia đôi màn hình: Bản năng vs Chiến lược*), đã lưu trong `STORYLINES.md`.

## Measured vs looked at
- **Measured (`hyperframes check --json`):** `0` lỗi lint, `0` lỗi runtime, `0` lỗi layout (`totalIssueCount: 0`), `34/34` mẫu kiểm tra tương phản đạt chuẩn, `0` cảnh báo `line_unread`, `dead_stretch`, `text_below_floor`, hay `first_frame_empty`.
- **Looked at (`snapshot --at`):** Đã kiểm tra ảnh chụp ở cả 5 cảnh; phát hiện và sửa triệt để lỗi đè dòng ở cảnh `shift.html` (giảm cỡ chữ `.sh-new` từ `88px` xuống `74px` và đặt `.sh-note` xuống `870px`), kéo dài thời lượng đọc ở `hook.html` và điều chỉnh nhịp ở `options.html`.
- **Not heard (sound):** Xuất bản không âm thanh (`film_silent` giữ có chủ đích theo `references/sound.md` §3 vì chưa cấu hình nguồn BGM/TTS ngoài). Có thể thêm nhạc nền bằng `<audio id="bgm" data-start="0" data-volume="0.25" src="assets/bgm.mp3"></audio>` trong `index.html`.

## Weakest shot & future improvements
- Nếu bổ sung nhạc nền tiết tấu rõ (~110 BPM) và tiếng gõ nhẹ/whoosh ở các cú gạch đỏ (`strike`) thì nhịp chuyển cảnh sẽ sắc hơn nữa.
