import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El proxy reenvía /api al backend para evitar problemas de CORS en desarrollo
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
