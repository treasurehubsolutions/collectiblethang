export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'
export const revalidate = 0
import { createClient } from '@supabase/supabase-js'
import { cleanTitle, guessBrand, feedCondition, fallbackDescription, isPresale, cleanDescription, isKnockoff } from '../../../lib/seo'
import { usCartRate, FREE_SHIPPING_MIN_CAD } from '../../../lib/shipping'

const SITE_URL = 'https://theshelfcartel.com'
const DEFAULT_CONDITION = 'new'

let _cache = null
let _cacheTime = 0
const CACHE_DURATION = 0 // désactivé

function escapeXml(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const now = Date.now()
  if (_cache && CACHE_DURATION > 0 && now - _cacheTime < CACHE_DURATION) {
    return new Response(_cache, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )

  let all = []
  let from = 0
  while (true) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('enabled', true)
      .gt('stock', 0)
      .order('id')
      .range(from, from + 999)
    if (error || !data || data.length === 0) break
    all = [...all, ...data]
    if (data.length < 1000) break
    from += 1000
  }

  // Filtrer produits sans image ni prix, les preventes (elles ne doivent pas etre declarees "in_stock") et les copies non officielles
  const valid = all.filter(p => p.price > 0 && p.photos && p.photos.length > 0 && p.photos[0] && !isPresale(p) && !isKnockoff(p))
  console.log(`Feed: ${all.length} total enabled, ${valid.length} with photos/price`)

  const items = valid.map(p => {
    const isSmall = ['Hot Wheels', 'Hot Wheels Premium', 'Matchbox'].includes(p.category)

    // Livraison gratuite au paiement a partir du seuil : la declarer aussi a Google
    const free = Number(p.price) >= FREE_SHIPPING_MIN_CAD
    const shipCA = free ? '0.00' : isSmall ? '12.99' : '24.99'
    // Meme calcul qu'au paiement : le port declare a Google ne doit pas etre inferieur au port facture
    const shipUS = usCartRate([p]).toFixed(2) // USA : jamais gratuit (ordre d'Alex, 2026-12-04)

    const additionalImages = (p.photos || []).slice(1, 10)
      .map(url => `<g:additional_image_link>${escapeXml(url)}</g:additional_image_link>`)
      .join('\n      ')

    return `
  <item>
    <g:id>${escapeXml(p.id)}</g:id>
    <title><![CDATA[${cleanTitle(p.title)}]]></title>
    <link>${SITE_URL}/product/${escapeXml(p.id)}</link>
    <g:price>${p.price.toFixed(2)} CAD</g:price>
    <g:availability>in_stock</g:availability>
    <g:condition>${feedCondition(p)}</g:condition>
    <g:image_link>${escapeXml(p.photos[0])}</g:image_link>
    ${additionalImages}
    ${guessBrand(p.title, p.category) ? `<g:brand><![CDATA[${guessBrand(p.title, p.category)}]]></g:brand>` : ''}
    <g:product_type><![CDATA[${p.category}]]></g:product_type>
    <g:identifier_exists>no</g:identifier_exists>
    ${p.weight ? `<g:shipping_weight>${(p.weight / 1000).toFixed(3)} kg</g:shipping_weight>` : ''}
    <description><![CDATA[${String(cleanDescription(p.description) || fallbackDescription(p)).replace(/]]>/g, ']]&gt;').slice(0, 5000)}]]></description>
    <g:shipping>
      <g:country>CA</g:country>
      <g:price>${shipCA} CAD</g:price>
    </g:shipping>
    <g:shipping>
      <g:country>US</g:country>
      <g:price>${shipUS} CAD</g:price>
    </g:shipping>
  </item>`
  }).join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>The Shelf Cartel — Toys &amp; Collectibles</title>
    <link>${SITE_URL}</link>
    <description>Toys and collectibles shipped across Canada and USA. Hot Wheels, Star Wars, Marvel, McFarlane, TMNT and more.</description>
    ${items}
  </channel>
</rss>`

  _cache = xml
  _cacheTime = Date.now()

  return new Response(xml, { headers: {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'CDN-Cache-Control': 'no-store',
    'Vercel-CDN-Cache-Control': 'no-store',
    'X-Product-Count': String(valid.length),
  } })
}
