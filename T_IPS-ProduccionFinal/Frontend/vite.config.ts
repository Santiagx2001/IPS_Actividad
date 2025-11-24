import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // Permite conexiones desde fuera del contenedor
    port: 5173,
    watch: {
      usePolling: true, // Necesario para hot-reload en Docker
    },
  },
  preview: {
    host: true,
    port: 4173,
  },
})
