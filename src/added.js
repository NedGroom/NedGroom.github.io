// When each card went live on the site (UTC). For new cards, add them to cards.js
// and run `npm run date-cards`: it dates any card that is not listed here yet.
export const ADDED = {
  '2026-12-28T16:54Z': 'butter-chicken tikka-masala korma rogan-josh vindaloo madras jalfrezi dopiaza bhuna kadai-chicken chettinad laal-maas keema-matar goan-fish kerala-fish palak-paneer matar-paneer chana-masala rajma aloo-gobi baingan-bharta tadka-dal dal-fry dal-makhani chana-dal masoor-dal moong-dal dal-palak sambar gujarati-dal cholar-dal',
  '2026-12-28T18:50Z': 'char-siu mapo-tofu kimchi-jjigae rendang',
  '2026-12-28T18:54Z': 'bulgogi jeyuk-bokkeum dakgalbi tteokbokki japchae',
  '2026-12-28T19:00Z': 'sundubu-jjigae japanese-curry teriyaki-chicken gyudon oyakodon',
  '2026-12-28T19:05Z': 'miso-ramen nikujaga shogayaki kung-pao red-braised-pork',
  '2026-12-28T19:17Z': 'dan-dan-noodles green-curry massaman pad-thai tom-yum',
  '2026-12-28T19:22Z': 'laksa satay pho lemongrass-pork lamb-tagine',
  '2026-12-28T19:26Z': 'harira doro-wat misir-wat mole-poblano cochinita-pibil',
  '2026-12-28T19:32Z': 'al-pastor shawarma ghormeh-sabzi koshari jerk-chicken curry-goat romesco paella spinach-chickpeas',
  '2026-12-28T20:11Z': 'pad-kra-pao',
  '2026-12-28T20:25Z': 'njahi',
}

export const addedAt = new Map(Object.entries(ADDED).flatMap(([t, ids]) => ids.split(' ').map((id) => [id, new Date(t)])))
