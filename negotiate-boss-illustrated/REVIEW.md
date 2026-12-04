# Review — Đàm phán hiệu quả với cấp trên (Có minh họa vector, `negotiate-boss-illustrated`)

## Creative calls & unbuilt storylines
- **Built:** Option A (*Văn bản + Đồ họa minh họa cơ chế đàm phán, không chứa người*): tờ đề xuất đóng dấu (Hook), cân đòn bẩy (Nguyên tắc 1), biểu đồ cột + lát cắt đồng hồ + đường tiến độ (Nguyên tắc 2), cây quyết định rẽ 2 nhánh trên nền tối `#111111` (Nguyên tắc 3), thẻ email 3 dòng đóng dấu chốt (Nguyên tắc 4).
- **Not built:** Option B (*Checklist 5 bước*) và Option C (*Luồng email qua lại*), đã lưu trong `STORYLINES.md`.

## Measured vs looked at
- **Measured (`hyperframes check --json`):** `0` lỗi lint, `0` lỗi runtime, `0` lỗi layout, `48/48` mẫu kiểm tra tương phản đạt chuẩn, `0` cảnh báo `line_unread`, `dead_stretch`, hay `text_below_floor`.
- **Looked at (`snapshot --at`):** Đã kiểm tra ảnh chụp ở tất cả các cảnh, sửa triệt để lỗi tràn khung chữ trong cân đòn bẩy (`shift.html`) và thu gọn dòng kết ở `close.html` (`66px`) để tách bạch hoàn toàn khỏi thẻ email.
- **Not heard (sound):** Xuất không âm thanh (`film_silent` giữ có chủ đích theo `references/sound.md` §3).
