# Tasks: Tổng kết thói quen đọc

> Mỗi task đủ nhỏ để làm xong trong **1 buổi** (~2–3 tiếng).  
> Phân công 5 thành viên, thời gian 3 tuần.

---

## Tuần 1 – Nền tảng & dữ liệu

### Task 1 – Tạo file utils/wrapped.ts với các hàm tính toán
- [ ] Tạo `src/utils/wrapped.ts`
- [ ] Viết hàm `getTotalPages(shelf, books, year): number`
- [ ] Viết hàm `getBooksReadThisYear(shelf, year): number`
- [ ] Viết hàm `getFavoriteGenre(shelf, books, year): Genre | null`
- [ ] Viết hàm `getLongestStreak(shelf): number` (tham khảo logic `computeStreak` trong `ShelfPage.tsx`)
- [ ] Viết hàm `getTopRatedBook(reviews, books, userName, year): Book | null`
- [ ] Viết hàm `getFavoriteAuthor(shelf, books, year): { author: string; count: number } | null`
- [ ] Viết hàm `getDynamicComment(read, goal): string` theo bảng 4 trường hợp trong requirements
- [ ] Export tất cả hàm

**Tiêu chí xong:** Chạy được trong console trình duyệt với dữ liệu demo, mỗi hàm trả về đúng kiểu.

---

### Task 2 – Tạo khung trang WrappedPage.tsx
- [ ] Tạo `src/pages/WrappedPage.tsx`
- [ ] Import `Header`, `Footer`, `useAuth`, `useShelf`
- [ ] Render trạng thái chưa đăng nhập: thông báo + nút "Đăng nhập" (gọi `openLogin()`)
- [ ] Render hero section: nhãn nhỏ, H1, lời nhận xét động
- [ ] Chưa cần thẻ số liệu — chỉ cần trang render không lỗi

**Tiêu chí xong:** Vào `/tong-ket` hiển thị được hero, không crash, responsive cơ bản ổn.

---

### Task 3 – Đăng ký route và thêm nút vào ShelfPage
- [ ] Mở `src/App.tsx`, thêm `import WrappedPage from './pages/WrappedPage'`
- [ ] Thêm `<Route path="/tong-ket" element={<WrappedPage />} />` vào `<Routes>`
- [ ] Mở `src/pages/ShelfPage.tsx`, tìm thẻ "Thử thách đọc"
- [ ] Thêm `<Link to="/tong-ket">` ngay dưới thẻ thử thách với text "Xem tổng kết {năm} →"
- [ ] Style nút: `text-sm font-medium text-muted hover:text-ink underline`

**Tiêu chí xong:** Bấm nút ở `/tu-sach` → chuyển sang `/tong-ket` không reload, URL đúng.

---

## Tuần 2 – Xây dựng các thẻ số liệu

### Task 4 – Thẻ 1 (Số trang) và Thẻ 2 (Số sách + tiến độ)
- [ ] Trong `WrappedPage.tsx`, gọi `getTotalPages()` và `getBooksReadThisYear()`
- [ ] Render Thẻ 1: icon sách mở, nhãn "TRANG ĐÃ ĐỌC", số lớn, dòng phụ "~{X} giờ đọc"
- [ ] Render Thẻ 2: icon danh sách, nhãn "SÁCH ĐÃ ĐỌC", "{đãĐọc}/{goal} cuốn", thanh tiến độ, "{pct}% mục tiêu"
- [ ] Áp dụng style thẻ chung: `bg-paper rounded-2xl p-6 shadow-sm border border-soft/60`

**Tiêu chí xong:** 2 thẻ hiển thị đúng số liệu với tài khoản demo (An Nguyễn), thanh tiến độ tỉ lệ đúng.

---

### Task 5 – Thẻ 3 (Thể loại) và Thẻ 4 (Chuỗi tuần)
- [ ] Gọi `getFavoriteGenre()` → render Thẻ 3: nhãn "THỂ LOẠI YÊU THÍCH", tên thể loại, "{N} cuốn"
- [ ] Nếu `null` hiển thị "—"
- [ ] Gọi `getLongestStreak()` → render Thẻ 4: nhãn "CHUỖI TUẦN DÀI NHẤT", số tuần
- [ ] Nếu = 0 hiển thị "Chưa có chuỗi nào"

