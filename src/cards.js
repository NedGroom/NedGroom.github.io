// The deck. To edit a card, change its lines here.
// Each stage is [name, ingredients in the order they go in, note about the stage].
// A ? before an ingredient means optional, or that good recipes disagree on it.
// Spices are listed in spices.js; anything else must be in OTHER below.

export const KINDS = {
  any: 'Any base',
  meat: 'Meat',
  fish: 'Fish',
  veg: 'Vegetarian',
  dal: 'Dal',
}

export const OTHER = new Set([
  'onion', 'fried onions', 'small onions', 'shallots', 'ginger', 'garlic', 'ginger and garlic',
  'tomato', 'peppers', 'peas', 'spinach', 'potato', 'cauliflower', 'roasted aubergine', 'mixed vegetables',
  'yogurt', 'cream', 'butter', 'ghee', 'ghee or mustard oil', 'coconut oil',
  'coconut', 'coconut milk', 'coconut or coconut milk', 'coconut pieces', 'cashews', 'cashews or almonds', 'peanuts', 'raisins',
  'lemon', 'vinegar', 'tamarind', 'kokum or tamarind', 'kokum or lemon', 'kudampuli',
  'sugar', 'jaggery', 'tea bag', 'kewra water',
  'chickpeas', 'kidney beans', 'toor dal', 'toor or moong dal', 'moong dal', 'red lentils',
  'beef', 'chicken', 'fish cakes', 'boiled eggs', 'egg strips', 'cheese', 'sweet potato', 'sweet potato noodles', 'red pepper',
  'eggs', 'egg', 'rice', 'courgette', 'prawns and clams', 'apple', 'flour', 'tomato paste', 'pickled ginger',
  'noodles', 'sweetcorn', 'nori', 'bean sprouts', 'chashu pork', 'shirataki noodles', 'green beans or mangetout', 'pork belly',
  'sugar or honey', 'leafy greens', 'Thai aubergines', 'bamboo shoots', 'lime zest', 'lime', 'palm sugar', 'fried shallots', 'prawns', 'prawn shells', 'rice noodles',
  'tofu puffs', 'peanuts or peanut butter', 'beef bones', 'stewing beef', 'raw steak', 'lamb', 'prunes', 'almonds',
  'vermicelli or rice', 'lentils', 'celery', 'boiled egg', 'plantain', 'corn tortilla', 'bread', 'pumpkin seeds', 'Mexican chocolate', 'tomatillo', 'banana leaf', 'pickled red onion', 'corn tortillas', 'honey wine or red wine',
  'pineapple', 'flatbread', 'lettuce', 'cucumber', 'yogurt sauce', 'salsa', 'lamb or beef', 'kidney beans or black-eyed beans', 'leek', 'lemon or lime juice', 'macaroni', 'vermicelli', 'goat', 'almonds or hazelnuts', 'rabbit', 'green beans', 'butter beans', 'paella rice', 'snails', 'olive oil',
  'fried egg',
  'pork mince', 'pork', 'tofu', 'cornflour', 'leftover marinade', 'desiccated coconut', 'candlenuts',
  'whole black urad dal', 'soaked chana dal',
])

const card = (id, name, kind, stages, extra) => ({
  id, name, kind, country: 'India', ...extra,
  stages: stages.map(([title, list, note]) => ({
    title, note,
    items: list.split(', ').map((t) => ({ text: t.replace(/^\?/, ''), optional: t[0] === '?' })),
  })),
})

