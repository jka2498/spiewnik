import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages deploys under /spiewnik/. Override locally with VITE_BASE=/.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/spiewnik/',
  plugins: [react()],
})
