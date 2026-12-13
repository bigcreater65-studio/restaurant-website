import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://bigcreater65-studio.github.io/restaurant-website/
export default defineConfig({
  base: '/restaurant-website/',
  plugins: [react(), tailwindcss()],
})
