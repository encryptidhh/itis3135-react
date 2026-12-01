import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite injects its bundled <script>/<link> tags at the end of <head> during the
// build; this moves the lint.page validator back to be the last tag in <head>.
const LINT_PAGE = '<script src="https://lint.page/kit/4d0fe3.js" crossorigin="anonymous"></script>'

function lintPageLastInHead() {
  return {
    name: 'lint-page-last-in-head',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (!html.includes(LINT_PAGE)) return html
        return html
          .replace(new RegExp(`\\s*${LINT_PAGE.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}`), '')
          .replace('</head>', `  ${LINT_PAGE}\n  </head>`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // Relative asset paths so the build works from any folder (e.g. GitHub Pages)
  base: './',
  plugins: [react(), lintPageLastInHead()],
  // Multi-page app: each page is its own HTML file, like the original itis3135 site.
  build: {
    rolldownOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        introduction: resolve(import.meta.dirname, 'introduction.html'),
        contract: resolve(import.meta.dirname, 'contract.html'),
        about: resolve(import.meta.dirname, 'about.html'),
      },
      // Built JS goes in scripts/ so the standards checker finds it there
      output: {
        entryFileNames: 'scripts/[name].js',
        chunkFileNames: 'scripts/[name]-[hash].js',
        // Keep images (e.g. the favicon) in images/ under their own names, like the original site
        assetFileNames: (asset) =>
          /\.(ico|png|jpe?g|gif|svg|webp)$/i.test(asset.names?.[0] ?? '')
            ? 'images/[name][extname]'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
})
