// Usage (dans cmd, depuis D:\collectiblethang) :  node ajouter-ff-backfire.js
// UN SEUL listing « You Pick » (FFBACKFIRE_0, visible sur le site) + 4 variantes cachees (photos null) achetees via le menu a vignettes.
// Ajoute 4 produits sur le site (Supabase), 1 par auto, relies par un menu deroulant (ebay_id FFBACKFIRE_*).
// admin_created: true  =>  sync-ebay.js ne les touche JAMAIS (ni prix, ni stock, ni desactivation).
// Photos : drafts\ff-backfire (00-cover = couverture, 01-lineup = 2e photo, puis les photos de l'auto, puis les photos de groupe)
const fs = require('fs'), path = require('path')
const { createClient } = require('@supabase/supabase-js')
const env = {}
fs.readFileSync(path.join(__dirname, '.env.local'), 'utf8').split(/\r?\n/).forEach(l => {
  const m = l.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/); if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
})
const key = env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_KEY
if (!key) { console.log('Aucune cle SUPABASE_SECRET_KEY / SUPABASE_SERVICE_KEY dans .env.local'); process.exitCode = 1; return }
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, key)
const dir = path.join(__dirname, 'drafts', 'ff-backfire')
const PRICE = 350, STOCK = 1

const CARS = [
  { id: 'FFBACKFIRE_1_Toyota-Supra-Orange', file: 'supra', name: 'Toyota Supra', color: 'Orange',
    look: 'the iconic orange Toyota Supra with the green graphics, black hood vents and big rear wing',
    fan: 'the most famous car of the whole saga, the one every Fast & Furious fan remembers from the final race',
    history: 'The story of the car: the fourth-generation Toyota Supra (A80, 1993 to 2002) is one of the greatest Japanese sports cars ever built. Under the hood, its 2JZ-GTE twin-turbo inline-six became a legend in the tuning world, famous for handling huge horsepower on a stock bottom end. In The Fast and the Furious (2001), Brian O\'Conner and Dom rebuild a wrecked orange Supra in the garage and turn it into a street-racing weapon, ending the movie in the unforgettable final race against Dom\'s black Dodge Charger. Since then, the orange Supra has become the symbol of the whole franchise and a tribute to Paul Walker for millions of fans.' },
  { id: 'FFBACKFIRE_2_Mitsubishi-Eclipse-Green', file: 'eclipse', name: 'Mitsubishi Eclipse', color: 'Green',
    look: 'the bright green Mitsubishi Eclipse with the blue side graphics, black hood and silver rear wing',
    fan: 'the very first street racer of the first movie, a true 90s tuner legend',
    history: 'The story of the car: the second-generation Mitsubishi Eclipse (1995 to 1999) was one of the hottest sport compacts of the 90s, a favorite of the import tuning scene with its sleek coupe body and turbocharged versions. In The Fast and the Furious (2001), the green Eclipse is the first car Brian O\'Conner drives undercover: it is the car of the opening night street race against Dom, with its bright green paint, blue side graphics and big wing. It does not survive the movie, which makes it even more iconic for fans of the very first film.' },
  { id: 'FFBACKFIRE_3_Nissan-Skyline-R34-Silver', file: 'skyline', name: 'Nissan Skyline GT-R R34', color: 'Silver',
    look: 'the silver Nissan Skyline GT-R R34 with the blue racing stripes, sponsor decals on the hood and silver rear wing',
    fan: 'the JDM dream car that made the second movie unforgettable, loved by every Skyline and GT-R fan', price: 300,
    flaw: 'Please note: this Skyline has a small minor defect on the windshield (see photos). This is why it is priced lower than the other cars. Everything else is brand new and works as it should.',
    history: 'The story of the car: the Nissan Skyline GT-R R34 (1999 to 2002) is a true JDM icon, nicknamed Godzilla, powered by the RB26DETT twin-turbo inline-six and the ATTESA all-wheel-drive system. It was never officially sold in the United States, which made it a forbidden dream car for a whole generation of North American fans. In 2 Fast 2 Furious (2003), Brian O\'Conner drives the silver R34 with the blue stripes in the opening street race in Miami, jumping over a raised bridge to win. It remains one of the most wanted movie cars in the world.' },
  { id: 'FFBACKFIRE_4_Honda-S2000-Pink', file: 's2000', name: 'Honda S2000', color: 'Pink',
    look: 'the hot pink Honda S2000 with the white swirl graphics, character art on the sides and pink rear wing',
    fan: 'the most stylish car of the second movie, a favorite of fans and collectors alike',
    history: 'The story of the car: the Honda S2000 (1999 to 2009) is Honda\'s legendary rear-wheel-drive roadster, built for its 50th anniversary, with a high-revving F20C engine that screams up to around 9,000 rpm in the first version. In 2 Fast 2 Furious (2003), the hot pink S2000 belongs to Suki, the street racer who shows up at the Miami race in this unforgettable car with its custom body kit, wing and character art. It became one of the most recognizable and most loved cars of the whole saga.' },
]

