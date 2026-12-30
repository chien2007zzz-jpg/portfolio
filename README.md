# Portfolio của Dương Văn Chiến

Xem trang: https://chien2007zzz-jpg.github.io/portfolio/

Làm bằng React, Tailwind CSS và GSAP. Mỗi lần có thay đổi trên nhánh `main`, GitHub tự dựng lại trang sau khoảng một đến hai phút.

## Tự cập nhật ngay trên GitHub

| Muốn đổi | Làm gì |
|---|---|
| Chữ, email, LinkedIn | Sửa `src/content.js` |
| Báo cáo PDF của dự án | Tải lên `public/reports/`, đặt tên `bai-1.pdf` đến `bai-6.pdf`. Nút tải tự hiện |
| Ảnh minh chứng | Tải lên `public/evidence/bai-1/` đến `bai-6/` (png, jpg, webp). Ảnh tự hiện trong trang chi tiết |
| Ảnh chân dung | Thay 4 file `chan-dung-*.webp` trong `public/images/` (nền trong suốt, tỉ lệ 1400 × 1330) |
| Hình minh họa dự án | Sửa `src/components/Thumb.jsx` |

Mỗi dự án có đường dẫn riêng, ví dụ `.../portfolio/#du-an-3`.

Repo này công khai: che thông tin riêng (mã sinh viên, email, số điện thoại) trong PDF và ảnh trước khi tải lên.

## Chạy trên máy

```bash
npm install
npm run dev
```
