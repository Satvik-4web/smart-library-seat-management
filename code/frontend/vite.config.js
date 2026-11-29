import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  cacheDir: 'node_modules/.vite-library-dev',
  server: { host: '0.0.0.0', proxy: { '/api': 'http://127.0.0.1:8765' } },
  plugins: [
    tailwindcss(),
    react()
  ],
})




