import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const out = fileURLToPath(new URL('./docs', import.meta.url))

/**
 * Copies docs/index.html to docs/404.html so client-side routing works on
 * GitHub Pages (and any host that serves a custom 404 page for unknown paths).
 * `_redirects` (Netlify/Cloudflare) and `.htaccess` (Apache) cover the rest.
 */
function spaFallback(): Plugin {
  return {
    name: 'spa-fallback',
    apply: 'build',
    closeBundle() {
      copyFileSync(`${out}/index.html`, `${out}/404.html`)
      console.log('docs/404.html written (SPA fallback)')
    },
  }
}

export default defineConfig({
  // Build into docs/ so legacy GitHub Pages ("deploy from branch", main /docs)
  // serves the site without any settings change. Switch to the Actions
  // deployment (see README) and change this back to 'dist' if preferred.
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  // Relative base so the built site works at subyssos.com/, at any sub-path,
  // and on GitHub Pages project URLs like /Subyssos.Website/ during migration.
  base: './',
  plugins: [react(), spaFallback()],
})
