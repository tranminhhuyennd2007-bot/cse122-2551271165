# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu

Trang **Bảng giá khoá học** với 3 gói dịch vụ trên lưới `repeat(3, 1fr)` — chỉ dùng CSS thuần, không nạp Bootstrap:

| Gói | Nhãn | Giá | Quyền lợi | Nút |
| --- | --- | --- | --- | --- |
| **Starter** | CƠ BẢN | 0 đ | 12 bài HTML/CSS · Video hướng dẫn · Hỗ trợ qua email | Bắt đầu |
| **Pro** | PHỔ BIẾN NHẤT | 499 k/tháng | 30 bài HTML/CSS/JS · Bootstrap 6 · Chấm bài + phản hồi · Hỗ trợ 1-1 | Đăng ký ngay (nền `#4f46e5`, chữ trắng) |
| **Team** | NÂNG CAO | 1.2 tr/tháng | Mọi quyền lợi gói Pro · Dự án nhóm · Mentor riêng | Liên hệ |

- **Gói Pro nổi bật** bằng `.plan.hot`: viền chàm `2px solid #4f46e5`, nhấc cao `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.
- **Ba thẻ cao bằng nhau**, nút nằm thẳng hàng ở đáy: mỗi thẻ là Flexbox dọc (`flex-direction: column`) và danh sách quyền lợi có `flex: 1` để đẩy nút xuống.
- Trên màn hình hẹp (≤ 768px) lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.

<img src="docs/demo.jpg" alt="Giao diện Bài 24" width="800" height="400">

## Cấu trúc thư mục

```text
ex24/
├── index.html          # Trang chính: 3 thẻ gói dịch vụ
├── css/
│   └── style.css       # Toàn bộ CSS (lưới 3 cột, gói Pro nổi bật)
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: trang tĩnh (HTML, CSS thuần), chạy trên Chrome, Edge hoặc Firefox mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex24`).
2. Rê chuột lên các nút để thấy hiệu ứng đổi nền; thu nhỏ cửa sổ dưới 768px để xem bố cục 1 cột.

| Thành phần | Kết quả mong đợi |
| --- | --- |
| Lưới giá | 3 cột đều nhau, khoảng cách 24px |
| Ba thẻ | Cao bằng nhau; 3 nút cùng nằm trên một hàng ở đáy |
| Gói Pro | Viền chàm 2px, nhô cao hơn 10px, bóng chàm mờ, nút tím chữ trắng |
| Gói Starter / Team | Viền xám nhạt, nút nền xám nhạt |
| Màn hình ≤ 768px | 1 cột dọc, gói Pro không còn nhô cao |

## Công nghệ

- HTML5: `article`, `h2`, `ul`/`li`, liên kết `a` đóng vai nút
- CSS3: CSS Grid `repeat(3, 1fr)`, Flexbox dọc + `flex: 1`, `border`, `border-radius`, `box-shadow`, `transform: translateY()`, `transition`, `:focus-visible`, `@media` responsive

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
