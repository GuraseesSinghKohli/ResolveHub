import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

function spaRouteFallbacks() {
  return {
    name: 'spa-route-fallbacks',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const indexHtml = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtml)) return

      const routes = ['login', 'register', 'dashboard', 'admin']
      for (const route of routes) {
        const routeDir = path.join(distDir, route)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.copyFileSync(indexHtml, path.join(routeDir, 'index.html'))
      }
      fs.copyFileSync(indexHtml, path.join(distDir, '404.html'))
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    spaRouteFallbacks(),
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
})
