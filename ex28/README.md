# Bài 28 — Trình chiếu ảnh Carousel & Tabs

## Giới thiệu

Trang giới thiệu hành trình du lịch **"Khám phá điểm đến"** kết hợp **Carousel** (dựng trên CSS `scroll-snap` ở Bootstrap 6) và **Nav Pills / Tabs** chuyển nội dung. Bootstrap 6 (6.0.0-alpha.2) nạp qua CDN, JavaScript dạng `type="module"`. Nền trang `body.bg-1`, nội dung trong `main.container` giới hạn `max-width: 900px` (viết trong `css/style.css`):

- **Tiêu đề** `<h1 class="text-center fg-primary fw-bold mb-7">Khám phá điểm đến</h1>` — căn giữa, chữ xanh đậm.
- **Bộ trình chiếu** `<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow">` (bo góc, cắt tràn, đổ bóng):
  - `.carousel-inner` gồm 3 `.carousel-item.position-relative`, ảnh `img.d-block.w-100` cao 360px `object-fit: cover`; slide đầu có `.active`.
  - Vì v6 đã bỏ `.carousel-caption`, mỗi slide tự dựng hộp chú thích `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` (nền đen mờ 50%, chữ trắng) gồm `h5` tiêu đề và `p.mb-0` mô tả:

| Slide | Ảnh | Tiêu đề | Mô tả |
| --- | --- | --- | --- |
| 1 (`.active`) | `images/1-vinh-ha-long.jpg` | Vịnh Hạ Long | Kỳ quan thiên nhiên thế giới |
| 2 | `images/2-son-doong.jpg` | Hang Sơn Đoòng | Khám phá lòng đất kỳ vĩ |
| 3 | `images/3-thac-ban-gioc.jpg` | Thác Bản Giốc | Vẻ đẹp biên cương Việt Nam |

  - `.carousel-overlay-controls` đặt sau `.carousel-inner`, bên trong `#trinh`, gồm theo thứ tự: nút lùi `button.btn-icon.btn-subtle.theme-secondary` (`data-bs-target="#trinh" data-bs-slide="prev"`, chứa `span.carousel-icon-prev` + chữ ẩn `span.visually-hidden` "Trước"); thanh `.carousel-indicators` gồm 3 nút `data-bs-slide-to="0/1/2"` (nút đầu `.active` và `aria-current="true"`); nút tiến `data-bs-slide="next"` với `span.carousel-icon-next` + chữ ẩn "Tiếp".
- **Thanh 3 Tab** `ul.nav.nav-pills` bọc trong `div.d-flex.justify-content-center.mt-9` (ở v6 `.nav-pills` là inline-flex nên phải bọc để căn giữa). Mỗi tab là `button.nav-link` với `data-bs-toggle="tab"` và `data-bs-target`:
  1. **Giới thiệu** (`#t1`, `.active`) — "Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao."
  2. **Lịch trình** (`#t2`) — "Ngày 1: Hà Nội - Hạ Long. Ngày 2: Quảng Bình - Sơn Đoòng. Ngày 3: Cao Bằng - Bản Giốc."
  3. **Chi phí** (`#t3`) — "Trọn gói 4.900.000đ/người (đã bao gồm vé tham quan, khách sạn và xe đưa đón)."
- **Khung nội dung** `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `div.tab-pane` (`#t1` có thêm `.show.active`). Ở v6 `.tab-pane` tự mờ dần khi hiện, không cần `.fade`.
- Đề cập nhật từ Bootstrap 5.3 sang Bootstrap 6 (10/12/2026): `data-bs-autoplay="true"` thay `data-bs-ride`, thang khoảng cách 0–12 (5 = 1rem, 7 = 1.5rem, 9 = 2rem, 12 = 3rem), `data-bs-toggle="tab"` dùng chung cho cả tabs lẫn pills.

<img src="docs/demo.jpg" alt="Giao diện Bài 28" width="800" height="400">

## Cấu trúc thư mục

```text
ex28/
├── index.html           # Trang chính: Carousel 3 slide + Nav Pills/Tabs 3 tab
├── css/
│   └── style.css        # .container max-width 900px; ảnh carousel cao 360px object-fit: cover
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
└── docs/
    └── demo.jpg         # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm. Bootstrap 6.0.0-alpha.2 (CSS + JS bundle) nạp qua CDN `cdn.jsdelivr.net` (cần mạng); thẻ `<script type="module">` đặt cuối `<body>`.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt.
2. Trình chiếu: bấm nút **‹ / ›** hai bên ảnh hoặc bấm chấm chỉ mục để chuyển ảnh; trên điện thoại có thể vuốt ngang (scroll-snap). Tự quay vòng sau ảnh cuối.
3. Bấm **Giới thiệu / Lịch trình / Chi phí** để đổi nội dung bên dưới.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Bấm nút tiến › ở ảnh 1 → 2 → 3 | Lần lượt hiện Hang Sơn Đoòng, Thác Bản Giốc; chấm chỉ mục tương ứng sáng |
| Bấm › lần nữa khi đang ở ảnh 3 | Quay vòng về Vịnh Hạ Long |
| Bấm nút lùi ‹ khi đang ở ảnh 1 | Nhảy vòng về ảnh 3 (Thác Bản Giốc) |
| Bấm chấm chỉ mục thứ 3 | Chuyển ngay tới ảnh 3, chấm đó chuyển `.active` |
| Bấm tab "Lịch trình" | Nút tab chuyển xanh, khung hiện "Ngày 1: Hà Nội - Hạ Long…"; các khung khác ẩn |
| Bấm tab "Chi phí" | Hiện "Trọn gói 4.900.000đ/người…" |
| Màn hình nhỏ (390px) | Ảnh vẫn cao 360px, chú thích & nút căn giữa, tab vừa một dòng, không tràn ngang |

## Công nghệ

- HTML5: `img`, `button`, `ul.nav` / `li.nav-item`, `role="tablist"/"tab"/"tabpanel"`, `aria-*`, `data-bs-*`
- Bootstrap 6.0.0-alpha.2: `bg-1`, `fg-primary`, `carousel carousel-overlay slide rounded overflow-hidden shadow`, `carousel-inner`, `carousel-item`, `position-relative`, `position-absolute bottom-0 start-50 translate-middle-x mb-12`, `bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3`, `carousel-overlay-controls`, `carousel-indicators`, `carousel-icon-prev/next`, `btn-icon btn-subtle theme-secondary`, `visually-hidden`, `nav nav-pills`, `nav-link`, `d-flex justify-content-center mt-9`, `tab-content bg-body border p-7 mt-5 rounded shadow-sm`, `tab-pane show active`
- CSS: `.container { max-width: 900px; }`, `#trinh .carousel-item img { height: 360px; object-fit: cover; }`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
