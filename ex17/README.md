# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu phía trình duyệt (client-side validation), phản hồi trực quan dưới từng ô:

| Trường | Quy tắc | Thông báo lỗi |
| --- | --- | --- |
| Họ và tên | Không rỗng, tối thiểu 2 ký tự | ✗ Họ và tên không được để trống / phải có ít nhất 2 ký tự |
| Email | Đúng định dạng, có `@` và tên miền phía sau (ví dụ `an.nv@tlu.edu.vn`) | ✗ Email không hợp lệ (thiếu ký tự @) / (thiếu tên miền) / … |
| Mật khẩu | Ít nhất 6 ký tự | ✗ Mật khẩu phải có ít nhất 6 ký tự |
| Xác nhận mật khẩu | Không rỗng và khớp chính xác với ô Mật khẩu | ✗ Xác nhận mật khẩu không khớp với mật khẩu |

- Trường **không hợp lệ**: ô `input.loi` viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`, dòng `<div class="tb loi">` chữ đỏ “✗ [Lý do lỗi]”.
- Trường **hợp lệ**: ô `input.ok` viền xanh lá `#16a34a`, dòng `<div class="tb ok">` chữ xanh “✓ Hợp lệ”.
- Kiểm tra ngay khi bấm nút **Đăng ký** (nút submit nền `#c2410c`, chữ trắng, rộng 100%, bo góc 8px) và cả khi người dùng đang gõ sửa (`input` event).
- Sửa mật khẩu sẽ tự kiểm tra lại ô xác nhận để đảm bảo luôn khớp.
- Khung biểu mẫu `<form class="the-dk">` rộng 560px, viền `#fed7aa`, bo góc 12px, nền `#FFFFFF` đặt trên nền trang kem `#fff7ed`.

<img src="docs/demo.jpg" alt="Giao diện Bài 17" width="640" height="651">

## Cấu trúc thư mục

```text
ex17/
├── index.html          # Trang chính: biểu mẫu Đăng ký tài khoản
├── css/
│   └── style.css       # Toàn bộ CSS
├── js/
│   └── script.js       # Các hàm kiểm tra và xử lý sự kiện input / submit
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS, JavaScript thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex17`).
2. Thử nhập: Họ tên `Nguyễn Văn An`, Email `an.nv@`, Mật khẩu `123`, Xác nhận `123456` rồi bấm **Đăng ký** để xem thông báo lỗi/hợp lệ dưới từng ô.
3. Gõ sửa trực tiếp vào từng ô để thấy trạng thái cập nhật ngay; khi cả 4 ô hợp lệ bấm **Đăng ký** sẽ hiện thông báo thành công.

| Biểu thức / Dữ liệu thử | Kết quả mong đợi |
| --- | --- |
| Họ tên để trống | ✗ Họ và tên không được để trống |
| Họ tên `A` | ✗ Họ và tên phải có ít nhất 2 ký tự |
| Email `an.nv` | ✗ Email không hợp lệ (thiếu ký tự @) |
| Email `an.nv@` | ✗ Email không hợp lệ (thiếu tên miền) |
| Email `a@@b.vn` | ✗ Email không hợp lệ (có nhiều ký tự @) |
| Email `an.nv@tlu` | ✗ Email không hợp lệ (tên miền chưa đúng định dạng) |
| Email `an.nv@tlu.edu.vn` | ✓ Hợp lệ |
| Mật khẩu `12345` | ✗ Mật khẩu phải có ít nhất 6 ký tự |
| Xác nhận `123456` khi mật khẩu `654321` | ✗ Xác nhận mật khẩu không khớp với mật khẩu |
| Cả 4 ô hợp lệ rồi bấm Đăng ký | ✓ Đăng ký thành công! Dữ liệu hợp lệ đã được gửi. |

## Công nghệ

- HTML5 (`form`, `label`, `input`, `novalidate`, `aria-live`, `aria-invalid`)
- CSS3: biến `:root`, `:focus-visible`, trạng thái `input.loi` / `input.ok`, `@media` responsive, `prefers-color-scheme`
- JavaScript (ES6+): const/let, arrow function, template literal, `replaceChildren`, `?.`
  - Biểu thức chính quy `EMAIL_RE` kiểm tra email
  - Các hàm `kiemTraHoTen`, `kiemTraEmail`, `kiemTraMatKhau`, `kiemTraXacNhan`
  - Lắng nghe sự kiện `submit` (với `event.preventDefault()`) và `input` trên từng ô

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
