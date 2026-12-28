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

// An entry with a third item gets a dropdown. Add new projects to that list and
// to projects/index.html.
const menu = [
  ['/', 'Vision'],
  ['/projects/', 'Projects', [
    ['/projects/', 'All projects'],
    ['https://nedgroom.github.io/larder-ledger/', 'Larder Ledger'],
    ['/projects/cheffing-flashcards/', 'Cheffing flashcards'],
  ]],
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
      const link = ([href, label]) =>
        `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${label}</a>`
      const links = menu
        .map((entry) => {
          const [href, label, children] = entry
          if (!children) return link(entry)
          return `<details class="menu${here.startsWith(href) ? ' here' : ''}"><summary>${label}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5"/></svg></summary><ul>${children.map((c) => `<li>${link(c)}</li>`).join('')}</ul></details>`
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
