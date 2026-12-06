import { timingSafeEqual, createHash } from 'crypto'

// Verifie le mot de passe admin cote serveur (variable ADMIN_PASSWORD).
// Si la variable n'existe pas, tout est refuse (securite par defaut).
//
// Protection contre les essais repetes (ajout 2026-12-04) :
// - comparaison a temps constant sur l'empreinte SHA-256 (ne revele plus la longueur du mot de passe) ;
// - apres 10 mauvais mots de passe en 15 min depuis la meme adresse IP, cette IP est bloquee 15 min
//   (meme avec le bon mot de passe). Une requete sans mot de passe n'est pas comptee.
// La memoire est celle de l'instance Vercel : protection de base, pas un pare-feu.

const MAX_ECHECS = 10
const FENETRE_MS = 15 * 60 * 1000
const BLOCAGE_MS = 15 * 60 * 1000
const echecs = new Map() // ip -> { n, debut, bloqueJusqua }

function ipDe(req) {
  const fwd = req.headers.get('x-forwarded-for') || ''
  return fwd.split(',')[0].trim() || req.headers.get('x-real-ip') || 'inconnue'
}

function empreinte(s) {
  return createHash('sha256').update(String(s)).digest()
}

function nettoyer(maintenant) {
  if (echecs.size < 5000) return
  for (const [ip, e] of echecs) {
    if (maintenant - e.debut > FENETRE_MS && maintenant > e.bloqueJusqua) echecs.delete(ip)
  }
}

export function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD
  const given = req.headers.get('x-admin-pw') || ''
  if (!expected) return false

  const maintenant = Date.now()
  const ip = ipDe(req)
  const e = echecs.get(ip)
  if (e && e.bloqueJusqua > maintenant) return false

  if (!given) return false
  const ok = timingSafeEqual(empreinte(given), empreinte(expected))
  if (ok) {
    echecs.delete(ip)
    return true
  }

  nettoyer(maintenant)
  let etat = e && maintenant - e.debut <= FENETRE_MS ? e : { n: 0, debut: maintenant, bloqueJusqua: 0 }
  etat.n += 1
  if (etat.n >= MAX_ECHECS) {
    etat = { n: 0, debut: maintenant, bloqueJusqua: maintenant + BLOCAGE_MS }
  }
  echecs.set(ip, etat)
  return false
}
