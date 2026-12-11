// Livraison Canada du site = table eBay "rate a 14 QC rural 25" (id 5304574011, lue dans Seller Hub le 2026-11-18)
// + 3 $ (le site n'a pas les rabais de transporteur d'eBay). Meme table pour tous les formats
// (c'est aussi la table des politiques eBay G1/G2/G4/G5). Zone = [urbain, rural] au prix eBay.
// Rural = 2e caractere du code postal = 0.

export const FREE_SHIPPING_MIN_CAD = 500 // 500 $ CA, Canada seulement (ordre d'Alex, 2026-12-10) : annonce sur /livraison, /faq, i18n
export const SITE_MARKUP_CAD = 0 // etait 3 : baisse de 3 $ sur le tarif general (ordre d'Alex, 2026-12-04)
export const FALLBACK_RATE_CAD = 24.99 // aucun tarif de table applicable

export const EBAY_TABLE = {
  QC: [14.00, 18.00], ON: [14.00, 16.99],
  AB: [17.00, 18.99], MB: [17.00, 18.99], SK: [17.00, 20.00],
  BC: [18.00, 22.00],
  NB: [16.50, 16.50], NS: [17.99, 17.99], PE: [17.99, 17.99], NL: [17.99, 17.99],
  YT: [25.00, 25.00], NT: [25.00, 25.00], NU: [25.00, 25.00],
}

export function isRuralPostal(postal) {
  const p = String(postal || '').replace(/\s/g, '').toUpperCase()
  return p.length >= 2 && p[1] === '0'
}

// Prix du site (prix eBay + 3 $) ou null si la province n'est pas dans la table
export function canadaRate(province, postal) {
  const z = EBAY_TABLE[String(province || '').toUpperCase()]
  if (!z) return null
  const ebay = z[isRuralPostal(postal) ? 1 : 0]
  return Math.round((ebay + SITE_MARKUP_CAD) * 100) / 100
}

// ---------- Hot Wheels (mainline, Silver Series, Premium) ----------
// Prix du site pour 1 voiture = prix eBay + 3 $ (lu dans Seller Hub le 2026-11-18) :
// mainline = table "Hot Wheels Par Province" ; premium = table "Hot Wheels (RURAL A 13.95 partout) URBAN a 9.95".
// [urbain, rural]
// 2026-12-04 (ordre d'Alex) : mainline -1,50 $ et premium -2 $ a chaque palier (Canada seulement)
// puis (ordre d'Alex) : une premium ne coute jamais moins cher a livrer qu'une mainline (premium = max(premium, mainline))
export const HW_MAINLINE = {
  QC: [10.39, 10.79], ON: [10.39, 11.49],
  AB: [11.25, 11.49], MB: [11.25, 11.49], SK: [11.25, 13.99],
  BC: [11.29, 15.49],
  NB: [11.25, 11.25], NS: [11.35, 12.49], PE: [12.25, 12.25], NL: [12.29, 12.29],
  YT: [14.49, 14.49], NT: [14.49, 14.49], NU: [14.49, 14.49],
}
export const HW_PREMIUM = {
  QC: [10.39, 10.79], ON: [10.39, 11.49],
  AB: [11.25, 12.99], MB: [11.25, 12.99], SK: [11.25, 13.99],
  BC: [11.29, 15.49],
  NB: [11.25, 11.25], NS: [11.35, 12.49], PE: [12.25, 12.25], NL: [12.29, 12.29],
  YT: [14.99, 14.99], NT: [14.99, 14.99], NU: [14.99, 14.99],
}
// Supplement par voiture en plus selon le type (ordre d'Alex, 2026-11-18)
// Canada (ordre d'Alex, 2026-12-04) : +1.00 $ par voiture en plus, pour tous les types
export const EXTRA_MAINLINE_CAD = 1.00   // Hot Wheels mainline / Silver Series / Matchbox normale
export const EXTRA_PREMIUM_CAD = 1.00    // Premium, Matchbox Collectors, M2, Johnny Lightning
export const EXTRA_CARS_CAD = 1.00       // Disney Pixar Cars 1:55
// USA : supplements inchanges (ordre d'Alex, 2026-12-04 : baisse au Canada seulement)
export const EXTRA_MAINLINE_US = 1.99
export const EXTRA_PREMIUM_US = 2.99
export const EXTRA_CARS_US = 2.99
export const HW_US_START_USD_LABEL = 16.99  // USA : depart a 16.99, +1 par voiture en plus
export const US_GENERAL_MAX = 29.99         // plafond USA (ancien tarif non-petit)

