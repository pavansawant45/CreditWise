import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Read .env from this folder. The '' means "include variables without VITE_".
  const env = loadEnv(mode, import.meta.dirname, '')

  return {
    plugins: [react()],
    server: {
      port: 5173,
      // During development, forward /api requests to the Express backend
      proxy: {
        '/api': env.BACKEND_URL || 'http://localhost:5001',
      },
    },
  }
})
