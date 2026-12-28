import { OTHER } from './cards.js'

// What each spice looks like: [colour, shape]. Drawn in the tins and used as
// the coloured dot beside each spice on the back of a card.
export const SPICES = {
  'Kashmiri chilli powder': ['#b3261a', 'powder'],
  'chilli powder': ['#c93a1c', 'powder'],
  'paprika': ['#c8502a', 'powder'],
  'turmeric': ['#eba90f', 'powder'],
  'coriander powder': ['#b59055', 'powder'],
  'cumin powder': ['#8a6236', 'powder'],
  'garam masala': ['#6b4226', 'powder'],
  'white pepper': ['#dcd0b6', 'powder'],
  'cardamom powder': ['#c5c293', 'powder'],
  'asafoetida': ['#e5c670', 'powder'],
  'fennel powder': ['#b3ae68', 'powder'],
  'dry ginger powder': ['#dcc38e', 'powder'],
  'fenugreek powder': ['#cb9c38', 'powder'],
  'anardana powder': ['#7a1f33', 'powder'],
  'amchur': ['#cdb07a', 'powder'],
  'mace': ['#c9722b', 'thread'],
  'nutmeg': ['#8b5e3c', 'powder'],
  'five-spice': ['#8a4f24', 'powder'],
  'curry powder': ['#d19a2a', 'powder'],
  'cayenne': ['#c4401f', 'powder'],
  'shichimi togarashi': ['#c4562a', 'powder'],
  'ras el hanout': ['#a5622f', 'powder'],
  'berbere': ['#b23a1c', 'powder'],
  'achiote paste': ['#c2451a', 'powder'],
  'allspice': ['#6e4428', 'ball'],
  'anise seeds': ['#a99b63', 'seed'],
  'Mexican oregano': ['#7d8a4a', 'thread'],
  'thyme': ['#6f8351', 'thread'],
  'ancho chillies': ['#6e1c17', 'chilli'],
  'mulato chillies': ['#3f211a', 'chilli'],
  'pasilla chillies': ['#2f1c1a', 'chilli'],
  'guajillo chillies': ['#a3281a', 'chilli'],
  'ñora peppers': ['#8c1f18', 'chilli'],
  'dried limes': ['#7a5a37', 'ball'],
  'scotch bonnet chillies': ['#e8902a', 'chilli'],
  'rosemary': ['#5c6f45', 'thread'],
  'black pepper': ['#4a423d', 'powder'],
  'gochugaru': ['#c93a22', 'powder'],
  'chilli flakes': ['#b5301c', 'powder'],
  'Sichuan peppercorns': ['#a3423a', 'ball'],
  'saffron': ['#d9480f', 'thread'],
  'kasuri methi': ['#6f7a3a', 'thread'],
  'cumin seeds': ['#96703f', 'seed'],
  'fennel seeds': ['#a3ae5e', 'seed'],
  'coriander seeds': ['#c9a766', 'ball'],
  'black peppercorns': ['#35302e', 'ball'],
  'mustard seeds': ['#4d3522', 'ball'],
  'fenugreek seeds': ['#c58f2c', 'ball'],
  'nigella seeds': ['#1f1c22', 'seed'],
  'poppy seeds': ['#e4dac2', 'ball'],
  'chana dal': ['#e2b24a', 'ball'],
  'urad dal': ['#ebe1c6', 'ball'],
  'green cardamom': ['#9db36a', 'pod'],
  'black cardamom': ['#4a3024', 'pod'],
  'cloves': ['#54301f', 'clove'],
  'cinnamon': ['#a05f30', 'stick'],
  'bay leaf': ['#7f9058', 'leaf'],
  'curry leaves': ['#3f7036', 'leaf'],
  'dried red chillies': ['#9a1f17', 'chilli'],
  'fresh red chillies': ['#d12f1f', 'chilli'],
  'green chillies': ['#5d9b35', 'chilli'],
  'star anise': ['#7a3b1e', 'star'],
  'stone flower': ['#67645e', 'thread'],
}

