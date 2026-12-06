// Helpers partages (flux Google Merchant + fiche produit). Aucune donnee inventee :
// la marque n'est deduite que du titre ou de la categorie quand elle est evidente.

const PROMO = /\b(free\s+shipping|fast\s+shipping|ships?\s+(now|fast|today)|in\s+hand|on\s+hand|in\s+stock\s+now|in\s+stock|l@@k)\b[!.]*/gi

export function cleanTitle(t, max = 150) {
  // PROMO retire, puis parentheses devenues vides (ex. « (In Stock NOW!) » -> rien, pas « ( NOW!) »)
  let s = String(t || '').replace(PROMO, ' ').replace(/\(\s*[!.]*\s*\)/g, ' ').replace(/\s+/g, ' ').trim()
  s = s.replace(/[\s,\-–|:!]+$/, '').replace(/^[\s,\-–|:!]+/, '')
  if (s.length > max) {
    const cut = s.slice(0, max)
    const i = cut.lastIndexOf(' ')
    s = (i > 60 ? cut.slice(0, i) : cut).replace(/[\s,\-–|:]+$/, '')
  }
  return s
}

const BRANDS = [
  [/hot\s*wheels/i, 'Hot Wheels'], [/matchbox/i, 'Matchbox'], [/mcfarlane/i, 'McFarlane Toys'],
  [/funko/i, 'Funko'], [/\blego\b/i, 'LEGO'], [/hallmark/i, 'Hallmark'], [/\bneca\b/i, 'NECA'],
  [/jakks/i, 'Jakks Pacific'], [/hasbro/i, 'Hasbro'], [/\bmattel\b/i, 'Mattel'], [/schleich/i, 'Schleich'],
  [/bburago|burago/i, 'Bburago'], [/bandai/i, 'Bandai'], [/mezco/i, 'Mezco'], [/aquarius/i, 'Aquarius'],
  [/pok[eé]mon/i, 'Pokémon'], [/fisher[\s-]*price/i, 'Fisher-Price'], [/kenner/i, 'Kenner'],
]
const CAT_BRAND = {
  'Hot Wheels': 'Hot Wheels', 'Hot Wheels Premium': 'Hot Wheels', 'Matchbox': 'Matchbox', 'LEGO': 'LEGO',
  'Funko Pop': 'Funko', 'McFarlane Figures': 'McFarlane Toys', 'Hallmark Ornaments': 'Hallmark', 'Pokémon': 'Pokémon',
}

export function guessBrand(title, category) {
  const t = String(title || '')
  for (const [re, name] of BRANDS) if (re.test(t)) return name
  return CAT_BRAND[category] || ''
}

// Mots du titre qui l'emportent sur un champ "condition" a "New"
const USED_TITLE = /\b(used|pre-?owned|loose|untested|opened|for\s+parts)\b/i

// Annonce en prevente d'apres son titre (aucune date de sortie fiable en base)
export function isPresale(p) {
  return /\b(pre-?\s?sale|pre-?\s?order|coming\s+soon)\b/i.test(String(p.title || ''))
}

// Valeurs parasites laissees par un ancien import : numero de categorie ou date a la place de l'etat
export function isBadCondition(c) {
  return /^\s*\d+\s*$|\b\d{2}:\d{2}:\d{2}\b/.test(String(c || ''))
}

const code = (n, base) => { const v = parseInt(n, base); return v > 0 && v < 0x110000 ? String.fromCodePoint(v) : ' ' }
const ENTITIES = { nbsp: ' ', middot: '·', apos: "'", quot: '"', lt: '<', gt: '>', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', bull: '•', hellip: '…', times: '×', amp: '&' }

// Nettoie une description importee d'eBay avant affichage (la base n'est pas modifiee) :
// message promotionnel de la boutique eBay, code CSS residuel, avis propre a eBay, entites HTML
export function cleanDescription(d) {
  return String(d || '')
    // 2 variantes du preambule de la boutique eBay : « ? Welcome ... just for you! ? » et « 🎉 WELCOME ... save on your next collectible! 🎁 »
    .replace(/(\?\s*|🎉\s*)?Welcome to The Shelf Cartel![\s\S]{0,600}?(just for you!|save on your next collectible!)(\s*(\?|🎁))?/gi, ' ')
    .replace(/\*\{box-sizing[\s\S]*\}/i, ' ')
    .replace(/(Shipping Information:\s*)?UPDATE \(as of [^)]*\):[\s\S]{0,700}?prevails over the rest of the item description\.(\s*Thank you\.)?/gi, ' ')
    // Autres blocs propres a eBay : avis de douane aux acheteurs americains et argumentaire de la boutique eBay
    .replace(/Important Notice for US Buyers:[\s\S]{0,700}?Thank you for your understanding\./gi, ' ')
    .replace(/UNDER EBAY RULES[\s\S]{0,400}?NO REFUND[\s\S]{0,200}?REACH(ES)? THE BORDER/gi, ' ')
    .replace(/Why Buy From Us[\s\S]{0,60}?(&#9733;|★)[\s\S]*$/i, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => code(n, 16))
    .replace(/&#(\d+);/g, (m, n) => code(n, 10))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .replace(/^[\s?]+/, '')
    .trim()
}

// Copie non officielle declaree dans le titre ("K.O.", "knock off", "bootleg") : jamais envoyee a Google Merchant
export function isKnockoff(p) {
  const t = String(p.title || '')
  return /\bK\.O\.|\bKO\b/.test(t) || /knock[\s-]?off|bootleg/i.test(t)
}

export function feedCondition(p) {
  const raw = String(p.condition || '')
  const c = isBadCondition(raw) ? '' : raw
  const t = String(p.title || '')
  if (!c.trim() && p.category === 'VHS Tapes') return 'used'
  // « Like New » est un etat USAGE chez eBay (et pour Google Merchant) : a tester avant /new/
  if (/used|pre-owned|preowned|loose|good|fair|vintage|open\s*box|opened|no\s*box|for\s+parts|like\s*new/i.test(c)) return 'used'
  if (USED_TITLE.test(t)) return 'used'
  if (/new|sealed|mint|nib|nrfb|nrfp|brand/i.test(c)) return 'new'
  if (/\b(used|pre-owned|loose|vintage|lot\s+of|opened)\b/i.test(t)) return 'used'
  return 'new'
}

export function fallbackDescription(p) {
  const used = feedCondition(p) === 'used'
  const cond = used ? 'Used / pre-owned' : 'New'
  const raw = isBadCondition(p.condition) ? '' : String(p.condition || '')
  const shown = used && /^\s*(brand\s+)?new\b/i.test(raw) ? cond : raw || cond
  const brand = guessBrand(p.title, p.category)
  return `${cleanTitle(p.title, 200)}. ${brand ? `Brand: ${brand}. ` : ''}Condition: ${shown}. Category: ${p.category || 'Toys & Collectibles'}. Ships from Quebec, Canada to Canada and the USA. 30-day return policy. Sold by The Shelf Cartel.`
}