function title(c) { return `Fast & Furious Backfire Torch Lighter Keychain ${c.name} ${c.color} Gift Box` }
function description(c) {
  return `Give a gift nobody else will have. This Backfire torch lighter is shaped like ${c.look}, inspired by ${c.fan}. Each one is a detailed miniature car with real rubber-look tires, silver wheels and a rear wing, built to be shown off as much as used.
${c.history}
${c.flaw ? c.flaw + '\n' : ''}Hit the NOS and the jet flame lights up from the car, like a burst of nitro. The flame is a strong windproof torch flame and its power is adjustable. It refills with butane like any torch lighter.
It comes complete in its commemorative gift box (glossy black lacquer with velvet interior), with its protective carrying case, its plaque and its detachable keychain. Ready to give, no wrapping needed.
What is included: - ${c.color} ${c.name} lighter - Protective carrying case - Plaque - Commemorative gift box (black lacquer with velvet insert) - Detachable keychain: split ring, chain and lobster clasp
This listing is for 1 lighter: choose your car (Toyota Supra orange, Mitsubishi Eclipse green, Nissan Skyline GT-R R34 silver or Honda S2000 pink) in the menu. Only 1 of each is available: once a car is gone, it is gone.
Condition: brand new${c.flaw ? ' (minor windshield defect, see above)' : ''}. The box was opened only to take the photos. The lighter is brand new: it has never been filled with butane and never been used. It is shipped empty, as required for shipping.
Important: this is a fan-made collectible inspired by the movie cars. It is not an official licensed Fast & Furious, Universal or car-maker product. Butane gas is not included. Adults only (18+), keep away from children.
Perfect for: car enthusiasts, JDM fans, Fast and Furious fans, tuning and drift lovers, and collectors of rare items and die-cast models. Great for birthdays, Christmas or Father's Day.
Ships from Quebec to Canada and the USA, carefully packed so the gift box arrives in perfect shape.
Keywords: torch lighter, jet lighter, car lighter, Fast and Furious, Fast & Furious, ${c.name}, ${c.color.toLowerCase()} ${c.name}, Supra, Eclipse, Skyline R34, GT-R, S2000, NOS, nitro, keychain lighter, gift for car lovers, unique gift for him, collectible, JDM, gift box, diecast`
}

async function upload(f, tag) {
  const ext = path.extname(f).toLowerCase(), type = ext === '.png' ? 'image/png' : 'image/jpeg'
  const name = `${tag ? 'ffbf-' + tag + '-' : 'ffbf-common-'}${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`
  const { error } = await sb.storage.from('product-images').upload(name, fs.readFileSync(path.join(dir, f)), { contentType: type })
  if (error) throw new Error('Erreur photo ' + f + ' : ' + error.message)
  console.log('Photo OK', f)
  return sb.storage.from('product-images').getPublicUrl(name).data.publicUrl
}

