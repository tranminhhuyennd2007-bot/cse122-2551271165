# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu

Trang thử nghiệm **13 hiệu ứng ảnh** hiện đại (thay cho IE Filter cũ) trên một bức ảnh hoa hồng:

- **Khung trưng bày `.khung-anh`**: nền tối `#1c2226`, bo góc 12px, chứa ảnh `images/hoahong.gif` và dòng chữ nghệ thuật *Special For You* in nghiêng, màu vàng ánh kim chuyển sắc bằng `linear-gradient` + `background-clip: text`.
- **Thanh điều khiển `.thanh-nut`**: 13 nút *Gray · Xray · Invert · FlipH · FlipV · Glow · Shadow · Bold Shadow · DropShadow · Blur · Wave · Mask · Alpha*.
- **Tương tác**: mặc định chọn **Gray** (`grayscale(1)`); bấm nút nào thì nút đó sáng xanh `#0d6efd` và ảnh đổi hiệu ứng ngay với `transition` mượt.

| Nút | Kỹ thuật CSS |
| --- | --- |
| Gray | `filter: grayscale(1)` |
| Xray | `filter: invert(1) grayscale(1) contrast(1.4)` |
| Invert | `filter: invert(1)` |
| FlipH | `transform: scaleX(-1)` |
| FlipV | `transform: scaleY(-1)` |
| Glow | `filter: drop-shadow(...) drop-shadow(...) brightness() saturate()` |
| Shadow | `filter: drop-shadow(6px 6px 5px ...)` |
| Bold Shadow | `filter: drop-shadow(12px 12px 0 ...)` |
| DropShadow | `filter: drop-shadow(0 14px 10px ...)` |
| Blur | `filter: blur(4px)` |
| Wave | SVG `<filter>` với `feTurbulence` + `feDisplacementMap` |
| Mask | `filter: brightness() grayscale() contrast()` + `transform: scale(1.06)` |
| Alpha | `opacity: 0.35` |

<img src="docs/demo.jpg" alt="Giao diện Bài 20 (hiệu ứng Wave)" width="800" height="350">

## Cấu trúc thư mục

```text
ex20/
├── index.html          # Trang chính: khung ảnh + thanh 13 nút + bộ lọc SVG
├── css/
│   └── style.css       # Toàn bộ CSS và định nghĩa 13 hiệu ứng
├── js/
│   └── script.js       # Chuyển đổi hiệu ứng khi bấm nút
├── images/
│   └── hoahong.gif     # Ảnh hoa hồng
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: trang tĩnh (HTML, CSS, JavaScript thuần), chạy trên Chrome, Edge hoặc Firefox mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex20`).
2. Bấm lần lượt từng nút trong thanh điều khiển để xem ảnh chuyển hiệu ứng; nút đang chọn có nền xanh dương.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang | Nút **Gray** sáng xanh, ảnh xám (grayscale) |
| Bấm **Invert** | Ảnh đảo màu, nút Invert sáng xanh, Gray hết sáng |
| Bấm **FlipH** / **FlipV** | Ảnh lật ngang / lật dọc |
| Bấm **Wave** | Ảnh gợn sóng méo biên nhờ SVG `feDisplacementMap` |
| Bấm **Alpha** | Ảnh mờ 65% (opacity 0.35) |
| Bấm nút khác | Hiệu ứng cũ được gỡ, chỉ còn hiệu ứng mới |

## Công nghệ

- HTML5: `role="toolbar"`, `aria-label`, `aria-pressed`, ảnh có `alt`
- CSS3: `filter` (grayscale, invert, drop-shadow, blur, url), `transform` (scaleX/scaleY), `opacity`, `transition`, `linear-gradient` + `background-clip: text`
- SVG: `<filter id="song">` gồm `feTurbulence` + `feDisplacementMap`, nhúng dạng data URI trong CSS
- JavaScript (ES6+): `querySelectorAll`, `dataset`, `classList.toggle`, arrow function

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
