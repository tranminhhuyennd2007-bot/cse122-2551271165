# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu

Trang **Thư viện ảnh — Hiệu ứng Hover** trưng bày 6 bức ảnh danh thắng Việt Nam trên lưới 3 cột (chỉ dùng CSS, không JavaScript):

- Mỗi ô ảnh `.o-anh` là `figure` bo góc 12px, đổ bóng mềm, `overflow: hidden` để cắt phần ảnh phóng to.
- Ảnh bên trong cao cố định **180px** với `object-fit: cover`.
- Rê chuột lên ô ảnh: ảnh phóng to mượt bằng `.o-anh:hover img { transform: scale(1.12); }` (transition 0.5s).
- Lớp phủ `.lop-phu` (`figcaption`) nằm `position: absolute` ở đáy ảnh, nền `linear-gradient` từ trong suốt → đen mờ, hiển thị tên địa danh màu trắng.
- Màn hình ≤ 860px: 2 cột; ≤ 540px: 1 cột.

<img src="docs/demo.jpg" alt="Giao diện Bài 23" width="800" height="338">

## Cấu trúc thư mục

```text
ex23/
├── index.html          # Trang chính: lưới 6 ô ảnh
├── css/
│   └── style.css       # Toàn bộ CSS (lưới 3 cột, hover zoom, lớp phủ)
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-dong-bang-song-cuu-long.jpg
│   └── 6-phong-nha.jpg
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: trang tĩnh (HTML, CSS thuần), chạy trên Chrome, Edge hoặc Firefox mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex23`).
2. Rê chuột qua từng ô ảnh để xem ảnh phóng to; thu nhỏ cửa sổ để xem lưới chuyển 2 cột rồi 1 cột.

| Thành phần | Kết quả mong đợi |
| --- | --- |
| Lưới ảnh | 3 cột, 2 hàng, khoảng cách 20px đều nhau |
| Ô ảnh | Bo góc 12px, bóng mềm, ảnh cao 180px phủ kín khung |
| Rê chuột vào ảnh | Ảnh phóng to 1.12 lần trong khung, không tràn ra ngoài |
| Lớp phủ | Tên địa danh trắng ở đáy, trên nền gradient tối dần |
| Màn hình < 860px / < 540px | Lưới chuyển 2 cột / 1 cột |

## Công nghệ

- HTML5: `figure` / `figcaption`, ảnh có `alt`, `width`, `height`
- CSS3: CSS Grid `repeat(3, 1fr)`, `object-fit: cover`, `overflow: hidden`, `transform: scale()`, `transition`, `position: absolute`, `linear-gradient`, `box-shadow`, `@media` responsive, `prefers-color-scheme`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
