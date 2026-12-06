import { NextResponse } from 'next/server'
import { getAdminClient } from '../../../lib/supabase'
import { isAdmin } from '../../../lib/adminAuth'

export const dynamic = 'force-dynamic'

export async function GET(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  const action = searchParams.get('action')
  const supabase = getAdminClient()

  if (action === 'list') {
    // Supabase plafonne a 1000 lignes par requete : l'admin lit le catalogue par tranches de 500
    // (500 pour que la reponse reste sous la limite de taille de Vercel). Ordre secondaire unique :
    // sans lui, des produits crees au meme instant peuvent sauter d'une tranche a l'autre.
    const from = Math.max(parseInt(searchParams.get('from')) || 0, 0)
    const { data, error } = await supabase.from('products').select('*')
      .order('created_at', { ascending: false }).order('id', { ascending: true })
      .range(from, from + 499)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json(data || [])
  }

  if (action === 'orders') {
    const stripe = (await import('stripe')).default(process.env.STRIPE_SECRET_KEY)
    const sessions = await stripe.checkout.sessions.list({ limit: 100, expand: ['data.line_items'] })
    const orders = sessions.data.map(s => ({
      id: s.id,
      date: new Date(s.created * 1000).toISOString(),
      customer: s.customer_details?.name || '—',
      email: s.customer_details?.email || '—',
      amount: (s.amount_total / 100).toFixed(2),
      currency: s.currency?.toUpperCase(),
      status: s.payment_status,
      pickup: s.metadata?.pickup === 'true',
      // Note ecrite par /api/stripe-webhook apres la baisse du stock (ok / SURVENTE / ERREUR) ; vide tant que le webhook n'est pas installe
      stockNote: s.metadata?.stock_note || '',
      // Adresse saisie au paiement (enregistree par /api/checkout dans les metadonnees Stripe)
      shipTo: (() => { const brut = s.metadata?.customer || ''; try { const c = JSON.parse(brut || '{}'); return [c.name, c.address, c.city, c.province, c.postal, c.country].filter(Boolean).join(', ') } catch (e) { return brut } })(),
      items: s.line_items?.data?.map(i => ({ name: i.description, qty: i.quantity, price: (i.amount_total / 100).toFixed(2) })) || []
    }))
    return NextResponse.json(orders)
  }

  if (action === 'traffic') {
    const days = Math.min(Math.max(parseInt(searchParams.get('days')) || 30, 1), 90)
    const since = new Date(Date.now() - days * 86400000).toISOString()
    const rows = []
    for (let from = 0; from < 50000; from += 1000) {
      const { data, error } = await supabase.from('page_views')
        .select('created_at, path, country, source, device, sid')
        .gte('created_at', since).order('created_at', { ascending: true }).range(from, from + 999)
      if (error) return NextResponse.json({ error: 'table', message: error.message })
      if (!data || data.length === 0) break
      rows.push(...data)
      if (data.length < 1000) break
    }
    const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' })
    const agg = () => ({ views: 0, sids: new Set() })
    const bump = (m, k, sid) => { const a = m[k] || (m[k] = agg()); a.views++; if (sid) a.sids.add(sid) }
    const byDay = {}, byHour = {}, byCountry = {}, bySource = {}, byPage = {}, byDevice = {}
    const allSids = new Set()
    for (const r of rows) {
      const parts = Object.fromEntries(fmt.formatToParts(new Date(r.created_at)).map(x => [x.type, x.value]))
      bump(byDay, `${parts.year}-${parts.month}-${parts.day}`, r.sid)
      bump(byHour, String(parseInt(parts.hour)), r.sid)
      bump(byCountry, r.country || '??', r.sid)
      bump(bySource, r.source || 'Direct', r.sid)
      bump(byPage, r.path, r.sid)
      bump(byDevice, r.device || '?', r.sid)
      if (r.sid) allSids.add(r.sid)
    }
    const out = m => Object.entries(m).map(([k, a]) => ({ key: k, views: a.views, visitors: a.sids.size })).sort((a, b) => b.views - a.views)
    const hours = Array.from({ length: 24 }, (_, h) => ({ key: String(h), views: byHour[h]?.views || 0 }))
    return NextResponse.json({
      days, views: rows.length, visitors: allSids.size,
      byDay: out(byDay).sort((a, b) => a.key.localeCompare(b.key)),
      byHour: hours, byCountry: out(byCountry).slice(0, 15), bySource: out(bySource).slice(0, 15),
      byPage: out(byPage).slice(0, 15), byDevice: out(byDevice),
    })
  }

  return NextResponse.json([])
}

// 🔒 Liste blanche des colonnes que le formulaire admin peut ecrire (create / update).
// Tout autre champ envoye (id, ebay_id, source, admin_price, admin_deleted, admin_oos, created_at...)
// est ignore : un appel a l'API ne peut plus modifier des colonnes internes ni en inventer.
const EDITABLE = ['title', 'description', 'price', 'currency', 'condition', 'category', 'stock', 'weight', 'release_date', 'photos', 'enabled']