// Sauces, pastes and aromatics. Drawn on the fronts of dishes from outside India,
// where these carry the flavour; on the back they are diamonds, not circles.
export const PANTRY = {
  'hoisin sauce': ['#5a2417', 'sauce'],
  'soy sauce': ['#34180f', 'sauce'],
  'oyster sauce': ['#4a2d1a', 'sauce'],
  'Shaoxing wine': ['#b5712c', 'sauce'],
  'honey': ['#e3a01f', 'sauce'],
  'honey or brown sugar': ['#d08c1c', 'sauce'],
  'sesame oil': ['#c08a34', 'sauce'],
  'red fermented bean curd': ['#b23a30', 'chunk'],
  'doubanjiang': ['#9c2a1a', 'sauce'],
  'gochujang': ['#b5281c', 'sauce'],
  'fermented black beans': ['#2a2326', 'ball'],
  'kimchi': ['#d8552f', 'leaf'],
  'kimchi brine': ['#dd6a3c', 'sauce'],
  'stock': ['#d9b26c', 'sauce'],
  'anchovy stock': ['#d9bd84', 'sauce'],
  'coconut milk': ['#f2ede0', 'sauce'],
  'tamarind': ['#6b3a1f', 'sauce'],
  'garlic': ['#efe4c8', 'chunk'],
  'ginger': ['#dcb964', 'chunk'],
  'galangal': ['#d9a47c', 'chunk'],
  'shallots': ['#b8647f', 'chunk'],
  'lemongrass': ['#c3cd8a', 'stick'],
  'lime leaves': ['#3f7d3f', 'leaf'],
  'spring onion': ['#74ad4c', 'chunk'],
  'mirin': ['#dfb45c', 'sauce'],
  'sake': ['#ece6cf', 'sauce'],
  'dashi': ['#cfa765', 'sauce'],
  'Worcestershire sauce': ['#4b2415', 'sauce'],
  'soft tofu': ['#f7f2e4', 'chunk'],
  'miso': ['#b9793a', 'sauce'],
  'dark soy sauce': ['#1d0d08', 'sauce'],
  'black vinegar': ['#3b1f1c', 'sauce'],
  'sesame paste': ['#c9a26a', 'sauce'],
  'chilli oil': ['#a81d10', 'sauce'],
  'preserved mustard greens': ['#6b6a2f', 'leaf'],
  'shrimp paste': ['#7d5a56', 'chunk'],
  'fish sauce': ['#b0702a', 'sauce'],
  'nam prik pao': ['#7c1f14', 'sauce'],
  'dried shrimp': ['#e39a6b', 'thread'],
  'preserved radish': ['#c99a45', 'stick'],
  'coriander root or stalks': ['#a9c178', 'stick'],
  'fresh coriander': ['#5f9a3e', 'leaf'],
  'Thai basil': ['#3f7a3c', 'leaf'],
  'garlic chives': ['#4f8f3a', 'stick'],
  'lime juice': ['#d3e08a', 'sauce'],
  'Vietnamese mint': ['#6a8f45', 'leaf'],
  'shallots or onion': ['#b8647f', 'chunk'],
  'nuoc cham': ['#d79a4a', 'sauce'],
  'niter kibbeh': ['#e2ae3f', 'sauce'],
  'smen': ['#ecd382', 'sauce'],
  'parsley': ['#4f8b3a', 'leaf'],
  'orange and lime juice': ['#eda23a', 'sauce'],
  'holy basil': ['#4c7d3a', 'leaf'],
  'black beans': ['#2b2530', 'ball'],
  'rice wine': ['#e6d6a4', 'sauce'],
  'sesame seeds': ['#ecdfba', 'seed'],
  'pear': ['#e6e0a0', 'chunk'],
  'rice cakes': ['#f6f1e4', 'stick'],
  'cabbage': ['#cfe0a0', 'leaf'],
  'carrot': ['#e8873a', 'chunk'],
  'mushrooms': ['#a98463', 'chunk'],
  'perilla leaves': ['#5a8a46', 'leaf'],
  'tofu': ['#f3ecd8', 'chunk'],
}

// Card wording to the spice it means.
export function canonical(text) {
  if (SPICES[text]) return text
  if (/^amchur/.test(text)) return 'amchur'
  if (/^Kashmiri chilli powder/.test(text)) return 'Kashmiri chilli powder'
  if (/hot chilli powder/.test(text)) return 'chilli powder'
  if (/green chillies/.test(text)) return 'green chillies'
  if (/^dried .*chill/.test(text)) return 'dried red chillies'
  if (text === 'ground ginger') return 'dry ginger powder'
  if (/^(smoked|sweet) paprika$/.test(text)) return 'paprika'
  if (text === 'dried fenugreek leaves') return 'kasuri methi'
  if (/^turmeric/.test(text)) return 'turmeric'
  if (/^cinnamon/.test(text)) return 'cinnamon'
  throw new Error(`"${text}" is not in SPICES or PANTRY (spices.js) or OTHER (cards.js)`)
}