// M2 Machines, Johnny Lightning, Disney Pixar Cars 1:55 = tarif PREMIUM, VOITURE SEULE seulement
// (ordre d'Alex, 2026-11-18) : exclus si pack / bundle / anniversary (et lot, set, caravane/transporteur Cars) ou > 499 g.
export function isOtherDiecastSingle(item) {
  const title = String(item.title || '')
  const w = Number(item.weight)
  const brand = /\bm2\b|m2\s*machines|johnny\s*lightning|(disney|pixar)[^,]*\bcars\b|\bcars\b[^,]*(disney|pixar)/i.test(title)
  const excluded = /\b(pack|packs|bundle|anniversary|lot|set|playset|carry\s*case|hauler|caravan|trailer)\b/i.test(title)
  return brand && !excluded && !(Number.isFinite(w) && w > 499)
}

export function isHotWheels(item) {
  const title = String(item.title || '')
  const cat = String(item.category || '')
  const w = Number(item.weight)
  // Matchbox = meme tarif que Hot Wheels (ordre d'Alex, 2026-11-18)
  const isHW = cat === 'Hot Wheels' || cat === 'Hot Wheels Premium' || cat === 'Matchbox' || /hot\s*wheels|silver\s*series|matchbox/i.test(title)
  if (isOtherDiecastSingle(item)) return true
  return isHW && !/\blot\b/i.test(title) && !(Number.isFinite(w) && w > 499)
}
export function isPremium(item) {
  if (isOtherDiecastSingle(item)) return true
  const t = String(item.title || '')
  // Matchbox + "collector" dans le titre = tarif Premium
  if (/matchbox/i.test(t + ' ' + String(item.category || '')) && /collector/i.test(t)) return true
  return String(item.category || '') === 'Hot Wheels Premium' ||
    /premium|car culture|boulevard|pop culture|team transport|real riders/i.test(String(item.title || ''))
}


export function isDisneyCars(item) {
  return /(disney|pixar)[^,]*\bcars\b|\bcars\b[^,]*(disney|pixar)/i.test(String(item.title || ''))
}
export function carStepCad(item, us = false) {
  if (isDisneyCars(item)) return us ? EXTRA_CARS_US : EXTRA_CARS_CAD
  if (isPremium(item)) return us ? EXTRA_PREMIUM_US : EXTRA_PREMIUM_CAD
  return us ? EXTRA_MAINLINE_US : EXTRA_MAINLINE_CAD
}
// Somme des supplements : chaque voiture ajoute le sien ; si skipLargest, la plus chere est couverte par le prix de base
export function carsExtra(cars, skipLargest, us = false) {
  const steps = []
  for (const c of cars) for (let k = 0; k < (Number(c.qty) || 1); k++) steps.push(carStepCad(c, us))
  steps.sort((a, b) => b - a)
  if (skipLargest) steps.shift()
  return steps.reduce((a, b) => a + b, 0)
}

// Prix de base d'1 voiture pour la province/zone (premium si au moins une premium au panier)
export function hwBaseRate(province, postal, hasPremium, hasMainline = !hasPremium) {
  const prov = String(province || '').toUpperCase()
  const idx = isRuralPostal(postal) ? 1 : 0
  const m = HW_MAINLINE[prov], p = HW_PREMIUM[prov]
  if (!m || !p) return null
  if (hasPremium && hasMainline) return Math.max(m[idx], p[idx])
  return hasPremium ? p[idx] : m[idx]
}

