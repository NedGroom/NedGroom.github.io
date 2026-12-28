// Stamps cards that have no date in src/added.js with the time now.
import { readFileSync, writeFileSync } from 'node:fs'
import { CARDS } from '../src/cards.js'
import { addedAt } from '../src/added.js'

const file = new URL('../src/added.js', import.meta.url)
const fresh = CARDS.map((c) => c.id).filter((id) => !addedAt.has(id))
if (fresh.length) {
  const now = new Date().toISOString().slice(0, 16) + 'Z'
  writeFileSync(file, readFileSync(file, 'utf8').replace(/\n}\n/, `\n  '${now}': '${fresh.join(' ')}',\n}\n`))
  console.log(`${now}: ${fresh.join(', ')}`)
}
