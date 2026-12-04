/**
 * Single source of truth for all landing page copy.
 *
 * Source: client script "LandingPage_KhoaHoc_PhimTaiLieu_CoBan_ChuyenSau.docx" (S01–S12),
 * cross-checked with the instructor profile "GIỚI THIỆU GIẢNG VIÊN – PHIM TÀI LIỆU – NGUYỄN ĐỨC ĐỆ.pdf",
 * the two course sheets (Cơ bản / Chuyên sâu) and the poster. Where they differ, the script wins
 * (confirmed by the client 2026-12-04). Items still awaiting the client are tagged `// ⚑`.
 */

export const site = {
  name: "Khóa đào tạo Phim tài liệu",
  shortName: "Phim tài liệu",
  tagline: "Khóa đào tạo phim tài liệu · Cơ bản & Chuyên sâu",
  location: "Số 7 Nguyễn Thị Minh Khai, phường Sài Gòn, TP. Hồ Chí Minh",
} as const;

export const organizer = {
  name: "VTV Nam Bộ",
  fullName: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ)",
  /** Logo lockup: VTV Nam Bộ | VTV College (script S01, S12). White-outlined, transparent PNGs from the course sheets. */
  logos: [
    { name: "VTV Nam Bộ", logo: "/images/brand/vtvnambo-logo.png", width: 298, height: 76, h: "h-7 sm:h-8" },
    { name: "VTV College — Trường Cao đẳng Truyền hình", logo: "/images/brand/vtvcollege-logo.png", width: 174, height: 125, h: "h-9 sm:h-10" },
  ],
} as const;

/** Same VTV Nam Bộ contacts as the other courses (confirmed by the client 2026-12-04). */
export const contact = {
  phones: [
    { label: "0972.22.00.77", href: "tel:+84972220077" },
    { label: "0916.005.095", href: "tel:+84916005095" },
  ],
  email: { label: "hocvienvtv9@gmail.com", href: "mailto:hocvienvtv9@gmail.com" },
  facebook: { label: "Hoccungvtv9", href: "https://www.facebook.com/hoccungvtv9" },
  website: { label: "vscn.edu.vn", href: "https://vscn.edu.vn" },
} as const;

/**
 * Google Form for S10 (supplied 2026-12-04).
 * Paste only the long ID from ".../forms/d/e/<ID>/viewform". While it is empty,
 * the registration card asks visitors to call the hotline instead.
 */
const FORM_ID = "1FAIpQLSfxBqdJvAVsDNSawWGrALguzh_tXoEMeMXRKEMBdcRVbJbI-Q"; // supplied by client 2026-12-04
export const REGISTRATION_FORM_URL = FORM_ID ? `https://docs.google.com/forms/d/e/${FORM_ID}/viewform` : "";
export const REGISTER_ANCHOR = "#dang-ky";
export const CTA_LABEL = "Đăng ký tư vấn";