// ---------- VHS ----------
// Prix du site pour 1 cassette = table eBay "VHS par province 450 g" (id 5298573011) + 3 $.
const VHS_BASE = {
  QC: 11.99, ON: 11.99,
  NB: 14.99, PE: 14.99, NS: 14.99, NL: 14.99,
  AB: 16.99, MB: 16.99, SK: 16.99, BC: 16.99,
  YT: 18.99, NT: 18.99, NU: 18.99,
}
// Ajout par cassette en plus (ordre d'Alex 2026-11-18) : 2e a 4e = +1.50 ; 5e a 8e = +2.00 ; 9e a 12e = +2.75 ; 13e et plus = +3.25
export function vhsStepCad(k) { return k <= 4 ? 1.5 : k <= 8 ? 2.0 : k <= 12 ? 2.75 : 3.25 }
export function isVhs(item) {
  const title = String(item.title || '')
  const w = Number(item.weight)
  return (String(item.category || '') === 'VHS Tapes' || /\bvhs\b/i.test(title)) &&
    !/\blot\b/i.test(title) && !(Number.isFinite(w) && w > 500)
}
// Supplement VHS pour n cassettes a partir de la 2e (VHS seulement) ou pour toutes (panier mixte)
function vhsExtra(n, fromSecond) {
  let t = 0
  for (let k = fromSecond ? 2 : 1; k <= n; k++) t += vhsStepCad(k)
  return t
}

// ---------- Figurines (GI Joe, LEGO, Transformers, WWE, TMNT, McFarlane ; PAS Jurassic Park) ----------
// Table d'Alex (2026-11-18), bati sur Canada Post (Regular Parcel, depart G8V 2A6, rabais entreprise ~12,5 %).
// Colis mesures : 1 figurine 0,3 kg 20x10x8 cm ; 5 figurines 1,5 kg 25x21x20 cm. Les valeurs de 2 a 4 sont interpolees.
// Chaque tableau = prix pour 1, 2, 3, 4, 5 figurines et plus (5+ plafonne). Panier 100 % figurines seulement.
const FIG_QC_ON_URBAN = [21.99, 25.99, 32.99, 39.99, 59.99]
const FIG_QC_ON_RURAL = [24.99, 30.99, 38.99, 46.99, 69.99]
const FIG_WEST_URBAN  = [25.99, 31.99, 39.99, 47.99, 68.99]   // BC, AB, MB, SK urbain
const FIG_WEST_RURAL  = [28.99, 35.99, 43.99, 52.99, 74.99]   // BC, AB, MB, SK rural (Prairies rural = BC rural)
const FIG_NB          = [23.99, 29.99, 37.99, 45.99, 67.99]
const FIG_ATL_URBAN   = [25.99, 31.99, 39.99, 48.99, 71.99]   // NS, PE, NL urbain
const FIG_ATL_RURAL   = [27.99, 34.99, 43.99, 52.99, 77.99]   // NS, PE, NL rural
const FIG_NORTH       = [31.99, 42.99, 54.99, 66.99, 99.99]   // YT, NT, NU
export const FIGURINE_TABLE = {
  QC: [FIG_QC_ON_URBAN, FIG_QC_ON_RURAL], ON: [FIG_QC_ON_URBAN, FIG_QC_ON_RURAL],
  BC: [FIG_WEST_URBAN, FIG_WEST_RURAL], AB: [FIG_WEST_URBAN, FIG_WEST_RURAL],
  MB: [FIG_WEST_URBAN, FIG_WEST_RURAL], SK: [FIG_WEST_URBAN, FIG_WEST_RURAL],
  NB: [FIG_NB, FIG_NB],
  NS: [FIG_ATL_URBAN, FIG_ATL_RURAL], PE: [FIG_ATL_URBAN, FIG_ATL_RURAL], NL: [FIG_ATL_URBAN, FIG_ATL_RURAL],
  YT: [FIG_NORTH, FIG_NORTH], NT: [FIG_NORTH, FIG_NORTH], NU: [FIG_NORTH, FIG_NORTH],
}
const FIGURINE_CATEGORIES = ['GI Joe', 'Transformers', 'WWE & Wrestling', 'TMNT', 'McFarlane Figures', 'LEGO']
export function isFigurine(item) {
  const w = Number(item.weight)
  if (Number.isFinite(w) && w > 600) return false   // trop lourd pour un colis "figurine" (ex. gros set LEGO) -> tarif general
  if (/\blot\b|bundle/i.test(String(item.title || ''))) return false
  if (/jurassic/i.test(String(item.title || '') + ' ' + String(item.category || ''))) return false
  return FIGURINE_CATEGORIES.includes(String(item.category || ''))
}
export function figurineRate(items, province, postal) {
  const z = FIGURINE_TABLE[String(province || '').toUpperCase()]
  if (!z) return null
  const n = items.reduce((a, i) => a + (Number(i.qty) || 1), 0)
  if (n < 1) return null
  // Au-dela de 5 figurines : + CA_EXTRA_ITEM par figurine (avant : plafonne au prix de 5) - correctif 2026-12-06
  return Math.round((z[isRuralPostal(postal) ? 1 : 0][Math.min(n, 5) - 1] + Math.max(n - 5, 0) * CA_EXTRA_ITEM) * 100) / 100
}
export const CA_EXTRA_ITEM = 5.00 // Canada : par article en plus (temporaire, avant le calcul au poids)

