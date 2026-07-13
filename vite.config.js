import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Weather-App/', // 👈 EXACTLY this — match your GitHub repo name (case-sensitive)
  plugins: [react()],
})
