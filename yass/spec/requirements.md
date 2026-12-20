# Verity Wrapped — Requirements

**Tính năng:** Verity Wrapped  
**Người phụ trách:** Nguyễn Hoàng Uyên Phương (Nhóm trưởng), Đạo Ngọc Quế Anh  
**Phiên bản:** 1.0

---

## 1. Mục tiêu

Cho phép người dùng đã đăng nhập xem lại toàn bộ hành trình đọc sách trong năm dưới dạng một chuỗi Story tương tác, tương tự Spotify Wrapped — mỗi slide là một thống kê được trình bày trực quan, táo bạo và có thể chia sẻ.

---

## 2. Người dùng mục tiêu

- Người dùng đã đăng nhập và có dữ liệu tủ sách
- Độ tuổi 15–25, quen với định dạng Story (Instagram, TikTok)

---

## 3. Yêu cầu chức năng

### 3.1 Màn hình Intro
- Hiển thị tên người dùng và năm hiện tại
- Nút "Bắt đầu" để vào Story, nút "Bỏ qua" để thoát
- Nếu chưa đăng nhập: hiển thị màn hình yêu cầu đăng nhập

### 3.2 Story (các slide)
Hệ thống phải tạo ít nhất 10 slide từ dữ liệu tủ sách, bao gồm:

| Slide | Nội dung | Dữ liệu nguồn |
|---|---|---|
| Trang sách | Tổng số trang đã đọc trong năm | `shelf[status=read, finishedAt=năm nay].pages` |
| Mục tiêu | Số cuốn / mục tiêu năm (%) | `user.yearlyGoal`, shelf |
| Thể loại | Thể loại xuất hiện nhiều nhất | Đếm genre từ sách đã đọc |
| Chuỗi | Số tuần đọc sách liên tiếp dài nhất | Tính từ addedAt/finishedAt |
| Tuổi đọc | Năm xuất bản trung bình các sách đã đọc | `BOOK_YEARS` |
| Nơi đọc | Khung giờ thêm sách nhiều nhất | Giờ trong addedAt |
| Tác giả | Tác giả xuất hiện nhiều nhất | Đếm author từ sách đã đọc |
| Sách yêu thích | Cuốn được đánh giá cao nhất | reviews của user trong năm |
| Tháng vàng | Tháng hoàn thành nhiều sách nhất | Tháng trong finishedAt |
| Xếp hạng | Top 5 sách đã đọc (kèm ảnh bìa) | shelf theo thứ tự finishedAt |
| Personality | Phân loại tính cách đọc | Genre + mood tags |
| Share card | Tổng hợp để chia sẻ | Tất cả số liệu trên |

### 3.3 Điều hướng
- Nút Tiếp / Quay lại
- Swipe trái/phải trên mobile
- Phím ← → trên desktop
- Progress bar hiển thị vị trí trong Story
- Nút X để thoát bất kỳ lúc nào

### 3.4 Màn hình Outro
- Hiển thị tóm tắt tất cả số liệu
- Nút "Xem lại từ đầu", "Khám phá sách", "Tủ sách"

---

## 4. Yêu cầu phi chức năng

| Yêu cầu | Tiêu chí |
|---|---|
| Responsive | Hiển thị tốt từ 375px đến 1280px |
| Hiệu năng | Chuyển slide < 100ms |
| Accessibility | aria-label cho tất cả nút điều hướng |
| Không có backend | 100% dữ liệu từ localStorage |
| Không có ảnh ngoài bắt buộc | Fallback về gradient CSS nếu ảnh bìa lỗi |

---

## 5. Ngoài phạm vi (v1)

- Xuất ảnh / screenshot tự động
- Chia sẻ lên mạng xã hội bằng API
- So sánh với người dùng khác
- Lưu lịch sử Wrapped các năm trước
