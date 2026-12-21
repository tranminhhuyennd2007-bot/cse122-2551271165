# Bài 29 — Bảng dữ liệu sinh viên & Phân trang

## Giới thiệu

Giao diện **"Bảng kết quả học tập"** dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN (CSS + JS module). Trang nền xám nhạt `body.bg-1`, nội dung đặt trong `.container > .card.shadow-sm > .card-body.p-7`:

- **Thanh tiêu đề** `.d-flex.justify-content-between.align-items-center.mb-5`: bên trái `h4.fw-bold.mb-0` "Bảng kết quả học tập", bên phải huy hiệu `span.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026".
- **Bảng đáp ứng** `.table-responsive > table.table.table-striped.table-hover.align-middle`; đầu bảng `<thead data-bs-theme="dark">` (nền tối, chữ sáng — thay cho `.table-dark` đã bỏ ở v6) gồm 6 cột `th scope="col"`: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`. Thân bảng 5 sinh viên:

| # | Mã SV | Họ và tên | Lớp | Điểm TB | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| 1 | 2251172001 | Nguyễn Văn An | 64KTPM1 | 8.6 | `badge theme-success` Đạt |
| 2 | 2251172002 | Trần Thị Bình | 64KTPM1 | 7.9 | `badge theme-success` Đạt |
| 3 | 2251172003 | Lê Hoàng Cường | 64KTPM2 | 6.5 | `badge theme-success` Đạt |
| 4 | 2251172004 | Phạm Minh Dũng | 64KTPM2 | 4.2 | `badge theme-warning` Thi lại |
| 5 | 2251172005 | Hoàng Thu Hà | 64CNTT1 | 9.1 | `badge theme-success` Đạt |

  Huy hiệu `theme-warning` tự dùng chữ tối trên nền vàng; `theme-success` chữ trắng trên nền xanh lá.
- **Thanh phân trang** `nav[aria-label] > ul.pagination.justify-content-center.mb-0`: `Trước` (`.page-item.disabled`), trang `1` (`.page-item.active`, `a[aria-current="page"]`), `2`, `3`, `Sau`; mỗi mục `li.page-item > a.page-link`.
- **Script module nhỏ**: bấm trang 1/2/3 hoặc Trước/Sau → lớp `.active` + `aria-current="page"` chuyển sang trang tương ứng; tới trang đầu thì khóa `Trước`, tới trang cuối thì khóa `Sau`.
- Đề cập nhật từ Bootstrap 5.3 sang Bootstrap 6 (10/12/2026): bỏ `.table-dark`, `.text-bg-*`, `.bg-dark`, `.fs-6` — dùng `data-bs-theme="dark"`, `theme-*`, `bg-1`; thang khoảng cách 0–12 (5 = 1rem, 7 = 1.5rem).

<img src="docs/demo.jpg" alt="Giao diện Bài 29" width="800" height="300">

## Cấu trúc thư mục

```text
ex29/
├── index.html      # Trang chính: tiêu đề + badge, bảng kết quả, phân trang + script module
├── css/
│   └── style.css   # Tăng độ đậm sọc ngựa vằn (--bs-table-striped-bg-factor: 8%)
└── docs/
    └── demo.jpg    # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm, không cần ảnh ngoài. Bootstrap 6.0.0-alpha.2 nạp qua CDN `cdn.jsdelivr.net` (cần mạng); thẻ `<script type="module">` đặt cuối `<body>`.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt.
2. Xem bảng kết quả (dòng lẻ sọc xám, rê chuột nổi dòng).
3. Bấm các nút phân trang 1, 2, 3, Trước, Sau để chuyển trang đang chọn.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang | Trang 1 xanh `.active` (`aria-current="page"`), "Trước" mờ/khóa |
| Bấm "3" | Trang 3 xanh, "Trước" bật; "Sau" chuyển khóa (mờ, bấm không có tác dụng) |
| Bấm "Trước" khi đang ở trang 3 | Trang 2 xanh, "Trước" và "Sau" đều bật |
| Bấm "Trước" khi đang ở trang 1 | Không thay đổi (nút đang khóa) |
| Bấm "Sau" ở trang 1 / 2 | Lần lượt chuyển sang trang 2 / 3 |
| Thu hẹp trình duyệt ~375px | `.table-responsive` xuất hiện thanh cuộn ngang (bảng rộng hơn khung), thân trang không tràn ngang |

## Công nghệ

- HTML5: `table`/`thead`/`tbody`/`tr`/`th scope`/`td`, `nav[aria-label]`, `aria-current="page"`, `aria-disabled`, `data-bs-theme="dark"`
- Bootstrap 6.0.0-alpha.2: `bg-1`, `container`, `card shadow-sm`, `card-body p-7`, `d-flex justify-content-between align-items-center mb-5`, `fw-bold mb-0`, `badge badge-lg theme-primary`, `badge theme-success theme-warning`, `table-responsive`, `table table-striped table-hover align-middle`, `pagination justify-content-center mb-0`, `page-item active disabled`, `page-link`
- JavaScript module: ủy quyền sự kiện `click` trên `.pagination`, `classList.toggle`, `setAttribute("aria-current")`
- CSS: `.table-striped > tbody > tr:nth-of-type(odd) > * { --bs-table-striped-bg-factor: 8%; }`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
