import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/my-whu-exam/', // <--- 这里必须改成你的 GitHub 仓库名，前后都要有斜杠
})