// Never rename or reuse an id: saved favourites point to it.
export const CARDS = [
  card('butter-chicken', 'Butter chicken', 'meat', [
    ['Marinade', 'yogurt, lemon, ginger and garlic, Kashmiri chilli powder, garam masala, ?turmeric, ?cumin powder'],
    ['Whole spices', '?green cardamom, ?cloves, ?cinnamon stick, ?bay leaf'],
    ['Sauce', 'butter, ?onion, ginger and garlic, Kashmiri chilli powder, ?cumin powder, tomato'],
    ['Finish', 'cream, garam masala, ?kasuri methi'],
  ], { sub: 'Murgh makhani' }),
  card('tikka-masala', 'Chicken tikka masala', 'meat', [
    ['Marinade', 'yogurt, lemon, ginger and garlic, garam masala, cumin powder, coriander powder, paprika, turmeric'],
    ['Whole spices', '?cumin seeds, ?green cardamom, ?bay leaf'],
    ['Sauce', 'butter, onion, ginger and garlic, paprika, cumin powder, coriander powder, ?turmeric, garam masala, tomato'],
    ['Finish', 'cream, ?kasuri methi'],
  ]),
  card('korma', 'Korma', 'any', [
    ['Fry first', 'onion', 'until brown, then blend with the yogurt'],
    ['Whole spices', 'green cardamom, cloves, cinnamon stick, bay leaf, ?black cardamom, ?black peppercorns'],
    ['Sauce', 'ginger and garlic, coriander powder, Kashmiri chilli powder, ?turmeric, ?garam masala, yogurt, ?cashews or almonds'],
    ['Finish', 'mace, nutmeg, ?cardamom powder, ?saffron, ?kewra water'],
  ]),
  card('rogan-josh', 'Rogan josh', 'meat', [
    ['Whole spices', 'black cardamom, green cardamom, cloves, cinnamon stick, ?bay leaf'],
    ['Sauce', 'Kashmiri chilli powder, fennel powder, dry ginger powder, asafoetida, yogurt'],
    ['Finish', '?garam masala'],
  ], { sub: 'Kashmiri style', note: 'Restaurant versions add onion and tomato, with coriander and cumin powder.' }),
  card('vindaloo', 'Vindaloo', 'any', [
    ['Paste', 'dried Kashmiri chillies, cumin seeds, black peppercorns, cloves, cinnamon, turmeric, ?coriander seeds, ?green cardamom, ?mustard seeds, ginger and garlic, vinegar, ?tamarind', 'also the marinade'],
    ['Sauce', 'onion, ?tomato'],
    ['Finish', 'sugar'],
  ], { sub: 'Goan style' }),
  card('madras', 'Madras', 'any', [
    ['Whole spices', 'mustard seeds, ?dried red chillies, ?cumin seeds, curry leaves'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, cumin powder, hot chilli powder, ?fenugreek powder, ?garam masala, tomato'],
    ['Simmer', 'tamarind, ?coconut milk'],
  ]),
  card('jalfrezi', 'Jalfrezi', 'any', [
    ['Stir-fry', 'onion, peppers, fresh green chillies', 'set aside, add back at the end'],
    ['Whole spices', '?cumin seeds'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, cumin powder, Kashmiri chilli powder, garam masala, tomato'],
  ]),
  card('dopiaza', 'Dopiaza', 'any', [
    ['Whole spices', 'green cardamom, ?cloves, ?cinnamon stick, ?bay leaf, ?black peppercorns'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, cumin powder, Kashmiri chilli powder, yogurt, tomato'],
    ['Finish', 'fried onions, garam masala'],
  ]),
  card('bhuna', 'Bhuna', 'any', [
    ['Whole spices', 'cinnamon stick, bay leaf, green cardamom, cloves, ?black peppercorns, ?cumin seeds'],
    ['Sauce', 'onion, ginger and garlic, coriander powder, cumin powder, turmeric, chilli powder, ?yogurt, tomato'],
    ['Finish', 'garam masala, ?kasuri methi'],
  ]),
  card('kadai-chicken', 'Kadai chicken', 'meat', [
    ['Stir-fry', 'onion, peppers', 'set aside, add back at the end'],
    ['Kadai masala', 'coriander seeds, cumin seeds, black peppercorns, dried red chillies, ?fennel seeds', 'dry-roast, coarsely crush'],
    ['Sauce', 'onion, ginger and garlic, turmeric, Kashmiri chilli powder, ?coriander powder, tomato'],
    ['Finish', 'kasuri methi, ?garam masala, ?cream'],
  ]),
  card('chettinad', 'Chicken Chettinad', 'meat', [
    ['Paste', 'coriander seeds, cumin seeds, fennel seeds, black peppercorns, dried red chillies, cloves, cinnamon, green cardamom, star anise, ?poppy seeds, ?stone flower, coconut', 'dry-roast, then grind'],
    ['Whole spices', 'fennel seeds, curry leaves, ?star anise'],
    ['Sauce', 'onion, ginger and garlic, turmeric, tomato'],
  ]),
  card('laal-maas', 'Laal maas', 'meat', [
    ['Chilli paste', 'dried Mathania or Kashmiri chillies, garlic'],
    ['Whole spices', 'ghee or mustard oil, black cardamom, green cardamom, cloves, bay leaf, ?cinnamon stick'],
    ['Sauce', 'onion, ginger and garlic, Kashmiri chilli powder, coriander powder, cumin powder, turmeric, yogurt'],
    ['Finish', '?garam masala'],
  ], { note: 'Traditionally smoked at the end with a hot coal and ghee (dhungar).' }),
  card('keema-matar', 'Keema matar', 'meat', [
    ['Whole spices', 'cumin seeds, bay leaf, ?green cardamom, ?cloves, ?cinnamon stick'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, cumin powder, Kashmiri chilli powder, tomato, ?yogurt'],
    ['Finish', 'peas, garam masala'],
  ]),
  card('goan-fish', 'Goan fish curry', 'fish', [
    ['Paste', 'dried Kashmiri chillies, coriander seeds, cumin seeds, ?black peppercorns, turmeric, ginger and garlic, kokum or tamarind'],
    ['Sauce', '?mustard seeds, onion, ?tomato, coconut or coconut milk'],
  ]),
  card('kerala-fish', 'Kerala fish curry', 'fish', [
    ['Whole spices', 'coconut oil, mustard seeds, fenugreek seeds, curry leaves'],
    ['Sauce', 'shallots, ginger and garlic, Kashmiri chilli powder, ?coriander powder, turmeric, kudampuli, ?coconut milk'],
  ], { sub: 'Meen curry', note: 'Kudampuli is Malabar tamarind. Kokum or tamarind can stand in.' }),
  card('palak-paneer', 'Palak paneer', 'veg', [
    ['Whole spices', 'cumin seeds, ?bay leaf'],
    ['Sauce', 'onion, ginger and garlic, turmeric, ?coriander powder, Kashmiri chilli powder, ?tomato, spinach'],
    ['Finish', 'garam masala, cream, ?kasuri methi'],
  ]),
  card('matar-paneer', 'Matar paneer', 'veg', [
    ['Whole spices', 'cumin seeds, ?bay leaf'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, ?cumin powder, Kashmiri chilli powder, tomato, cashews'],
    ['Finish', 'peas, garam masala, ?kasuri methi, ?cream'],
  ]),
  card('chana-masala', 'Chana masala', 'veg', [
    ['Boil', 'chickpeas, ?tea bag'],
    ['Whole spices', 'cumin seeds, ?bay leaf, ?black cardamom, ?cinnamon stick'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, cumin powder, Kashmiri chilli powder, garam masala, tomato'],
    ['Finish', 'amchur or anardana powder, ?kasuri methi'],
  ]),
  card('rajma', 'Rajma', 'veg', [
    ['Boil', 'kidney beans'],
    ['Whole spices', 'cumin seeds, ?bay leaf'],
    ['Sauce', 'onion, ginger and garlic, turmeric, coriander powder, ?cumin powder, Kashmiri chilli powder, garam masala, tomato'],
    ['Finish', '?kasuri methi, ?cream'],
  ]),
  card('aloo-gobi', 'Aloo gobi', 'veg', [
    ['Whole spices', 'cumin seeds'],
    ['Sauce', '?onion, ?ginger and garlic, turmeric, coriander powder, Kashmiri chilli powder, ?tomato, potato, cauliflower'],
    ['Finish', 'amchur, ?garam masala'],
  ]),
  card('baingan-bharta', 'Baingan bharta', 'veg', [
    ['Whole spices', 'cumin seeds'],
    ['Sauce', 'onion, ginger and garlic, ?turmeric, ?coriander powder, Kashmiri chilli powder, tomato, roasted aubergine'],
    ['Finish', '?garam masala'],
  ], { note: 'Char the aubergine over a flame, then mash it. The smoke is the main flavour.' }),

  card('tadka-dal', 'Tadka dal', 'dal', [
    ['Boil', 'toor dal, turmeric, tomato'],
    ['Tadka', 'ghee, cumin seeds, ?mustard seeds, dried red chillies, ?curry leaves, asafoetida, ginger and garlic, onion, Kashmiri chilli powder'],
  ], { sub: 'Toor dal' }),
  card('dal-fry', 'Dal fry', 'dal', [
    ['Boil', 'toor dal, turmeric'],
    ['Whole spices', '?mustard seeds, cumin seeds, dried red chilli, asafoetida'],
    ['Sauce', 'onion, ginger and garlic, ?coriander powder, ?cumin powder, Kashmiri chilli powder, tomato'],
    ['Finish', '?garam masala, ?kasuri methi'],
  ]),
  card('dal-makhani', 'Dal makhani', 'dal', [
    ['Boil', 'whole black urad dal, kidney beans'],
    ['Whole spices', '?cumin seeds, ?bay leaf, ?green cardamom'],
    ['Sauce', 'butter, onion, ginger and garlic, tomato, Kashmiri chilli powder, ?coriander powder, garam masala'],
    ['Finish', 'butter, cream, ?kasuri methi'],
  ]),
  card('chana-dal', 'Chana dal', 'dal', [
    ['Boil', 'soaked chana dal, turmeric'],
    ['Sauce', 'onion, ginger and garlic, coriander powder, Kashmiri chilli powder, garam masala, tomato'],
    ['Tadka', 'cumin seeds, ?mustard seeds, ?bay leaf, ?cinnamon stick, ?cloves, dried red chillies, ?asafoetida'],
  ]),
  card('masoor-dal', 'Masoor dal', 'dal', [
    ['Boil', 'red lentils, turmeric, tomato'],
    ['Tadka', 'cumin seeds, ?mustard seeds, dried red chillies, garlic, onion, ?asafoetida'],
    ['Finish', '?garam masala'],
  ], { sub: 'Red lentils' }),
  card('moong-dal', 'Moong dal', 'dal', [
    ['Boil', 'moong dal, turmeric, onion, tomato, ginger'],
    ['Tadka', 'cumin seeds, ?mustard seeds, garlic, dried red chilli, ?curry leaves, asafoetida, ?Kashmiri chilli powder'],
  ]),
  card('dal-palak', 'Dal palak', 'dal', [
    ['Boil', 'toor or moong dal, turmeric'],
    ['Tadka', 'cumin seeds, ?mustard seeds, dried red chillies, asafoetida'],
    ['Sauce', '?onion, ginger and garlic, ?coriander powder, ?Kashmiri chilli powder, ?tomato, spinach'],
  ]),
  card('sambar', 'Sambar', 'dal', [
    ['Boil', 'toor dal, turmeric'],
    ['Sambar powder', 'coriander seeds, chana dal, urad dal, cumin seeds, fenugreek seeds, black peppercorns, dried red chillies, curry leaves, ?cinnamon', 'roast, then grind'],
    ['Simmer', 'small onions, tomato, mixed vegetables, tamarind, ?jaggery'],
    ['Tadka', 'mustard seeds, fenugreek seeds, dried red chillies, curry leaves, asafoetida'],
  ]),
  card('gujarati-dal', 'Gujarati dal', 'dal', [
    ['Boil', 'toor dal, peanuts, turmeric'],
    ['Simmer', 'tomato, ginger, Kashmiri chilli powder, coriander powder, jaggery, kokum or lemon'],
    ['Tadka', 'ghee, mustard seeds, cumin seeds, fenugreek seeds, cloves, cinnamon stick, dried red chillies, curry leaves, asafoetida'],
  ]),
  card('cholar-dal', 'Cholar dal', 'dal', [
    ['Boil', 'soaked chana dal, turmeric'],
    ['Tadka', 'ghee, coconut pieces, ?raisins, bay leaf, cumin seeds, dried red chillies, cinnamon stick, green cardamom, cloves, ?asafoetida, ginger'],
    ['Finish', 'sugar, ?cumin powder, ?Kashmiri chilli powder, ?garam masala'],
  ], { sub: 'Bengali chana dal' }),

  card('char-siu', 'Char siu', 'meat', [
    ['Marinade', 'hoisin sauce, soy sauce, Shaoxing wine, red fermented bean curd, five-spice, honey or brown sugar, garlic, ?ginger, ?white pepper, ?sesame oil, ?oyster sauce', 'overnight'],
    ['Glaze', 'honey, ?leftover marinade', 'brush on in layers for the last part of roasting'],
  ], { sub: 'Cantonese roast pork', country: 'China', note: 'Boil leftover marinade before brushing it on: it has touched raw pork.' }),
  card('mapo-tofu', 'Mapo tofu', 'meat', [
    ['Toast', 'Sichuan peppercorns', 'then grind'],
    ['Fry', 'pork mince, ?garlic, ginger, doubanjiang, ?fermented black beans, chilli flakes'],
    ['Simmer', 'stock, soy sauce, sugar, tofu'],
    ['Finish', 'cornflour, spring onion, Sichuan peppercorns, ?sesame oil'],
  ], { country: 'China' }),
  card('kimchi-jjigae', 'Kimchi jjigae', 'meat', [
    ['Pot', 'pork, ?onion, ?garlic, kimchi, kimchi brine'],
    ['Simmer', 'gochugaru, ?gochujang, ?sugar, ?sesame oil, ?soy sauce, ?fish sauce, anchovy stock'],
    ['Finish', '?tofu, spring onion'],
  ], { sub: 'Kimchi stew', country: 'Korea', note: 'Old, sour kimchi works best.' }),
  card('rendang', 'Beef rendang', 'meat', [
    ['Spice paste', 'dried red chillies, shallots, garlic, ginger, galangal, lemongrass, ?turmeric, ?coriander seeds, ?cumin seeds, ?fennel seeds, ?candlenuts', 'grind, then fry until dark'],
    ['Simmer', 'lemongrass, lime leaves, ?cinnamon stick, ?star anise, ?cloves, ?green cardamom, coconut milk, ?tamarind, sugar, ?desiccated coconut'],
  ], { country: 'Indonesia', note: 'Finish uncovered until almost dry, so the beef browns in the coconut oil.' }),
  card('bulgogi', 'Bulgogi', 'meat', [
    ['Marinade', 'soy sauce, sugar, pear, garlic, spring onion, sesame oil, black pepper, ?ginger, ?rice wine, ?honey, ?sesame seeds', '30 minutes to overnight'],
    ['Grill or fry', 'beef, ?onion, ?carrot', 'very hot, in batches'],
  ], { country: 'Korea', note: 'Slice the beef paper-thin; it is easier half frozen. The pear tenderises it.' }),
  card('jeyuk-bokkeum', 'Jeyuk bokkeum', 'meat', [
    ['Marinade', 'gochujang, gochugaru, soy sauce, sugar, garlic, ginger, ?rice wine, ?sesame oil, ?black pepper'],
    ['Stir-fry', 'pork, onion, spring onion', 'until the edges caramelise'],
    ['Finish', 'sesame seeds'],
  ], { sub: 'Spicy stir-fried pork', country: 'Korea' }),
  card('dakgalbi', 'Dakgalbi', 'meat', [
    ['Marinade', 'gochugaru, ?gochujang, soy sauce, sugar, garlic, ginger, ?rice wine, ?curry powder, ?sesame oil, ?black pepper', 'for the chicken only'],
    ['Stir-fry', 'chicken, sweet potato, cabbage, rice cakes, ?onion, ?carrot'],
    ['Finish', 'perilla leaves, ?spring onion, ?cheese'],
  ], { sub: 'Spicy stir-fried chicken', country: 'Korea' }),
  card('tteokbokki', 'Tteokbokki', 'fish', [
    ['Sauce', 'anchovy stock, gochujang, gochugaru, sugar, ?soy sauce'],
    ['Simmer', 'rice cakes, ?cabbage', 'until soft and glossy'],
    ['Finish', 'spring onion, ?fish cakes, ?boiled eggs, ?sesame seeds'],
  ], { sub: 'Spicy rice cakes', country: 'Korea' }),
  card('japchae', 'Japchae', 'meat', [
    ['Marinade', 'beef, soy sauce, sugar, garlic, black pepper, ?sesame oil'],
    ['Fry in turn', 'onion, mushrooms, carrot, ?red pepper, spinach, spring onion, beef', 'each into one big bowl'],
    ['Toss', 'sweet potato noodles, soy sauce, sugar, garlic, sesame oil, black pepper, sesame seeds, ?egg strips'],
  ], { sub: 'Sweet potato noodles', country: 'Korea', note: 'Spinach can be blanched instead of fried.' }),
  card('sundubu-jjigae', 'Sundubu jjigae', 'any', [
    ['Fry', 'gochugaru, garlic, onion, ?pork, ?kimchi, ?sesame oil', 'low heat; gochugaru burns easily'],
    ['Simmer', 'anchovy stock, soft tofu, ?courgette, ?prawns and clams, ?soy sauce, ?fish sauce, ?sugar'],
    ['Finish', 'spring onion, ?egg, ?black pepper', 'crack the egg in while it bubbles'],
  ], { sub: 'Soft tofu stew', country: 'Korea' }),
  card('japanese-curry', 'Japanese curry', 'meat', [
    ['Brown', 'beef'],
    ['Soften', 'onion, garlic, ginger, ?tomato paste'],
    ['Simmer', 'stock, carrot, potato, apple, soy sauce, ?Worcestershire sauce, ?peas'],
    ['Roux', 'butter, flour, curry powder, ?garam masala, ?cayenne', 'stir in to thicken'],
  ], { sub: 'Kare raisu', country: 'Japan', note: 'The curry powder can be fried with the onions instead.' }),
  card('teriyaki-chicken', 'Teriyaki chicken', 'meat', [
    ['Fry', 'chicken, ?black pepper', 'skin side down first'],
    ['Glaze', 'soy sauce, mirin, sake, sugar', 'reduce until it coats the chicken'],
  ], { country: 'Japan', note: 'The chicken is not marinated.' }),
  card('gyudon', 'Gyudon', 'meat', [
    ['Simmer', 'onion, dashi, soy sauce, mirin, sugar, ?sake'],
    ['Add', 'beef', 'sliced very thin'],
    ['Serve', 'rice, ?spring onion, ?egg, ?pickled ginger, ?sesame seeds, ?shichimi togarashi'],
  ], { sub: 'Beef and onion rice bowl', country: 'Japan' }),
  card('oyakodon', 'Oyakodon', 'meat', [
    ['Simmer', 'onion, dashi, soy sauce, mirin, ?sugar, ?sake'],
    ['Add', 'chicken', 'until cooked through'],
    ['Pour over', 'eggs', 'barely beaten, in two goes, until just set'],
    ['Serve', 'rice, ?spring onion, ?shichimi togarashi'],
  ], { sub: 'Chicken and egg rice bowl', country: 'Japan' }),
  card('miso-ramen', 'Miso ramen', 'meat', [
    ['Fry', 'garlic, ginger, ?shallots, ?pork mince, ?sesame oil'],
    ['Season', 'miso, doubanjiang, sugar, ?sesame seeds, ?white pepper'],
    ['Simmer', 'stock, sake, ?mirin, ?soy sauce'],
    ['Serve', 'noodles, spring onion, ?sweetcorn, ?boiled eggs, ?nori, ?bean sprouts, ?chashu pork'],
  ], { country: 'Japan', note: 'Or mix the seasoning in the bowl and pour the hot stock over it.' }),
  card('nikujaga', 'Nikujaga', 'meat', [
    ['Fry', 'beef, onion, potato, carrot, ?mushrooms'],
    ['Simmer', 'dashi, sake, sugar, soy sauce, shirataki noodles, ?mirin', 'until the potatoes are soft'],
    ['Finish', 'green beans or mangetout'],
  ], { sub: 'Meat and potato stew', country: 'Japan' }),
  card('shogayaki', 'Shogayaki', 'meat', [
    ['Season', 'pork, ?ginger, ?sake, ?flour', 'sliced thin; 5 to 10 minutes'],
    ['Fry', 'pork, ?onion', 'until golden'],
    ['Glaze', 'soy sauce, mirin, sake, sugar, ginger, ?black pepper'],
    ['Serve', '?cabbage, ?shichimi togarashi', 'cabbage raw and shredded'],
  ], { sub: 'Ginger pork', country: 'Japan' }),
  card('kung-pao', 'Kung pao chicken', 'meat', [
    ['Marinade', 'chicken, cornflour, ?soy sauce, ?Shaoxing wine, ?sesame oil'],
    ['Sizzle', 'dried red chillies, Sichuan peppercorns', 'darken, do not burn'],
    ['Stir-fry', 'chicken, garlic, ginger, spring onion'],
    ['Sauce', 'black vinegar, soy sauce, dark soy sauce, sugar, ?sesame oil, ?Shaoxing wine, ?cornflour, ?stock'],
    ['Finish', 'peanuts'],
  ], { sub: 'Gong bao ji ding', country: 'China' }),
  card('red-braised-pork', 'Red-braised pork', 'meat', [
    ['Blanch', 'pork belly, ?ginger, ?spring onion', 'about 5 minutes, then rinse'],
    ['Caramelise', 'sugar', 'then brown the pork in it'],
    ['Braise', 'Shaoxing wine, soy sauce, dark soy sauce, ginger, star anise, ?spring onion, ?garlic, ?bay leaf, ?cinnamon stick', '1 to 1½ hours'],
  ], { sub: 'Hong shao rou', country: 'China', note: 'Some cooks skip the caramel and add the sugar at the end.' }),
  card('dan-dan-noodles', 'Dan dan noodles', 'meat', [
    ['Topping', 'pork mince, preserved mustard greens, Shaoxing wine, ?ginger, ?soy sauce, ?five-spice, ?hoisin sauce, ?fermented black beans', 'fry until dry'],
    ['Sauce', 'sesame paste, soy sauce, garlic, Sichuan peppercorns, chilli oil, sugar or honey, ?black vinegar, ?five-spice, ?stock', 'mix in the bowl, not cooked'],
    ['Serve', 'noodles, leafy greens, spring onion, ?peanuts'],
  ], { country: 'China', note: 'Preserved mustard greens are sold as sui mi ya cai.' }),
  card('green-curry', 'Green curry', 'meat', [
    ['Paste', 'green chillies, lemongrass, galangal, garlic, shallots, coriander root or stalks, shrimp paste, ?cumin seeds, ?coriander seeds, ?white pepper, ?turmeric root, ?lime zest', 'pound, then fry'],
    ['Simmer', 'chicken, coconut milk, Thai aubergines, fish sauce, ?palm sugar, ?lime leaves, ?bamboo shoots'],
    ['Finish', 'Thai basil, ?fresh red chillies, ?fresh coriander'],
  ], { sub: 'Gaeng keow wan', country: 'Thailand' }),
  card('massaman', 'Massaman curry', 'meat', [
    ['Toast', 'cumin seeds, coriander seeds, cloves, green cardamom, cinnamon stick, ?nutmeg', 'then grind'],
    ['Paste', 'dried red chillies, shallots, garlic, lemongrass, ?galangal, ?shrimp paste', 'blend with the spices, then fry'],
    ['Simmer', 'beef, coconut milk, potato, fish sauce, tamarind, sugar, ?cinnamon stick, ?star anise, ?bay leaf'],
    ['Finish', 'peanuts, ?fried shallots'],
  ], { country: 'Thailand', note: 'The beef needs 1½ to 2 hours; the potatoes go in near the end.' }),
  card('pad-thai', 'Pad thai', 'fish', [
    ['Sauce', 'tamarind, fish sauce, palm sugar'],
    ['Fry', 'prawns, tofu, dried shrimp, ?shallots, ?garlic, ?preserved radish'],
    ['Add', 'rice noodles, eggs', 'with the sauce'],
    ['Toss', 'bean sprouts, garlic chives, peanuts', 'off the heat'],
    ['Serve', 'lime, ?chilli flakes'],
  ], { country: 'Thailand', note: 'Soak dried noodles before frying; do not boil them.' }),
  card('tom-yum', 'Tom yum', 'fish', [
    ['Infuse', 'lemongrass, lime leaves, ?galangal, ?garlic, ?coriander root or stalks, ?prawn shells, ?stock'],
    ['Simmer', 'mushrooms, prawns, ?nam prik pao, ?tomato, ?onion, ?spring onion'],
    ['Season', 'fish sauce, lime juice, fresh red chillies, ?sugar, ?fresh coriander', 'lime juice last'],
  ], { sub: 'Hot and sour prawn soup', country: 'Thailand', note: 'Nam prik pao is roasted chilli paste.' }),
  card('laksa', 'Curry laksa', 'fish', [
    ['Paste', 'shallots, garlic, lemongrass, dried red chillies, turmeric, candlenuts, shrimp paste, ?galangal, ?dried shrimp, ?coriander powder', 'blend, then fry until the oil separates'],
    ['Broth', 'coconut milk, stock, sugar, ?fish sauce, ?lime leaves, ?tamarind'],
    ['Serve', 'rice noodles, prawns, bean sprouts, Vietnamese mint, ?tofu puffs, ?boiled eggs, ?lime'],
  ], { sub: 'Laksa lemak', country: 'Malaysia', note: 'Vietnamese mint is also sold as laksa leaf.' }),
  card('satay', 'Chicken satay', 'meat', [
    ['Marinade', 'chicken, shallots, lemongrass, turmeric, sugar, ?garlic, ?soy sauce, ?coriander powder, ?cumin powder, ?galangal', 'a few hours, then skewer and grill'],
    ['Peanut sauce', 'shallots or onion, garlic, lemongrass, dried red chillies, peanuts or peanut butter, sugar, ?galangal, ?tamarind', 'fry the paste before adding the peanuts'],
  ], { sub: 'Satay ayam', country: 'Malaysia' }),
  card('pho', 'Beef pho', 'meat', [
    ['Char', 'onion, ginger', 'until black, then peel'],
    ['Simmer', 'beef bones, star anise, cloves, cinnamon stick, ?stewing beef, ?spring onion, ?coriander seeds, ?fennel seeds, ?black cardamom', '3 to 4 hours or more'],
    ['Season', 'fish sauce, sugar', 'rock sugar if you have it'],
    ['Serve', 'rice noodles, raw steak, onion, spring onion, ?Thai basil, ?fresh coriander, ?bean sprouts, ?fresh red chillies, ?lime'],
  ], { sub: 'Pho bo', country: 'Vietnam', note: 'Slice the steak paper-thin; the boiling broth cooks it.' }),
  card('lemongrass-pork', 'Lemongrass pork', 'meat', [
    ['Marinade', 'pork, lemongrass, shallots, garlic, sugar, fish sauce, ?soy sauce, ?black pepper, ?lime juice', '30 minutes to overnight'],
    ['Serve', '?rice, ?nuoc cham', 'after grilling hot, until charred'],
  ], { sub: 'Thit heo nuong xa', country: 'Vietnam', note: 'Nuoc cham is a dip of fish sauce, lime, sugar and chilli.' }),
  card('lamb-tagine', 'Lamb tagine with prunes', 'meat', [
    ['Simmer', 'lamb, onion, ground ginger, saffron, ?cinnamon, ?ras el hanout, ?turmeric, ?cumin powder, ?nutmeg, ?garlic', '1½ to 3 hours'],
    ['Add', 'prunes, ?honey', 'near the end'],
    ['Finish', 'almonds, ?sesame seeds, ?fresh coriander', 'toast the almonds and seeds'],
  ], { country: 'Morocco' }),
  card('harira', 'Harira', 'any', [
    ['Brown', '?lamb'],
    ['Simmer', 'onion, tomato, tomato paste, chickpeas, lentils, celery, fresh coriander, ground ginger, turmeric, black pepper, ?parsley, ?cinnamon, ?cumin powder, ?smen, ?stock', '1 to 2½ hours'],
    ['Thicken', 'vermicelli or rice, ?flour', 'flour mixed with water'],
    ['Serve', '?lemon'],
  ], { sub: 'Tomato, lentil and chickpea soup', country: 'Morocco', note: 'Smen is aged salted butter.' }),
  card('doro-wat', 'Doro wat', 'meat', [
    ['Soften', 'onion, garlic, ginger, niter kibbeh', 'very slowly; this makes the sauce'],
    ['Spice', 'berbere, ?tomato, ?tomato paste, ?cardamom powder, ?black pepper, ?fenugreek powder'],
    ['Simmer', 'chicken, ?lemon, ?stock, ?honey wine or red wine', '1 to 2 hours'],
    ['Finish', 'boiled eggs', 'prick them so they take up the sauce'],
  ], { sub: 'Chicken and egg stew', country: 'Ethiopia', note: 'Niter kibbeh is spiced clarified butter; ghee will do.' }),
  card('misir-wat', 'Misir wat', 'veg', [
    ['Soften', 'onion, niter kibbeh, garlic, ?ginger', 'until the onion is golden'],
    ['Spice', 'berbere, tomato, ?tomato paste'],
    ['Simmer', 'red lentils, ?stock', '30 to 50 minutes'],
    ['Finish', '?berbere, ?niter kibbeh', 'a little more of each'],
  ], { sub: 'Spiced red lentils', country: 'Ethiopia', note: 'Berbere is a hot chilli blend with fenugreek and cardamom.' }),
  card('mole-poblano', 'Mole poblano', 'any', [
    ['Toast, then soak', 'ancho chillies, mulato chillies, pasilla chillies, ?guajillo chillies'],
    ['Toast', 'sesame seeds, cinnamon stick, cloves, black peppercorns, coriander seeds, anise seeds, ?allspice, ?thyme, ?bay leaf'],
    ['Fry', 'almonds, raisins, plantain, corn tortilla, bread, ?peanuts, ?pumpkin seeds'],
    ['Blend in', 'onion, garlic, tomato, ?tomatillo', 'char or fry these first'],
    ['Simmer', 'Mexican chocolate, ?stock, ?sugar', 'serve over chicken'],
  ], { country: 'Mexico' }),
  card('cochinita-pibil', 'Cochinita pibil', 'meat', [
    ['Marinade', 'pork, achiote paste, orange and lime juice, Mexican oregano, ?garlic, ?cumin seeds, ?allspice, ?black peppercorns, ?vinegar', '4 hours to overnight'],
    ['Wrap and bake', '?banana leaf, ?bay leaf', '2½ to 4 hours, then shred'],
    ['Serve', 'corn tortillas, pickled red onion, lime, ?fresh coriander'],
  ], { sub: 'Slow-cooked achiote pork', country: 'Mexico', note: 'Orange and lime stand in for bitter orange.' }),
  card('al-pastor', 'Tacos al pastor', 'meat', [
    ['Marinade', 'pork, guajillo chillies, achiote paste, garlic, onion, Mexican oregano, cumin powder, ?ancho chillies, ?vinegar, ?sugar, ?cinnamon, ?black pepper, ?orange and lime juice', 'a few hours to 2 days'],
    ['Grill', 'pork, pineapple', 'very hot, then slice'],
    ['Serve', 'corn tortillas, ?onion, ?fresh coriander, ?lime, ?salsa'],
  ], { country: 'Mexico', note: 'Soak the dried chillies in hot water before blending. Pineapple can go in the marinade too.' }),
  card('shawarma', 'Chicken shawarma', 'meat', [
    ['Marinade', 'chicken, garlic, lemon, cumin powder, coriander powder, cardamom powder, paprika, ?cinnamon, ?turmeric, ?black pepper, ?cayenne, ?allspice, ?yogurt', '30 minutes to overnight'],
    ['Grill or bake', 'chicken', 'until charred, then slice'],
    ['Serve', 'flatbread, tomato, ?yogurt sauce, ?lettuce, ?onion, ?cucumber'],
  ], { country: 'Middle East' }),
  card('ghormeh-sabzi', 'Ghormeh sabzi', 'meat', [
    ['Brown', 'onion, lamb or beef, turmeric, black pepper, ?garlic'],
    ['Fry the herbs', 'parsley, fresh coriander, spring onion, dried fenugreek leaves, ?leek', 'until dark'],
    ['Simmer', 'dried limes, kidney beans or black-eyed beans, ?saffron', 'about 2 hours'],
    ['Finish', 'lemon or lime juice'],
  ], { sub: 'Herb stew with dried limes', country: 'Iran', note: 'Pierce the dried limes first.' }),
  card('koshari', 'Koshari', 'veg', [
    ['Base', 'rice, lentils, chickpeas, vermicelli, ?macaroni', 'fry the vermicelli first'],
    ['Tomato sauce', 'tomato, vinegar, cumin powder, ?garlic, ?tomato paste, ?coriander powder'],
    ['Garlic vinegar', 'garlic, vinegar, ?cumin powder, ?coriander powder'],
    ['Top', 'fried onions, ?chilli flakes, ?parsley'],
  ], { sub: 'Rice, lentils and pasta', country: 'Egypt' }),
  card('jerk-chicken', 'Jerk chicken', 'meat', [
    ['Marinade', 'chicken, scotch bonnet chillies, allspice, thyme, spring onion, garlic, soy sauce, ?ginger, ?sugar or honey, ?black pepper, ?onion, ?lime juice, ?nutmeg, ?five-spice', 'blend; 3 hours to overnight'],
    ['Grill', 'chicken', 'until charred and cooked through'],
    ['Serve', 'lime'],
  ], { country: 'Jamaica', note: 'Habaneros work too. Wear gloves for either.' }),
  card('curry-goat', 'Curry goat', 'meat', [
    ['Marinate', 'goat, curry powder, allspice, ?turmeric, ?black pepper, ?ginger', '1 hour to overnight'],
    ['Fry', 'onion, garlic, ?tomato paste', 'then brown the goat'],
    ['Simmer', 'thyme, spring onion, ?coconut milk', 'about 2 hours'],
    ['Add late', 'potato, scotch bonnet chillies, ?carrot', 'keep the chilli whole'],
  ], { country: 'Jamaica', note: 'Jamaican curry powder if you can get it. Mutton works too.' }),
  card('romesco', 'Romesco', 'veg', [
    ['Soak', '?ñora peppers', 'or ancho chillies'],
    ['Roast or fry', 'tomato, garlic, ?red pepper, ?bread'],
    ['Blend', 'almonds or hazelnuts, vinegar, olive oil, ?smoked paprika, ?chilli flakes', 'toast the nuts; oil last'],
  ], { sub: 'Pepper and nut sauce', country: 'Spain', note: 'Sherry vinegar is the usual one. Serve with fish or grilled leeks.' }),
  card('paella', 'Paella valenciana', 'meat', [
    ['Brown', 'chicken, rabbit'],
    ['Fry', 'green beans, tomato, ?sweet paprika, ?garlic, ?onion'],
    ['Simmer', 'saffron, butter beans, rosemary, ?stock, ?snails'],
    ['Add', 'paella rice', 'spread it out, then do not stir'],
  ], { country: 'Spain', note: 'A little extra heat at the end crisps the base.' }),
  card('spinach-chickpeas', 'Spinach and chickpeas', 'veg', [
    ['Fry', 'garlic, cumin powder, smoked paprika, black pepper, ?bread, ?cayenne, ?almonds', 'brown the bread first'],
    ['Blend', '?vinegar', 'to a paste with the bread and garlic'],
    ['Simmer', 'chickpeas, spinach, ?tomato', 'wilt the spinach first'],
  ], { sub: 'Espinacas con garbanzos', country: 'Spain' }),
  card('pad-kra-pao', 'Pad kra pao', 'meat', [
    ['Pound', 'garlic, fresh red chillies', "bird's eye, as many as you can take"],
    ['Fry', 'pork mince', 'after the paste turns golden'],
    ['Season', 'fish sauce, sugar, ?oyster sauce, ?soy sauce, ?dark soy sauce, ?green beans, ?onion'],
    ['Finish', 'holy basil', 'off the heat, until it wilts'],
    ['Serve', 'rice, ?fried egg'],
  ], { sub: 'Holy basil stir-fry', country: 'Thailand', note: 'Thai basil will do instead of holy basil. Chicken mince works too.' }),
  card('njahi', 'Kenyan black bean stew', 'veg', [
    ['Boil', 'black beans', 'soak overnight, then until soft'],
    ['Fry', 'onion, garlic, ?ginger, ?peppers'],
    ['Spice', '?cumin powder, ?coriander powder, ?turmeric, ?cayenne', 'or cumin seeds before the onion'],
    ['Sauce', 'tomato, ?tomato paste', 'cook down to a thick paste'],
    ['Simmer', '?coconut milk, ?stock', 'with the beans, 10 to 20 minutes'],
    ['Finish', '?fresh coriander'],
  ], { sub: 'Njahi', country: 'Kenya', note: 'Njahi are lablab beans; black beans work too.' }),
]
