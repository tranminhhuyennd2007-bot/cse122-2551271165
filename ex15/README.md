# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu

Máy tính bỏ túi hoạt động thực tế bằng JavaScript, không dùng thư viện ngoài:

- **Màn hình** `.man-hinh`: nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace, căn phải, gồm 2 dòng:
  - `.phep-tinh`: biểu thức đang nhập (ví dụ `12 + 8 × 3 =`)
  - `.ket-qua`: kết quả cỡ lớn 34px (ví dụ `36`)
- **Bàn phím** lưới 4 cột × 5 hàng (`grid-template-columns: repeat(4, 1fr)`):
  - Nút số `0`–`9` và `.` nền `#25313f`; nút `0` chiếm 2 cột (`grid-column: span 2`).
  - Nút phép tính `+`, `−`, `×`, `÷`, `%`, `(`, `)` nền xanh dương `#0d6efd`.
  - Nút `C` xoá sạch nền đỏ `#dc2626`, nút `=` nền xanh lá `#16a34a`.
- **Tính toán an toàn**: không dùng `eval()`, tự viết bộ phân tích biểu thức theo thứ tự ưu tiên ×, ÷, % trước +, − và xử lý ngoặc.
- **Hỗ trợ bàn phím**: số, `+ - * / % ( )`, `Enter`/`=`, `Backspace`, `Esc`/`C`.

![Giao diện Bài 15](docs/demo.jpg)

## Cấu trúc thư mục

```text
ex15/
├── index.html          # Trang chính: màn hình và bàn phím máy tính
├── css/
│   └── style.css       # Toàn bộ CSS (CSS Grid 4 cột, responsive)
├── js/
│   └── script.js       # Xử lý phép tính và sự kiện chuột / bàn phím
└── docs/
    └── demo.jpg        # Ảnh minh họa giao diện
```

## Cài đặt

Không cần cài đặt thêm: đây là trang tĩnh (HTML, CSS, JavaScript thuần), chỉ cần trình duyệt Chrome, Edge hoặc Firefox phiên bản mới.

## Cách sử dụng

1. Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` trong thư mục `ex15`).
2. Bấm các phím trên bàn phím ảo hoặc gõ trực tiếp từ bàn phím máy tính.
3. Thử các biểu thức: `12 + 8 × 3 =` → `36`; `(2 + 3) × 4 =` → `20`; `1 ÷ 0 =` → báo lỗi chia cho 0.

| Biểu thức / Dữ liệu thử | Kết quả mong đợi |
| --- | --- |
| `12 + 8 × 3 =` | `36` (nhân trước cộng sau) |
| `(2 + 3) × 4 =` | `20` |
| `10 % 3 =` | `1` |
| `2 × (3 + 4` rồi bấm `=` | Tự đóng ngoặc: `14` |
| `0.1 + 0.2 =` | `0.3` (không bị lỗi số thực) |
| `1 ÷ 0 =` | `Không chia được cho 0` |
| Bấm `+` hay `−` sau kết quả `36` | Nối tiếp phép tính `36 + …` |
| Gõ `7 − 2` rồi `Enter` | `5` |
| Bấm `C` hoặc `Esc` | Xoá hết, màn hình về `0` |

> Lưu ý: Ngoài bàn phím số, máy tính còn có phím `(`, `)`, `%` nên 20 nút xếp vào lưới 4 cột thành 5 hàng đầy đủ — hàng cuối gồm `0` (2 cột), `.`, `=`, `%`.

## Công nghệ

- HTML5 (`main`, `section`, `button`, `aria-label`, `data-value`)
- CSS3: biến `:root`, CSS Grid, `:hover`/`:active`/`:focus-visible`, `@media`, `prefers-color-scheme`
- JavaScript (ES6+): const/let, arrow function, template literal, `replaceChildren`, `?.`
  - Quản lý trạng thái biểu thức, chống nhập sai dấu chấm/toán tử liên tiếp, tự đóng ngoặc thiếu
  - Bộ phân tích biểu thức (tokenizer + đệ quy) thay cho `eval()`
  - Lắng nghe sự kiện `click` và `keydown`

## Tác giả

Trần Minh Huyền - 2551271165 - [GitHub](https://github.com/tranminhhuyennd2007-bot)