const PARENT = 'FFBACKFIRE_0_You-Pick'
const parentTitle = 'Fast & Furious Backfire Torch Lighter Keychain - You Pick: Supra, Eclipse, Skyline R34, S2000'
function parentDescription() {
  const intro = `You pick! Choose your car in the menu: Toyota Supra orange, Mitsubishi Eclipse green, Nissan Skyline GT-R R34 silver (minor windshield defect, lower price) or Honda S2000 pink. Only 1 of each is available.`
  return intro + '\n' + CARS.map(c => c.history).join('\n') + '\n' + description(CARS[0]).split('\n').slice(2).join('\n').replace(`${CARS[0].color} ${CARS[0].name} lighter`, 'Lighter: the car you pick')
}

;(async () => {
  const ex = await sb.from('products').select('id,ebay_id,photos,stock,enabled').like('ebay_id', 'FFBACKFIRE_%')
  if (ex.error) { console.log('Erreur:', ex.error.message); process.exitCode = 1; return }
  const byId = Object.fromEntries((ex.data || []).map(x => [x.ebay_id, x]))
  const parent = byId[PARENT]
  // 1) Photos : envoyees une seule fois (noms marques ffbf-<auto>- pour que la page sache quelle photo va avec quelle auto)
  let photos = parent && Array.isArray(parent.photos) && parent.photos.some(u => /ffbf-supra-/.test(u)) ? parent.photos : null
  if (!photos) {
    const files = fs.readdirSync(dir).sort()
    photos = []
    for (const f of ['00-cover.png', '01-lineup.png']) photos.push(await upload(f))
    for (const c of CARS) for (const f of files.filter(f => f.startsWith(c.file + '-'))) photos.push(await upload(f, c.file))
    for (const f of files.filter(f => f.startsWith('group-'))) photos.push(await upload(f))
  }
  // 2) Le listing visible (You Pick) : stock = nombre d'autos encore a vendre (0 = le listing disparait du site et de l'accueil)
  const left = CARS.filter(c => !byId[c.id] || (byId[c.id].stock > 0 && byId[c.id].enabled !== false)).length
  const prow = { title: parentTitle, description: parentDescription(), price: PRICE, currency: 'CAD', condition: 'Brand New',
    category: 'Diecast & Scale Models', stock: left, weight: 900, photos, enabled: true, source: 'manual', admin_created: true }
  if (parent) {
    const { error } = await sb.from('products').update(prow).eq('ebay_id', PARENT)
    if (error) { console.log('Erreur listing:', error.message); process.exitCode = 1; return }
    console.log('LISTING YOU PICK MIS A JOUR, id =', parent.id, '- autos restantes :', left)
  } else {
    const { data, error } = await sb.from('products').insert({ ebay_id: PARENT, ...prow }).select().single()
    if (error) { console.log('Erreur listing:', error.message); process.exitCode = 1; return }
    console.log('LISTING YOU PICK AJOUTE, id =', data.id)
  }
  // 3) Les 4 autos : achetables par le menu, mais cachees des listes du site (photos = null)
  for (const c of CARS) {
    const row = { title: title(c), description: description(c), price: c.price || PRICE, photos: null }
    if (byId[c.id]) {
      const { error } = await sb.from('products').update(row).eq('ebay_id', c.id)
      console.log(error ? 'Erreur ' + c.id + ' : ' + error.message : 'VARIANTE MISE A JOUR (' + row.price + ' CAD) : ' + c.id)
    } else {
      const { error } = await sb.from('products').insert({ ebay_id: c.id, ...row, currency: 'CAD', condition: 'Brand New', category: 'Diecast & Scale Models',
        stock: STOCK, weight: 900, release_date: null, enabled: true, source: 'manual', admin_created: true })
      console.log(error ? 'Erreur ' + c.id + ' : ' + error.message : 'VARIANTE AJOUTEE (' + row.price + ' CAD) : ' + c.id)
    }
  }
  console.log('Termine. 1 seul listing visible, 4 autos au choix. Tout est protege de la synchro eBay (admin_created).')
})()
