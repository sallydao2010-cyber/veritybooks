# Verity Wrapped — Tasks

**Tính năng:** Verity Wrapped  
**Sprint:** Cuối kì 1

---

## Phân công

| Task | Người phụ trách | Trạng thái |
|---|---|---|
| Thiết kế hệ màu và graphic elements | Trần Kỳ Uyên | ✅ Xong |
| Component `CenterSlide` (layout base) | Đạo Ngọc Quế Anh | ✅ Xong |
| Chrome: ProgBar, TapZones, nav buttons | Nguyễn Hoàng Uyên Phương | ✅ Xong |
| Utils: `wrapped.ts` — tất cả hàm thống kê | Nguyễn Thiện Nghĩa | ✅ Xong |
| Slide: Pages, Books, Genre, Streak | Nguyễn Hoàng Uyên Phương (Nhóm trưởng) | ✅ Xong |
| Slide: Reading Age, Place, Author, Top Book | Đạo Ngọc Quế Anh | ✅ Xong |
| Slide: Busiest Month, Personality, Share | Trần Kỳ Uyên | ✅ Xong |
| Slide: Open Book Ranking + floating covers | Lê Hoàng Lâm | ✅ Xong |
| Slide: Ranking List | Lê Hoàng Lâm | ✅ Xong |
| Màn hình Intro + Guard (chưa đăng nhập) | Đạo Ngọc Quế Anh | ✅ Xong |
| Màn hình Outro | Nguyễn Hoàng Uyên Phương (Nhóm trưởng) | ✅ Xong |
| Slide đặc biệt "Đêm khuya" (bầu trời sao) | Trần Kỳ Uyên | ✅ Xong |
| Ảnh lửa illustration cho Streak | Lê Hoàng Lâm | ✅ Xong |
| Bìa sách thật (Goodreads CDN) | Nguyễn Hoàng Uyên Phương | ✅ Xong |
| Ảnh sách mở `/open-book.png` | Nguyễn Thiện Nghĩa | ✅ Xong |
| Icon Wrapped trên trang chủ | Lê Hoàng Lâm | ✅ Xong |
| Keyboard navigation (← →, Escape) | Nguyễn Hoàng Uyên Phương | ✅ Xong |
| Swipe mobile | Nguyễn Hoàng Uyên Phương (Nhóm trưởng) | ✅ Xong |
| Counter animation (useCountUp hook) | Nguyễn Thiện Nghĩa | ✅ Xong |
| CSS animations: floatRise, floatBob, fadeUp | Trần Kỳ Uyên | ✅ Xong |
| Test responsive 375px / 768px / 1280px | Cả nhóm | ✅ Xong |

---

## Chi tiết từng task

### T1 — Utils: wrapped.ts
**Người phụ trách:** Nguyễn Thiện Nghĩa

Các hàm cần viết:
- `getTotalPages(shelf, books, year)` — tổng số trang
- `getBooksReadThisYear(shelf, year)` — số cuốn đã đọc
- `getFavoriteGenre(shelf, books, year)` — thể loại yêu thích
- `getLongestStreak(shelf)` — chuỗi tuần dài nhất
- `getTopRatedBook(reviews, books, userName, year)` — sách yêu thích
- `getFavoriteAuthor(shelf, books, year)` — tác giả yêu thích
- `getBusiestMonth(shelf, year)` — tháng đọc nhiều nhất
- `getReadingPersonality(shelf, books, year)` — phân loại tính cách
- `getReadingAge(shelf, year)` — tuổi đọc sách (năm XB trung bình)
- `getReadingPlace(shelf)` — nơi đọc theo khung giờ

Tiêu chí hoàn thành:
- Mỗi hàm trả về đúng kiểu TypeScript đã định nghĩa
- Trả về `null` / giá trị mặc định khi shelf rỗng (không crash)

---

### T2 — CenterSlide component
**Người phụ trách:** Đạo Ngọc Quế Anh

Props cần hỗ trợ:
```ts
interface CenterSlideProps {
  bg: string
  light?: boolean       // true = chữ trắng, false = chữ đen
  label?: string        // eyebrow text nhỏ
  headline: ReactNode   // số lớn hoặc từ lớn
  unit?: string         // dòng dưới số
  sub?: string          // mô tả
  badge?: string        // pill nhỏ
  badgeBg?: string
  badgeColor?: string
  decorators?: ReactNode // graphic elements (starburst, ring, checker)
}
```

Tiêu chí:
- Text zone luôn z-index ≥ 10
- Decorators luôn z-index ≤ 5
- Canh giữa cả ngang lẫn dọc

---

### T3 — Slide Streak (Chuỗi kỷ lục)
**Người phụ trách:** Lê Hoàng Lâm

Yêu cầu:
- Dùng ảnh `/761d56b4-286d-4aa2-8551-3b991f01112d.png` (ngọn lửa PNG)
- `mix-blend-mode: multiply` để loại nền trắng
- Ảnh nằm phía trên trung tâm, số tuần ở phía dưới
- Counter animation từ 0 → n tuần

---

### T4 — Slide đặc biệt "Đêm khuya"
**Người phụ trách:** Trần Kỳ Uyên

Yêu cầu:
- Chỉ hiển thị khi `place.place === 'Đêm khuya'`
- Bầu trời đêm: gradient navy, 40+ ngôi sao CSS, mặt trăng tròn với glow
- 2 bóng người SVG ngồi trên cỏ
- Text xuất hiện ở phần trên slide

---

### T5 — Open Book Ranking slide
**Người phụ trách:** Lê Hoàng Lâm

Yêu cầu:
- Ảnh `/open-book.png` căn giữa phần dưới
- Bìa sách thật bay lơ lửng quanh sách mở
- 1 cuốn → bay giữa phía trên sách
- 2–5 cuốn → tỏa ra xung quanh sách
- Animation: `floatRise` (bay lên) + `floatBob` (bob lên xuống, không nghiêng)

---

### T6 — Share Card
**Người phụ trách:** Trần Kỳ Uyên

Yêu cầu:
- Background Neon Green + Checkerboard
- Logo Verity + năm
- Emoji + tên personality
- Stats grid 2×2: sách đọc, trang, thể loại, chuỗi
- Progress bar mục tiêu
- Thiết kế đẹp khi chụp màn hình

---

## Checklist trước khi demo

- [ ] Tất cả slide hiển thị đúng khi shelf rỗng (người dùng mới)
- [ ] Swipe hoạt động trên iOS Safari
- [ ] Keyboard điều hướng hoạt động trên desktop
- [ ] Fallback gradient khi ảnh bìa không tải được
- [ ] Slide "Đêm khuya" chỉ hiện khi kết quả là "Đêm khuya"
- [ ] Counter animation chạy mỗi khi vào slide
- [ ] Share card hiển thị đúng tên người dùng thật
- [ ] Ảnh lửa không hiện nền trắng trên nền tối
