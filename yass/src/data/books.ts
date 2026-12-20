import { Book } from './types';

// Real book cover images via Google Books thumbnail API (no API key needed)
// & Open Library high-res covers. Using direct HTTPS CDN links.
export const BOOK_COVERS: Record<string, string> = {
  // Cây cam ngọt của tôi — Goodreads ID 56248441
  "cay-cam-ngot-cua-toi":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1607682054l/56248441.jpg",

  // Những người khốn khổ — Open Library ISBN bản tiếng Việt
  "nhung-nguoi-khon-kho":
    "https://covers.openlibrary.org/b/isbn/9780140444308-L.jpg",

  // Rừng Na Uy — Goodreads ID 11297
  "rung-na-uy":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1630516614l/11297.jpg",

  // Bước chậm lại — Google Books thumbnail (ISBN 9780062952523)
  "buoc-cham-lai-giua-the-gian-voi-va":
    "https://books.google.com/books/content?id=N7RhDwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",

  // Hoàng tử bé — Goodreads ID 157993
  "hoang-tu-be":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1367545443l/157993.jpg",

  // Giết con chim nhại — Goodreads ID 2657
  "to-kill-a-mockingbird":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1553383690l/2657.jpg",

  // Đắc nhân tâm — Goodreads ID 4865
  "dac-nhan-tam":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1442726934l/4865.jpg",

  // Mắt biếc — Goodreads ID 11273677
  "mat-biec":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1691147319l/11273677.jpg",

  // Nhà giả kim (The Alchemist) — Goodreads ID 18144590
  "lao-dai-thanh-pho":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1654371463l/18144590.jpg",

  // Thương nhớ những người tình cũ — Open Library
  "thuong-nho-nhung-nguoi-tinh-cu":
    "https://covers.openlibrary.org/b/isbn/9786041017757-L.jpg",

  // Tình yêu thời thổ tả — Goodreads ID 9712
  "tinh-yeu-thoi-ta-loan":
    "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1348755688l/9712.jpg",
};

export const getBookCover = (id: string): string | null => BOOK_COVERS[id] ?? null;

// Publication years for "reading age" feature
export const BOOK_YEARS: Record<string, number> = {
  "cay-cam-ngot-cua-toi":               1968,
  "nhung-nguoi-khon-kho":               1862,
  "rung-na-uy":                         1987,
  "buoc-cham-lai-giua-the-gian-voi-va": 2012,
  "hoang-tu-be":                        1943,
  "to-kill-a-mockingbird":              1960,
  "dac-nhan-tam":                       1936,
  "mat-biec":                           1990,
  "lao-dai-thanh-pho":                  1988,
  "thuong-nho-nhung-nguoi-tinh-cu":     2000,
  "tinh-yeu-thoi-ta-loan":              1985,
};

export const getBookYear = (id: string): number | null => BOOK_YEARS[id] ?? null;



