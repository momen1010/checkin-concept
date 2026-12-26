import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

/**
 * Vercel serves the site from the domain root, the GitHub Pages standby serves
 * it from /checkin-concept/. The base comes from the environment so neither
 * host needs a hardcoded path; with no VITE_BASE set the build is unchanged.
 */
const base = process.env.VITE_BASE || '/'

/** Runtime strings like "/images/menu/x.jpg" have to follow the base as well. */
function rebasePublicPaths() {
  return {
    name: 'rebase-public-paths',
    apply: 'build',
    enforce: 'post',
    transform(code) {
      if (base === '/') return null
      const next = code.replace(/(["'`])\/images\//g, `$1${base}images/`)
      return next === code ? null : { code: next, map: null }
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), rebasePublicPaths()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