export const navLinks = [
  { href: "#chon-khoa", label: "Chọn khóa học" },
  { href: "#vi-sao", label: "Vì sao chọn" },
  { href: "#giang-vien", label: "Giảng viên" },
  { href: "#khoa-co-ban", label: "Cơ bản" },
  { href: "#khoa-chuyen-sau", label: "Chuyên sâu" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
] as const;

/* S01 · Hero ----------------------------------------------------------- */

export const hero = {
  eyebrow: "Đào tạo phim tài liệu · Từ nền tảng đến thực chiến",
  headline: "Kể câu chuyện đời thực bằng ngôn ngữ điện ảnh",
  sub: "Học làm phim tài liệu theo phong cách điện ảnh trực tiếp cùng nhà báo, đạo diễn, biên kịch Nguyễn Đức Đệ. Từ tìm kiếm đề tài, tiếp cận nhân vật, quay và dựng phim đến hoàn thiện tác phẩm của chính bạn.",
  highlights: ["2 khóa học", "Học cuối tuần", "Thực hành sản xuất phim tài liệu"],
  secondaryCta: "Chọn khóa học phù hợp",
} as const;

/* S02 · Choose a course ------------------------------------------------- */

export const courses = {
  title: "Hai khóa học, một hành trình kể chuyện bằng hình ảnh",
  rows: [
    { key: "fit", label: "Phù hợp với" },
    { key: "duration", label: "Thời lượng" },
    { key: "schedule", label: "Lịch học" },
    { key: "fee", label: "Học phí" },
    { key: "practice", label: "Thực hành" },
  ],
  items: [
    {
      id: "khoa-co-ban",
      tag: "Cơ bản",
      name: "Phương pháp làm phim tài liệu theo phong cách điện ảnh trực tiếp",
      fit: "Người muốn xây dựng nền tảng làm phim tài liệu",
      duration: "10 buổi",
      schedule: "Thứ 7 và Chủ nhật hằng tuần",
      fee: "5.000.000 VNĐ",
      practice: "Sản xuất phim tài liệu ngắn 3–5 phút",
      cta: "Chọn khóa Cơ bản",
    },
    {
      id: "khoa-chuyen-sau",
      tag: "Chuyên sâu",
      name: "Làm phim tài liệu thực chiến",
      fit: "Người muốn nâng cao tay nghề, triển khai dự án lớn hơn",
      duration: "18 buổi",
      schedule: "Thứ 7 và Chủ nhật hằng tuần",
      fee: "8.000.000 VNĐ",
      practice: "Dự án thực tế; hướng dẫn riêng 1-1; bảo vệ tác phẩm",
      cta: "Chọn khóa Chuyên sâu",
    },
  ],
  note: "Chưa biết nên bắt đầu từ đâu? Đăng ký tư vấn để lựa chọn khóa học phù hợp với kinh nghiệm và mục tiêu của bạn.",
} as const;

/* S03 · Why this course ------------------------------------------------ */

export const reasons = {
  title: "Học cách quan sát, lắng nghe và kể chuyện từ đời thực",
  items: [
    {
      title: "Phương pháp điện ảnh trực tiếp",
      body: "Khai thác câu chuyện có thật qua hình ảnh, âm thanh và nhân vật, với tư duy hạn chế can thiệp vào hiện thực.",
    },
    {
      title: "Học từ kinh nghiệm làm nghề",
      body: "Tiếp cận phương pháp làm phim tài liệu cùng đạo diễn, nhà báo, biên kịch có 15 năm gắn bó với thể loại này.",
    },
    {
      title: "Học qua tác phẩm",
      body: "Thực hành sản xuất, dựng phim, nhận góp ý và chỉnh sửa để hoàn thiện câu chuyện bằng ngôn ngữ điện ảnh.",
    },
    {
      title: "Phát triển dự án chuyên sâu",
      body: "Ở khóa thực chiến, học viên được hướng dẫn riêng 1-1, đi hiện trường cùng giảng viên và duyệt bản dựng nháp.",
    },
  ],
} as const;

/* S04 · Instructor ----------------------------------------------------- */

export const instructor = {
  title: "Người đứng sau những bộ phim đầy sức nặng",
  name: "Nguyễn Đức Đệ",
  role: "Nhà báo, Đạo diễn, Biên kịch",
  org: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ), Đài Truyền hình Việt Nam.",
  years: "15 năm gắn bó với phim tài liệu",
  quote: "Với tôi, phim tài liệu không chỉ là ghi chép, mà là sự lắng nghe...",
  photo: { src: "/images/giang-vien/nguyen-duc-de.jpg", w: 735, h: 1049, pos: "50% 15%" },
  awardsTitle: "Dấu ấn nổi bật (2021–2026)",
  awards: [
    "Giải Chương trình truyền hình xuất sắc nhất tại AIBD International Awards 2026.",
    "Giải Phim tài liệu ngắn xuất sắc tại Liên hoan phim tài liệu quốc tế Không biên giới (DWBIFF); các giải phim ngắn xuất sắc và dựng phim xuất sắc tại International Short Cinema Festival (ISCF).",
    "Giải A và C Giải Báo chí Quốc gia; Giải A Giải báo chí toàn quốc Phòng chống tiêu cực, tham nhũng; Giải B Búa liềm vàng.",
    "4 giải Vàng Liên hoan Truyền hình toàn quốc; 2 giải VTV Award.",
    "Giải thưởng Ban Giám khảo Liên hoan phim Việt Nam; 2 giải thưởng Ban Giám khảo Cánh diều vàng.",
    "Bằng khen của Thủ tướng Chính phủ năm 2021; Bằng khen của Ban Tuyên giáo và Dân vận Trung ương: Người làm báo tiêu biểu năm 2025.",
    "5 năm liền là Chiến sĩ thi đua cơ sở, 2 danh hiệu Chiến sĩ thi đua Đài Truyền hình Việt Nam và 3 bằng khen của Tổng Giám đốc Đài (2021–2025).",
  ],
  /** Field work photos from the instructor profile (page 3). */
  photos: [
    { src: "/images/thuc-hanh/tac-nghiep-nhan-vat.jpg", w: 438, h: 293, alt: "Đạo diễn Nguyễn Đức Đệ đẩy xe lăn cho nhân vật trên con đường đất giữa rừng cây" },
    { src: "/images/thuc-hanh/tac-nghiep-dong-ruong.jpg", w: 657, h: 370, alt: "Đạo diễn Nguyễn Đức Đệ trò chuyện cùng người dân trên cánh đồng" },
    { src: "/images/thuc-hanh/giao-luu-bao-chi.jpg", w: 720, h: 480, alt: "Đạo diễn Nguyễn Đức Đệ chia sẻ tại chương trình giao lưu kỷ niệm 100 năm Báo chí Cách mạng Việt Nam" },
  ],
} as const;

