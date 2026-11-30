import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: el sitio funciona en cualquier subcarpeta (GitHub Pages)
export default defineConfig({ base: './', plugins: [react()] })
