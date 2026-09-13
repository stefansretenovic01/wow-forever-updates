import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves a project site from a repo-named subpath, not the
  // domain root, so asset URLs have to be prefixed or every icon 404s. Set
  // unconditionally rather than only for `build` so dev and prod resolve
  // paths identically — dev is then http://localhost:5173/wow-forever-updates/.
  // Change to '/' if the site ever moves to a custom domain or a user site.
  base: '/wow-forever-updates/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
