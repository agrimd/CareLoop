import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://54.204.194.85',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/tavus-api': {
        target: 'https://tavusapi.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/tavus-api/, ''),
        headers: {
          'Origin': 'https://tavusapi.com'
        }
      }
    }
  }
})