import { KINDS } from './cards.js'
import { SPICES, canonical, spicesOf, tin } from './spices.js'

const item = (optional) => (text) =>
  `<li${optional ? ' class="opt"' : ''}><i style="--c:${SPICES[canonical(text)][0]}"></i>${text}</li>`

export function front(card) {
  return `<div class="face front k-${card.kind}">
    <h3>${card.name}</h3><p class="sub">${card.sub ?? ''}</p>
    ${tin(spicesOf(card))}
  </div>`
}

export function back(card) {
  const stages = card.stages.map(([name, spices, optional = [], note]) => `
    <section><h4>${name}${note ? ` <span>${note}</span>` : ''}</h4>
    <ul>${spices.map(item(false)).join('')}${optional.map(item(true)).join('')}</ul></section>`).join('')
  const lines = card.stages.reduce((n, s) => n + 1.4 + (s[1].length + (s[2]?.length ?? 0)) / 1.7, card.note ? 2 : 0)
  return `<div class="face back k-${card.kind}${lines > 12.9 ? ' dense' : ''}">
    <h3>${card.name}</h3>
    <div class="stages">${stages}</div>
    ${card.note ? `<p class="note">${card.note}</p>` : ''}
  </div>`
}

export const kindName = (card) => KINDS[card.kind]
