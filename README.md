# Học tiếng Trung

App học tiếng Trung từ con số 0 cho người Việt. Mở bằng trình duyệt trên điện thoại hoặc máy tính, không cần cài đặt.

## Nội dung
- **Giai đoạn 0 – Phát âm:** thanh điệu, phụ âm đầu, vần, biến điệu.
- **Giai đoạn 1 – HSK 1:** 10 bài, khoảng 150 từ, kèm âm Hán Việt, mẹo nhớ chữ, mẫu câu và hội thoại.
- **Ôn tập** kiểu flashcard, tự xếp lịch ôn theo mức nhớ.
- **Luyện tập:** nghe chọn nghĩa, đoán thanh điệu, đọc pinyin, xếp câu, tập viết chữ theo thứ tự nét.
- **Nhắc học:** tải file lịch (.ics) để điện thoại báo giờ học mỗi ngày.

Tiến độ học được lưu ngay trên trình duyệt của từng máy.

## Mẹo
Trên điện thoại, mở link rồi chọn **Thêm vào Màn hình chính** (Safari: nút Chia sẻ; Chrome: menu ⋮) để dùng như một app.

## Cấu trúc
- `docs/` – app (GitHub Pages phục vụ thư mục này). Nội dung bài học nằm trong `docs/content.js`.
- `tools/make_audio.py` – tạo file giọng đọc (cần `pip install edge-tts`).
- `tools/make_strokes.py` – tạo dữ liệu nét chữ `docs/strokes.json`.

## Nguồn
- Dữ liệu nét chữ: [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) (Arphic Public License), hiển thị bằng [Hanzi Writer](https://hanziwriter.org).
- Giọng đọc: Microsoft Edge TTS (giọng Xiaoxiao, Yunxi).
