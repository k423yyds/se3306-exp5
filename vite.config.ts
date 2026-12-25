import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
// 开发与 preview 走站点根路径；生产构建走 GitHub Pages 的项目子路径
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/se3306-exp5/' : '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
