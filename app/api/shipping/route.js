import { getProduct } from '../../../lib/products'
import { shippingServer } from '../../../lib/pricing'

// Meme calcul et memes produits (relus dans la base) que le paiement (/api/checkout)
export async function POST(req) {
  let body
  try { body = await req.json() } catch (e) { return Response.json({ rates: [], error: 'Invalid request' }, { status: 400 }) }
  const { toCountry, toState, toPostal } = body || {}
  if (!Array.isArray(body?.items) || body.items.length === 0) return Response.json({ rates: [], error: 'Empty cart' })
  if (body.items.length > 50) return Response.json({ rates: [], error: 'Cart too large' }, { status: 400 })
  const items = []
  for (const it of body.items) {
    const p = it?.id ? await getProduct(String(it.id)) : null
    if (!p) return Response.json({ rates: [], error: 'Un article de votre panier n’est plus disponible. Retirez-le et réessayez.' })
    items.push({ ...p, price: Number(p.price), qty: Math.min(Math.max(parseInt(it.qty) || 1, 1), 99) })
  }
  const r = shippingServer(items, toCountry, toState, toPostal)
  if (r.error) return Response.json({ rates: [], error: r.error })
  const days = toCountry === 'CA' ? '5-14 business days' : toCountry === 'US' ? '7-14 business days' : '10-30 business days'
  return Response.json({ rates: [{ name: r.label, amount: r.cost.toFixed(2), service: 'standard', days }] })
}