// Retourne { clean } ou { error } : garde seulement les champs permis, avec un type valide.
function cleanProduct(product, isCreate) {
  if (!product || typeof product !== 'object' || Array.isArray(product)) return { error: 'Produit invalide' }
  const clean = {}
  for (const k of EDITABLE) if (product[k] !== undefined) clean[k] = product[k]
  if ('title' in clean && (typeof clean.title !== 'string' || !clean.title.trim() || clean.title.length > 300)) return { error: 'Titre invalide (1 a 300 caracteres)' }
  if ('description' in clean && clean.description !== null && (typeof clean.description !== 'string' || clean.description.length > 200000)) return { error: 'Description invalide' }
  if ('price' in clean && (typeof clean.price !== 'number' || !Number.isFinite(clean.price) || clean.price < 0 || clean.price > 100000)) return { error: 'Prix invalide' }
  if ('stock' in clean && (!Number.isInteger(clean.stock) || clean.stock < 0 || clean.stock > 100000)) return { error: 'Stock invalide' }
  if ('weight' in clean && clean.weight !== null && (!Number.isInteger(clean.weight) || clean.weight < 0 || clean.weight > 100000)) return { error: 'Poids invalide (grammes)' }
  if ('currency' in clean && (typeof clean.currency !== 'string' || !/^[A-Z]{3}$/.test(clean.currency))) return { error: 'Devise invalide' }
  for (const k of ['condition', 'category']) if (k in clean && clean[k] !== null && (typeof clean[k] !== 'string' || clean[k].length > 100)) return { error: k + ' invalide' }
  if ('release_date' in clean && clean.release_date !== null && (typeof clean.release_date !== 'string' || isNaN(Date.parse(clean.release_date)))) return { error: 'Date de sortie invalide' }
  if ('photos' in clean && (!Array.isArray(clean.photos) || clean.photos.length > 50 || !clean.photos.every(u => typeof u === 'string' && /^https?:\/\//.test(u)))) return { error: 'Photos invalides (liste d URL http(s))' }
  if ('enabled' in clean && typeof clean.enabled !== 'boolean') return { error: 'Visibilite invalide' }
  if (isCreate && (!('title' in clean) || !('price' in clean))) return { error: 'Titre et prix requis' }
  return { clean }
}

export async function POST(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  let body
  try { body = await req.json() } catch (e) { return NextResponse.json({ error: 'JSON invalide' }, { status: 400 }) }
  const { action, id, product, enabled } = body || {}
  if (action !== 'create' && (id === undefined || id === null || id === '')) return NextResponse.json({ error: 'id requis' }, { status: 400 })
  const supabase = getAdminClient()

  if (action === 'toggle') {
    if (typeof enabled !== 'boolean') return NextResponse.json({ ok: false, error: 'enabled doit etre vrai/faux' }, { status: 400 })
    // 🔒 Visible/masqué choisi dans l'admin : le sync eBay ne le change plus (admin_fields)
    const { data: cur } = await supabase.from('products').select('admin_fields').eq('id', id).single()
    const locked = new Set((cur && cur.admin_fields) || [])
    locked.add('enabled')
    const { error } = await supabase.from('products').update({ enabled, admin_fields: [...locked] }).eq('id', id)
    return NextResponse.json({ ok: !error })
  }

  if (action === 'delete') {
    // Marquer admin_deleted=true au lieu de vraiment supprimer
    const { error } = await supabase.from('products').update({ enabled: false, admin_deleted: true, stock: 0 }).eq('id', id)
    return NextResponse.json({ ok: !error })
  }

  if (action === 'create') {
    const { clean, error: invalid } = cleanProduct(product, true)
    if (invalid) return NextResponse.json({ error: invalid }, { status: 400 })
    const { data, error } = await supabase.from('products').insert({ ...clean, source: 'manual', admin_created: true }).select().single()
    if (error) return NextResponse.json({ error: error.message })
    return NextResponse.json(data)
  }

  if (action === 'update') {
    const { clean, error: invalid } = cleanProduct(product, false)
    if (invalid) return NextResponse.json({ ok: false, error: invalid }, { status: 400 })
    const updates = { ...clean }
    // Si le prix a changé, marquer admin_price pour protéger du sync eBay
    if (clean.price !== undefined) updates.admin_price = clean.price
    // 🔒 Champs modifiés dans l'admin : le sync eBay ne les écrase plus (liste admin_fields)
    const LOCKABLE = ['title', 'category', 'condition', 'weight', 'photos', 'description', 'stock', 'release_date', 'enabled']
    const { data: cur } = await supabase.from('products').select(LOCKABLE.join(',') + ', admin_fields').eq('id', id).single()
    if (cur) {
      const locked = new Set(cur.admin_fields || [])
      for (const k of LOCKABLE) {
        if (clean[k] !== undefined && JSON.stringify(clean[k]) !== JSON.stringify(cur[k])) locked.add(k)
      }
      // Précommande / stock changé à la main : on verrouille aussi la visibilité et le stock ensemble
      if (locked.has('stock') || locked.has('release_date')) { locked.add('stock'); locked.add('enabled') }
      updates.admin_fields = [...locked]
    }
    const { error } = await supabase.from('products').update(updates).eq('id', id)
    return NextResponse.json({ ok: !error, error: error?.message })
  }

  if (action === 'unlock') {
    // Redonner la main à eBay : le sync réécrit de nouveau titre/catégorie/etc.
    const { error } = await supabase.from('products').update({ admin_fields: [] }).eq('id', id)
    return NextResponse.json({ ok: !error, error: error?.message })
  }

  if (action === 'oos') {
    // Out of Stock forcé : visible pour le client mais stock=0, jamais remis en stock par le sync
    const { error } = await supabase.from('products').update({ admin_oos: true, stock: 0 }).eq('id', id)
    return NextResponse.json({ ok: !error })
  }

  if (action === 'unoos') {
    // Annuler le OOS admin — l'admin remet le stock manuellement
    const { error } = await supabase.from('products').update({ admin_oos: false }).eq('id', id)
    return NextResponse.json({ ok: !error })
  }

  if (action === 'restore') {
    const { error } = await supabase.from('products').update({ admin_deleted: false, enabled: true }).eq('id', id)
    return NextResponse.json({ ok: !error })
  }

  return NextResponse.json({ error: 'Unknown action' })
}
