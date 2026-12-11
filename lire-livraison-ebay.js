// Lit (SANS RIEN MODIFIER) les reglages de livraison de toutes les annonces eBay actives
// et les ecrit dans Agent/livraison-ebay.json. Usage : node lire-livraison-ebay.js
const fs = require('fs')
const path = require('path')

fs.readFileSync(path.join(__dirname, '.env.local'), 'utf8').split(/\r?\n/).forEach(l => {
  const m = l.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/)
  if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
})
const { EBAY_TOKEN, EBAY_CERT_ID, EBAY_DEV_ID } = process.env
const EBAY_APP_ID = 'AlexAbra-Collecti-PRD-af606d196-62405c9d'
if ((!EBAY_TOKEN || !EBAY_CERT_ID) && !process.argv.includes('--compacter')) { console.error('EBAY_TOKEN ou EBAY_CERT_ID manquant dans .env.local'); process.exit(1) }

const tag = (x, t) => { const m = x.match(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>')); return m ? m[1].trim() : '' }
const block = (x, t) => (x.match(new RegExp('<' + t + '(?:\\s[^>]*)?>[\\s\\S]*?</' + t + '>', 'g')) || []).join('')

async function call(name, body) {
  const r = await fetch('https://api.ebay.com/ws/api.dll', {
    method: 'POST',
    headers: {
      'X-EBAY-API-SITEID': '2', 'X-EBAY-API-COMPATIBILITY-LEVEL': '967', 'X-EBAY-API-CALL-NAME': name,
      'X-EBAY-API-APP-NAME': EBAY_APP_ID, 'X-EBAY-API-DEV-NAME': EBAY_DEV_ID || '', 'X-EBAY-API-CERT-NAME': EBAY_CERT_ID,
      'Content-Type': 'text/xml',
    },
    body: `<?xml version="1.0" encoding="utf-8"?><${name}Request xmlns="urn:ebay:apis:eBLBaseComponents"><RequesterCredentials><eBayAuthToken>${EBAY_TOKEN}</eBayAuthToken></RequesterCredentials>${body}</${name}Request>`,
  })
  const text = await r.text()
  const ack = tag(text, 'Ack')
  if (ack !== 'Success' && ack !== 'Warning') throw new Error(`${name} : ${tag(text, 'LongMessage') || 'HTTP ' + r.status}`)
  return text
}

const KEEP = ['ShippingDetails', 'SellerProfiles', 'ShipToLocations', 'ShippingPackageDetails', 'DispatchTimeMax']

const OUT = path.join(__dirname, 'Agent', 'livraison-ebay.json')

// Liste des annonces : lue sur votre propre site (aucun appel eBay)
async function listeIds() {
  const ids = new Set()
  for (let page = 1, pages = 1; page <= pages; page++) {
    const j = await (await fetch(`https://theshelfcartel.com/api/products?page=${page}`)).json()
    pages = j.totalPages || 1
    for (const p of j.items || []) {
      const id = String(p.ebay_id || '').split('_')[0]
      if (/^\d{9,}$/.test(id) && p.stock !== 0) ids.add(id)
    }
  }
  return [...ids]
}

// Donnees compactes lues par le site (lib/ebayShipping.js)
function compacter(data) {
  const all = (x, t) => [...x.matchAll(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'g'))].map(m => m[1])
  const num = v => (v === '' ? null : Number(v))
  const profiles = {}
  for (const p of all(data.discounts || '', 'DiscountProfile')) {
    const a = tag(p, 'EachAdditionalAmount')
    if (a !== '') profiles[tag(p, 'DiscountProfileID')] = Number(a)
  }
  const items = {}, excl = [], seen = new Map()
  for (const i of data.items) {
    const s = i.ShippingDetails || ''
    if (!s) continue
    const x = JSON.stringify(all(s, 'ExcludeShipToLocation').sort())
    if (!seen.has(x)) { seen.set(x, excl.length); excl.push(JSON.parse(x)) }
    const o = { x: seen.get(x) }
    if (tag(s, 'ShippingType') !== 'Flat') o.calc = 1
    o.d = all(s, 'ShippingServiceOptions').map(v => [tag(v, 'ShippingService'), tag(v, 'FreeShipping') === 'true' ? 0 : num(tag(v, 'ShippingServiceCost')), num(tag(v, 'ShippingServiceAdditionalCost'))])
    o.i = all(s, 'InternationalShippingServiceOption').map(v => [tag(v, 'ShippingService'), num(tag(v, 'ShippingServiceCost')), num(tag(v, 'ShippingServiceAdditionalCost')), all(v, 'ShipToLocation')])
    for (const [k, t] of [['dt', 'DomesticRateTableId'], ['it', 'InternationalRateTableId'], ['dp', 'ShippingDiscountProfileID'], ['ip', 'InternationalShippingDiscountProfileID']]) {
      const v = tag(s, t)
      if (v && v !== '0') o[k] = v
    }
    items[i.id] = o
  }
  fs.writeFileSync(path.join(__dirname, 'lib', 'ebay-shipping-data.json'), JSON.stringify({ date: data.date, profiles, excl, items }))
  console.log(`lib/ebay-shipping-data.json : ${Object.keys(items).length} annonces`)
}

async function main() {
  let data = { items: [], discounts: '' }
  try { data = JSON.parse(fs.readFileSync(OUT, 'utf8')) } catch (e) {}
  if (process.argv.includes('--compacter')) return compacter(data) // refait le fichier du site sans appeler eBay
  // Plus de 20 h : on relit tout, les prix ont pu changer
  if (data.date && Date.now() - Date.parse(data.date) > 20 * 3600000) data = { items: [], discounts: '' }
  const done = new Set(data.items.map(i => i.id))
  const ids = await listeIds()
  const todo = ids.filter(id => !done.has(id))
  console.log(`${ids.length} annonces sur le site, ${todo.length} a lire`)
  const save = () => { data.date = new Date().toISOString(); fs.writeFileSync(OUT, JSON.stringify(data)) }
  let stop = '', errors = 0, n = 0
  for (const id of todo) {
    try {
      const x = await call('GetItem', `<ItemID>${id}</ItemID><DetailLevel>ReturnAll</DetailLevel>`)
      const it = x.replace(/<Description>[\s\S]*?<\/Description>/g, '')
      const o = { id, title: tag(it, 'Title') }
      for (const k of KEEP) o[k] = block(it, k)
      data.items.push(o)
    } catch (e) {
      if (/usage limit|token/i.test(e.message)) { stop = e.message; break }
      errors++
      console.log(`Annonce ${id} ignoree : ${e.message}`)
    }
    if (++n % 50 === 0) { save(); console.log(`${n}/${todo.length}`) }
  }
  if (!stop && !data.discounts) { try { data.discounts = await call('GetShippingDiscountProfiles', '') } catch (e) { data.discounts = 'ERREUR ' + e.message } }
  save()
  if (!stop) compacter(data)
  const withShip = data.items.filter(i => i.ShippingDetails).length
  if (stop) console.log(`\nARRET : ${stop}\n${data.items.length} annonces deja enregistrees. Relancez la meme commande plus tard, elle reprendra ici.`)
  else console.log(`\nTermine : ${data.items.length} annonces, ${withShip} avec reglages de livraison, ${errors} ignorees.`)
}
main().catch(e => { console.error('ECHEC :', e.message); process.exitCode = 1 })