// Panier Canada. Retourne le montant ou null (-> repli 24.99).
// - Figurines seulement (voir FIGURINE_TABLE) : table figurines, plafonnee a 5 et plus.
// - Hot Wheels seulement : base + 1 $ par voiture en plus, SANS plafond (ordre d'Alex : 30 voitures = lourd).
// - VHS seulement : base VHS de la province + paliers par cassette en plus.
// - Autres articles seulement : tarif general (table "rate a 14" + 3 $).
// - Mixte : tarif general + 1 $ par voiture Hot Wheels + paliers VHS.
export function canadaCartRate(items, province, postal) {
  // Canada - Mattel Brick Shop (ordre d'Alex, 2026-12-04) : taux le plus eleve de la province
  // dans la table generale (max urbain/rural), par unite ; le reste du panier est ajoute.
  const bricks = items.filter(isBrickShop)
  if (bricks.length > 0) {
    const z = EBAY_TABLE[String(province || '').toUpperCase()]
    if (!z) return null
    const n = bricks.reduce((a, i) => a + (Number(i.qty) || 1), 0)
    const rest = items.filter(i => !isBrickShop(i))
    const restCost = rest.length ? (canadaCartRate(rest, province, postal) ?? FALLBACK_RATE_CAD) : 0
    // + 5 $ par Brick Shop au Canada (ordre d'Alex, 2026-12-04)
    return Math.round(((Math.max(z[0], z[1]) + 5) * n + restCost) * 100) / 100
  }
  if (items.length > 0 && items.every(i => !isHotWheels(i) && isFigurine(i))) {
    const f = figurineRate(items, province, postal)
    if (f != null) return f
  }
  const hw =items.filter(isHotWheels)
  const vhs = items.filter(i => !isHotWheels(i) && isVhs(i))
  const others = items.filter(i => !isHotWheels(i) && !isVhs(i))
  const qty = list => list.reduce((a, i) => a + (Number(i.qty) || 1), 0)
  const nHW = qty(hw), nVHS = qty(vhs)
  const general = canadaRate(province, postal)
  const round = x => Math.round(x * 100) / 100
  if (others.length === 0 && nVHS === 0) {
    const base = hwBaseRate(province, postal, hw.some(isPremium), hw.some(i => !isPremium(i)))
    if (base == null) return null
    return round(base + carsExtra(hw, true))
  }
  if (others.length === 0 && nHW === 0) {
    const base = VHS_BASE[String(province || '').toUpperCase()]
    if (base == null) return null
    return round(base + vhsExtra(nVHS, true))
  }
  if (general == null) return null
  // CORRECTIF D'URGENCE (ordre d'Alex, 2026-12-06) : + CA_EXTRA_ITEM par article general en plus (avant : 1 seul prix peu importe le nombre)
  const nOthers = qty(others)
  return round(general + Math.max(nOthers - 1, 0) * CA_EXTRA_ITEM + carsExtra(hw, false) + vhsExtra(nVHS, false))
}

