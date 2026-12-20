# Verity Wrapped — Design

**Người phụ trách:** Trần Kỳ Uyên, Lê Hoàng Lâm  
**Phiên bản:** 1.0

---

## 1. Triết lý thiết kế

Lấy cảm hứng từ Spotify Wrapped — mỗi slide là một **poster độc lập** có cá tính riêng, nhưng vẫn thuộc cùng một bộ nhận diện. Người dùng muốn **chụp màn hình và chia sẻ**.

**Nguyên tắc:**
- Chữ luôn canh giữa, dễ đọc — graphic elements chỉ ở viền/góc
- Mỗi slide thay đổi màu nền để không gây nhàm chán
- Typography lớn, đậm, letterSpacing âm
- Không dùng card hay border-radius thông thường

---

## 2. Hệ màu (Design Tokens)

```
Neon Green  #C8FF00   — headline, badge
Lime        #E8FF4D   — checker background
Hot Pink    #FF2D78   — accent, starburst
Black       #0A0A0A   — background tối, chữ trên nền sáng
White       #FFFFFF   — chữ trên nền tối
Orange      #FF6D00   — Place slide
Yellow      #FFE600   — Busiest Month
Purple      #7C3AED   — Reading Age
```

---

## 3. Graphic Elements

| Element | Mô tả | Dùng ở đâu |
|---|---|---|
| Checkerboard | SVG data-URL, 2 màu xen kẽ | Intro, Genre, Share card |
| Starburst | CSS clip-path polygon 9 đỉnh | Góc slide, accent |
| Ring | Border-radius 50% với border dày | Góc đối diện starburst |
| CheckerStrip | Dải checker theo cạnh slide | Top/bottom/left/right |
| Progress bar | Dải ngang 3px đầu màn hình | Chrome Story |

---

## 4. Layout hệ thống

Tất cả slides dùng component `CenterSlide`:

```
┌─────────────────────────────────┐
│  [Starburst góc]   [Ring góc]  │  ← decorators z:1-5
│                                 │
│         [label nhỏ]             │  ← z:10
│        [headline lớn]           │
│          [unit]                 │
│           [sub]                 │
│          [badge]                │
│                                 │
│  [Ring góc]  [CheckerStrip]    │
└─────────────────────────────────┘
```

**Quy tắc:** decorators (graphic) luôn ở z-index 1–5; text luôn ở z-index 10 trở lên.

---

## 5. Từng slide

### Intro
- Background: `#C8FF00` + Checkerboard mờ
- Headline: "Hành trình của {tên}." — tên màu pink
- Starburst đen góc trên-phải, Ring pink góc dưới-trái
- CheckerStrip đen viền trên và dưới

### Pages (Trang sách)
- Background: Hot Pink `#FF2D78`
- Headline: Số trang, counter animation từ 0 lên
- Ghost word "TRANG" mờ phía sau
- Starburst đen góc trên-phải

### Books (Mục tiêu)
- Background: Black
- Headline: Số cuốn màu Neon Green
- Progress bar `%` ở cuối slide
- Starburst Green góc trên-trái, Pink góc dưới-phải

### Genre (Thể loại)
- Background: Yellow `#FFE600`
- Headline: Tên thể loại — font size clamp(3rem → 7.5rem)
- Badge đen viền chứa số lượng cuốn

### Streak (Chuỗi)
- Background: `#1C0A00` tối ấm
- Hình ngọn lửa (illustration) ở trên, số tuần ở dưới
- Glow halo cam phía sau ảnh lửa

### Reading Age (Tuổi đọc sách)
- Background: Purple `#7C3AED`
- Headline: Năm (ví dụ 1987) màu Lime
- Counter animation

### Reading Place (Nơi đọc sách)
- **Nếu "Đêm khuya"**: Background bầu trời đêm CSS — gradient navy, 40+ ngôi sao, mặt trăng, 2 bóng người SVG ngồi trên cỏ
- **Khác**: Background Orange, checkerboard mờ

### Author (Tác giả)
- Background: Hot Pink
- Ghost initial cực lớn mờ phía sau (opacity 0.07)
- Headline: Tên tác giả
- Badge đen

### Top Book (Sách yêu thích)
- Background: Black
- Ảnh bìa sách mờ opacity 0.3 (cover image)
- Gradient overlay mạnh phía dưới
- Thumbnail sách + tên + sao đánh giá

### Busiest Month (Tháng vàng)
- Background: Yellow
- Headline: Tên tháng

### Open Book Ranking
- Background: Black
- Ảnh sách mở `/open-book.png` ở giữa-dưới
- Bìa sách thật bay lơ lửng xung quanh (animation floatRise + floatBob)
- Pills xanh dưới cùng

### Ranking List
- Background: Hot Pink
- Danh sách 5 cuốn có số thứ tự cỡ lớn + ảnh bìa

### Personality
- Top half: Green Checkerboard
- Bottom half: Black
- Emoji + tên personality màu Green

### Share Card
- Background: Neon Green + Checkerboard
- Starburst Pink ở giữa
- Stats grid 2×2 + progress bar

---

## 6. Chrome (Điều hướng)

```
┌──────────────────────────────────────────┐
│ ■■■■■■■□□□□□□□  ← Progress bar (3px)    │
│                                           │
│  [←]      [v]      [×]                  │
│  back    logo    close                   │
│                                           │
│           [SLIDE CONTENT]                 │
│                                           │
│          [ Tiếp → ]                      │
└──────────────────────────────────────────┘
```

- Progress bar màu tương phản với nền từng slide (light/dark)
- Nút Tiếp / Thoát màu tương phản
- TapZones: 1/3 trái = prev, 1/3 phải = next (vô hình)

---

## 7. Animation

| Animation | Mô tả |
|---|---|
| `fadeUp` | Slide content xuất hiện từ dưới lên khi chuyển slide |
| `fadeIn` | Share card fade in |
| `anim-progress` | Progress bar fill từ 0 → n% |
| `floatRise` | Bìa sách bay lên từ dưới |
| `floatBob` | Bob lên xuống vô hạn, không nghiêng |
| `rank-book-scene` | Sách mở zoom in từ nhỏ |

---

## 8. Responsive

| Breakpoint | Điều chỉnh |
|---|---|
| ≤ 375px | font-size dùng clamp, padding 16px |
| 768px | Layout không thay đổi (Story luôn fullscreen) |
| ≥ 1280px | Slide căn giữa, max-width không giới hạn |
