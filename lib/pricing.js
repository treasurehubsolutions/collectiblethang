// Calculs de prix cote SERVEUR pour le paiement (le navigateur n'est jamais cru pour les prix).
// Doit rester identique a components/CartProvider.jsx (calcPromo) et app/api/shipping/route.js.
import { FREE_SHIPPING_MIN_CAD, FALLBACK_RATE_CAD, canadaCartRate, usCartRate, isBlockedDestination, BLOCKED_MESSAGE, FLAT_BACKFIRE_CAD, FLAT_ONLY_MESSAGE, isFlatBackfire, flatRateFor, isOversize, oversizeMessage } from './shipping'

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

// Livraison : meme logique que /api/shipping. Retourne { cost, label } ou { error }
export function shippingServer(items, country, state, postal) {
  // Bloque AVANT la livraison gratuite, sinon un panier de 150 $ et plus passerait quand meme
  if (isBlockedDestination(country, state, postal)) return { error: BLOCKED_MESSAGE }
  // Gros articles : soumission de livraison obligatoire, PARTOUT y compris au Canada (ordre d'Alex, 2026-12-06)
  if (items.some(isOversize)) return { error: oversizeMessage(items) }
  // Briquets Backfire : 35 $ par vehicule (jamais gratuit), le reste du panier calcule normalement
  const flat = items.filter(i => flatRateFor(i) != null)
  if (flat.length) {
    if (country !== 'CA' && country !== 'US') return { error: FLAT_ONLY_MESSAGE }
    const flatCost = flat.reduce((a, i) => a + flatRateFor(i) * i.qty, 0)
    const rest = items.filter(i => flatRateFor(i) == null)
    if (!rest.length) return { cost: flatCost, label: 'Livraison standard' }
    const r = shippingServer(rest, country, state, postal)
    if (r.error) return r
    return { cost: Math.round((flatCost + r.cost) * 100) / 100, label: r.label }
  }
  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0)
  // Livraison gratuite au Canada seulement (ordre d'Alex, 2026-12-04)
  if (country === 'CA' && subtotal >= FREE_SHIPPING_MIN_CAD) return { cost: 0, label: 'Free Shipping' }
  const cleanPostal = String(postal || '').replace(/\s/g, '').toUpperCase()
  if (cleanPostal.length < 5) return { error: 'Code postal requis' }
  let cost
  if (country === 'CA') cost = canadaCartRate(items, state, cleanPostal) ?? FALLBACK_RATE_CAD
  else if (country === 'US') cost = usCartRate(items)
  else cost = FALLBACK_RATE_CAD
  return { cost: Math.round(Number(cost) * 100) / 100, label: 'Livraison standard' }
}
