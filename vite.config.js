import { defineConfig } from 'vite'

// Every page is a folder with an index.html. Add a page here and, if it
// belongs in the menu, in `menu` below.
const pages = {
  home: 'index.html',
  projects: 'projects/index.html',
  flashcards: 'projects/cheffing-flashcards/index.html',
  inspirations: 'inspirations/index.html',
  about: 'about/index.html',
  involved: 'get-involved/index.html',
}

const menu = [
  ['/', 'Vision'],
  ['/projects/', 'Projects'],
  ['/inspirations/', 'Inspirations'],
  ['/about/', 'About'],
  ['/get-involved/', 'Get involved'],
]

// Replaces <!--header--> in each page with the shared site header.
const header = {
  name: 'site-header',
  transformIndexHtml: {
    order: 'pre',
    handler(html, { path }) {
      const here = path.replace(/index\.html$/, '')
      const links = menu
        .map(([href, label]) => {
          const current =
            href === here ? ' aria-current="page"'
            : href !== '/' && here.startsWith(href) ? ' aria-current="true"' : ''
          return `<a href="${href}"${current}>${label}</a>`
        })
        .join('')
      return html.replace(
        '<!--header-->',
        `<a class="skip" href="#main">Skip to content</a><header class="site"><a class="name" href="/">Ned Groom</a><nav aria-label="Main">${links}</nav></header>`,
      )
    },
  },
}

export default defineConfig({
  plugins: [header],
  build: { rollupOptions: { input: pages } },
})
