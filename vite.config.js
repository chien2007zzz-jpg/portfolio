import { existsSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tự dò file thật trong thư mục public:
//   public/reports/bai-1.pdf        -> hiện nút tải báo cáo của dự án 1
//   public/evidence/bai-1/*.png|jpg -> hiện ảnh minh chứng trong trang chi tiết
const ids = [1, 2, 3, 4, 5, 6]
const reports = Object.fromEntries(
  ids.filter((i) => existsSync(`public/reports/bai-${i}.pdf`)).map((i) => [i, `reports/bai-${i}.pdf`]),
)
const evidence = Object.fromEntries(
  ids
    .filter((i) => existsSync(`public/evidence/bai-${i}`))
    .map((i) => [
      i,
      readdirSync(`public/evidence/bai-${i}`)
        .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
        .sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }))
        .map((f) => `evidence/bai-${i}/${encodeURIComponent(f)}`),
    ]),
)

// Netlify tự điền biến URL lúc build; ảnh xem trước khi chia sẻ link cần địa chỉ đầy đủ.
const siteUrl = {
  name: 'site-url',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', process.env.URL || '.') },
}

export default defineConfig({
  base: './',
  plugins: [siteUrl, react(), tailwindcss()],
  define: { __REPORTS__: JSON.stringify(reports), __EVIDENCE__: JSON.stringify(evidence) },
})
