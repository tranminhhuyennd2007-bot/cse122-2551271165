# Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu

Trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dạng lưới thẻ, được kết xuất từ mảng đối tượng JavaScript:

- Dải `<header>` nền xanh lá đậm `#2E7D32`, tiêu đề chữ vàng `#FFEB3B` căn giữa.
- Đoạn dẫn nhập chữ xanh đậm `#1b5e20`, in nghiêng, có đường kẻ ngăn cách bên dưới.
- Lưới CSS Grid 3 cột × 2 hàng (`gap: 18px`, `padding: 20px 24px`), mỗi thẻ `<article class="the">` có viền `1px solid #e0e6df`, bo góc 8px.
- Ảnh cao 150px, `object-fit: cover`, viền đáy xanh lá `3px solid #2E7D32`; tiêu đề đánh số 1. đến 6. và đoạn mô tả.

![Giao diện Bài 14](docs/demo.jpg)

## Cấu trúc thư mục

```text
ex14/
├── index.html              # Trang chính: header, đoạn dẫn nhập, lưới kỳ quan
├── css/
│   └── style.css           # Toàn bộ CSS (CSS Grid 3 cột, responsive)
├── js/
│   └── script.js           # Mảng KY_QUAN và kết xuất thẻ vào #luoi-ky-quan
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── docs/
    └── demo.jpg            # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS, JavaScript thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex14`).
2. Cuộn trang để xem đủ 6 thẻ kỳ quan; thu nhỏ cửa sổ để kiểm tra lưới responsive (3 → 2 → 1 cột).

## Công nghệ

- HTML5 ngữ nghĩa (`header`, `main`, `section`, `article`, `footer`, `h1`, `h2`)
- CSS3: biến `:root`, CSS Grid `repeat(3, 1fr)`, `object-fit: cover`, `@media` responsive, `prefers-color-scheme`
- JavaScript (ES6+): mảng đối tượng `KY_QUAN`, `map`, arrow function, `document.createElement`, `replaceChildren`

## Tác giả

Trần Minh Huyền - 2551271165
