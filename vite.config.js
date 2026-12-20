import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

// https://vitejs.dev/config/
export default defineConfig({
  // Set BASE_PATH (e.g. "/newPortfolioAashish/") when deploying under a sub-path such as GitHub Pages.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg, **/*.PNG, **/*.JPG, **/*.JPEG'],
  server: {
    port: 3000,
  },
})