// DESTINATIONS BLOQUEES (ordre d'Alex, 2026-12-04) : territoires et iles des USA, Hawai, Alaska, adresses militaires.
// Verifie le pays, le code d'Etat ET les 3 premiers chiffres du ZIP (au cas ou l'Etat est mal saisi).
export const BLOCKED_MESSAGE = "Sorry, we don't ship to this location (Puerto Rico, US territories, Hawaii, Alaska and military addresses)."
const BLOCKED_COUNTRIES = ['PR', 'VI', 'GU', 'AS', 'MP', 'UM', 'FM', 'MH', 'PW']
const BLOCKED_US_STATES = ['PR', 'VI', 'GU', 'AS', 'MP', 'UM', 'FM', 'MH', 'PW', 'HI', 'AK', 'AA', 'AE', 'AP']
function blockedZip(zip3) {
  const z = Number(zip3)
  if (!Number.isFinite(z)) return false
  return (z >= 6 && z <= 9) ||        // Porto Rico (006, 007, 009) et Iles Vierges (008)
    (z >= 90 && z <= 98) ||           // militaire AE
    z === 340 ||                      // militaire AA
    (z >= 962 && z <= 966) ||         // militaire AP
    z === 967 || z === 968 ||         // Hawai (et Samoa americaines 96799)
    z === 969 ||                      // Guam, Mariannes du Nord, Micronesie, Marshall, Palaos
    (z >= 995 && z <= 999)            // Alaska
}
export function isBlockedDestination(country, state, postal) {
  const c = String(country || '').toUpperCase().trim()
  if (BLOCKED_COUNTRIES.includes(c)) return true
  if (c !== 'US') return false
  if (BLOCKED_US_STATES.includes(String(state || '').toUpperCase().trim())) return true
  const digits = String(postal || '').replace(/\D/g, '')
  return digits.length >= 5 && blockedZip(digits.slice(0, 3))
}

// Briquets Fast & Furious Backfire (ordre d'Alex, 2026-12-05) : 35 $ CA par vehicule, Canada et USA seulement.
// Les memes destinations bloquees (iles, territoires, Hawaii, Alaska, militaires) s'appliquent avant.
export const FLAT_BACKFIRE_CAD = 35
export const FLAT_ONLY_MESSAGE = 'Sorry, this item ships to Canada and the USA only.'
export function isFlatBackfire(item) {
  return String(item?.ebay_id || '').startsWith('FFBACKFIRE_') || /backfire torch lighter/i.test(String(item?.title || ''))
}

// Gros dinosaures de 24 po et plus (et tous les Jurassic "Colossal") : 99.99 $ CA par unite (ordre d'Alex, 2026-12-06).
// Achetables directement (pas de soumission), jamais en livraison gratuite, Canada et USA seulement.
export const FLAT_BIG_DINO_CAD = 99.99
// Maisto 1:10 (F1 RC) : au moins 60 $ par unite, jamais gratuit (ordre d'Alex, 2026-12-10) ; USA plus cher
export const FLAT_MAISTO_CAD = 60
export const FLAT_MAISTO_US = 80
export function isMaisto110(item) {
  const t = String(item?.title || '')
  return /maisto/i.test(t) && /\b1\s*[:\/]\s*10(?!\d)/.test(t)
}
// USA, par unite, en $ CA (ordre d'Alex, 2026-12-10 : au moins 100 $ pour 20 po et plus)
export const FLAT_BIG_DINO_US = 109.99
export const FLAT_DINO_US = 39.99
export function isBigDino(item) {
  const t = String(item?.title || '')
  if (!/dinosaurs?|jurassic|t-?rex|raptor|saurus|colossal|\bdino\b/i.test(t)) return false
  return /colossal/i.test(t) || bigSizeInTitle(t, 20) // dinosaures : 20 po et plus (ordre d'Alex, 2026-12-10)
}
// Autres jouets dinosaures Jurassic, CANADA seulement, par unite, jamais en livraison gratuite (ordre d'Alex, 2026-12-10) :
// grande figurine seule (75 $ et plus, ex. Quetzalcoatlus) = 39.99 $ ; les autres (ex. Distortus 16 po, ensembles, lots) = 22.99 $
export const FLAT_MID_DINO_CAD = 39.99
export const FLAT_DINO_CAD = 22.99
export function dinoRateCA(item) {
  const t = String(item?.title || '')
  if (String(item?.category || '') !== 'Jurassic Park / World' && !/jurassic|dinosaur/i.test(t)) return null
  if (/hot\s*wheels|jeep|ornament|\bvhs\b|\bdvd\b|lego|funko/i.test(t) || String(item?.category || '') === 'VHS Tapes') return null
  const single = !/\b(set|lot|pack|truck|trilogy)\b/i.test(t)
  return single && Number(item?.price) >= 75 ? FLAT_MID_DINO_CAD : FLAT_DINO_CAD
}
// Tarif fixe par unite (Backfire, gros dinosaures ; au Canada tous les jouets dinosaures) ou null
export function flatRateFor(item, country) {
  if (isFlatBackfire(item)) return FLAT_BACKFIRE_CAD
  if (isMaisto110(item)) return country === 'US' ? FLAT_MAISTO_US : FLAT_MAISTO_CAD
  if (isBigDino(item)) return country === 'US' ? FLAT_BIG_DINO_US : FLAT_BIG_DINO_CAD
  if (country === 'CA') return dinoRateCA(item)
  if (country === 'US') {
    // Grande figurine sans taille dans le titre = traitee comme 20 po et plus, pour ne pas sous-facturer
    const r = dinoRateCA(item)
    return r == null ? null : r === FLAT_MID_DINO_CAD ? FLAT_BIG_DINO_US : FLAT_DINO_US
  }
  return null
}

