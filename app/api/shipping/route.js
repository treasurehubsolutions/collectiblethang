import { FREE_SHIPPING_MIN_CAD, FALLBACK_RATE_CAD, canadaCartRate, usCartRate, isBlockedDestination, BLOCKED_MESSAGE, FLAT_BACKFIRE_CAD, FLAT_ONLY_MESSAGE, isFlatBackfire, flatRateFor, isOversize, oversizeMessage } from '../../../lib/shipping'

let FLAT_ADD = 0 // montant fixe Backfire ajoute au tarif calcule (par requete)
function one(amount, days) {
  return Response.json({ rates: [{ name: 'Livraison standard', amount: (amount + FLAT_ADD).toFixed(2), service: 'standard', days }] })
}

export async function POST(req) {
  // Estimation publique (le montant facture est recalcule cote serveur dans /api/checkout) :
  // on refuse un corps invalide et on borne le panier au lieu de planter en erreur 500.
  let body
  try { body = await req.json() } catch (e) { return Response.json({ rates: [], error: 'Invalid request' }, { status: 400 }) }
  const { toCountry, toState, toPostal } = body || {}
  if (!Array.isArray(body?.items) || body.items.length === 0) return Response.json({ rates: [], error: 'Empty cart' })
  if (body.items.length > 200) return Response.json({ rates: [], error: 'Cart too large' }, { status: 400 })
  const items = body.items.filter(i => i && typeof i === 'object').map(i => ({
    ...i,
    price: Math.max(Number(i.price) || 0, 0),
    qty: Math.min(Math.max(parseInt(i.qty) || 1, 1), 99),
  }))
  if (items.length === 0) return Response.json({ rates: [], error: 'Empty cart' })

  // Destinations bloquees, tous produits confondus (ordre d'Alex, 2026-12-04) - avant la livraison gratuite
  if (isBlockedDestination(toCountry, toState, toPostal)) return Response.json({ rates: [], error: BLOCKED_MESSAGE })
  // Gros articles : soumission de livraison obligatoire, PARTOUT y compris au Canada (ordre d'Alex, 2026-12-06)
  if (items.some(isOversize)) return Response.json({ rates: [], error: oversizeMessage(items) })

  // Briquets Backfire : 35 $ par vehicule, Canada et USA seulement (ordre d'Alex, 2026-12-05)
  const flat = items.filter(i => flatRateFor(i) != null)
  FLAT_ADD = flat.reduce((a, i) => a + flatRateFor(i) * i.qty, 0)
  if (flat.length) {
    if (toCountry !== 'CA' && toCountry !== 'US') return Response.json({ rates: [], error: FLAT_ONLY_MESSAGE })
    const rest = items.filter(i => flatRateFor(i) == null)
    if (!rest.length) return one(0, toCountry === 'US' ? '7-14 business days' : '5-14 business days')
    items.length = 0; items.push(...rest)
  }

  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0)
  // Livraison gratuite au Canada seulement (ordre d'Alex, 2026-12-04)
  if (toCountry === 'CA' && subtotal >= FREE_SHIPPING_MIN_CAD) {
    if (FLAT_ADD > 0) return one(0, '5-14 business days')
    return Response.json({ rates: [{ name: '🎉 Free Shipping', amount: '0.00', service: 'free', days: '' }], free: true })
  }

  // Canada : table eBay "rate a 14" + 3 $ (lib/shipping.js) ; repli 24.99 si aucune ligne ne correspond
  if (toCountry === 'CA') {
    return one(canadaCartRate(items, toState, toPostal) ?? FALLBACK_RATE_CAD, '5-14 business days')
  }

  // USA : Hot Wheels 16.99 + 1 $ par voiture en plus ; autres articles : ancienne logique (lib/shipping.js)
  if (toCountry === 'US') {
    return one(usCartRate(items), '7-14 business days')
  }

  return one(FALLBACK_RATE_CAD, '5-14 business days')
}
