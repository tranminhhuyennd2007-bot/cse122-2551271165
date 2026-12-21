# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu

Trang minh họa kỹ thuật **Dark / Light Theme** hiện đại, không dùng ảnh, toàn bộ màu lấy từ biến CSS:

- **Chế độ Sáng** khai báo trong `:root`: `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
- **Chế độ Tối** ghi đè trong `body.toi`: `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Thanh đầu trang `.thanh-dau`**: bên trái là tiêu đề *Chế độ Tối / Sáng*, bên phải là nút gạt hình viên thuốc `.cong-gat` (64px × 32px) có chấm tròn trắng trượt sang phải khi bật tối.
- **JavaScript**: bấm nút gạt sẽ thêm/bỏ class `.toi` trên `<body>`; mọi thành phần tự đổi màu, kèm `transition` cho nền và chữ chuyển mượt.
- Nút gạt dùng `role="switch"` + `aria-checked` nên trình đọc màn hình đọc được trạng thái.

<img src="docs/demo.jpg" alt="Giao diện Bài 22 ở chế độ tối" width="800" height="363">

## Cấu trúc thư mục

```text
ex22/
├── index.html          # Trang chính: thanh đầu + 3 thẻ nội dung
├── css/
│   └── style.css       # Biến CSS :root / body.toi, nút gạt, transition
├── js/
│   └── script.js       # Bật/tắt class .toi khi bấm nút gạt
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: trang tĩnh (HTML, CSS, JavaScript thuần), chạy trên Chrome, Edge hoặc Firefox mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex22`).
2. Bấm nút gạt ở góc phải thanh đầu để chuyển qua lại giữa chế độ Sáng và Tối.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang | Nền trắng, chữ đậm `#0f172a`, chấm tròn bên trái, ghi chú “chế độ SÁNG” |
| Bấm nút gạt | `<body class="toi">`, nền `#0f172a`, chữ sáng, chấm tròn trượt sang phải, ghi chú “chế độ TỐI” |
| Bấm lần nữa | Trở lại chế độ Sáng, màu chuyển mượt nhờ `transition` |
| Tab tới nút gạt | Hiện viền `:focus-visible` màu xanh `--nhan` |

## Công nghệ

- HTML5: `role="switch"`, `aria-checked`, `aria-label`, `aria-labelledby`
- CSS3: Custom Properties (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`), ghi đè theo lớp `body.toi`, `transition`, `border-radius`, `:focus-visible`, `@media`
- JavaScript (ES6+): `classList.toggle`, `setAttribute`, arrow function

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
