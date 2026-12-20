# Tính năng: Tổng kết thói quen đọc (Reading Wrapped)

## 1. Bối cảnh và mục tiêu

Người dùng Verity đã lưu sách, đánh giá và theo dõi thói quen đọc qua tủ sách cá nhân. Tuy nhiên chưa có nơi nào tổng hợp toàn bộ hành trình đọc sách của họ trong một năm thành dạng trực quan, dễ chia sẻ — kiểu "Wrapped" như Spotify.

**Mục tiêu:** Thêm trang `/tong-ket` hiển thị bản tổng kết thói quen đọc theo năm cho người dùng đã đăng nhập, gồm: số trang đã đọc, thể loại yêu thích, chuỗi ngày đọc dài nhất và các con số nổi bật khác — tất cả lấy từ dữ liệu `localStorage` hiện có.

---

## 2. Người dùng mục tiêu

Học sinh, người trẻ (15–25 tuổi) đã có tài khoản Verity và đã lưu ít nhất 1 cuốn sách vào tủ. Họ muốn nhìn lại năm đọc sách của mình và cảm thấy tự hào về thói quen đọc.

---

## 3. Yêu cầu chức năng

### R1 – Truy cập trang tổng kết

**KHI** người dùng đã đăng nhập bấm vào liên kết "Tổng kết {năm}" trong trang Tủ sách  
**THÌ** hệ thống điều hướng tới `/tong-ket` và hiển thị bản tổng kết của năm hiện tại.

**Tiêu chí chấp nhận:**
- Có liên kết/nút "Tổng kết {năm}" trong trang `/tu-sach`, đặt dưới thẻ thử thách đọc sách.
- Đường dẫn đúng là `/tong-ket`.
- Năm hiển thị lấy từ `new Date().getFullYear()`, không gõ cứng.

---

### R2 – Chặn người chưa đăng nhập

**KHI** người chưa đăng nhập truy cập `/tong-ket`  
**THÌ** hệ thống hiển thị thông báo "Đăng nhập để xem tổng kết của bạn" kèm nút "Đăng nhập" mở modal — không hiển thị dữ liệu của người khác.

**Tiêu chí chấp nhận:**
- Trang không render số liệu khi `user === null`.
- Nút "Đăng nhập" mở modal đăng nhập hiện có (`openLogin()`).

---

### R3 – Thẻ số trang đã đọc

**KHI** trang tổng kết render  
**THÌ** hiển thị tổng số trang của tất cả sách có `status = "read"` và `finishedAt` trong năm hiện tại.

**Tiêu chí chấp nhận:**
- Số trang = tổng `book.pages` của các `ShelfEntry` thoả điều kiện trên.
- Hiển thị con số lớn, đậm kèm nhãn "trang đã đọc".
- Nếu = 0 thì hiện "Chưa có trang nào — bắt đầu đọc ngay thôi!" thay vì số 0.

---

### R4 – Thẻ số sách đã đọc

**KHI** trang tổng kết render  
**THÌ** hiển thị số sách có `status = "read"` và `finishedAt` trong năm hiện tại, kèm phần trăm so với mục tiêu năm (`yearlyGoal`).

**Tiêu chí chấp nhận:**
- Số sách đúng với số hiển thị trên thẻ Thử thách ở `/tu-sach`.
- Phần trăm = `Math.min(100, Math.round(đãĐọc / yearlyGoal * 100))`.
- Hiển thị thanh tiến độ (nền xám, phần đạt nền đen).

---

### R5 – Thẻ thể loại yêu thích

**KHI** trang tổng kết render  
**THÌ** hiển thị thể loại xuất hiện nhiều nhất trong các sách đã đọc trong năm.

**Tiêu chí chấp nhận:**
- Thể loại = `Genre` xuất hiện nhiều nhất trong `book.genres[]` của các sách đã đọc.
- Nếu hoà thì chọn thể loại xuất hiện đầu tiên theo bảng chữ cái.
- Nếu chưa đọc cuốn nào thì hiển thị "—".
- Hiển thị tên thể loại lớn, đậm kèm nhãn "thể loại yêu thích".

---

### R6 – Thẻ chuỗi ngày đọc dài nhất

**KHI** trang tổng kết render  
**THÌ** hiển thị số tuần liên tiếp dài nhất mà người dùng giữ được chuỗi đọc (tái sử dụng logic chuỗi tuần hiện có trong `ShelfPage`).

