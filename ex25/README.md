# Bài 25 — Trang du lịch với Navbar & Grid

## Giới thiệu

Trang chủ giới thiệu các điểm đến du lịch của **CSE.TLU Travel**, dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN (CSS + JS `type="module"`):

- **Thanh điều hướng** `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">`: nền xanh dương, chữ trắng; khi rộng ≥ 1024px menu nằm ngang, dưới 1024px menu thu vào nút hamburger (`.btn-icon.navbar-toggler`) và trượt ra dạng **drawer** từ phải (`<dialog class="drawer drawer-end" id="menu">`) với `.drawer-header` (tiêu đề + `.btn-close`) và `.drawer-body` chứa `ul.nav.navbar-nav.ms-auto` (Trang chủ, Điểm đến, Liên hệ).
- **Hero Banner**: `.container.py-7` chứa khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với `h1.fs-3xl.fw-bold` "Khám phá Việt Nam" và `p.fg-3.mb-0` "Giao diện sử dụng Bootstrap Navbar và Grid 12 cột".
- **Lưới 12 cột** `.row.g-7` với 3 cột `.md:col-4` (≥ 768px chia 3 cột đều, nhỏ hơn xếp chồng 1 cột), bên trong là `.card.h-100.shadow-sm` đồng chiều cao: ảnh `img.card-img-top`, tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3`, nút `a.btn.btn-outline.theme-primary.btn-sm.align-self-start` "Xem thêm".

| Địa danh | Ảnh | Mô tả |
| --- | --- | --- |
| Vịnh Hạ Long | `images/1-vinh-ha-long.jpg` | Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi. |
| Thác Bản Giốc | `images/3-thac-ban-gioc.jpg` | Thác nước hùng vĩ bậc nhất vùng biên giới phía Bắc. |
| Đỉnh Fansipan | `images/4-fansipan.jpg` | Nóc nhà Đông Dương giữa biển mây Tây Bắc. |

- Trong `css/style.css`: `.card-img-top { height: 180px; object-fit: cover; }` để 3 ảnh luôn cao bằng nhau.
- **Footer**: `.bg-black.fg-white.text-center.py-5.mt-7` — "© 2026 CSE.TLU - Bootstrap 6".

<img src="docs/demo.jpg" alt="Giao diện Bài 25" width="800" height="425">

## Cấu trúc thư mục

```text
ex25/
├── index.html            # Trang chính: navbar + drawer, hero, lưới 3 thẻ, footer
├── css/
│   └── style.css         # `.card-img-top` cao 180px, ảnh cắt khung object-fit: cover
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── docs/
    └── demo.jpg          # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm. Bootstrap 6.0.0-alpha.2 được nạp qua CDN (`cdn.jsdelivr.net`), cần kết nối mạng; JS phải nạp dạng module (`<script type="module">`) thì nút thu gọn mới hoạt động.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt ở cửa sổ rộng ≥ 1024px để xem menu ngang.
2. Kéo hẹp cửa sổ dưới 1024px: nút hamburger xuất hiện, bấm vào menu trượt ra từ bên phải; bấm nút × hoặc phím Esc / vùng nền để đóng.
3. Kéo hẹp dưới 768px: 3 thẻ xếp chồng 1 cột.

| Thành phần | Kết quả mong đợi |
| --- | --- |
| Navbar ≥ 1024px | Nền xanh dương, chữ trắng, thương hiệu bên trái, 3 mục menu căn phải nằm ngang, ẩn nút hamburger |
| Navbar < 1024px | Hiện nút hamburger; bấm mở drawer từ phải gồm tiêu đề, nút × và 3 mục menu |
| Hero | Khối trắng bo góc 8px, đệm 24px, tiêu đề 32–40px đậm, mô tả chữ xám |
| Lưới địa danh ≥ 768px | 3 cột bằng nhau, khoảng cách 24px, 3 thẻ cao bằng nhau, ảnh cao 180px |
| Lưới địa danh < 768px | 1 cột chiều đọc |
| Footer | Nền đen, chữ trắng căn giữa, đệm trên dưới 16px |

## Công nghệ

- HTML5: `nav`, `dialog`, `main`, `footer`, `article`-like `.card`, thuộc tính ARIA
- Bootstrap 6.0.0-alpha.2: `lg:navbar-expand`, `drawer drawer-end`, `data-bs-theme="dark"`, lưới `row g-7` + `md:col-4`, `card h-100`, tiện ích `bg-1`, `fg-3`, `p-7`, `mb-7`, `fs-3xl`, `rounded-5`, `shadow-sm`
- JavaScript module (Bootstrap bundle) cho drawer
- CSS: `.card-img-top { height: 180px; object-fit: cover; }`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
