# Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu

Trang bài viết ẩm thực **Bông điên điển – Món ngon mùa nước nổi**, sử dụng CSS Grid để tách bố cục bài báo thành 2 cột và CSS Multi-column để chia danh sách đặc sản:

- **Tiêu đề chính 2 dòng** trong `<h1>` + `<span>`: dòng trên *Bông điên điển* cỡ 30px đậm, dòng dưới *Món ngon mùa nước nổi* cỡ `0.6em`, nét thường (`h1 span { display: block; font-size: 0.6em; font-weight: 400; }`), tất cả màu cam đậm `#E65100`.
- **Khung bài báo `.cot-bai`**: `display: grid;` với `grid-template-columns: 2fr 1fr;` và `gap: 24px`.
  - Cột trái (2fr): 2 đoạn văn canh đều hai bên.
  - Cột phải (1fr): ảnh `images/diendien.jpg` bo góc 8px.
- **Drop cap**: chỉ chữ cái đầu của đoạn văn **đầu tiên** được phóng to 3rem, màu `#E65100` nhờ selector `.cot-bai p:first-of-type::first-letter`.
- **Hộp phụ `<aside>` “Hương vị miền Nam”**: viền `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng; danh sách `<ul>` 7 đặc sản chia thành 2 cột bằng `columns: 2`.

<img src="docs/demo.jpg" alt="Giao diện Bài 18" width="800" height="400">

## Cấu trúc thư mục

```text
ex18/
├── index.html          # Trang chính: bài viết Bông điên điển
├── css/
│   └── style.css       # Toàn bộ CSS (Grid 2fr 1fr, drop cap, columns: 2)
├── images/
│   └── diendien.jpg    # Ảnh minh họa bông điên điển
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex18`).
2. Thu nhỏ cửa sổ dưới 720px để xem giao diện chuyển về 1 cột (ảnh đưa lên trên, danh sách xếp 1 cột).

| Thành phần | Kết quả mong đợi |
| --- | --- |
| Tiêu đề | “Bông điên điển” cam đậm 30px đậm, dòng dưới “Món ngon mùa nước nổi” nhỏ hơn (0.6em) nét thường |
| Cột trái | Rộng gấp đôi cột phải (2fr : 1fr), khoảng cách 24px |
| Chữ “M” đầu đoạn 1 | Phóng to 3rem, màu cam `#E65100`; đoạn 2 không có drop cap |
| Ảnh bên phải | Bo góc 8px, co giãn theo cột |
| Hộp “Hương vị miền Nam” | Viền xanh lá 2px, nền xanh nhạt, 7 mục chia 2 cột |
| Màn hình < 720px | Bố cục 1 cột, danh sách xếp 1 cột |

## Công nghệ

- HTML5: `main`, `article`, `aside`, `h1` + `span`, `ul`/`li`, `img` có `alt`, `width`, `height`
- CSS3: CSS Grid (`grid-template-columns: 2fr 1fr`), Multi-column (`columns: 2`), pseudo-element `::first-letter` kết hợp `:first-of-type`, `border-radius`, `@media` responsive, `prefers-color-scheme` cho chế độ tối

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