**Tiêu chí chấp nhận:**
- Giá trị = chuỗi tuần dài nhất từ trước đến nay (không giới hạn trong năm).
- Hiển thị con số kèm nhãn "tuần liên tiếp dài nhất".
- Nếu = 0 thì hiển thị "Chưa có chuỗi nào".

---

### R7 – Thẻ cuốn sách được đánh giá cao nhất

**KHI** trang tổng kết render  
**THÌ** hiển thị cuốn sách mà người dùng tự chấm điểm cao nhất (từ `localStorage` reviews của chính họ trong năm).

**Tiêu chí chấp nhận:**
- Lấy review của `user.name` trong `verity.reviews`, lọc theo `createdAt` trong năm, chọn `rating` cao nhất (nếu hoà thì lấy mới nhất).
- Hiển thị bìa sách nhỏ (`BookCover` size="sm"), tên sách, số sao.
- Nếu chưa có review nào thì ẩn thẻ này.

---

### R8 – Thẻ tác giả đọc nhiều nhất

**KHI** trang tổng kết render  
**THÌ** hiển thị tên tác giả xuất hiện nhiều nhất trong danh sách sách đã đọc trong năm.

**Tiêu chí chấp nhận:**
- Nếu hoà thì chọn tác giả có tên theo thứ tự bảng chữ cái trước.
- Nếu chưa đọc cuốn nào thì ẩn thẻ.
- Hiển thị tên tác giả đậm kèm số cuốn đã đọc (ví dụ "Nguyễn Nhật Ánh · 2 cuốn").

---

### R9 – Lời nhận xét động

**KHI** trang tổng kết render  
**THÌ** hiển thị một câu nhận xét ngắn dựa trên số sách đã đọc so với mục tiêu.

**Tiêu chí chấp nhận:**

| Điều kiện | Lời nhận xét |
|---|---|
| đãĐọc = 0 | "Năm nay chưa bắt đầu — không bao giờ là quá muộn!" |
| đãĐọc < yearlyGoal × 0.5 | "Bạn đã bắt đầu hành trình — tiếp tục nhé!" |
| đãĐọc < yearlyGoal | "Gần đến đích rồi — cố lên!" |
| đãĐọc >= yearlyGoal | "Bạn đã hoàn thành mục tiêu năm nay! Xuất sắc!" |

---

### R10 – Responsive và phong cách giao diện

**KHI** trang tổng kết hiển thị trên mọi thiết bị  
**THÌ** bố cục và phong cách đúng với design system Verity.

**Tiêu chí chấp nhận:**
- Dùng đúng token màu: `ink`, `paper`, `soft`, `page`, `muted`.
- Font Inter, tiêu đề ExtraBold.
- Lưới thẻ: 1 cột (≤640px), 2 cột (641–1023px), 3 cột (≥1024px).
- Mỗi thẻ: nền `paper`, bo góc 16px, bóng đổ nhẹ.
- Không thanh cuộn ngang ở bất kỳ breakpoint nào.
- Nút ≥ 44px trên mobile.

---

### R11 – Thêm route vào App.tsx

**KHI** nhóm thêm trang tổng kết  
**THÌ** route `/tong-ket` phải được đăng ký trong `App.tsx` và `vercel.json` đã có rewrite `/*` → `/index.html` nên không cần sửa thêm.

**Tiêu chí chấp nhận:**
- `<Route path="/tong-ket" element={<WrappedPage />} />` có trong `App.tsx`.
- Điều hướng từ `/tu-sach` → `/tong-ket` hoạt động không reload trang.

---

## 4. Yêu cầu phi chức năng

- Toàn bộ tính toán chạy ở trình duyệt, không gọi API ngoài.
- Dữ liệu đọc từ `localStorage` qua các hàm có sẵn trong `src/data/storage.ts`.
- Không thêm thư viện mới ngoài stack hiện tại.
- Trang tải xong trong < 1 giây trên máy tính thông thường.

---

## 5. Ngoài phạm vi (KHÔNG làm)

- Chia sẻ tổng kết lên mạng xã hội.
- Xuất ảnh / PDF.
- So sánh với người dùng khác.
- Lưu tổng kết lên server / Supabase / Firebase (phiên bản này vẫn dùng localStorage).
- Animation phức tạp kiểu slide-show.