/* S05 / S07 · Programs -------------------------------------------------- */

export type Program = {
  id: string;
  eyebrow: string;
  title: string;
  facts: readonly string[];
  intro: string;
  modules: readonly { title: string; points: readonly string[] }[];
  cta: string;
};

export const basicProgram: Program = {
  id: "khoa-co-ban",
  eyebrow: "Chương trình Cơ bản",
  title: "Phương pháp làm phim tài liệu theo phong cách điện ảnh trực tiếp",
  facts: ["10 buổi", "Thứ 7 và Chủ nhật hằng tuần", "5.000.000 VNĐ"],
  intro: "Xây dựng nền tảng tư duy biên kịch và kỹ thuật sản xuất để ghi lại những khoảnh khắc giá trị của đời thực.",
  modules: [
    {
      title: "Nền tảng lý luận & Tư duy biên kịch",
      points: ["Nhập môn và tư duy biên kịch phim tài liệu.", "Tìm kiếm, phát triển đề tài có sức chạm đến cảm xúc."],
    },
    {
      title: "Ngôn ngữ điện ảnh & Kỹ thuật sản xuất",
      points: [
        "Khuôn hình, bố cục trong môi trường không dàn dựng; ánh sáng tự nhiên với triết lý “không can thiệp”; sử dụng B-roll để kể chuyện.",
        "Ghi âm hiện trường, âm thanh môi trường (ambient sound) và thiết kế âm thanh (sound design) để tạo không gian cảm xúc.",
        "Nghệ thuật phỏng vấn và cách tiếp cận nhân vật chân thành.",
        "Phương pháp tổ chức sản xuất tinh gọn.",
        "Nguyên lý quay phim cơ bản và kỹ thuật quay phim tài liệu theo phong cách điện ảnh trực tiếp.",
      ],
    },
    {
      title: "Thực chiến & Trưởng thành qua tác phẩm",
      points: [
        "Thực hành sản xuất phim tài liệu ngắn (3–5 phút).",
        "Nghệ thuật dựng phim tài liệu ngắn.",
        "Phân tích, góp ý và chỉnh sửa hoàn thiện tác phẩm.",
        "Đêm công chiếu và lễ bế mạc.",
      ],
    },
  ],
  cta: "Đăng ký tư vấn khóa Cơ bản",
};

