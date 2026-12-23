import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Đường dẫn tương đối để bản build chạy được ở CẢ thư mục gốc (Netlify) lẫn
  // thư mục con (GitHub Pages: /English-for-kid/). App không dùng router nên
  // không cần rewrite đường dẫn.
  base: './',
  plugins: [react(), tailwindcss()],
})