// USA - Mattel Brick Shop (ordre d'Alex, 2026-12-04) : tout titre contenant "Brick Shop" = 29.99 $ par unite.
// Le reste du panier est calcule normalement et ajoute. (Avant : classe a tort comme petite auto Hot Wheels = 16.99 $.)
export const BRICK_SHOP_US = 29.99
export function isBrickShop(item) {
  return /brick\s*shop/i.test(String(item.title || ''))
}

// Panier USA : Hot Wheels seulement = 16.99 + 1 $ par voiture en plus (plafond 29.99) ; sinon ancienne logique
export function usCartRate(items) {
  const bricks = items.filter(isBrickShop)
  if (bricks.length > 0) {
    const n = bricks.reduce((a, i) => a + (Number(i.qty) || 1), 0)
    const rest = items.filter(i => !isBrickShop(i))
    const restCost = rest.length ? usCartRate(rest) : 0
    return Math.round((BRICK_SHOP_US * n + restCost) * 100) / 100
  }
  const hw = items.filter(isHotWheels)
  if (hw.length === items.length) {
    const n = hw.reduce((a, i) => a + (Number(i.qty) || 1), 0)
    return Math.round((HW_US_START_USD_LABEL + carsExtra(hw, true, true)) * 100) / 100 // pas de plafond
  }
  const small = items.every(i => /matchbox/i.test(String(i.title || '')) || isHotWheels(i))
  // CORRECTIF D'URGENCE (ordre d'Alex, 2026-12-06) : plus de plafond a 29.99 $.
  // 1er article (non Hot Wheels) = 29.99 $, chaque article de plus = + US_EXTRA_ITEM, + supplement par voiture HW.
  // Temporaire : sera remplace par le calcul au poids.
  // VHS en plus = paliers VHS (1,50 a 3,25 $) ; autres articles en plus = US_EXTRA_ITEM
  const units = []
  for (const i of items) if (!isHotWheels(i)) for (let k = 0; k < (Number(i.qty) || 1); k++) units.push(isVhs(i))
  units.sort((a, b) => a - b) // un article non-VHS (plus cher) passe en 1er = couvert par le prix de base
  let extraOthers = 0, kv = 1
  units.slice(1).forEach(v => { extraOthers += v ? vhsStepCad(++kv) : US_EXTRA_ITEM })
  return Math.round(((small ? 15.99 : 29.99) + extraOthers + carsExtra(hw, false, true)) * 100) / 100
}
export const US_EXTRA_ITEM = 10.00 // USA : par article non Hot Wheels en plus (temporaire)

// 20 cassettes VHS ou plus (ordre d'Alex, 2026-11-18) : pas de tarif automatique, "contactez-nous"
export const VHS_CONTACT_MIN = 20
export function needsContact(items) {
  return items.filter(isVhs).reduce((a, i) => a + (Number(i.qty) || 1), 0) >= VHS_CONTACT_MIN
}