export const advancedProgram: Program = {
  id: "khoa-chuyen-sau",
  eyebrow: "Chương trình Chuyên sâu",
  title: "Làm phim tài liệu thực chiến",
  facts: ["18 buổi", "Thứ 7 và Chủ nhật hằng tuần", "8.000.000 VNĐ"],
  intro: "Nâng cao tay nghề, phát triển dự án thực tế và hoàn thiện tác phẩm với sự đồng hành của giảng viên.",
  modules: [
    {
      title: "Tư duy chuyên sâu & Phong cách đỉnh cao",
      points: ["Hệ thống hóa kiến thức nâng cao về phong cách điện ảnh trực tiếp."],
    },
    {
      title: "Ngôn ngữ điện ảnh & Kỹ thuật chuyên sâu",
      points: [
        "Nâng cao kỹ năng xử lý hình ảnh và âm thanh.",
        "Phỏng vấn chiều sâu và nghệ thuật tiếp cận nhân vật khó.",
        "Tổ chức sản xuất dự án quy mô lớn.",
        "Tư duy dựng phim tài liệu chuyên nghiệp.",
        "Kỹ thuật quay phim nâng cao trong các điều kiện hiện trường.",
      ],
    },
    {
      title: "Dự án thực tế & Bảo vệ tác phẩm",
      points: [
        "Phát triển ý tưởng, đăng ký đề tài sản xuất và được giảng viên hướng dẫn riêng 1-1.",
        "Đi hiện trường thực tế cùng giảng viên, sau đó dựng hoàn thiện tác phẩm.",
        "Duyệt bản dựng nháp (rough cut) và nhận hướng dẫn chỉnh sửa trực tiếp.",
        "Trình chiếu chính thức, đúc kết kinh nghiệm và nhận Chứng chỉ tốt nghiệp.",
      ],
    },
  ],
  cta: "Đăng ký tư vấn khóa Chuyên sâu",
};

/* S06 · Basic course outcome -------------------------------------------- */

export const basicOutcome = {
  eyebrow: "Kết quả khóa Cơ bản",
  title: "Từ một đề tài đời thực đến phim tài liệu ngắn 3–5 phút",
  body: "Rèn luyện khả năng tìm đề tài, tiếp cận nhân vật, ghi hình và thu âm hiện trường; vận dụng tư duy dựng phim để hoàn thiện tác phẩm ngắn và trình chiếu cuối khóa.",
  /** Photos from the "Cơ bản" course sheet — stages: topic, shooting, sharing. */
  photos: [
    { src: "/images/thuc-hanh/xay-dung-de-tai.jpg", w: 832, h: 1248, alt: "Bàn tay ghi chép, phác thảo kịch bản bên những tập hồ sơ đề tài", caption: "Xây dựng đề tài" },
    { src: "/images/thuc-hanh/ghi-hinh-hien-truong.jpg", w: 820, h: 528, alt: "Ê-kíp đặt máy quay, ghi hình nhân vật trong không gian lễ hội rực rỡ sắc màu", caption: "Ghi hình hiện trường" },
    { src: "/images/thuc-hanh/chia-se-hoc-vien.jpg", w: 950, h: 628, alt: "Đạo diễn Nguyễn Đức Đệ cầm micro trò chuyện cùng học viên trong buổi chia sẻ", caption: "Góp ý & trình chiếu" },
  ],
} as const;

/* S08 · Advanced course privilege --------------------------------------- */

