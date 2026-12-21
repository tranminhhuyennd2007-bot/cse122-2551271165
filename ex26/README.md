# Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap

## Giới thiệu

Biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN; thân trang `body.bg-1.py-7` chứa `.container`, biểu mẫu nằm trong `.card.club-card.shadow-sm.mx-auto` căn giữa (`.club-card { max-width: 720px; }`):

- **Đầu thẻ** `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` — nền xanh lá, chữ trắng đậm; thân thẻ `.card-body.p-7`.
- **Lưới biểu mẫu** `<form id="frmClb" class="row g-5" data-bs-validate novalidate>` (`g-5` = 1rem), mỗi ô là một cột kèm `.form-field` (nhãn `label.form-label.fw-semibold` ở trên, điều khiển ở dưới):

| Hàng | Cột | Nội dung |
| --- | --- | --- |
| 1 | `.col-12.md:col-6` | **Họ và tên** (`#hoTen`, placeholder "Nguyễn Văn A", `required`) · **Mã sinh viên** (`#maSv`, placeholder "2251172001", `required`) |
| 2 | `.col-12.md:col-6` | **Email** (`type="email"`, `#email`, placeholder "sv@tlu.edu.vn", `required`) · **Lớp** `<select id="lop" class="form-control">` gồm 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1 |
| 3 | `.col-12.form-group` (fieldset) | **Kỹ năng yêu thích** — `.d-flex.flex-wrap.gap-7` chứa 3 radio ngang `input.radio` (name `kn`): HTML5 / CSS3 (mặc định checked), JavaScript, Bootstrap 6 |
| 4 | `.col-12.form-field` | **Mục tiêu tham gia** — `textarea.form-control` `rows="3"`, placeholder "Giới thiệu ngắn gọn về bản thân..." |
| 5 | `.col-12.form-field` | `input.check` (checked, required) + nhãn "Tôi cam kết tham gia đầy đủ các buổi sinh hoạt CLB" |
| 6 | `.col-12.text-end` | `button.btn-solid.theme-secondary.me-3` "Nhập lại" (`type="reset"`) và `button.btn-solid.theme-success` "Đăng ký ngay" (`type="submit"`) |

- **Hộp kết quả** ngay dưới form: `<div id="ketQua" class="alert theme-success mt-5 mb-0 d-none" role="alert">` (ẩn sẵn).
- **JavaScript** (`js/script.js`): khi gửi biểu mẫu → `e.preventDefault()`, kiểm tra `form.checkValidity()`; nếu hợp lệ ghi vào `#ketQua` dòng **"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …"** và bỏ lớp `d-none`; bấm **Nhập lại** → ẩn lại hộp thông báo.
- Đề cập nhật từ Bootstrap 5.3 sang Bootstrap 6 (10/12/2026): bỏ `.form-select` (dùng `.form-control` cho `<select>`), bỏ `.was-validated`, radio/checkbox dùng `.radio` / `.check` không cần `.form-check`, `data-bs-validate` chỉ tô viền đỏ khi đã tương tác (`:user-invalid`), breakpoint viết dạng tiền tố `md:col-6`.

<img src="docs/demo.jpg" alt="Giao diện Bài 26" width="800" height="388">

## Cấu trúc thư mục

```text
ex26/
├── index.html          # Trang chính: thẻ form đăng ký + hộp kết quả
├── css/
│   └── style.css       # `.club-card` rộng tối đa 720px, hiển thị hộp kết quả
├── js/
│   └── script.js       # Bắt submit / reset, kiểm tra hợp lệ, hiện thông báo
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm. Bootstrap 6.0.0-alpha.2 nạp qua CDN (`cdn.jsdelivr.net`), cần kết nối mạng. Các thẻ `<script>` (Bootstrap `type="module"` và `js/script.js`) được đặt ở cuối `<body>` để DOM đã có đủ phần tử trước khi script chạy.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt.
2. Nhập Họ và tên, Mã sinh viên, Email → chọn Lớp → chọn Kỹ năng yêu thích → (tuỳ chọn) ghi Mục tiêu → giữ tick cam kết → bấm **Đăng ký ngay**.
3. Bấm **Nhập lại** để xoá biểu mẫu về mặc định và ẩn thông báo.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Bấm "Đăng ký ngay" khi còn ô bắt buộc trống | Không tải lại trang, trình duyệt báo trường còn thiếu, hộp kết quả vẫn ẩn |
| Nhập đủ + bấm "Đăng ký ngay" | Hiện hộp xanh lá: `Đăng ký thành công: Trần Thị B (2551271165 - 64CNTT1) \| Kỹ năng: JavaScript` |
| Bấm "Nhập lại" | Form xoá trắng, Lớp về 64KTPM1, radio về HTML5 / CSS3, checkbox tick lại, thông báo ẩn |
| Màn hình < 768px | Các cặp ô nhập xếp chồng 1 cột, radio tự xuống dòng khi hẹp |
| Màn hình ≥ 768px | Hàng 1 và 2 chia 2 cột đều, các hàng còn lại trải full 100% |

## Công nghệ

- HTML5: `form`, `fieldset`/`legend`, `input` (text, email, radio, checkbox), `select`, `textarea`, `required`, `novalidate`
- Bootstrap 6.0.0-alpha.2: `card`/`card-header`/`card-body`, `row g-5` + `md:col-6`, `form-control`, `form-field`, `form-label`, `radio`, `check`, `btn-solid theme-secondary` / `theme-success`, `alert theme-success`, `d-flex flex-wrap gap-7`, `data-bs-validate`
- JavaScript thuần (`js/script.js`): `submit` / `reset` event, `checkValidity()`, `reportValidity()`, `classList`
- CSS: `.club-card { max-width: 720px; }`, `#ketQua:not(.d-none) { display: flex; }`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
