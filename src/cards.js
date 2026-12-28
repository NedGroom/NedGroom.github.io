// The deck. To edit a card, change its lines here.
// Each stage is [name, spices, optional spices, note about the stage].

export const KINDS = {
  any: 'Any base',
  meat: 'Meat',
  fish: 'Fish',
  veg: 'Paneer and veg',
  dal: 'Dal',
}

const G = 'garam masala', M = 'kasuri methi', K = 'Kashmiri chilli powder'
const T = 'turmeric', CP = 'coriander powder', UP = 'cumin powder', CS = 'cumin seeds'
const BL = 'bay leaf', GC = 'green cardamom', BC = 'black cardamom', CL = 'cloves'
const CN = 'cinnamon stick', PP = 'black peppercorns', DC = 'dried red chillies'
const MS = 'mustard seeds', FS = 'fenugreek seeds', CV = 'curry leaves', AS = 'asafoetida'
const CO = 'coriander seeds', FN = 'fennel seeds'

export const CARDS = [
  { id: 'butter-chicken', name: 'Butter chicken', sub: 'Murgh makhani', kind: 'meat', stages: [
    ['Marinade', [K, G], [UP]], ['Whole spices', [GC, CL, CN], [BL]], ['Ground spices', [K]], ['Finish', [M, G]]] },
  { id: 'tikka-masala', name: 'Chicken tikka masala', kind: 'meat', stages: [
    ['Marinade', [K, T, UP, CP, G]], ['Whole spices', [CS], [GC, BL]], ['Ground spices', [T, CP, UP, K], ['paprika']], ['Finish', [G, M]]] },
  { id: 'korma', name: 'Korma', kind: 'any', stages: [
    ['Whole spices', [GC, CL, CN, BL], [PP]], ['Ground spices', [CP, 'a pinch of turmeric'], ['white pepper']], ['Finish', [G], ['cardamom powder', 'saffron']]] },
  { id: 'rogan-josh', name: 'Rogan josh', sub: 'Kashmiri style', kind: 'meat', note: 'Restaurant versions add onion and tomato, with coriander and cumin powder.', stages: [
    ['Whole spices', [BC, GC, CL, CN, BL, AS]], ['Ground spices', [K, 'fennel powder', 'dry ginger powder']], ['Finish', [], [G]]] },
  { id: 'vindaloo', name: 'Vindaloo', sub: 'Goan style', kind: 'any', stages: [
    ['Paste', ['dried Kashmiri chillies', CS, PP, CL, 'cinnamon', T], [MS], 'with vinegar, garlic, ginger'], ['Finish', [], [G]]] },
  { id: 'madras', name: 'Madras', kind: 'any', stages: [
    ['Whole spices', [CS], [MS, CV]], ['Ground spices', [T, CP, UP, 'hot chilli powder'], ['fenugreek powder']], ['Finish', [G]]] },
  { id: 'jalfrezi', name: 'Jalfrezi', kind: 'any', stages: [
    ['Whole spices', [CS]], ['Ground spices', [T, CP, UP, K, 'fresh green chillies']], ['Finish', [G]]] },
  { id: 'dopiaza', name: 'Dopiaza', kind: 'any', stages: [
    ['Whole spices', [BL, GC, CL, CN], [PP]], ['Ground spices', [T, CP, UP, K]], ['Finish', [G]]] },
  { id: 'bhuna', name: 'Bhuna', kind: 'any', stages: [
    ['Whole spices', [CS, BL, GC, CN]], ['Ground spices', [T, CP, UP, 'chilli powder']], ['Finish', [G], [M]]] },
  { id: 'kadai-chicken', name: 'Kadai chicken', kind: 'meat', stages: [
    ['Kadai masala', [CO, DC], [CS, PP], 'dry-roast, coarsely crush'], ['Ground spices', [T, K]], ['Finish', [M, G]]] },
  { id: 'chettinad', name: 'Chicken Chettinad', kind: 'meat', stages: [
    ['Paste', [CO, CS, FN, PP, DC, CL, 'cinnamon', GC, 'star anise'], ['poppy seeds', 'stone flower'], 'dry-roast, grind, often with coconut'], ['Whole spices', [FN, CV], ['star anise']], ['Ground spices', [T]]] },
  { id: 'laal-maas', name: 'Laal maas', kind: 'meat', note: 'Traditionally smoked at the end with a hot coal and ghee (dhungar).', stages: [
    ['Whole spices', ['dried Mathania or Kashmiri chillies', BC, GC, CL, BL], [CN]], ['Ground spices', [K, CP, T]], ['Finish', [], [G]]] },
  { id: 'keema-matar', name: 'Keema matar', kind: 'meat', stages: [
    ['Whole spices', [CS, BL], [GC, CN]], ['Ground spices', [T, CP, UP, K]], ['Finish', [G]]] },
  { id: 'goan-fish', name: 'Goan fish curry', kind: 'fish', note: 'Soured with kokum or tamarind.', stages: [
    ['Paste', ['dried Kashmiri chillies', CO, CS, PP, T], [], 'ground with coconut']] },
  { id: 'kerala-fish', name: 'Kerala fish curry', sub: 'Meen curry', kind: 'fish', note: 'Soured with kudampuli (Malabar tamarind).', stages: [
    ['Whole spices', [MS, FS, CV]], ['Ground spices', [K, CP, T]]] },
  { id: 'palak-paneer', name: 'Palak paneer', kind: 'veg', stages: [
    ['Whole spices', [CS], [BL]], ['Ground spices', [T, CP, K]], ['Finish', [G, M]]] },
  { id: 'matar-paneer', name: 'Matar paneer', kind: 'veg', stages: [
    ['Whole spices', [CS, BL]], ['Ground spices', [T, CP, UP, K]], ['Finish', [G, M]]] },
  { id: 'chana-masala', name: 'Chana masala', kind: 'veg', stages: [
    ['Whole spices', [CS, BL], [BC, CN]], ['Ground spices', [T, CP, UP, K], ['anardana powder']], ['Finish', ['amchur', G], [M]]] },
  { id: 'rajma', name: 'Rajma', kind: 'veg', stages: [
    ['Whole spices', [CS, BL]], ['Ground spices', [T, CP, UP, K]], ['Finish', [G, M]]] },
  { id: 'aloo-gobi', name: 'Aloo gobi', kind: 'veg', stages: [
    ['Whole spices', [CS]], ['Ground spices', [T, CP, K]], ['Finish', [G], ['amchur']]] },
  { id: 'baingan-bharta', name: 'Baingan bharta', kind: 'veg', stages: [
    ['Whole spices', [CS]], ['Ground spices', [T, CP, K]], ['Finish', [G]]] },

  { id: 'tadka-dal', name: 'Tadka dal', sub: 'Toor dal', kind: 'dal', stages: [
    ['Boil', [T]], ['Tadka', [CS, DC, AS, 'Kashmiri chilli powder (off the heat)'], [MS, CV]], ['Finish', [], [G]]] },
  { id: 'dal-fry', name: 'Dal fry', kind: 'dal', stages: [
    ['Boil', [T]], ['Whole spices', [CS, 'dried red chilli', AS]], ['Ground spices', [CP, K], [UP]], ['Finish', [G, M]]] },
  { id: 'dal-makhani', name: 'Dal makhani', kind: 'dal', stages: [
    ['Whole spices', [CS], [BL, GC]], ['Ground spices', [K], [CP]], ['Finish', [G, M]]] },
  { id: 'chana-dal', name: 'Chana dal', kind: 'dal', stages: [
    ['Boil', [T]], ['Tadka', [CS, BL, DC, AS], [CN, CL]], ['Ground spices', [CP, K]], ['Finish', [G]]] },
  { id: 'masoor-dal', name: 'Masoor dal', sub: 'Red lentils', kind: 'dal', stages: [
    ['Boil', [T]], ['Tadka', [CS, DC], ['mustard seeds or nigella seeds']], ['Finish', [], [G]]] },
  { id: 'moong-dal', name: 'Moong dal', kind: 'dal', stages: [
    ['Boil', [T]], ['Tadka', [CS, AS, 'dried red chilli'], [K]]] },
  { id: 'dal-palak', name: 'Dal palak', kind: 'dal', stages: [
    ['Boil', [T]], ['Tadka', [CS, DC, AS]], ['Ground spices', [CP, K]], ['Finish', [], [G]]] },
  { id: 'sambar', name: 'Sambar', kind: 'dal', stages: [
    ['Boil', [T]], ['Sambar powder', [CO, 'chana dal', 'urad dal', CS, FS, PP, DC, CV], ['cinnamon'], 'simmered with vegetables and tamarind'], ['Tadka', [MS, FS, DC, CV, AS]]] },
  { id: 'gujarati-dal', name: 'Gujarati dal', kind: 'dal', note: 'Sweet and sour from jaggery and kokum or lemon.', stages: [
    ['Boil', [T]], ['Tadka', [MS, CS, FS, CL, CN, DC, CV, AS]], ['Ground spices', [K]]] },
  { id: 'cholar-dal', name: 'Cholar dal', sub: 'Bengali chana dal', kind: 'dal', note: 'Usually cooked with coconut pieces and a little sugar.', stages: [
    ['Boil', [T]], ['Tadka', [BL, CS, DC, CN, GC, CL]], ['Ground spices', [UP], [K]], ['Finish', [G]]] },
]