export const BOOKS: Book[] = [
  {
    id: "cay-cam-ngot-cua-toi",
    title: "Cây cam ngọt của tôi",
    author: "José Mauro de Vasconcelos",
    genres: ["Văn học"],
    subtype: "Tiểu thuyết",
    pages: 224,
    description:
      "Câu chuyện về tuổi thơ của cậu bé Zezé thông minh, tinh nghịch nhưng thiếu thốn tình thương. Giữa những ngày tháng khắc nghiệt, một cây cam nhỏ trở thành người bạn để em gửi gắm mọi tâm tư, ước mơ và cả những tổn thương khó nói thành lời. Cuốn sách như một bức thư gửi đến trái tim của mỗi người đọc – rằng tuổi thơ, dù khắc nghiệt đến đâu, vẫn có những khoảnh khắc đẹp đẽ đáng trân trọng.",
    gradient: "amber",
    popularity: 98,
    trending: true,
    baseRating: 4.8,
    baseRatingCount: 1284,
    baseReviewCount: 326,
    moodTags: ["nhẹ nhàng", "chữa lành", "sâu sắc", "suy ngẫm"],
    quotes: [
      "Đôi khi ta cần một người bạn nhỏ để lắng nghe những điều ta không thể nói với ai.",
      "Mỗi vết thương đều có thể trở thành sức mạnh nếu ta biết cách vượt qua.",
      "Tuổi thơ không bao giờ mất đi, nó chỉ ngủ yên trong ký ức ta mà thôi.",
    ],
  },
  {
    id: "nhung-nguoi-khon-kho",
    title: "Những người khốn khổ",
    author: "Victor Hugo",
    genres: ["Kinh điển"],
    subtype: "Tiểu thuyết",
    pages: 1488,
    description:
      "Bộ tiểu thuyết đồ sộ của Victor Hugo khắc họa số phận của những con người bần cùng trong xã hội Pháp thế kỷ 19. Từ Jean Valjean – kẻ tù khổ sai vươn lên làm người lương thiện – đến Fantine, Cosette và Marius, tác phẩm là bản tụng ca về lòng nhân ái, công lý và sự cứu rỗi tâm hồn con người. Một kiệt tác văn học nhân loại không thể bỏ qua.",
    gradient: "navy",
    popularity: 95,
    trending: true,
    baseRating: 4.9,
    baseRatingCount: 3842,
    baseReviewCount: 892,
    moodTags: ["sâu sắc", "suy ngẫm", "kịch tính", "bất ngờ"],
    quotes: [
      "Yêu thương ai đó là nhìn thấy khuôn mặt Thượng Đế.",
      "Không có gì mạnh mẽ hơn một ý tưởng đã đến đúng thời điểm của nó.",
      "Cái đẹp nhất là trái tim biết yêu thương giữa bóng tối.",
    ],
  },
  {
    id: "rung-na-uy",
    title: "Rừng Na Uy",
    author: "Haruki Murakami",
    genres: ["Văn học", "Lãng mạn"],
    subtype: "Tiểu thuyết",
    pages: 372,
    description:
      "Một câu chuyện trưởng thành đẫm buồn và thơ mộng của Murakami, xoay quanh Toru Watanabe và những người phụ nữ trong cuộc đời anh. Giữa Tokyo những năm 1960 đầy biến động, tình yêu, mất mát và cô đơn đan xen nhau tạo nên một tác phẩm không thể quên. Cuốn sách là hành trình tìm lại bản thân qua những vết thương thời trẻ.",
    gradient: "sage",
    popularity: 92,
    trending: true,
    baseRating: 4.6,
    baseRatingCount: 2156,
    baseReviewCount: 518,
    moodTags: ["lãng mạn", "ấm áp", "sâu sắc", "suy ngẫm"],
    quotes: [
      "Cái chết không phải là đối lập của cuộc sống mà là một phần của nó.",
      "Đôi khi tôi cảm thấy mình như đang sống trong một bong bóng, ngoài kia là thế giới nhưng tôi không chạm được vào.",
      "Nếu bạn chỉ đọc những cuốn sách mà mọi người đều đọc, bạn chỉ có thể nghĩ những gì mọi người đang nghĩ.",
    ],
  },
  {
    id: "buoc-cham-lai-giua-the-gian-voi-va",
    title: "Bước chậm lại giữa thế gian vội vã",
    author: "Haemin Sunim",
    genres: ["Tâm lý"],
    subtype: "Sách kỹ năng sống",
    pages: 288,
    description:
      "Haemin Sunim – vị thiền sư người Hàn Quốc – đã gom nhặt những khoảnh khắc bình yên và chia sẻ qua những trang viết giản dị nhưng đầy sức mạnh. Cuốn sách nhắc nhở chúng ta rằng trong cuộc sống hối hả, điều quan trọng nhất là dừng lại, lắng nghe bản thân và trân trọng những điều nhỏ bé. Một người bạn đồng hành hoàn hảo cho những ngày bận rộn.",
    gradient: "peach",
    popularity: 89,
    trending: true,
    baseRating: 4.5,
    baseRatingCount: 1876,
    baseReviewCount: 445,
    moodTags: ["nhẹ nhàng", "chữa lành", "thư giãn"],
    quotes: [
      "Đừng cố gắng thay đổi thế giới. Hãy thay đổi chính mình trước.",
      "Khi bạn chấp nhận rằng cuộc sống không hoàn hảo, bạn sẽ thấy vẻ đẹp trong những điều bình thường.",
      "Hành trình nghìn dặm bắt đầu từ một bước chân.",
    ],
  },
  {
    id: "hoang-tu-be",
    title: "Hoàng tử bé",
    author: "Antoine de Saint-Exupéry",
    genres: ["Văn học", "Kinh điển"],
    subtype: "Truyện ngắn",
    pages: 96,
    description:
      "Một trong những tác phẩm được yêu thích nhất mọi thời đại, kể câu chuyện về một hoàng tử nhỏ từ tiểu hành tinh B-612 và cuộc gặp gỡ với một phi công trên sa mạc Sahara. Qua những triết lý giản dị, tác phẩm khám phá tình yêu, tình bạn, sự cô đơn và điều thực sự quan trọng trong cuộc sống.",
    gradient: "amber",
    popularity: 97,
    trending: false,
    baseRating: 4.9,
    baseRatingCount: 4521,
    baseReviewCount: 1102,
    moodTags: ["nhẹ nhàng", "chữa lành", "sâu sắc", "suy ngẫm"],
    quotes: [
      "Điều thiết yếu thì vô hình trước mắt, chỉ có trái tim mới nhìn thấy được.",
      "Bạn trở nên có trách nhiệm mãi mãi với điều mình đã thuần hóa.",
      "Tất cả người lớn đều đã từng là những đứa trẻ, nhưng ít ai trong số họ còn nhớ điều đó.",
    ],
  },
  {
    id: "to-kill-a-mockingbird",
    title: "Giết con chim nhại",
    author: "Harper Lee",
    genres: ["Kinh điển"],
    subtype: "Tiểu thuyết",
    pages: 336,
    description:
      "Qua con mắt của Scout Finch – cô bé 6 tuổi ở Alabama – Harper Lee khắc họa bức tranh về sự bất công xã hội, phân biệt chủng tộc và đạo đức trong nước Mỹ thập niên 1930. Cha của Scout, luật sư Atticus Finch, trở thành biểu tượng của lòng dũng cảm và sự công bằng khi bảo vệ một người đàn ông da đen bị oan. Một tác phẩm kinh điển về lòng can đảm và nhân phẩm.",
    gradient: "navy",
    popularity: 90,
    trending: false,
    baseRating: 4.8,
    baseRatingCount: 2987,
    baseReviewCount: 724,
    moodTags: ["sâu sắc", "suy ngẫm", "kịch tính"],
    quotes: [
      "Bạn không bao giờ thực sự hiểu một con người cho đến khi bạn leo vào da của họ và bước đi.",
      "Lòng dũng cảm là biết mình thua trước khi bắt đầu, nhưng vẫn bắt đầu dù sao.",
      "Chỉ một điều không tuân theo thời trang – đó là lương tâm.",
    ],
  },
  {
    id: "dac-nhan-tam",
    title: "Đắc nhân tâm",
    author: "Dale Carnegie",
    genres: ["Tâm lý"],
    subtype: "Kỹ năng sống",
    pages: 320,
    description:
      "Cuốn sách bán chạy nhất mọi thời đại về nghệ thuật giao tiếp và ứng xử. Dale Carnegie chia sẻ những nguyên tắc thiết thực để xây dựng mối quan hệ, tạo ảnh hưởng tích cực và thành công trong cuộc sống. Hàng triệu người trên thế giới đã thay đổi cuộc đời nhờ những bài học từ cuốn sách này.",
    gradient: "peach",
    popularity: 91,
    trending: false,
    baseRating: 4.4,
    baseRatingCount: 5234,
    baseReviewCount: 1456,
    moodTags: ["sâu sắc", "suy ngẫm", "thư giãn"],
    quotes: [
      "Khi đối phó với con người, hãy nhớ rằng bạn đang đối phó không phải với những sinh vật logic, mà với những sinh vật cảm xúc.",
      "Nụ cười không tốn gì nhưng tạo ra nhiều điều.",
      "Hãy thật lòng quan tâm đến người khác.",
    ],
  },
  {
    id: "mat-biec",
    title: "Mắt biếc",
    author: "Nguyễn Nhật Ánh",
    genres: ["Văn học", "Lãng mạn"],
    subtype: "Tiểu thuyết",
    pages: 248,
    description:
      "Câu chuyện tình yêu trong sáng và da diết của Ngạn dành cho Hà Lan – cô bé mắt biếc từ thời thơ ấu. Qua nhiều năm tháng, tình cảm ấy theo đuổi anh như một nỗi nhớ không nguôi. Nguyễn Nhật Ánh đã viết nên một câu chuyện tình yêu thuần khiết, khiến người đọc nhớ mãi về tuổi thơ và những mối tình đầu không thể nào quên.",
    gradient: "sage",
    popularity: 88,
    trending: false,
    baseRating: 4.6,
    baseRatingCount: 1543,
    baseReviewCount: 389,
    moodTags: ["lãng mạn", "ấm áp", "nhẹ nhàng", "chữa lành"],
    quotes: [
      "Tuổi thơ là những buổi chiều ngồi trên bờ sông nhìn mây trôi và mơ mộng về tương lai.",
      "Tình yêu đầu tiên không bao giờ là tình yêu cuối cùng, nhưng nó luôn là tình yêu đẹp nhất.",
      "Có những điều chỉ hiểu được khi đã lớn, nhưng khi đã lớn thì không còn nữa để trải nghiệm.",
    ],
  },
  {
    id: "lao-dai-thanh-pho",
    title: "Nhà giả kim",
    author: "Paulo Coelho",
    genres: ["Văn học"],
    subtype: "Tiểu thuyết",
    pages: 228,
    description:
      "Câu chuyện về Santiago – chàng chăn cừu người Tây Ban Nha – và hành trình đi tìm kho báu dẫn đến Ai Cập. Qua từng trang sách, Paulo Coelho gửi gắm thông điệp về việc theo đuổi ước mơ và lắng nghe trái tim. Cuốn sách đã truyền cảm hứng cho hàng triệu người khám phá ý nghĩa thực sự của cuộc sống.",
    gradient: "amber",
    popularity: 94,
    trending: false,
    baseRating: 4.7,
    baseRatingCount: 4123,
    baseReviewCount: 987,
    moodTags: ["nhẹ nhàng", "chữa lành", "sâu sắc", "suy ngẫm"],
    quotes: [
      "Khi bạn thực sự muốn điều gì, cả vũ trụ sẽ hợp lực giúp bạn đạt được nó.",
      "Mỗi người đều biết cách hạnh phúc của mình, chỉ cần dũng cảm sống theo nó.",
      "Hành trình quan trọng hơn đích đến.",
    ],
  },
  {
    id: "thuong-nho-nhung-nguoi-tinh-cu",
    title: "Thương nhớ những người tình cũ",
    author: "Nguyễn Nhật Ánh",
    genres: ["Lãng mạn", "Văn học"],
    subtype: "Truyện ngắn",
    pages: 196,
    description:
      "Tập truyện ngắn gồm những câu chuyện về tình yêu học trò đẹp đẽ và trong sáng. Nguyễn Nhật Ánh một lần nữa đưa người đọc trở về thời tuổi trẻ với những rung động đầu đời, những nỗi nhớ và tiếc nuối. Mỗi câu chuyện là một mảnh ký ức xinh xắn về tình yêu đầu đời không thể nào quên.",
    gradient: "peach",
    popularity: 82,
    trending: false,
    baseRating: 4.3,
    baseRatingCount: 876,
    baseReviewCount: 212,
    moodTags: ["lãng mạn", "ấm áp", "nhẹ nhàng"],
    quotes: [
      "Tình yêu học trò đẹp nhất vì nó trong sáng và không mang theo những toan tính của người lớn.",
      "Nhớ một người là nhớ cả một mùa, một bầu trời, một góc phố.",
      "Có những buổi chiều nhìn ra cửa sổ chỉ muốn gặp lại người xưa.",
    ],
  },
  {
    id: "tinh-yeu-thoi-ta-loan",
    title: "Tình yêu thời thổ tả",
    author: "Gabriel García Márquez",
    genres: ["Lãng mạn", "Kinh điển"],
    subtype: "Tiểu thuyết",
    pages: 400,
    description:
      "Câu chuyện tình yêu kéo dài hơn nửa thế kỷ giữa Florentino Ariza và Fermina Daza. García Márquez đã tạo nên một bản tình ca bất hủ về sự kiên nhẫn, lòng chung thủy và sức mạnh của tình yêu trước thời gian. Một tác phẩm khiến người đọc tin rằng tình yêu đích thực không bao giờ chết.",
    gradient: "navy",
    popularity: 87,
    trending: false,
    baseRating: 4.7,
    baseRatingCount: 2341,
    baseReviewCount: 578,
    moodTags: ["lãng mạn", "ấm áp", "sâu sắc", "kịch tính"],
    quotes: [
      "Tuổi già không phải là lúc để trở nên khôn ngoan, mà là lúc để yêu thêm một lần nữa.",
      "Không có y học nào chữa lành được những gì tình yêu không thể chữa lành.",
      "Những điều vĩ đại nhất trong cuộc sống thường bắt đầu bằng những điều nhỏ nhặt.",
    ],
  },
];

export const getBookById = (id: string): Book | undefined =>
  BOOKS.find((b) => b.id === id);

export const getTrendingBooks = (): Book[] =>
  BOOKS.filter((b) => b.trending).sort((a, b) => b.popularity - a.popularity);
