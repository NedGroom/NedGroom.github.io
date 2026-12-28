import './site.css'
import './menu.js'
import './cards.css'
import { CARDS, KINDS } from './cards.js'
import { RECIPES } from './recipes.js'
import { addedAt } from './added.js'
import { installSpices, isOther, spicesOf } from './spices.js'
import { front, back } from './card-view.js'
import { load, save } from './cookie.js'

installSpices()

const $ = (id) => document.getElementById(id)
const deck = $('deck')
const spiceNames = new Map(CARDS.map((c) => [c.id, spicesOf(c).map((s) => s.name)]))
const others = new Map(CARDS.map((c) => [c.id, c.stages.flatMap((s) => s.items.map((i) => i.text)).filter(isOther)]))

// Kept in a cookie: favourites, view, sort, which side is up, and your place.
const saved = load()
const state = {
  favs: new Set(saved.favs ?? []),
  view: ['down', 'across', 'single'].includes(saved.view) ? saved.view : 'down',
  sort: ['menu', 'az', 'few', 'many', 'favs', 'new'].includes(saved.sort) ? saved.sort : 'menu',
  side: saved.side === 'back' ? 'back' : 'front',
  at: saved.at ?? CARDS[0].id,
  // Filters start fresh on each visit so no card is hidden without you knowing.
  kind: 'all', country: '', spice: '', text: '', onlyFavs: false,
}
const favCount = () => CARDS.filter((c) => state.favs.has(c.id)).length
const turned = new Set() // cards showing the opposite of the deck's side

function persist() {
  save({ favs: [...state.favs], view: state.view, sort: state.sort, side: state.side, at: state.at })
}

function visible() {
  const q = state.text.trim().toLowerCase()
  const list = CARDS.filter((c) =>
    (state.kind === 'all' || c.kind === state.kind) &&
    (!state.country || c.country === state.country) &&
    (!state.spice || [...spiceNames.get(c.id), ...others.get(c.id)].includes(state.spice)) &&
    (!state.onlyFavs || state.favs.has(c.id)) &&
    (!q || `${c.name} ${c.sub ?? ''}`.toLowerCase().includes(q)))
  const count = (c) => new Set([...spiceNames.get(c.id), ...others.get(c.id)]).size
  const sorts = {
    az: (a, b) => a.name.localeCompare(b.name),
    few: (a, b) => count(a) - count(b),
    many: (a, b) => count(b) - count(a),
    new: (a, b) => (addedAt.get(b.id) ?? Infinity) - (addedAt.get(a.id) ?? Infinity) || 0,
    favs: (a, b) => state.favs.has(b.id) - state.favs.has(a.id),
  }
  return sorts[state.sort] ? list.sort(sorts[state.sort]) : list
}

const isBack = (id) => (state.side === 'back') !== turned.has(id)

// Shown in the visitor's own time zone.
const when = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
const addedLine = (id) => {
  const t = addedAt.get(id)
  return t ? `<p class="added">Added <time datetime="${t.toISOString()}">${when.format(t)}</time></p>` : ''
}

const cards = new Map(CARDS.map((c) => {
  const el = document.createElement('li')
  el.className = 'slot'
  el.dataset.id = c.id
  el.innerHTML = `<div class="card">${front(c)}${back(c)}</div>
    <div class="actions"><button class="turn" type="button"></button>
    <button class="fav" type="button" aria-label="Favourite ${c.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.2C21 15 12 20.5 12 20.5Z"/></svg></button></div>
    ${addedLine(c.id)}
    <details class="recipes"><summary>Recipes</summary><ul>${RECIPES[c.id].map(([n, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details>`
  return [c.id, el]
}))

function paintCard(id) {
  const el = cards.get(id), b = isBack(id)
  el.classList.toggle('is-back', b)
  el.querySelector('.front').inert = b
  el.querySelector('.back').inert = !b
  el.querySelector('.turn').textContent = b ? 'Show front' : 'Show back'
  el.querySelector('.fav').setAttribute('aria-pressed', state.favs.has(id))
}

