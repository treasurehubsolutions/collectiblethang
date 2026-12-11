// Calculs de prix cote SERVEUR pour le paiement (le navigateur n'est jamais cru pour les prix).
// La promo doit rester identique a components/CartProvider.jsx (calcPromo).
import { FALLBACK_RATE_CAD, canadaCartRate, usCartRate, isBlockedDestination, BLOCKED_MESSAGE, FLAT_ONLY_MESSAGE, flatRateFor, isOversize, oversizeMessage } from './shipping'
import { ebayListing, ebayCartShipping } from './ebayShipping'

const PROMO_CATEGORIES = ['Hot Wheels', 'Hot Wheels Premium']

// Promo 3 achetes = 1 gratuit (Hot Wheels de moins de 10 $) : le moins cher de chaque groupe de 3
export function calcPromoServer(items) {
  const eligible = []
  items.forEach(item => {
    if (PROMO_CATEGORIES.includes(item.category) && item.price < 10) {
      for (let i = 0; i < item.qty; i++) eligible.push(item.price)
    }
  })
  eligible.sort((a, b) => a - b)
  const freeCount = Math.floor(eligible.length / 3)
  let discount = 0
  for (let i = 0; i < freeCount; i++) discount += eligible[i]
  return Math.round(discount * 100) / 100
}

// Articles absents d'eBay (ajoutes au site, ou pas encore lus) : anciennes regles du site, Canada et USA
function siteRules(items, country, state, postal) {
  if (country !== 'CA' && country !== 'US') return { error: FLAT_ONLY_MESSAGE }
  if (items.some(isOversize)) return { error: oversizeMessage(items) }
  const flat = items.filter(i => flatRateFor(i, country) != null)
  const rest = items.filter(i => flatRateFor(i, country) == null)
  let cost = flat.reduce((a, i) => a + flatRateFor(i, country) * i.qty, 0)
  if (rest.length) cost += country === 'CA' ? (canadaCartRate(rest, state, postal) ?? FALLBACK_RATE_CAD) : usCartRate(rest)
  return { cost }
}

// Livraison, utilisee par /api/shipping (affichage) et /api/checkout (paiement). Retourne { cost, label } ou { error }
// Aucune livraison gratuite sur le site : seules les annonces gratuites sur eBay le sont (ordre d'Alex, 2026-12-10)
export function shippingServer(items, country, state, postal) {
  if (isBlockedDestination(country, state, postal)) return { error: BLOCKED_MESSAGE }
  const cleanPostal = String(postal || '').replace(/\s/g, '').toUpperCase()
  if ((country === 'CA' || country === 'US') && cleanPostal.length < 5) return { error: 'Code postal requis' }
  const onEbay = items.filter(i => ebayListing(i))
  const others = items.filter(i => !ebayListing(i))
  let cost = 0
  if (onEbay.length) {
    const r = ebayCartShipping(onEbay, country, String(state || '').toUpperCase(), cleanPostal)
    if (r.error) return { error: `Not available for this destination: ${r.error.join(' / ')}. Please contact us (theshelfcartel.com/contact) or remove it. / Non livrable à cette destination : contactez-nous ou retirez l’article.` }
    cost += r.cost
  }
  if (others.length) {
    const r = siteRules(others, country, state, cleanPostal)
    if (r.error) return r
    cost += r.cost
  }
  cost = Math.round(cost * 100) / 100
  return { cost, label: cost === 0 ? 'Free Shipping' : 'Livraison standard' }
}

// Port declare a Google (flux) pour 1 article : jamais sous ce qui est facture au paiement
const FEED_DEST = ['ON', 'QC', 'BC', 'AB', 'MB', 'SK', 'NS', 'NB', 'NL', 'PE'].flatMap(p => [[p, 'H1A1A1'], [p, 'J0A1A0']])
export function feedShipping(product, country) {
  const items = [{ ...product, qty: 1 }]
  const dests = country === 'CA' ? FEED_DEST : [['NY', '10001']]
  const costs = dests.map(([s, z]) => shippingServer(items, country, s, z).cost).filter(v => v != null)
  if (costs.length) return Math.max(...costs)
  // Non calculable (devis requis) : estimation prudente
  return flatRateFor(product, country) ?? (country === 'CA' ? FALLBACK_RATE_CAD : usCartRate(items))
}