export const broadcast = {
  eyebrow: "Đặc quyền đầu ra khóa Chuyên sâu",
  title: "Cơ hội đưa tác phẩm của bạn lên sóng VTV Nam Bộ",
  body: "Các tác phẩm xuất sắc đạt tiêu chuẩn chất lượng sẽ được lựa chọn để phát sóng chính thức trên kênh VTV Nam Bộ. Đây là cơ hội đưa câu chuyện của bạn đến với khán giả truyền hình.",
  closing: "Khóa Chuyên sâu kết thúc bằng buổi trình chiếu tác phẩm và nhận Chứng chỉ tốt nghiệp.",
  photos: [
    { src: "/images/thuc-hanh/doan-phim-hien-truong.jpg", w: 1004, h: 565, alt: "Đạo diễn Nguyễn Đức Đệ chỉ đạo ê-kíp quay phim với máy quay và micro boom tại hiện trường" },
    { src: "/images/giang-vien/nguyen-duc-de-hien-truong.jpg", w: 1400, h: 1008, alt: "Đạo diễn Nguyễn Đức Đệ tại hiện trường quay phim vùng núi" },
  ],
} as const;

/* S09 · FAQ ------------------------------------------------------------ */

export const faqs = [
  {
    q: "Tôi nên chọn khóa Cơ bản hay Chuyên sâu?",
    a: "Khóa Cơ bản phù hợp với mục tiêu xây dựng nền tảng biên kịch và kỹ thuật làm phim tài liệu. Khóa Chuyên sâu hướng đến nâng cao tay nghề, thực hiện dự án lớn hơn. Đăng ký tư vấn để được hướng dẫn lựa chọn.",
  },
  {
    q: "Lịch học và học phí như thế nào?",
    a: "Cả hai khóa học vào thứ 7 và Chủ nhật hằng tuần. Khóa Cơ bản có 10 buổi, học phí 5.000.000 VNĐ; khóa Chuyên sâu có 18 buổi, học phí 8.000.000 VNĐ.",
  },
  {
    q: "Tôi sẽ thực hành sản xuất phim như thế nào?",
    a: "Khóa Cơ bản có bài thực hành phim tài liệu ngắn 3–5 phút. Khóa Chuyên sâu có dự án thực tế, đi hiện trường cùng giảng viên, duyệt bản dựng nháp và trình chiếu tác phẩm.",
  },
  {
    q: "Tác phẩm của tôi có được phát sóng trên VTV Nam Bộ không?",
    a: "Đối với khóa Chuyên sâu, tác phẩm xuất sắc đạt tiêu chuẩn chất lượng sẽ được lựa chọn để phát sóng. Không phải mọi tác phẩm đều được phát sóng.",
  },
  {
    q: "Khi nào khai giảng và học ở đâu?",
    a: "Để lại thông tin đăng ký để tìm hiểu lịch khai giảng, địa điểm học và điều kiện tham gia từng khóa.",
  },
] as const;

/* S10 · Registration --------------------------------------------------- */

export const register = {
  title: "Bắt đầu hành trình làm phim tài liệu của bạn",
  sub: "Để lại thông tin để được tư vấn khóa học phù hợp với mục tiêu của bạn.",
  /** What the Google Form asks (script S10) — shown so visitors know what to prepare. */
  fields: [
    "Khóa học quan tâm: Cơ bản · Chuyên sâu · Chưa chắc, cần tư vấn",
    "Họ và tên, số điện thoại / Zalo, email",
    "Kinh nghiệm làm phim tài liệu: Chưa có · Đã từng thực hiện · Đang làm phim / sản xuất nội dung",
    "Đồng ý để thông tin đăng ký được sử dụng cho mục đích tư vấn khóa học",
  ],
  button: "Đăng ký tư vấn",
  privacy: "Thông tin đăng ký chỉ được sử dụng cho mục đích tư vấn khóa học.",
} as const;

/* S11 · Thank-you message — paste into the Google Form's confirmation message.
 * Button "Xem lại chương trình học" → link back to `${NEXT_PUBLIC_SITE_URL}/#chon-khoa`. */
export const thankYou = {
  title: "Cảm ơn bạn đã đăng ký!",
  body: "Thông tin đăng ký của bạn đã được ghi nhận. Cảm ơn bạn đã quan tâm đến chương trình đào tạo phim tài liệu.",
  button: "Xem lại chương trình học",
} as const;
