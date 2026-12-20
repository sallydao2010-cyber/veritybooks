import { ShelfEntry, Book, Genre, Review } from '../data/types';

// ── Helpers ───────────────────────────────────────────────────────────────────

function inYear(dateStr: string, year: number): boolean {
  try { return new Date(dateStr).getFullYear() === year; } catch { return false; }
}

function getWeekKey(date: Date): string {
  const d = new Date(date);
  const diff = d.getDay() === 0 ? -6 : 1 - d.getDay();
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

function getReadBooksThisYear(shelf: ShelfEntry[], books: Book[], year: number): Book[] {
  const ids = shelf
    .filter((e) => e.status === 'read' && e.finishedAt && inYear(e.finishedAt, year))
    .map((e) => e.bookId);
  return ids.map((id) => books.find((b) => b.id === id)).filter(Boolean) as Book[];
}

// ── Core stats ────────────────────────────────────────────────────────────────

export function getTotalPages(shelf: ShelfEntry[], books: Book[], year: number): number {
  return getReadBooksThisYear(shelf, books, year).reduce((s, b) => s + b.pages, 0);
}

export function getBooksReadThisYear(shelf: ShelfEntry[], year: number): number {
  return shelf.filter((e) => e.status === 'read' && e.finishedAt && inYear(e.finishedAt, year)).length;
}

export function getFavoriteGenre(
  shelf: ShelfEntry[], books: Book[], year: number
): { genre: Genre; count: number } | null {
  const freq: Record<string, number> = {};
  getReadBooksThisYear(shelf, books, year).forEach((b) =>
    b.genres.forEach((g) => { freq[g] = (freq[g] ?? 0) + 1; })
  );
  if (!Object.keys(freq).length) return null;
  const [genre, count] = Object.entries(freq).sort(([,a],[,b]) => b - a)[0];
  return { genre: genre as Genre, count };
}

export function getLongestStreak(shelf: ShelfEntry[]): number {
  const active = shelf.filter((e) => e.status === 'reading' || e.status === 'read');
  if (!active.length) return 0;
  const weekSet = new Set<string>();
  active.forEach((e) => {
    weekSet.add(getWeekKey(new Date(e.addedAt)));
    if (e.finishedAt) weekSet.add(getWeekKey(new Date(e.finishedAt)));
  });
  const weeks = Array.from(weekSet).sort();
  let longest = 1, current = 1;
  for (let i = 1; i < weeks.length; i++) {
    const diff = (new Date(weeks[i]).getTime() - new Date(weeks[i-1]).getTime()) / 86400000;
    if (diff <= 7) { current++; longest = Math.max(longest, current); }
    else current = 1;
  }
  return longest;
}

export function getTopRatedBook(
  reviews: Review[], books: Book[], userName: string, year: number
): Book | null {
  const r = reviews
    .filter((r) => r.userName === userName && inYear(r.createdAt, year))
    .sort((a, b) => b.rating - a.rating || b.createdAt.localeCompare(a.createdAt))[0];
  return r ? (books.find((b) => b.id === r.bookId) ?? null) : null;
}

export function getFavoriteAuthor(
  shelf: ShelfEntry[], books: Book[], year: number
): { author: string; count: number } | null {
  const freq: Record<string, number> = {};
  getReadBooksThisYear(shelf, books, year).forEach((b) => {
    freq[b.author] = (freq[b.author] ?? 0) + 1;
  });
  if (!Object.keys(freq).length) return null;
  const [author, count] = Object.entries(freq).sort(([,a],[,b]) => b - a)[0];
  return { author, count };
}

// ── New analytics ─────────────────────────────────────────────────────────────

/** Tháng đọc nhiều sách nhất trong năm */
export function getBusiestMonth(
  shelf: ShelfEntry[], year: number
): { month: number; count: number } | null {
  const freq: Record<number, number> = {};
  shelf
    .filter((e) => e.status === 'read' && e.finishedAt && inYear(e.finishedAt, year))
    .forEach((e) => {
      const m = new Date(e.finishedAt!).getMonth(); // 0-indexed
      freq[m] = (freq[m] ?? 0) + 1;
    });
  if (!Object.keys(freq).length) return null;
  const [month, count] = Object.entries(freq).sort(([,a],[,b]) => b - a)[0];
  return { month: parseInt(month), count };
}

/** Tổng số review người dùng đã viết trong năm */
export function getTotalReviews(reviews: Review[], userName: string, year: number): number {
  return reviews.filter((r) => r.userName === userName && inYear(r.createdAt, year)).length;
}

/** Điểm sao trung bình người dùng chấm trong năm */
export function getAvgRating(reviews: Review[], userName: string, year: number): number | null {
  const mine = reviews.filter((r) => r.userName === userName && inYear(r.createdAt, year));
  if (!mine.length) return null;
  return mine.reduce((s, r) => s + r.rating, 0) / mine.length;
}

/** Mood tag phổ biến nhất từ các sách đã đọc */
export function getTopMoodTag(
  shelf: ShelfEntry[], books: Book[], year: number
): string | null {
  const freq: Record<string, number> = {};
  getReadBooksThisYear(shelf, books, year).forEach((b) =>
    b.moodTags.forEach((t) => { freq[t] = (freq[t] ?? 0) + 1; })
  );
  if (!Object.keys(freq).length) return null;
  return Object.entries(freq).sort(([,a],[,b]) => b - a)[0][0];
}

/** Sách dày nhất đã đọc trong năm */
export function getLongestBook(
  shelf: ShelfEntry[], books: Book[], year: number
): Book | null {
  const read = getReadBooksThisYear(shelf, books, year);
  if (!read.length) return null;
  return read.sort((a, b) => b.pages - a.pages)[0];
}

/** Số sách trending đã đọc */
export function getTrendingBooksRead(
  shelf: ShelfEntry[], books: Book[], year: number
): number {
  return getReadBooksThisYear(shelf, books, year).filter((b) => b.trending).length;
}

/** "Personality" dựa trên genre + mood tags */
export function getReadingPersonality(
  shelf: ShelfEntry[], books: Book[], year: number
): { title: string; emoji: string; desc: string } {
  const read = getReadBooksThisYear(shelf, books, year);
  if (!read.length) {
    return { title: 'Người khởi đầu', emoji: '🌱', desc: 'Hành trình đọc sách đang chờ bạn bắt đầu.' };
  }
  const genreFreq: Record<string, number> = {};
  const moodFreq: Record<string, number> = {};
  read.forEach((b) => {
    b.genres.forEach((g) => { genreFreq[g] = (genreFreq[g] ?? 0) + 1; });
    b.moodTags.forEach((t) => { moodFreq[t] = (moodFreq[t] ?? 0) + 1; });
  });
  const topGenre = Object.entries(genreFreq).sort(([,a],[,b]) => b - a)[0]?.[0] ?? '';
  const topMood  = Object.entries(moodFreq).sort(([,a],[,b]) => b - a)[0]?.[0] ?? '';

  if (topGenre === 'Kinh điển') return { title: 'Người cổ điển', emoji: '🏛️', desc: 'Bạn tìm thấy vẻ đẹp trong những tác phẩm đã vượt qua thời gian.' };
  if (topGenre === 'Tâm lý') return { title: 'Người tìm kiếm nội tâm', emoji: '🧘', desc: 'Bạn đọc để hiểu bản thân và thế giới xung quanh sâu hơn.' };
  if (topGenre === 'Lãng mạn') return { title: 'Người lãng mạn', emoji: '🌸', desc: 'Bạn tin vào những câu chuyện tình đẹp và cảm xúc chân thành.' };
  if (topMood === 'nhẹ nhàng' || topMood === 'chữa lành') return { title: 'Người chữa lành', emoji: '🌿', desc: 'Bạn tìm đến sách như một liều thuốc cho tâm hồn.' };
  if (topMood === 'sâu sắc' || topMood === 'suy ngẫm') return { title: 'Người triết học', emoji: '💭', desc: 'Những cuốn sách khiến bạn suy nghĩ mãi sau khi gấp lại.' };
  if (topMood === 'kịch tính' || topMood === 'bất ngờ') return { title: 'Người thích kịch tính', emoji: '⚡', desc: 'Bạn sống vì những trang sách không thể đặt xuống.' };
  return { title: 'Mọt sách đa năng', emoji: '📚', desc: 'Bạn đọc mọi thứ — đó là sức mạnh của bạn.' };
}

/** Nhận xét động */
export function getDynamicComment(read: number, goal: number): string {
  if (read === 0) return 'Năm nay chưa bắt đầu — không bao giờ là quá muộn!';
  if (read < goal * 0.5) return 'Bạn đã bắt đầu hành trình — tiếp tục nhé!';
  if (read < goal) return 'Gần đến đích rồi — cố lên!';
  return 'Bạn đã hoàn thành mục tiêu năm nay! Xuất sắc!';
}

/** Tên tháng tiếng Việt */
export const MONTH_NAMES = [
  'Tháng 1','Tháng 2','Tháng 3','Tháng 4',
  'Tháng 5','Tháng 6','Tháng 7','Tháng 8',
  'Tháng 9','Tháng 10','Tháng 11','Tháng 12',
];

import { BOOK_YEARS } from '../data/books';

/** "Reading age" = average publication year of books read this year */
export function getReadingAge(shelf: ShelfEntry[], year: number): {
  avgYear: number; era: string; label: string;
} | null {
  const readIds = shelf
    .filter(e => e.status === 'read' && e.finishedAt && inYear(e.finishedAt, year))
    .map(e => e.bookId);
  if (!readIds.length) return null;

  const years = readIds
    .map(id => BOOK_YEARS[id])
    .filter((y): y is number => typeof y === 'number');
  if (!years.length) return null;

  const avg = Math.round(years.reduce((s, y) => s + y, 0) / years.length);

  let era = '';
  let label = '';
  if (avg < 1900)       { era = 'Thế kỷ 19';    label = 'Bạn yêu thích những kiệt tác cổ điển vượt thời gian.'; }
  else if (avg < 1950)  { era = 'Đầu thế kỷ 20'; label = 'Bạn bị thu hút bởi những câu chuyện đổi thay thế giới.'; }
  else if (avg < 1980)  { era = 'Thập niên 60–70'; label = 'Thời đại của những tư tưởng lớn — bạn thấy mình ở đó.'; }
  else if (avg < 2000)  { era = 'Thập niên 80–90'; label = 'Thế hệ sách nhạy cảm và đầy cảm xúc.'; }
  else if (avg < 2010)  { era = 'Đầu 2000s';     label = 'Bạn đọc những câu chuyện của thế hệ chuyển giao.'; }
  else                  { era = 'Hiện đại';       label = 'Bạn bắt kịp hơi thở của thời đại.'; }

  return { avgYear: avg, era, label };
}

/** "Where you read" — based on time-of-day patterns from addedAt timestamps */
export function getReadingPlace(shelf: ShelfEntry[]): {
  place: string; emoji: string; desc: string;
} {
  const hours = shelf
    .filter(e => e.addedAt)
    .map(e => new Date(e.addedAt).getHours());

  if (!hours.length) {
    return { place: 'Khắp nơi', emoji: '🌍', desc: 'Bạn đọc sách bất cứ khi nào có thể.' };
  }

  const avg = hours.reduce((s, h) => s + h, 0) / hours.length;
  const night  = hours.filter(h => h >= 22 || h < 5).length;
  const morning= hours.filter(h => h >= 5 && h < 10).length;
  const noon   = hours.filter(h => h >= 10 && h < 14).length;
  const evening= hours.filter(h => h >= 18 && h < 22).length;

  const max = Math.max(night, morning, noon, evening);

  if (max === night)   return { place: 'Đêm khuya', emoji: '🌙', desc: 'Bạn đọc sách khi cả thế giới đã ngủ.' };
  if (max === morning) return { place: 'Buổi sáng sớm', emoji: '☕', desc: 'Bắt đầu ngày mới với những trang sách.' };
  if (max === noon)    return { place: 'Giữa ngày', emoji: '☀️', desc: 'Bạn tận dụng mọi khoảng lặng trong ngày.' };
  if (max === evening) return { place: 'Buổi tối', emoji: '🏠', desc: 'Cuối ngày là thời gian của sách và bình yên.' };
  return { place: 'Khắp nơi', emoji: '🌍', desc: 'Bạn đọc sách bất cứ khi nào có thể.' };
}
