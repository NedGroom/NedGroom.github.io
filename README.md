# nedgroom.github.io

Portfolio site, live at https://nedgroom.github.io/. Pushing to `main` deploys it.

```bash
npm install
npm run dev     # http://localhost:5173/
```

- Page text is in each page's `index.html`; the menu is in `vite.config.js`.
- Flashcards: edit dishes in `src/cards.js` (a `?` marks an optional ingredient), spice colours and drawings in `src/spices.js`.
- Favourites, view, sort, side and current card are kept in the `spicecards` cookie.
