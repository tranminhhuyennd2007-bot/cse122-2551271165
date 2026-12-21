# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu

Ứng dụng To-do list thao tác DOM hoàn toàn bằng JavaScript:

- **Phần đầu** `<header>`: nền tím đậm `#6d28d9`, chữ trắng, tiêu đề “Danh sách việc cần làm” và mô tả phụ.
- **Thanh nhập việc mới** `.thanh-nhap`: ô `<input>` (flex: 1) + nút **Thêm** (`#6d28d9`). Nhấn **Thêm** hoặc phím **Enter** sẽ thêm việc vào danh sách và xoá trắng ô nhập.
- **Danh sách** `<ul>`: mỗi dòng `<li>` gồm ô đánh dấu vuông bo góc `.o-kiem` bên trái, tên việc `.ten-viec` ở giữa và nút **Xoá** `.nut-xoa` (nền `#fde2e2`, chữ `#b91c1c`) bên phải.
  - Nhấp vào dòng hoặc ô vuông: đổi trạng thái hoàn thành — ô vuông tô tím `#6d28d9`, chữ gạch ngang `line-through` và chuyển xám `#9ca3af` (`li.done`).
  - Nhấp **Xoá**: xoá công việc khỏi danh sách.
  - Nhấp đúp vào tên việc: sửa nội dung (Enter để lưu, Esc để huỷ).
- **Chân danh sách** `.chan-trang`: tự cập nhật “Còn X việc chưa hoàn thành” sau mỗi thao tác thêm, xoá hoặc đánh dấu.

<img src="docs/demo.jpg" alt="Giao diện Bài 16" width="640" height="427">

## Cấu trúc thư mục

```text
ex16/
├── index.html          # Trang chính: header, thanh nhập, danh sách, chân trang
├── css/
│   └── style.css       # Toàn bộ CSS
├── js/
│   └── script.js       # Mảng trạng thái công việc và thao tác DOM
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS, JavaScript thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex16`).
2. Nhập tên việc và bấm **Thêm** hoặc Enter; nhấp dòng/ô vuông để đánh dấu hoàn thành; bấm **Xoá** để xoá.
3. Quan sát dòng “Còn X việc chưa hoàn thành” cập nhật theo từng thao tác.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `article`, `header`, `form`, `ul`, `li`, `footer`)
- CSS3: biến `:root`, Flexbox, `:focus-visible`, `@media` responsive, `prefers-color-scheme`
- JavaScript (ES6+): const/let, arrow function, template literal, `replaceChildren`, `?.`
  - Mảng đối tượng `congViec` lưu trạng thái `{ id, ten, xong }`
  - `createElement`, `appendChild`, `replaceChild`, `dataset`, `classList`
  - Uỷ quyền sự kiện `click`, `dblclick` trên danh sách và `submit` trên biểu mẫu

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
