# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu

Trang **cổng thông tin học tập** chia giao diện thành 4 vùng rõ rệt bằng bản đồ vùng CSS Grid (thay thế `<frameset>` lỗi thời):

```css
grid-template-columns: 200px 1fr 220px;
grid-template-areas:
  "banner banner banner"
  "menu   main   qc";
```

- **Banner** (`grid-area: banner`): kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`; bên trái là logo `images/LogoTT.gif`, bên cạnh là tiêu đề *Hệ thống bài tập Lập trình Web*.
- **Menu** (`grid-area: menu`, rộng 200px): nền chuyển sắc đỏ `#C62828` → `#8E0000`, 4 mục liên kết: Ngôn ngữ HTML · Ngôn ngữ JavaScript · Các đối tượng trong JavaScript · CSS và bố cục hiện đại.
- **Main** (`grid-area: main`): tiêu đề *Bài tập HTML cơ bản*, dải chủ đề vàng (Đảo chuỗi · Phân tích chuỗi · Tìm và thay thế) và khung nội dung bài tập.
- **Quảng cáo** (`grid-area: qc`): hai ảnh `images/Qcao01.gif`, `images/Qcao02.gif`.
- `@media (max-width: 860px)` gộp toàn bộ về 1 cột: banner → menu → nội dung → quảng cáo.

<img src="docs/demo.jpg" alt="Giao diện Bài 21" width="800" height="488">

## Cấu trúc thư mục

```text
ex21/
├── index.html          # Trang chính: 4 vùng banner / menu / main / qc
├── css/
│   └── style.css       # Toàn bộ CSS, bản đồ grid-template-areas
├── images/
│   ├── LogoTT.gif      # Logo Trung tâm Tin học
│   ├── Nen_banner.jpg  # Ảnh nền banner
│   ├── Qcao01.gif      # Quảng cáo 1
│   └── Qcao02.gif      # Quảng cáo 2
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: trang tĩnh (HTML, CSS thuần), chạy trên Chrome, Edge hoặc Firefox mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex21`).
2. Di chuột lên các mục menu để thấy hiệu ứng nền tối; thu nhỏ cửa sổ dưới 860px để xem bố cục gộp về 1 cột.

| Thành phần | Kết quả mong đợi |
| --- | --- |
| Banner | Nằm trên cùng, trải hết chiều ngang 3 cột, logo + tiêu đề trắng đổ bóng |
| Menu | Cột dọc 200px bên trái, nền đỏ chuyển sắc đậm dần xuống dưới |
| Nội dung | Rộng nhất ở giữa, tiêu đề đỏ, dải chủ đề vàng |
| Quảng cáo | Cột bên phải gồm 2 ảnh xếp dọc |
| Màn hình < 860px | Banner, menu, nội dung, quảng cáo xếp lần lượt 1 cột |

## Công nghệ

- HTML5: `header`, `nav`, `main`, `aside`, `h1`, `ul`/`li`, ảnh có `alt`
- CSS3: CSS Grid với `grid-template-areas`, `grid-area`, `linear-gradient`, `text-shadow`, `background-size: cover`, `transition`, `@media` responsive

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