// ---------- GROS ARTICLES : SOUMISSION DE LIVRAISON OBLIGATOIRE, PARTOUT (ordre d'Alex, 2026-12-06) ----------
// Reconnus par mots-cles dans le titre (PAS par le prix : des articles de 150 $+ s'expedient facilement)
// ou par la liste manuelle OVERSIZE_IDS (numero eBay / id du produit). Hors Canada : paiement bloque.
export const OVERSIZE_IDS = [
  // ajouter ici les numeros eBay des gros articles que les mots-cles ratent, ex. '146123456789',
]
const OVERSIZE_RE = /\b(vacuums?|aspirateurs?|balayeuses?|espresso|arcade\s*1\s*up|arcade1up|home\s*arcade|life[\s-]*size|full[\s-]*scale|dollhouse|sauna|cold\s*plunge|ice\s*bath|hot\s*tub|spa\s*heater|tower\s*fan|bladeless\s*fan|humidifier|toaster|steam\s*mop|colossal|rocking\s*horses?|ride[\s-]*on)\b/i
function bigSizeInTitle(title, min = 24) {
  // 24 pouces et plus (24", 24 in, 24 inch, 28”) ou 3 pieds et plus (5FT)
  const t = String(title || '')
  for (const m of t.matchAll(/(?<![\d.,])(\d{2,3})\s*(?:"|”|''|in\b(?!\s*(?:stock|hand|box|the|a|an)\b)|inch|inches|-inch)/gi)) if (Number(m[1]) >= min) return true
  for (const m of t.matchAll(/(?<![\d.,])(\d{1,2})\s*(?:ft|feet|foot)\b/gi)) if (Number(m[1]) >= 3) return true
  return false
}
export function isOversize(item) {
  const id = String(item.ebay_id || item.id || '')
  if (id && OVERSIZE_IDS.some(x => id === x || id.startsWith(x + '_'))) return true
  if (isBigDino(item)) return false // tarif fixe 99.99 $, pas de soumission
  const title = String(item.title || '')
  // Petits formats exclus : mini, miniature, handheld (ex. mini aspirateur USB, meuble miniature de maison de poupee)
  // Toutes les balayeuses, meme mini ou a main (ordre d'Alex, 2026-12-06)
  if (/\b(vacuums?|aspirateurs?|balayeuses?|wandvac)\b/i.test(title)) return true
  if (/\b(mini|miniature|handheld)\b/i.test(title)) return false
  return OVERSIZE_RE.test(title) || bigSizeInTitle(title)
}
export function oversizeMessage(items) {
  const names = items.filter(isOversize).map(i => String(i.title || '').slice(0, 60)).join(' / ')
  return `This item needs a shipping quote: ${names}. Please contact us for a quote (theshelfcartel.com/contact) or remove it from your cart. / Cet article nécessite une soumission de livraison : contactez-nous (theshelfcartel.com/contact) ou retirez-le du panier.`
}

// ---------- LIVRAISON GRATUITE (Canada) : PETITS ARTICLES SEULEMENT (ordre d'Alex, 2026-12-06) ----------
// Seuls les articles de MOINS de 150 $ (et pas les Brick Shop) comptent pour atteindre FREE_SHIPPING_MIN_CAD.
// Un article de 150 $ et plus ou un Brick Shop paie toujours sa livraison, meme si les petits articles sont gratuits.
export const FREE_ITEM_MAX_CAD = 150
// Jamais comptes ni gratuits : 150 $ et plus, Brick Shop, jouets dinosaures, Backfire, gros articles (soumission)
export function countsForFreeShipping(item) {
  return Number(item.price) < FREE_ITEM_MAX_CAD && !isBrickShop(item) && flatRateFor(item, 'CA') == null && !isOversize(item)
}
export function freeShippingSubtotal(items) {
  return items.filter(countsForFreeShipping).reduce((a, i) => a + Number(i.price) * (Number(i.qty) || 1), 0)
}

// Port CA declare a Google pour un article qui ne compte jamais pour la livraison gratuite :
// tarif fixe, sinon le plus eleve de toutes les provinces (rural) pour ne jamais declarer moins que le paiement.
export function feedShipCA(item) {
  const flat = flatRateFor(item, 'CA')
  if (flat != null) return flat
  return Math.max(...Object.keys(EBAY_TABLE).map(p => canadaCartRate([item], p, 'A0A') ?? FALLBACK_RATE_CAD))
}
