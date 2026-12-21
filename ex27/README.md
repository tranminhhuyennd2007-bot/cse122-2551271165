# Bài 27 — Trang sản phẩm du lịch với Card, Modal & Accordion

## Giới thiệu

Trang **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác của **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN (JavaScript dạng `type="module"`): Card, Dialog (thẻ `<dialog>` gốc của trình duyệt) và Accordion dựng trên `<details>`. Thân trang `body.bg-1`, nội dung trong `.container`:

- **Tiêu đề** `<h2 class="text-center fg-danger fw-bold mb-7">Danh lam thắng cảnh</h2>` — căn giữa, chữ đỏ.
- **Lưới 3 thẻ** `.row.g-7` (khoảng cách 1.5rem), mỗi cột `.sm:col-6.lg:col-4` (1 cột điện thoại, 2 cột từ 576px, 3 cột từ 1024px). Mỗi thẻ `.card.h-100.shadow-sm` gồm ảnh `.card-img-top` cao 175px `object-fit: cover` (viết trong `css/style.css`) và `.card-body` (cột Flexbox sẵn ở v6) chứa `h5.card-title`, `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` **"Chi tiết"**:

| Địa danh | Ảnh | Mô tả |
| --- | --- | --- |
| Hang Sơn Đoòng | `images/2-son-doong.jpg` | Hang động tự nhiên lớn nhất thế giới tại Quảng Bình. |
| Đồng bằng sông Cửu Long | `images/5-mekong.jpg` | Chợ nổi, miệt vườn trái cây và văn hóa sông nước miền Tây. |
| Động Phong Nha | `images/6-phong-nha.jpg` | Hệ thống thạch nhũ kỳ ảo bên dòng sông Son xanh biếc. |

  Mỗi nút mang `data-bs-toggle="dialog" data-bs-target="#md"` cùng `data-title` (tên địa danh) và `data-info` (lịch trình, giá vé).

- **Accordion** `<div class="accordion theme-primary mt-7 shadow-sm" id="ac">` đặt dưới lưới, gồm 2 `<details class="accordion-item" name="ac">`; mỗi mục có `summary.accordion-header` kèm biểu tượng `svg.accordion-icon` và `div.accordion-body`. Cùng `name="ac"` nên mở mục này thì mục kia tự đóng (không cần JavaScript):
  1. **Kinh nghiệm du lịch** (mặc định mở, `open`) — "Nên đặt vé trước 2 tuần và chuẩn bị trang phục phù hợp theo mùa."
  2. **Chi phí dự kiến** (mặc định đóng) — "Chi phí trung bình từ 2.500.000đ đến 5.500.000đ/người."
- **Hộp thoại chi tiết** `<dialog class="dialog" id="md">`: `.dialog-header` (`h5.dialog-title#mdTitle` + nút `.btn-close`), `.dialog-body#mdBody`, `.dialog-footer` với nút `button.btn-solid.theme-secondary` **"Đóng"** (`data-bs-dismiss="dialog"`). Script `type="module"` lắng nghe `show.bs.dialog` trên `#md`: `event.relatedTarget` là nút "Chi tiết" vừa bấm → đọc `data-title` / `data-info` gán vào `#mdTitle` và `#mdBody`.
- Đề cập nhật từ Bootstrap 5.3 sang Bootstrap 6 (10/12/2026): không còn biến toàn cục `bootstrap`, `.modal`, `.collapse`, `.btn-danger`, `.text-muted`, `col-sm-6`; thang khoảng cách 0–12 (7 = 1.5rem), breakpoint dạng tiền tố `sm:col-6`.

<img src="docs/demo.jpg" alt="Giao diện Bài 27" width="800" height="405">

<img src="docs/dialog.jpg" alt="Hộp thoại chi tiết khi bấm nút Chi tiết" width="800" height="450">

## Cấu trúc thư mục

```text
ex27/
├── index.html          # Trang chính: lưới Card, Accordion, Dialog + script module bắt show.bs.dialog
├── css/
│   └── style.css       # .card-img-top cao 175px, object-fit: cover
├── images/
│   ├── 2-son-doong.jpg # Hang Sơn Đoòng
│   ├── 5-mekong.jpg    # Đồng bằng sông Cửu Long
│   └── 6-phong-nha.jpg # Động Phong Nha
└── docs/
    ├── demo.jpg        # Ảnh minh họa giao diện
    └── dialog.jpg      # Ảnh minh họa hộp thoại chi tiết
```

## Cài đặt

Không cần cài đặt thêm. Bootstrap 6.0.0-alpha.2 (CSS + JS bundle) nạp qua CDN `cdn.jsdelivr.net`, cần kết nối mạng. Cả hai thẻ `<script type="module">` (Bootstrap và đoạn script xử lý `show.bs.dialog`) đặt ở cuối `<body>`.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt.
2. Bấm **Chi tiết** trên một thẻ → hộp thoại hiện lịch trình và giá vé của địa danh đó.
3. Đóng hộp thoại bằng nút **Đóng**, nút ✕ ở góc, phím **Esc** hoặc bấm ra nền mờ.
4. Bấm vào tiêu đề mục trong khối câu hỏi thường gặp để mở/đóng (mở mục này thì mục kia tự đóng).

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Bấm "Chi tiết" ở thẻ Hang Sơn Đoòng | Mở hộp thoại: tiêu đề "Hang Sơn Đoòng", nội dung lịch trình 4 ngày 3 đêm + giá vé từ 72.000.000đ/người |
| Bấm "Chi tiết" ở thẻ Đồng bằng sông Cửu Long / Động Phong Nha | Tiêu đề và nội dung đổi đúng địa danh vừa bấm |
| Bấm "Đóng" / ✕ / Esc / nền mờ | Hộp thoại đóng, trang trở lại bình thường |
| Bấm "Chi phí dự kiến" | Mục này mở, mục "Kinh nghiệm du lịch" tự đóng (và ngược lại) |
| Màn hình < 576px | Mỗi thẻ 1 cột, xếp dọc |
| Màn hình ≥ 576px và < 1024px | 2 cột, thẻ thứ 3 xuống hàng |
| Màn hình ≥ 1024px | 3 cột đều, các nút "Chi tiết" thẳng hàng dưới cùng |

## Công nghệ

- HTML5: `<dialog>`, `<details name="ac">` / `<summary>`, `data-*` attributes, `<svg>`
- Bootstrap 6.0.0-alpha.2: `bg-1`, `fg-danger`, `fg-3`, `row g-7`, `sm:col-6 lg:col-4`, `card h-100 shadow-sm`, `card-img-top`, `card-body`, `card-title`, `card-text`, `btn-solid theme-danger theme-secondary`, `mt-auto w-100`, `dialog`, `dialog-header`, `dialog-title`, `dialog-body`, `dialog-footer`, `btn-close`, `accordion theme-primary`, `accordion-item`, `accordion-header`, `accordion-icon`, `accordion-body`, `data-bs-toggle="dialog"`, `data-bs-dismiss="dialog"`
- JavaScript module: `md.addEventListener("show.bs.dialog", …)` + `event.relatedTarget.dataset`
- CSS: `.card-img-top { height: 175px; object-fit: cover; }`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