let shown = []
function render() {
  shown = visible()
  if (shown.length && !shown.some((c) => c.id === state.at)) state.at = shown[0].id
  deck.className = `deck ${state.view}`
  if (state.view === 'across') deck.tabIndex = 0
  else deck.removeAttribute('tabindex')
  const single = state.view === 'single'
  deck.replaceChildren(...(single ? shown.filter((c) => c.id === state.at) : shown).map((c) => cards.get(c.id)))
  CARDS.forEach((c) => paintCard(c.id))

  $('stepper').hidden = !single || !shown.length
  $('position').textContent = `${shown.findIndex((c) => c.id === state.at) + 1} of ${shown.length}`
  $('empty').hidden = shown.length > 0
  $('empty-text').textContent = state.onlyFavs && !favCount()
    ? 'You have no favourites yet. Show all the cards, then press the heart under any you like.'
    : 'No cards match these filters.'
  $('fav-count').textContent = favCount()
  $('fav-word').textContent = favCount() === 1 ? 'favourite' : 'favourites'
  $('showing').textContent = shown.length === CARDS.length ? `All ${CARDS.length} cards` : `${shown.length} of ${CARDS.length} cards`

  for (const r of document.querySelectorAll('[name=view],[name=side],[name=kind]')) r.checked = state[r.name] === r.value
  $('sort').value = state.sort
  $('spice').value = state.spice
  $('country').value = state.country
  $('only-favs').setAttribute('aria-pressed', state.onlyFavs)
  persist()
}

function step(by) {
  if (!shown.length) return
  const i = shown.findIndex((c) => c.id === state.at)
  state.at = shown[(i + by + shown.length) % shown.length].id
  render()
}

function turn(id) {
  turned.has(id) ? turned.delete(id) : turned.add(id)
  paintCard(id)
}

// Controls
$('kinds').insertAdjacentHTML('beforeend', [['all', 'All'], ...Object.entries(KINDS)]
  .map(([v, l]) => `<label><input type="radio" name="kind" value="${v}"><span>${l}</span></label>`).join(''))
$('country').insertAdjacentHTML('beforeend', [...new Set(CARDS.map((c) => c.country))].sort()
  .map((n) => `<option>${n}</option>`).join(''))
const options = (label, map) => `<optgroup label="${label}">${[...new Set([...map.values()].flat())]
  .sort((a, b) => a.localeCompare(b)).map((n) => `<option>${n}</option>`).join('')}</optgroup>`
$('spice').insertAdjacentHTML('beforeend', options('Spices', spiceNames) + options('Everything else', others))

// Arrow keys on a focused radio button change the option. After a mouse or touch
// choice, let go of focus so the arrows move through the cards instead.
let byPointer = false
document.addEventListener('pointerdown', () => { byPointer = true })
document.addEventListener('keydown', () => { byPointer = false }, true)

document.addEventListener('change', (e) => {
  if (byPointer && e.target.type === 'radio') e.target.blur()
  const { name, value } = e.target
  if (['view', 'kind', 'side'].includes(name)) {
    state[name] = value
    if (name === 'side') turned.clear()
    render()
    if (name === 'view' && value !== 'single') cards.get(state.at)?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }
})
$('sort').addEventListener('change', (e) => { state.sort = e.target.value; render() })
$('spice').addEventListener('change', (e) => { state.spice = e.target.value; render() })
$('country').addEventListener('change', (e) => { state.country = e.target.value; render() })
$('text').addEventListener('input', (e) => { state.text = e.target.value; render() })
$('only-favs').addEventListener('click', () => { state.onlyFavs = !state.onlyFavs; render() })
$('reset').addEventListener('click', () => {
  Object.assign(state, { kind: 'all', country: '', spice: '', text: '', onlyFavs: false })
  $('text').value = ''
  render()
})
$('prev').addEventListener('click', () => step(-1))
$('next').addEventListener('click', () => step(1))

deck.addEventListener('click', (e) => {
  const slot = e.target.closest('.slot')
  if (!slot) return
  const { id } = slot.dataset
  if (e.target.closest('.fav')) {
    state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id)
    state.at = id
    // Re-order or remove cards only when the change affects what is listed.
    if (state.onlyFavs || state.sort === 'favs') return render()
    paintCard(id)
    $('fav-count').textContent = favCount()
    $('fav-word').textContent = favCount() === 1 ? 'favourite' : 'favourites'
    persist()
  } else if (e.target.closest('.card, .turn')) turn(id)
})

document.addEventListener('keydown', (e) => {
  if (state.view !== 'single' || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input, select')) return
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
})

let startX = null
deck.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX }, { passive: true })
deck.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - startX
  if (state.view === 'single' && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
})

render()