export const isOther = (text) => OTHER.has(text) || text in PANTRY

// What to draw on the front: spices, plus sauces and aromatics outside India.
// Optional extras are left out once the tray holds 13 bowls.
export function frontOf(card) {
  if (card.country === 'India') return spicesOf(card)
  const items = card.stages.flatMap((s) => s.items).filter((i) => i.text in PANTRY || !OTHER.has(i.text))
  const seen = new Map()
  for (const { text, optional } of [...items.filter((i) => !i.optional), ...items.filter((i) => i.optional)]) {
    const name = text === 'honey or brown sugar' ? 'honey' : text in PANTRY ? text : canonical(text)
    if (!seen.has(name)) seen.set(name, { name, optional })
  }
  const all = [...seen.values()]
  return all.slice(0, Math.max(13, all.filter((i) => !i.optional).length))
}

// Unique spices on a card, required ones first: [{ name, optional }]
export function spicesOf(card) {
  const seen = new Map()
  const all = card.stages.flatMap((s) => s.items).filter((i) => !isOther(i.text))
  for (const { text, optional } of [...all.filter((i) => !i.optional), ...all.filter((i) => i.optional)]) {
    const name = canonical(text)
    if (!seen.has(name)) seen.set(name, { name, optional })
  }
  return [...seen.values()]
}

const slug = (s) => 'sp-' + s.toLowerCase().replace(/\W+/g, '-')

function shade(hex, amount) {
  const target = amount > 0 ? 255 : 0
  const a = Math.abs(amount)
  return '#' + [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16)
    return Math.round(v + (target - v) * a).toString(16).padStart(2, '0')
  }).join('')
}

function random(seed) {
  let s = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32)
}

