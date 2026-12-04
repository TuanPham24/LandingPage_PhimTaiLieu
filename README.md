# Landing Page — Khóa đào tạo Phim tài liệu · Cơ bản & Chuyên sâu

Landing page cho khóa đào tạo Phim tài liệu (VTV Nam Bộ · VTV College) cùng nhà báo, đạo diễn, biên kịch
Nguyễn Đức Đệ. Dựng lại từ giao diện các landing page trước, đổi tông màu sang nâu đất + cam theo poster của khóa học.

Nội dung theo script "LandingPage_KhoaHoc_PhimTaiLieu_CoBan_ChuyenSau.docx" (S01–S12). Ảnh giảng viên và tác nghiệp
lấy từ profile "GIỚI THIỆU GIẢNG VIÊN – PHIM TÀI LIỆU – NGUYỄN ĐỨC ĐỆ.pdf" và hai tờ giới thiệu khóa Cơ bản / Chuyên sâu;
logo VTV Nam Bộ, VTV College (viền trắng, nền trong suốt) tách từ tờ giới thiệu khóa. Khi script, profile và poster
ghi khác nhau, trang theo script. Các mục đánh dấu `// ⚑` trong mã nguồn đang chờ khách hàng cung cấp.

## Chạy thử

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra build production
```

## Sửa nội dung ở đâu

- `lib/content.ts`: toàn bộ chữ trên trang (so sánh khóa học, giảng viên, chương trình, hỏi đáp, hotline, website…).
- `lib/content.ts` → `FORM_ID`: dán ID Google Form đăng ký tư vấn. Khi còn trống, nút đăng ký chuyển thành nút gọi hotline.
- `lib/content.ts` → `thankYou`: nội dung S11, dán vào mục "Thông báo xác nhận" của Google Form.
- `public/images/`: `giang-vien/`, `thuc-hanh/`, `course/` (poster, ảnh chia sẻ), `brand/` (logo).
- `app/layout.tsx`: tiêu đề tab, mô tả SEO, ảnh chia sẻ.
- `app/page.tsx`: thứ tự các mục trên trang.

## Biến môi trường

`NEXT_PUBLIC_SITE_URL`: tên miền thật của trang (ví dụ `https://ten-mien.vn`), dùng cho ảnh xem trước khi chia sẻ link và SEO.