**Tiêu chí xong:** 2 thẻ hiển thị đúng, không crash khi shelf rỗng.

---

### Task 6 – Thẻ 5 (Sách yêu thích) và Thẻ 6 (Tác giả)
- [ ] Gọi `getTopRatedBook()` → nếu có: render Thẻ 5 với `BookCover` size="sm", tên sách, `StarRating`
- [ ] Nếu không có review → ẩn Thẻ 5 hoàn toàn (`null`)
- [ ] Gọi `getFavoriteAuthor()` → nếu có: render Thẻ 6 với tên tác giả, "{N} cuốn"
- [ ] Nếu không có → ẩn Thẻ 6 hoàn toàn

**Tiêu chí xong:** Thẻ 5 & 6 hiển thị khi có dữ liệu, ẩn đúng khi không có, `BookCover` hiển thị gradient đúng.

---

## Tuần 3 – Hoàn thiện giao diện & kiểm thử

### Task 7 – Lưới thẻ responsive
- [ ] Bọc tất cả thẻ trong `<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">`
- [ ] Kiểm tra tại 375px: 1 cột, không cuộn ngang
- [ ] Kiểm tra tại 768px: 2 cột
- [ ] Kiểm tra tại 1280px: 3 cột
- [ ] Thẻ bị ẩn không để lại khoảng trống lạ trong lưới

**Tiêu chí xong:** Không có thanh cuộn ngang ở cả 3 breakpoint, lưới cân đối.

---

### Task 8 – Trạng thái trống và trường hợp đặc biệt
- [ ] Người dùng mới (shelf rỗng): tất cả thẻ hiển thị giá trị 0 hoặc "—", không crash
- [ ] Người dùng có sách nhưng chưa đọc cuốn nào trong năm: Thẻ 1 & 2 hiển thị 0, lời nhận xét đúng
- [ ] Người dùng đã vượt mục tiêu: thanh tiến độ hiển thị 100%, lời nhận xét "Xuất sắc!"
- [ ] Test với tài khoản demo (An Nguyễn): tất cả thẻ có dữ liệu hợp lệ

**Tiêu chí xong:** Không có lỗi console ở mọi trường hợp trên.

---

### Task 9 – Icon SVG cho từng thẻ
- [ ] Thẻ 1 (trang): icon sách mở — SVG inline `viewBox="0 0 24 24"`
- [ ] Thẻ 2 (sách): icon danh sách tích
- [ ] Thẻ 3 (thể loại): icon thẻ tag
- [ ] Thẻ 4 (chuỗi): icon tia chớp
- [ ] Thẻ 5 (yêu thích): icon ngôi sao
- [ ] Thẻ 6 (tác giả): icon người dùng
- [ ] Mỗi icon: `w-5 h-5 text-muted mb-3`, stroke 1.5

**Tiêu chí xong:** 6 icon đúng vị trí, không vỡ layout trên mobile.

---

### Task 10 – Nút điều hướng cuối trang và kiểm thử tổng thể
- [ ] Thêm 2 nút cuối trang:
  - "← Về tủ sách" → `/tu-sach` (nút phụ: `border border-soft`)
  - "Khám phá thêm sách →" → `/kham-pha` (nút chính: `bg-ink text-white`)
- [ ] Chạy checklist cuối:
  - [ ] Điều hướng từ `/tu-sach` → `/tong-ket` hoạt động
  - [ ] Người chưa đăng nhập thấy thông báo, không thấy dữ liệu
  - [ ] Tài khoản demo hiển thị đủ 6 thẻ (hoặc ít hơn nếu thiếu dữ liệu)
  - [ ] Không lỗi TypeScript (`npm run build` pass)
  - [ ] Không cuộn ngang trên mobile
  - [ ] Tất cả màu dùng đúng token Verity

**Tiêu chí xong:** `npm run build` không có lỗi, trang hoạt động trên cả máy tính lẫn điện thoại.

---

## Phân công gợi ý

| Thành viên | Tasks |
|---|---|
| Uyên Phương | Task 2, Task 7 |
| Quế Anh | Task 1 (hàm tính toán) |
| Kỳ Uyên | Task 3, Task 8 |
| Thiện Nghĩa | Task 4, Task 5 |
| Hoàng Lâm | Task 6, Task 9, Task 10 |
