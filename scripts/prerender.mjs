// Ghi sẵn nội dung vào index.html để trang vẫn đọc được khi JavaScript không chạy.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const { render } = await import(pathToFileURL('.ssr/entry-server.js').href)
const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('Không tìm thấy vị trí chèn nội dung trong dist/index.html')
writeFileSync('dist/index.html', html.replace('<!--app-->', () => render()))
rmSync('.ssr', { recursive: true, force: true })
