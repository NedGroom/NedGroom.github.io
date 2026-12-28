import { KINDS } from './cards.js'
import { SPICES, canonical, frontOf, isOther, tin } from './spices.js'

// Circle: spice, in its own colour. Diamond: anything else. Hollow: optional.
const item = ({ text, optional }) => {
  const mark = isOther(text) ? '<i class="other"></i>' : `<i style="--c:${SPICES[canonical(text)][0]}"></i>`
  return `<li${optional ? ' class="opt"' : ''}>${mark}${text}${optional ? '<span class="sr"> (optional)</span>' : ''}</li>`
}

export function front(card) {
  return `<div class="face front k-${card.kind}">
    <h3>${card.name}</h3><p class="sub">${card.sub ?? ''}</p>
    ${tin(frontOf(card), '', card.country !== 'India')}
  </div>`
}

export function back(card) {
  const stages = card.stages.map(({ title, items, note }) => `
    <section><h4>${title}${note ? ` <span>${note}</span>` : ''}</h4><ul>${items.map(item).join('')}</ul></section>`).join('')
  const count = card.stages.reduce((n, s) => n + 2 + s.items.length, card.note ? 3 : 0)
  const size = count > 25 ? ' tight' : count > 18 ? ' dense' : ''
  return `<div class="face back k-${card.kind}${size}">
    <h3>${card.name}</h3>
    <div class="stages">${stages}</div>
    ${card.note ? `<p class="note">${card.note}</p>` : ''}
  </div>`
}

export const kindName = (card) => KINDS[card.kind]
