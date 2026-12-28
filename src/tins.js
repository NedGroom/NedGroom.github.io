// Draws the tins and sample cards used on the Vision and Projects pages.
import './site.css'
import './cards.css'
import { CARDS } from './cards.js'
import { installSpices, tin } from './spices.js'
import { front } from './card-view.js'

installSpices()
for (const el of document.querySelectorAll('[data-tin]'))
  el.innerHTML = tin(el.dataset.tin.split(',').map((name) => ({ name })))
for (const el of document.querySelectorAll('[data-card]'))
  el.innerHTML = front(CARDS.find((c) => c.id === el.dataset.card))
