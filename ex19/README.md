# Bài 19 — Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Giới thiệu

Trang giới thiệu đồi cát Mũi Né (Phan Thiết – Bình Thuận) với bố cục 2 cột **ảnh trái – chữ phải**:

- **Cột trái (300px)** trong `figure.cot-anh`: ảnh `images/muine.jpg` bo góc 8px và có bóng đổ (`box-shadow`).
- **Cột phải** trong `section.cot-chu`:
  - Tiêu đề `h1` *Mũi Né – Huyền bí và quyến rũ* màu vàng đồng `#C9A227`, cỡ 28px, có bóng đổ nổi khối bằng `text-shadow` kép.
  - Khung nội dung `.khung-noi-dung`: viền nét đứt cam `2px dashed #E07B00`, bo góc 8px, chứa 2 đoạn văn canh đều.
  - Từ khóa địa danh **Phan Thiết** và **Hòn Rơm** được tô nổi bật bằng thẻ `<strong>` màu đỏ `#B3282D`.
- Lưới `display: grid; grid-template-columns: 300px 1fr;` giữ cột ảnh cố định 300px, cột chữ co giãn; màn hình ≤ 720px chuyển về 1 cột.

<img src="docs/demo.jpg" alt="Giao diện Bài 19" width="800" height="238">

## Cấu trúc thư mục

```text
ex19/
├── index.html          # Trang chính: giới thiệu Mũi Né
├── css/
│   └── style.css       # Toàn bộ CSS (grid 300px 1fr, text-shadow, border dashed)
├── images/
│   └── muine.jpg       # Ảnh đồi cát Mũi Né
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex19`).
2. Thu nhỏ cửa sổ dưới 720px để thấy ảnh chuyển lên trên, chữ xuống dưới.

| Thành phần | Kết quả mong đợi |
| --- | --- |
| Cột ảnh | Rộng đúng 300px, ảnh bo góc 8px, có bóng đổ mềm |
| Tiêu đề | Chữ vàng đồng `#C9A227`, 28px, có bóng đổ tạo cảm giác nổi khối |
| Khung nội dung | Viền nét đứt cam 2px, bo góc 8px |
| Từ “Phan Thiết”, “Hòn Rơm” | In đậm, màu đỏ nổi bật trên nền chữ thường |
| Màn hình < 720px | Bố cục chuyển thành 1 cột |

## Công nghệ

- HTML5: `main`, `figure` + `img` (có `alt`, `width`, `height`), `section`, `h1`, `strong`
- CSS3: CSS Grid (`grid-template-columns: 300px 1fr`), `border: 2px dashed`, `box-shadow`, `text-shadow` kép, `@media` responsive

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
