# Verity – Mô tả sản phẩm

## Tổng quan
Verity là website đánh giá và gợi ý sách dành cho học sinh, người trẻ thích đọc sách.
Khẩu hiệu: "Đọc theo cách của bạn."

## Công nghệ
- React 18 + TypeScript + Vite
- Tailwind CSS (token màu: ink #111111, paper #FFFFFF, soft #F2F2F2, page #F8F8F6, muted #6B6B6B)
- React Router v6
- Dữ liệu: localStorage (verity.users, verity.session, verity.shelf, verity.reviews)
- Font: Inter (Google Fonts)

## Phong cách giao diện
Ấm áp, tối giản, gần gũi. Màu đen-trắng-xám chủ đạo. Bìa sách là gradient CSS.
Nút pill, bo góc 8–12px, bóng đổ nhẹ, chữ Inter Bold/ExtraBold.

## Cấu trúc trang hiện tại (5 trang)
- `/` Trang chủ
- `/kham-pha` Khám phá sách
- `/goi-y` Gợi ý cho bạn (khảo sát 3 câu)
- `/tu-sach` Tủ sách cá nhân
- `/sach/:id` Chi tiết sách

## Tính năng hiện có
- Đăng ký / Đăng nhập (modal, localStorage)
- Tủ sách: Đã đọc / Đang đọc / Muốn đọc
- Thử thách đọc sách theo năm + chuỗi theo tuần
- Gợi ý sách theo tâm trạng (khảo sát 3 câu)
- Đánh giá và nhận xét sách
- Tìm kiếm không dấu tiếng Việt

## Người dùng mục tiêu
Học sinh, người trẻ (15–25 tuổi) thích đọc sách, muốn theo dõi thói quen đọc.

## Quy tắc phát triển
- Không thêm trang mới nếu chưa có trong spec
- Giữ đúng token màu, font Inter
- Mọi dữ liệu lưu localStorage, bọc try/catch
- Responsive: 375px / 768px / 1280px
- Nút tối thiểu 44px trên mobile
