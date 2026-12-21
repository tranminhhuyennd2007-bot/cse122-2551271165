# Bài 30 — Bảng điều khiển quản trị Admin Dashboard

## Giới thiệu

Trang **"Bảng điều khiển quản trị — CSE.TLU Admin"** toàn màn hình, dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN (CSS + JS module). Nền xám nhạt `body.bg-1`; khung ngoài `.container-fluid.px-0 > .row.g-0.min-vh-100` (cao tối thiểu 100vh, `g-0` bỏ khe hở giữa 2 cột):

- **Thanh bên** `aside.sidebar.bg-inverse.fg-white.p-5` — `.sidebar { width: 230px; }` trong `css/style.css` (nền tối `bg-inverse` thay `bg-dark`, chữ `fg-white` thay `text-white`).
  - Tiêu đề `h5.fw-bold.border-bottom.pb-3` "CSE.TLU Admin".
  - Menu `ul.nav.flex-column.gap-1.mt-5`, mỗi mục `li.nav-item > a.nav-link.w-100.justify-content-start` (v6 `.nav-link` là flex căn giữa nên thêm `w-100` + `justify-content-start` để trải hết cột, chữ căn trái):
    - **Tổng quan** — đang chọn: `.active.bg-primary.fg-white.rounded` + `aria-current="page"`.
    - **Sinh viên**, **Bài tập**, **Báo cáo** — chữ trắng mờ `.fg-white.fg-opacity-50`.
- **Khu vực nội dung** `main.col.p-7` (cột `.col` tự giãn chiếm phần còn lại):
  - Thanh tiêu đề `.d-flex.justify-content-between.align-items-center.mb-7`: trái `h3.fw-bold.mb-0` "Bảng điều khiển học phần Web"; phải `button.btn-solid.theme-primary.btn-sm` "+ Thêm bài tập".
  - **4 thẻ chỉ số** `.row.g-5.mb-7`, mỗi cột `.md:col-3 > .card.shadow-sm.border-0.h-100 > .card-body` (4 cột từ 768px, dưới 768px mỗi thẻ 1 hàng). Mỗi thẻ: nhãn `div.fg-3.text-sm`, số lớn `h3.fw-bold.fg-*.mb-0`, thanh `.progress` (cao 6px qua `--bs-progress-height` trong `css/style.css`, `role="progressbar"`, `aria-valuenow`) > `.progress-bar.theme-*` với `style="width: …%"`:

| Thẻ | Giá trị | Màu số | Thanh tiến độ |
| --- | --- | --- | --- |
| Sinh viên | 128 | `fg-primary` | `theme-primary` 80% |
| Đã nộp | 96 | `fg-success` | `theme-success` 75% |
| Chưa nộp | 32 | `fg-warning` | `theme-warning` 25% |
| Điểm TB | 7.8 | `fg-danger` | `theme-danger` 78% |

  - **Khối Tiến độ theo chương** `.card.shadow-sm.border-0`: `.card-header.bg-white.fw-bold` "Tiến độ theo chương" + `ul.list-group.list-group-flush` gồm 4 dòng `li.list-group-item.d-flex.justify-content-between.align-items-center` (tên chương trái, huy hiệu phải):
    1. Chương 1: HTML5 Cơ bản — `badge.theme-success` "Hoàn thành 100%"
    2. Chương 2: JavaScript DOM — `badge.theme-primary` "Đang học 85%"
    3. Chương 3: CSS3 Hiện đại — `badge.theme-info` "Đang học 70%"
    4. Chương 4: Bootstrap 6 — `badge.theme-warning` "Mới mở 50%"
- Đề cập nhật từ Bootstrap 5.3 sang Bootstrap 6 (10/12/2026): `bg-inverse` thay `bg-dark`, `fg-white`/`fg-opacity-50` thay `text-white`/`text-white-50`, `theme-*` dùng chung cho `btn-solid`, `badge`, `progress-bar` (không còn `btn-primary`, `text-bg-*`); `.row` dùng `gap` nên cần `g-0`; CSS của v6 nằm trong `@layer` nên quy tắc `.sidebar` luôn thắng tiện ích.

<img src="docs/demo.jpg" alt="Giao diện Bài 30" width="800" height="275">

## Cấu trúc thư mục

```text
ex30/
├── index.html      # Trang chính: sidebar + main (tiêu đề, 4 thẻ KPI, tiến độ theo chương)
├── css/
│   └── style.css   # .sidebar rộng 230px; .progress cao 6px (--bs-progress-height)
└── docs/
    └── demo.jpg    # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm, không cần ảnh ngoài. Bootstrap 6.0.0-alpha.2 nạp qua CDN `cdn.jsdelivr.net` (cần mạng); thẻ `<script type="module">` đặt cuối `<body>`.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (xem ở màn hình máy tính ≥ 768px).
2. Quan sát sidebar tối bên trái, mục "Tổng quan" đang xanh; phần nội dung bên phải gồm 4 thẻ KPI và danh sách tiến độ 4 chương.

| Kích thước / thao tác | Kết quả mong đợi |
| --- | --- |
| Màn hình 1280px | Sidebar 230px nền tối; vùng nội dung rộng phần còn lại; 4 thẻ KPI nằm trên 1 hàng (4 cột), thanh tiến độ dài 80% / 75% / 25% / 78% |
| Màn hình ≥ 768px, < 1024px | 4 thẻ vẫn trên 1 hàng, mỗi thẻ ~1/4 chiều rộng vùng nội dung |
| Màn hình < 768px (vd 390px) | Sidebar xếp phía trên (rộng 230px), nội dung bên dưới; 4 thẻ KPI xếp dọc 1 cột; không tràn ngang |
| — | Huy hiệu: "Hoàn thành" xanh lá chữ trắng, "Đang học 85%" xanh dương chữ trắng, "Đang học 70%" xanh cyan chữ tối, "Mới mở" vàng chữ tối |

## Công nghệ

- HTML5: `aside`, `main`, `nav` (`ul.nav`/`li.nav-item`/`a.nav-link`), `aria-current="page"`, `role="progressbar"`, `aria-valuenow`/`aria-valuemin`/`aria-valuemax`
- Bootstrap 6.0.0-alpha.2: `bg-1`, `container-fluid px-0`, `row g-0 min-vh-100`, `bg-inverse fg-white p-5`, `fg-white fg-opacity-50`, `nav flex-column gap-1 mt-5`, `nav-link w-100 justify-content-start active bg-primary fg-white rounded`, `col p-7`, `d-flex justify-content-between align-items-center mb-7`, `btn-solid theme-primary btn-sm`, `row g-5 mb-7`, `md:col-3`, `card shadow-sm border-0 h-100`, `fg-3 text-sm`, `fg-primary/success/warning/danger`, `progress`, `progress-bar theme-*`, `card-header bg-white fw-bold`, `list-group list-group-flush`, `list-group-item d-flex justify-content-between align-items-center`, `badge theme-success/primary/info/warning`
- CSS: `.sidebar { width: 230px; }`, `.progress { --bs-progress-height: 6px; }`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
