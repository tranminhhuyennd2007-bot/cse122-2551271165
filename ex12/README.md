# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu

Trang mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu ngày tháng. Khi nhập Ngày – Tháng – Năm và bấm **In lịch**, tờ lịch cập nhật ngay lập tức mà không tải lại trang, kèm dòng lời chào theo giờ hệ thống.

- Khung tờ lịch gồm 4 dòng căn giữa: Năm (đỏ `#C62828`), Tháng (xanh `#1565C0`), Số ngày (52px in đậm) và Thứ trong tuần tự tính từ ngày nhập.
- Dòng lời chào in nghiêng màu đỏ: “Chào buổi sáng!” (trước 12h), “Chào buổi chiều!” (12h–17h), “Chào buổi tối!” (từ 18h).
- Biểu mẫu tra cứu viền xanh 2px `#1565C0` với 3 ô nhập số và nút **In lịch**.
- Có kiểm tra dữ liệu nhập: năm trong khoảng 1900–2100, tháng 1–12, ngày hợp lệ theo số ngày thực tế của tháng (kể cả năm nhuận).

![Giao diện Bài 12](docs/demo.jpg)

## Cấu trúc thư mục

```text
ex12/
├── index.html          # Trang chính: tờ lịch, lời chào, biểu mẫu nhập
├── css/
│   └── style.css       # Toàn bộ CSS
├── js/
│   └── script.js       # Xử lý Date, Intl.DateTimeFormat và sự kiện submit
├── images/
│   └── background.gif  # Ảnh nền lặp của trang
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS, JavaScript thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở tệp `index.html` trực tiếp bằng trình duyệt, hoặc dùng Live Server / `python -m http.server` trong thư mục `ex12`.
2. Nhập Ngày, Tháng, Năm rồi nhấn **In lịch** (hoặc Enter) để xem thứ trong tuần.
3. Nhập dữ liệu không hợp lệ (ví dụ 31/02) để xem thông báo lỗi.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `section`, `form`, `label`)
- CSS3: biến `:root`, Flexbox, `@media` responsive, `prefers-color-scheme`
- JavaScript (ES6+, IIFE):
  - `new Date(year, monthIndex, day)`
  - `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`
  - Sự kiện `submit` + `event.preventDefault()`

## Tác giả

Trần Minh Huyền - 2551271165
