# QUY TRÌNH VÒNG LẶP 2 AGENT (CREATOR ↔ ANTI-LINEAR AUDIT LOOP) — WIREDBIAS

> **Luật cứng trước khi tạo TTS / HTML / MP4:** Mọi kịch bản video mới hoặc kịch bản chỉnh sửa **BẮT BUỘC phải đi qua vòng lặp Audit tự động** giữa `shorts-content-creator` và `anti-linear-critic` cho tới khi **`PASS` (`>= 9/10`)**. Tuyệt đối không render thẳng từ bản nháp đầu tiên.

---

## 1. Hai Agent chuyên trách
| Agent | TypeName | Nhiệm vụ |
|---|---|---|
| **Agent 1 — Creator** | `shorts-content-creator` | Soạn trọn gói **1 video** (`60–75s` tiếng Anh `en-US-AndrewNeural +6%`, cấu trúc Phi Tuyến Tính, bảng SVG `frame.md` v2 không người, Title sạch không hashtag, Pinned Comment) và **sửa triệt để mọi lỗi bị Critic bắt**. |
| **Agent 2 — Critic** | `anti-linear-critic` | Đọc số liệu YouTube Studio (`Nội dung ... WiredBias/*.csv`), `video-config.json` và kịch bản mới để **phản biện tính tuyến tính**, chấm điểm qua **5 Cửa Ải Audit**, trả về `PASS` hoặc `REVISE` kèm danh sách lỗi cụ thể. |

---

## 2. Sơ đồ Vòng lặp Audit Bắt Buộc (`Script → Audit → Revise → Re-Audit`)

```text
  [Chọn 1 chủ đề từ TOPIC-BANK-60.md]
                 │
                 ▼
  (1) shorts-content-creator tạo Draft v1 (Non-Linear + SVG 24–32 nhịp)
                 │
                 ▼
  (2) anti-linear-critic chạy AUDIT 5 CỬA ẢI ◄──────────────┐
                 │                                          │
          ┌──────┴──────┐                                   │
          │             │                                   │
    [REVISE / <9đ]   [PASS >= 9/10]                         │
          │             │                                   │
          ▼             ▼                                   │
  (3) Creator sửa     (4) KHÓA KỊCH BẢN                     │
  từng lỗi Critic ──────► Dừng vòng lặp & chạy `build_option_b.ps1`
  (tối đa 3 vòng; sau 3 vòng vẫn fail thì báo user chốt hướng)
```

---

## 3. Bộ 5 Cửa Ải Chấm Điểm (`PASS` = đạt đủ 5/5 & điểm `>= 9/10`)
1. **Hook `0–5s` Phi Tuyến Tính & Không Spoil:** Mở bằng nghịch lý/kết quả/bài test sống trong `1.0–1.4s/khung`; **không lộ từ khóa giải thích** trong `5s` đầu, không mở kiểu sách giáo khoa (*"Stop thinking..."*, *"In 1951..."*).
2. **Xóa Vùng Chết `14–35s` (Nested Loops + Interrupt):** Có tối thiểu 1 *Open Loop* treo từ đầu + 1 *Pattern Interrupt* đảo chiều giữa video; **không đọc danh sách tên học giả**, **không lặp số liệu trùng**, bằng chứng khoa học nén `<= 4s`.
3. **Nhịp Hình Liên Tục (`body <= 2.6s`, trần `2.8s`):** Đạt `24–32` nhịp chuyển SVG cho `60–75s`; tuyệt đối không để khung tĩnh `>= 3.0s` (trừ hiệu ứng cố ý có kiểm soát).
4. **Ngôn ngữ Tự Nhiên (Zero AI Clichés):** Không lặp các từ đệm kiểu `"Wait—"`, `"Here is the sneakiest twist"` quá `1` lần/video; lời khuyên thực chiến nén `<= 4s`.
5. **Seam-Loop Khớp Nhân-Quả (`<= 0.2s` Dead Air):** Cuối clip không im lặng quá `0.2s`, câu lửng cuối video nối **đúng logic ngữ pháp và nhân-quả** thẳng vào từ đầu tiên tại `t=0.0s`.

---

## 4. Cách kích hoạt vòng lặp ở mọi phiên làm việc
1. Gọi `define_subagent` (nếu phiên mới chưa nạp) cho `shorts-content-creator` và `anti-linear-critic` theo vai trò ở Mục 1–3.
2. Cho `shorts-content-creator` tạo bản v1 cho **đúng 1 video** (nên lưu vào `SCRIPTS-SHORTS-NATIVE.md` hoặc `<slug>/STORYLINES.md`).
3. Gửi trọn vẹn script + timestamp + mô tả SVG sang `anti-linear-critic` để **chạy Audit**.
4. Nếu `REVISE`: chuyển nguyên văn checklist lỗi về lại `shorts-content-creator` bằng `send_message`, lấy bản sửa v2 rồi **chạy lại Audit** qua `send_message` tới khi `anti-linear-critic` trả **`PASS` (`>= 9/10`)**.
5. Chỉ sau khi có `PASS` mới chạy `edge-tts`, viết `index.html` / `compositions/*.html` / `timeline.json` và gọi `build_option_b.ps1`.
