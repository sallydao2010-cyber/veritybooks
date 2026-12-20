# Verity – Đọc theo cách của bạn

> Website đánh giá và gợi ý sách dành cho học sinh, người trẻ thích đọc sách.

---

## Giới thiệu

**Verity** là nền tảng đọc sách cá nhân hoá: khám phá sách, lưu tủ sách riêng, đánh giá, nhận gợi ý theo tâm trạng và xem lại hành trình đọc sách cả năm qua tính năng **Verity Wrapped**.

**Đối tượng:** Học sinh, người trẻ (15–25 tuổi) muốn theo dõi và xây dựng thói quen đọc sách.

---

## Tính năng

| Tính năng | Mô tả |
|---|---|
| Khám phá sách | Duyệt, lọc theo thể loại, tìm kiếm không dấu tiếng Việt |
| Gợi ý cho bạn | Khảo sát 3 câu → gợi ý sách theo tâm trạng |
| Tủ sách cá nhân | Phân loại Đã đọc / Đang đọc / Muốn đọc, thử thách năm + chuỗi tuần |
| Đánh giá & nhận xét | Chấm sao, viết cảm nhận từng cuốn |
| Đăng ký / Đăng nhập | Xác thực mô phỏng, lưu localStorage |
| **Verity Wrapped** ⭐ | Tổng kết năm đọc sách dạng Story tương tác (tính năng điểm nhấn) |

---

## Tính năng điểm nhấn — Verity Wrapped

Lấy cảm hứng từ Spotify Wrapped, **Verity Wrapped** biến thống kê đọc sách thành một hành trình Story trực quan:

- **12+ slide** mỗi slide có thiết kế riêng: số trang đã đọc, thể loại yêu thích, chuỗi kỷ lục, tác giả đọc nhiều nhất, tháng vàng, tuổi đọc sách, nơi đọc sách, personality đọc sách…
- **Phong cách graffiti / bold** — màu neon green, hot pink, checkerboard, starburst
- Điều hướng bằng **click, swipe, bàn phím** (← →)
- **Share card** có thể chụp màn hình chia sẻ mạng xã hội
- Slide đặc biệt: bầu trời sao với 2 bóng người (Đêm khuya), ngọn lửa minh hoạ (Chuỗi kỷ lục), sách mở với bìa sách bay lơ lửng

Truy cập: `/tong-ket` sau khi đăng nhập.

---

## Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Lưu trữ | localStorage (không có backend) |
| Font | Inter (Google Fonts) |

---

## Cách chạy

### Yêu cầu
- [Node.js](https://nodejs.org/) ≥ 18

### Cài đặt và chạy local

```bash
npm install
npm run dev
```

Mở trình duyệt tại: **http://localhost:5173**

### Build production

```bash
npm run build
npm run preview
```

### Tài khoản demo

Nhấn **"Dùng tài khoản demo (An Nguyễn)"** trong hộp thoại đăng nhập để dùng thử ngay không cần đăng ký.

---

## Cấu trúc thư mục

```
src/
  components/     Header, Footer, BookCard, BookCover, StarRating, AuthModal
  data/           books.ts (dữ liệu sách), storage.ts (localStorage), types.ts
  pages/          HomePage, ExplorePage, RecommendPage, ShelfPage, BookDetailPage, WrappedPage
  store/          AuthContext, ShelfContext, ModalContext
  utils/          search.ts (tìm kiếm không dấu), wrapped.ts (thống kê Wrapped)
```

---

## Thành viên nhóm

| # | Họ và tên |
|---|---|
| 1 | Nguyễn Hoàng Uyên Phương (Nhóm trưởng) |
| 2 | Đạo Ngọc Quế Anh |
| 3 | Trần Kỳ Uyên |
| 4 | Nguyễn Thiện Nghĩa |
| 5 | Lê Hoàng Lâm |

---

## Lưu ý

Đây là dự án học tập — dữ liệu lưu trong localStorage của trình duyệt, không có server thực. Không lưu thông tin nhạy cảm.
