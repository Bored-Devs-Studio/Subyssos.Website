import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const out = fileURLToPath(new URL('./docs', import.meta.url))

/**
 * Static-host routing for the SPA:
 * - docs/404.html -> client-side router handles unknown paths on GitHub Pages
 * - docs/<route>/index.html -> real 200 responses for deep links like /privacy
 *   (GitHub Pages has no rewrite rules, so each route gets its own HTML shell)
 */
function spaRoutes(routes: string[]): Plugin {
  return {
    name: 'spa-routes',
    apply: 'build',
    closeBundle() {
      copyFileSync(`${out}/index.html`, `${out}/404.html`)
      for (const route of routes) {
        mkdirSync(`${out}/${route}`, { recursive: true })
        copyFileSync(`${out}/index.html`, `${out}/${route}/index.html`)
      }
      console.log(`SPA fallbacks written: 404.html, ${routes.map((r) => `${r}/index.html`).join(', ')}`)
    },
  }
}

export default defineConfig({
  // Build into docs/ so legacy GitHub Pages ("deploy from branch", main /docs)
  // serves the site without any settings change.
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  // Custom domain subyssos.com is attached, so the site lives at the root.
  base: '/',
  plugins: [react(), spaRoutes(['privacy', 'terms', 'support'])],
})
