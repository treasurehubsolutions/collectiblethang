// Livraison identique aux reglages eBay de chaque annonce (ordre d'Alex, 2026-12-10). COTE SERVEUR seulement.
// Donnees : relancer "node lire-livraison-ebay.js" puis git push quand les prix eBay changent.
// Les tableaux de tarifs (ebay-rate-tables.json) viennent de ebay.ca/ship/rt : a relire si on les modifie.
import data from './ebay-shipping-data.json'
import tables from './ebay-rate-tables.json'

const REGIONS = {
  Europe: 'AL AD AM AT AZ BY BE BA BG HR CY CZ DK EE FO FI FR GE DE GI GR GG HU IS IE IM IT JE LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SJ SE CH UA GB VA',
  Asia: 'AF BD BT CN IN JP KZ KG MV MN NP PK KR LK TJ TM UZ',
  'Southeast Asia': 'BN KH HK ID LA MO MY MM PH SG TW TH TL VN',
  'Middle East': 'BH IQ IL JO KW LB OM PS QA SA TR AE YE',
  Oceania: 'AU CK FJ PF KI NR NC NZ NU PG WS SB TO TV VU WF',
  'South America': 'AR BO BR CL CO EC FK GF GY PY PE SR UY VE',
  'Central America and Caribbean': 'AI AG AW BS BB BZ VG KY CR DM DO SV GD GP GT HT HN JM MQ MS NI PA KN LC VC TT TC',
  Africa: 'DZ AO BJ BW BF BI CM CV CF TD KM CG CD CI DJ EG GQ ER ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU YT MA MZ NA NE NG RE RW SH SN SC SL SO ZA SZ TZ TG TN UG ZM ZW',
  'North America': 'BM GL MX PM US CA',
}
export const COUNTRY_CODES = Object.values(REGIONS).join(' ').split(' ')

const regionsOf = c => Object.keys(REGIONS).filter(r => REGIONS[r].split(' ').includes(c))
const listingId = p => String(p?.ebay_id || '').split('_')[0]
export const ebayListing = p => data.items[listingId(p)] || null
const isRural = postal => /^[A-Z]0/.test(postal)

// Cout de la 1re unite et option choisie pour cette destination, ou null si eBay n'y expedie pas
function firstCost(L, country, province, postal) {
  if (country === 'CA') {
    const table = L.dt && tables.canada[L.dt]
    let best = null
    for (const [service, cost, add] of L.d) {
      let c = cost
      if (table) {
        const sec = /Expedited/i.test(service) ? ['Ex', 'St'] : ['St', 'Ex']
        const key = province + (isRural(postal) ? '_R' : '_U')
        for (const s of sec) {
          const v = table[s]?.[key] ?? table[s]?.[province]
          if (v != null) { c = v; break }
        }
      }
      if (c != null && (!best || c < best.cost)) best = { cost: c, add }
    }
    return best
  }
  const regions = regionsOf(country)
  const excluded = data.excl[L.x] || []
  if (excluded.includes(country) || regions.some(r => excluded.includes(r))) return null
  const inTable = L.it ? tables.international[L.it]?.[country] : undefined
  const wanted = [country, 'Worldwide', ...regions, ...(regions.includes('Southeast Asia') ? ['Asia'] : [])]
  let best = null
  for (const [, cost, add, to] of L.i) {
    if (cost != null && to.some(t => wanted.includes(t)) && (!best || cost < best.cost)) best = { cost, add }
  }
  if (inTable != null) return { cost: inTable, add: best?.add ?? null }
  return best
}

// Panier d'articles eBay. Retourne { cost } ou { error: [titres non livrables] }
export function ebayCartShipping(items, country, province, postal) {
  const groups = new Map()
  const refused = []
  for (const item of items) {
    const L = ebayListing(item)
    const first = !L.calc && firstCost(L, country, province, postal)
    if (!first) { refused.push(String(item.title || '').slice(0, 60)); continue }
    // Envois combines eBay : meme regle de rabais = 1 prix plein + montant fixe par article de plus ;
    // sans regle : cout additionnel de l'annonce (sinon plein prix) pour les unites d'une meme annonce
    const profile = data.profiles[country === 'CA' ? L.dp : L.ip]
    const key = profile != null ? 'p' + (country === 'CA' ? L.dp : L.ip) : 'L' + listingId(item)
    const extra = profile ?? first.add ?? first.cost
    const qty = Number(item.qty) || 1
    const g = groups.get(key) || { top: null, extras: 0 }
    g.extras += extra * qty
    if (!g.top || first.cost > g.top.cost) g.top = { cost: first.cost, extra }
    groups.set(key, g)
  }
  if (refused.length) return { error: refused }
  let total = 0
  for (const g of groups.values()) total += g.top.cost + g.extras - g.top.extra
  return { cost: Math.round(total * 100) / 100 }
}
