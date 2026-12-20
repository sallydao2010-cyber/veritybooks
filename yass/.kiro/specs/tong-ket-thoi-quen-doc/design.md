# Thiết kế: Tổng kết thói quen đọc

## 1. Đường dẫn và điều hướng

| Mục | Giá trị |
|---|---|
| Route | `/tong-ket` |
| Tên trang | Tổng kết {năm} |
| Vào từ | Nút "Tổng kết {năm}" trong `/tu-sach` |
| Header | Giống mọi trang, không mục nào gạch chân (hoặc giữ "Tủ sách") |
| Footer | Giống mọi trang |

---

## 2. Bố cục trang (máy tính)

```
┌─────────────────────────────────────────────┐
│  Header (sticky)                            │
├─────────────────────────────────────────────┤
│                                             │
│  [Nhãn nhỏ]  TỔNG KẾT NĂM ĐỌC SÁCH        │
│  [H1 lớn]    Hành trình đọc sách            │
│              của bạn năm {năm}.             │
│  [Lời nhận xét động – R9]                   │
│                                             │
├──────────────┬──────────────┬───────────────┤
│ Thẻ 1        │ Thẻ 2        │ Thẻ 3         │
│ Số trang     │ Số sách      │ Thể loại      │
│ đã đọc       │ + tiến độ    │ yêu thích     │
├──────────────┼──────────────┼───────────────┤
│ Thẻ 4        │ Thẻ 5        │ Thẻ 6         │
│ Chuỗi tuần   │ Sách 5 sao   │ Tác giả hay   │
│ dài nhất     │ của bạn      │ đọc nhất      │
├─────────────────────────────────────────────┤
│  Nút "Về tủ sách"   Nút "Khám phá thêm"    │
├─────────────────────────────────────────────┤
│  Footer                                     │
└─────────────────────────────────────────────┘
```

**Mobile (≤640px):** 1 cột, thẻ xếp dọc.  
**Tablet (641–1023px):** 2 cột.  
**Desktop (≥1024px):** 3 cột.

---

## 3. Thiết kế từng thẻ

Mỗi thẻ dùng chung cấu trúc:
```
┌─────────────────────────┐
│  [Icon SVG nhỏ]         │
│  [Nhãn nhỏ viết hoa]    │
│  [Con số / Nội dung lớn]│
│  [Mô tả phụ nhỏ xám]   │
└─────────────────────────┘
```
- Nền: `--color-paper`
- Bo góc: `rounded-2xl` (16px)
- Padding: `p-6`
- Bóng đổ: `shadow-sm border border-soft/60`
- Nhãn nhỏ: `text-muted text-xs font-bold tracking-widest uppercase`
- Con số lớn: `text-5xl font-extrabold text-ink`
- Mô tả phụ: `text-muted text-sm`

### Thẻ 1 – Số trang
- Icon: sách mở
- Nhãn: "TRANG ĐÃ ĐỌC"
- Số: tổng pages, format `toLocaleString('vi')`
- Phụ: "tương đương ~{X} giờ đọc" (X = tổng pages / 30, làm tròn)

### Thẻ 2 – Số sách + tiến độ
- Icon: danh sách có dấu tích
- Nhãn: "SÁCH ĐÃ ĐỌC"
- Số: đãĐọc / yearlyGoal
- Phụ: thanh tiến độ + "{pct}% mục tiêu"

### Thẻ 3 – Thể loại yêu thích
- Icon: thẻ tag
- Nhãn: "THỂ LOẠI YÊU THÍCH"
- Nội dung: tên thể loại lớn
- Phụ: "{N} cuốn thuộc thể loại này"

### Thẻ 4 – Chuỗi tuần dài nhất
- Icon: tia chớp / lửa
- Nhãn: "CHUỖI TUẦN DÀI NHẤT"
- Số: N tuần
- Phụ: "liên tiếp không bỏ lỡ"

### Thẻ 5 – Sách 5 sao
- Icon: ngôi sao
- Nhãn: "CUỐN SÁCH YÊU THÍCH"
- Nội dung: `BookCover` size="sm" + tên sách + sao
- Ẩn thẻ nếu không có review

### Thẻ 6 – Tác giả đọc nhiều nhất
- Icon: người viết
- Nhãn: "TÁC GIẢ ĐỌC NHIỀU NHẤT"
- Nội dung: tên tác giả lớn
- Phụ: "{N} cuốn"
- Ẩn thẻ nếu chưa đọc cuốn nào

---

## 4. Vùng hero

```tsx
<section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
  <p className="text-muted text-xs font-bold tracking-widest uppercase mb-3">
    Tổng kết năm đọc sách
  </p>
  <h1 className="text-4xl sm:text-5xl font-extrabold text-ink leading-tight tracking-tight mb-4">
    Hành trình đọc sách<br />của bạn năm {năm}.
  </h1>
  <p className="text-muted text-base">{lờiNhậnXétĐộng}</p>
</section>
```

---

## 5. Các hàm tính toán cần viết

Tạo file `src/utils/wrapped.ts`:

```ts
// Trả về tổng số trang sách đã đọc trong năm
getTotalPages(shelf: ShelfEntry[], books: Book[], year: number): number

// Trả về số sách đã đọc trong năm
getBooksReadThisYear(shelf: ShelfEntry[], year: number): number

// Trả về thể loại xuất hiện nhiều nhất
getFavoriteGenre(shelf: ShelfEntry[], books: Book[], year: number): Genre | null

// Trả về chuỗi tuần dài nhất (tái dùng logic từ ShelfPage)
getLongestStreak(shelf: ShelfEntry[]): number

// Trả về sách được review điểm cao nhất bởi user trong năm
getTopRatedBook(reviews: Review[], books: Book[], userName: string, year: number): Book | null

// Trả về tác giả được đọc nhiều nhất trong năm
getFavoriteAuthor(shelf: ShelfEntry[], books: Book[], year: number): { author: string; count: number } | null

// Trả về lời nhận xét động
getDynamicComment(read: number, goal: number): string
```

---

## 6. Cấu trúc file mới

```
src/
  pages/
    WrappedPage.tsx        ← trang tổng kết
  utils/
    wrapped.ts             ← hàm tính toán
```

Sửa file hiện có:
- `src/App.tsx` — thêm route `/tong-ket`
- `src/pages/ShelfPage.tsx` — thêm nút "Tổng kết {năm}"