const GLYPH = {
  seed: [80, (c) => `<ellipse rx="11" ry="3.8" fill="${c}"/>`],
  ball: [85, (c) => `<circle r="7.5" fill="${c}"/>`],
  thread: [75, (c) => `<path d="M-11 0q6-7 11 0t11-1" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`],
  pod: [26, (c, d) => `<path d="M-19 0Q0-17 19 0Q0 17-19 0Z" fill="${c}"/><path d="M-15 0H15M-10-4Q0-9 10-4" stroke="${d}" fill="none" stroke-width="1.6"/>`],
  clove: [32, (c, d) => `<path d="M-15 0H9" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="12" r="6" fill="${d}"/>`],
  stick: [13, (c, d) => `<rect x="-36" y="-8" width="72" height="16" rx="4" fill="${c}"/><path d="M-33 0H33" stroke="${d}" stroke-width="3"/>`],
  leaf: [17, (c, d) => `<path d="M-30 0Q0-20 30 0Q0 20-30 0Z" fill="${c}"/><path d="M-28 0H26" stroke="${d}" stroke-width="2"/>`],
  chilli: [14, (c, d) => `<path d="M-30-5Q0-14 34 9Q2 12-30 5Z" fill="${c}"/><path d="M-30 0L-39-4" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`],
  chunk: [30, (c, d) => `<rect x="-14" y="-12" width="28" height="24" rx="6" fill="${c}"/><path d="M-9 9H9" stroke="${d}" stroke-width="2" opacity=".4"/>`],
  star: [9, (c, d) => [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="13" rx="13" ry="5" fill="${c}" transform="rotate(${a})"/>`).join('') + `<circle r="5" fill="${d}"/>`],
}

function bowlContents(name) {
  const [colour, shape] = SPICES[name] ?? PANTRY[name]
  const rnd = random(name)
  let out = `<circle r="100" fill="${shape === 'powder' ? colour : shade(colour, -0.4)}"/>`
  if (shape === 'powder') {
    out += `<path d="M-100 0A100 100 0 0 0 100 0Q60 58 0 58T-100 0Z" fill="${shade(colour, -0.16)}"/>`
    out += `<ellipse cx="-20" cy="-24" rx="50" ry="38" fill="${shade(colour, 0.13)}"/>`
    for (let i = 0; i < 34; i++) {
      const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 90
      out += `<circle cx="${(Math.cos(a) * r).toFixed(0)}" cy="${(Math.sin(a) * r).toFixed(0)}" r="2.4" fill="${shade(colour, rnd() > 0.5 ? 0.3 : -0.3)}"/>`
    }
    return out
  }
  if (shape === 'sauce')
    return `<circle r="100" fill="${shade(colour, -0.22)}"/><circle cy="5" r="90" fill="${colour}"/><path d="M-62-34A72 72 0 0 1-8-68" fill="none" stroke="${shade(colour, 0.5)}" stroke-width="11" stroke-linecap="round"/><circle cx="18" cy="-64" r="6" fill="${shade(colour, 0.5)}"/>`
  const [count, draw] = GLYPH[shape]
  for (let i = 0; i < count; i++) {
    // Sunflower spacing fills the bowl evenly; the angle and shade are random.
    const r = Math.sqrt((i + 0.5) / count) * 96, a = i * 2.39996
    const tone = shade(colour, rnd() * 0.32 - 0.12)
    out += `<g transform="translate(${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}) rotate(${(rnd() * 360).toFixed(0)})">${draw(tone, shade(colour, -0.35))}</g>`
  }
  return out
}

// Hidden drawings of every spice, reused by all the tins on the page.
export function installSpices() {
  const defs = [...Object.keys(SPICES), ...Object.keys(PANTRY)]
    .map((n) => `<symbol id="${slug(n)}" viewBox="-100 -100 200 200"><g clip-path="url(#bowl)">${bowlContents(n)}</g></symbol>`)
    .join('')
  document.body.insertAdjacentHTML('beforeend',
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="bowl"><circle r="99"/></clipPath>${defs}</defs></svg>`)
}

// Largest equal bowls that fit in a round tin: an outer ring plus an inner group.
function layout(n) {
  let best = { r: 0 }
  for (let inner = 0; inner <= 5 && inner < n; inner++) {
    const outer = n - inner
    const s = outer === 1 ? Infinity : Math.sin(Math.PI / outer)
    let r = outer === 1 ? 1 : s / (1 + s)
    if (inner === 1) r = Math.min(r, 1 / 3)
    if (inner > 1) r = Math.min(r, 1 / (3 + 1 / Math.sin(Math.PI / inner)))
    if (r > best.r) best = { r, inner, outer }
  }
  const { r, inner, outer } = best
  const ring = (count, d, turn) => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * 2 * Math.PI - Math.PI / 2 + turn
    return [Math.cos(a) * d, Math.sin(a) * d]
  })
  return { r, spots: [
    ...ring(outer, outer === 1 ? 0 : 1 - r, 0),
    ...(inner === 1 ? [[0, 0]] : ring(inner, inner ? r / Math.sin(Math.PI / inner) : 0, Math.PI / outer)),
  ] }
}

// A masala dabba holding the given spices. Optional spices get a dashed rim.
export function tin(spices, label, wood = false) {
  const [edge, rim, base, shadow] = wood ? ['#5e3a1f', '#a9713f', '#8a5a30', '#4d2f18'] : ['#8f9ba2', '#dde3e6', '#b4bfc5', '#7d8a91']
  const { r, spots } = layout(spices.length)
  const R = 182, rad = r * R * 0.95
  const bowls = spices.map((s, i) => {
    const [x, y] = spots[i].map((v) => 200 + v * R)
    const rim = s.optional
      ? `<circle cx="${x}" cy="${y}" r="${rad - 2}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6"/>`
      : `<circle cx="${x}" cy="${y}" r="${rad - 2}" fill="none" stroke="#f7f9fa" stroke-width="4"/>`
    return `<g><title>${s.name}${s.optional ? ' (optional)' : ''}</title><circle cx="${x}" cy="${y + 3}" r="${rad}" fill="${shadow}"/><use href="#${slug(s.name)}" x="${x - rad}" y="${y - rad}" width="${rad * 2}" height="${rad * 2}"/>${rim}</g>`
  }).join('')
  return `<svg class="tin" viewBox="0 0 400 400" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><circle cx="200" cy="200" r="198" fill="${edge}"/><circle cx="200" cy="200" r="194" fill="${rim}"/><circle cx="200" cy="200" r="187" fill="${base}"/>${bowls}</svg>`
}
