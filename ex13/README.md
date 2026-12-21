# Bài 13 — Đồng hồ số điện tử thời gian thực (setInterval)

## Giới thiệu

Trang hiển thị **đồng hồ điện tử LED 7 thanh** theo định dạng `hh:mm:ss` cập nhật mỗi giây từ giờ hệ thống:

- Khung đồng hồ nền đen `#000000`, gồm 6 chữ số dựng từ ảnh `00.gif` … `09.gif` và 2 dấu hai chấm `colon.gif` nhấp nháy theo giây.
- Tách chữ số hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10` để ánh xạ sang ảnh GIF tương ứng.
- Lời chào bên dưới đổi theo giờ: “Chào buổi sáng” / “Chào buổi chiều” / “Chào buổi tối”.

![Giao diện Bài 13](docs/demo.jpg)

## Cấu trúc thư mục

```text
ex13/
├── index.html          # Trang chính: khung đồng hồ và lời chào
├── css/
│   └── style.css       # Toàn bộ CSS
├── js/
│   └── script.js       # Cập nhật đồng hồ bằng setInterval(capNhat, 1000)
├── images/
│   ├── 00.gif … 09.gif # 10 ảnh chữ số LED 7 thanh (144 × 264 px)
│   └── colon.gif       # Ảnh dấu hai chấm (56 × 264 px)
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS, JavaScript thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex13`).
2. Quan sát đồng hồ nhảy giây, dấu hai chấm nhấp nháy và lời chào theo giờ.

## Công nghệ

- HTML5 (`main`, `section`, `img` có `width`/`height`/`alt`)
- CSS3: biến `:root`, Flexbox, `@media` responsive, `prefers-color-scheme`
- JavaScript (ES6+): const/let, arrow function, template literal
  - `Math.floor(n / 10)`, `n % 10` để chọn ảnh `00.gif`–`09.gif`
  - `setInterval(capNhat, 1000)`
  - `new Date().getHours()` cho lời chào và hiệu ứng nhấp nháy dấu hai chấm

## Tác giả

Trần Minh Huyền - 2551271165
