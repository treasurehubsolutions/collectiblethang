import Link from 'next/link'

const BASE = 'https://theshelfcartel.com'
const TITLE = 'Hot Wheels Treasure Hunts: How to Spot a Regular or Super Treasure Hunt'
const DESC = 'Learn how to recognize Hot Wheels Treasure Hunts and Super Treasure Hunts: the card, the flame logo, the paint and the wheels. A quick collector guide for buyers in Canada.'
const SEO_TITLE = 'Spot a Hot Wheels Treasure Hunt'
const SEO_DESC = 'How to recognize Hot Wheels Treasure Hunts and Super Treasure Hunts: card, flame logo, paint and wheels. A quick guide for Canadian buyers.'
const SLUG = 'hot-wheels-treasure-hunt-guide'

export const metadata = {
  title: `${SEO_TITLE} | The Shelf Cartel`,
  description: SEO_DESC,
  alternates: { canonical: `${BASE}/blog/${SLUG}` },
  openGraph: { title: SEO_TITLE, description: SEO_DESC, type: 'article', url: `${BASE}/blog/${SLUG}`, siteName: 'The Shelf Cartel', locale: 'en_CA',
    images: [{ url: 'https://i.ebayimg.com/images/g/vigAAeSw8cpoM3n0/s-l1600.jpg', width: 1600, height: 1600, alt: 'Hot Wheels Treasure Hunt 1978 Dodge Li’L Red Express Truck in green, photographed by The Shelf Cartel' }] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESC, images: ['https://i.ebayimg.com/images/g/vigAAeSw8cpoM3n0/s-l1600.jpg'] },
}

const sections = [
  { h: '1. What is a Treasure Hunt?', p: ['Treasure Hunts are special, lower-production cars that Hot Wheels mixes into regular mainline cases. There are two kinds: the regular Treasure Hunt, which looks close to a normal mainline car, and the Super Treasure Hunt, which gets a premium finish. Collectors enjoy them because finding one in a store or in a lot feels like a small jackpot.'] },
  { h: '2. How to spot a regular Treasure Hunt', p: ['A regular Treasure Hunt is the easier one to miss. Look for these signs:'], list: [
    'A small flame-in-circle logo printed on the car itself.',
    'The same logo (or a silver flame) on the card behind the car.',
    'Usually the same plastic parts as a mainline car, so the card is your best clue.'],
    after: 'Because it looks so close to a mainline car, many regular Treasure Hunts are only noticed when someone checks the card.' },
  { h: '3. How to spot a Super Treasure Hunt', p: ['The Super Treasure Hunt is the one most collectors hope for. It is normally easy to recognize once you know what to look for:'], list: [
    'Special paint, often a shiny, metallic finish.',
    'Rubber “Real Riders” tires instead of plastic wheels.',
    'A small TH logo on the car, and a gold or flame-style mark on the card.'],
    after: 'If a car in a mainline pack has rubber tires and a deep metallic finish, check the card and the logo carefully.' },
  { h: '4. Check the card and the condition', p: ['For carded cars, the card matters as much as the car. Look for bent corners, creases, dents in the blister and signs that the pack has been opened and re-sealed. Condition changes what collectors are willing to pay, so ask for clear photos of the real item.'] },
  { h: '5. Buy smart and avoid fakes', p: ['Because Treasure Hunts are popular, some sellers try to pass off regular cars as special ones. Always compare the car with photos of the real casting and series, check that the paint and the logo look clean and sharp, and compare the price with recent sold listings. If a deal looks too good to be true, ask for more pictures before you buy.'] },
  { h: '6. Loose cars and lots: what to check', p: ['Loose cars are cheaper, but there is no card to help you, so the car itself must tell the story. Look for the Treasure Hunt logo on the body, check whether the wheels are rubber, and ask for photos of the base and the paint up close. When you buy a lot, ask for a clear picture of every car, because a special one can be hidden in the middle of a pile. Chips, scratches and bent axles lower the value, so note them before you pay.'] },
  { h: '7. Store and display your finds', p: ['Keep carded cars upright or flat in a protective case so the corners stay sharp and the blister does not crack. Avoid direct sun, which fades the card and the paint, and avoid damp places that can warp cardboard. If you open a car, keep the card and bubble if you may sell it later. A small display case turns a few special cars into a proper shelf piece.'] },
  { h: '8. Build a Treasure Hunt wish list', p: ['Write down the castings and years you want, then check each car against clear photos before you buy. A simple list keeps you from paying too much for a car you do not really need, and it helps you recognise a fair price when one appears. Be patient: the best finds usually show up when you are not in a hurry.'] },
]

export default function Article() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESC,
    image: ['https://i.ebayimg.com/images/g/vigAAeSw8cpoM3n0/s-l1600.jpg'],
    datePublished: '2026-11-10',
    dateModified: '2026-12-02',
    mainEntityOfPage: `${BASE}/blog/${SLUG}`,
    author: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
    publisher: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
  }
  const h2 = { fontFamily: 'Bebas Neue', fontSize: 26, letterSpacing: 1.5, color: '#e8b820', margin: '32px 0 10px' }
  const p = { color: '#c8c8d4', fontSize: 16, lineHeight: 1.75, margin: '0 0 12px' }
  return (
    <article style={{ maxWidth: 780, margin: '0 auto', padding: '32px 20px 64px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` }, { '@type': 'ListItem', position: 3, name: TITLE, item: `${BASE}/blog/${SLUG}` }] }) }} />
      <Link href="/blog" aria-label="Back to the blog" style={{ color: '#a0a0ae', fontSize: 13, textDecoration: 'none' }}>{'← Blog'}</Link>
      <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(32px,5vw,48px)', letterSpacing: 1.5, color: '#fff', lineHeight: 1.05, margin: '14px 0 16px' }}>{TITLE}</h1>
      <p style={p}>Treasure Hunts are among the most exciting finds in Hot Wheels collecting, and they can hide in plain sight on a store peg or inside a lot. Here are five quick checks to help you tell a regular Treasure Hunt, a Super Treasure Hunt and a normal mainline car apart.</p>
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src="https://i.ebayimg.com/images/g/vigAAeSw8cpoM3n0/s-l1600.jpg" alt="Hot Wheels Treasure Hunt 1978 Dodge Li’L Red Express Truck in green, photographed by The Shelf Cartel" width={1600} height={1600} loading="eager" style={{ width: '100%', maxWidth: 420, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', background: '#0f0f1c', borderRadius: 10 }} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>A Treasure Hunt casting from our shop: check the logo, the paint and the wheels.</figcaption>
      </figure>
      {sections.map(s => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
          {s.list && <ul style={{ ...p, paddingLeft: 22 }}>{s.list.map(l => <li key={l} style={{ marginBottom: 6 }}>{l}</li>)}</ul>}
          {s.after && <p style={p}>{s.after}</p>}
        </section>
      ))}
      <p style={p}>Update for the 2027 season: the first 2027 Super Treasure Hunt reported is the ’64 Lincoln Continental in Spectraflame purple. Read our <Link href="/blog/hot-wheels-2027-mainline-super-treasure-hunt-guide-canada" style={{ color: '#e8b820' }}>2027 mainline and Super Treasure Hunt guide</Link> for what we know so far.</p>
      <h2 style={h2}>Shop Hot Wheels in Canada</h2>
      <p style={p}>You can browse our current selection of <Link href="/shop?category=Hot%20Wheels" style={{ color: '#e8b820' }}>Hot Wheels</Link> and <Link href="/shop?category=Hot%20Wheels%20Premium" style={{ color: '#e8b820' }}>Hot Wheels Premium</Link> at The Shelf Cartel, with honest condition and shipping across Canada and the USA. Check back often: new items arrive every week.</p>
      <p style={{ ...p, color: '#fff', fontWeight: 700 }}>Next step: check the card for the flame or TH logo, look at the tires and the paint, then compare with recent sold prices before you buy.</p>
      <nav aria-label="Related reading"><h2 style={h2}>Related reading</h2>
      <ul style={{ ...p, paddingLeft: 22 }}><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-2027-mainline-super-treasure-hunt-guide-canada" style={{ color: '#e8b820' }}>Hot Wheels 2027 Mainline and the New Super Treasure Hunt</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-premium-vs-mainline" style={{ color: '#e8b820' }}>Hot Wheels Premium vs Mainline: How to Tell the Difference</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/guide-debuter-collection-hot-wheels" style={{ color: '#e8b820' }}>How to Start a Hot Wheels Collection</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-car-culture-series-a-collectionner" style={{ color: '#e8b820' }}>Hot Wheels Car Culture: Series Worth Collecting</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/mcfarlane-dc-multiverse-collecting-guide-canada" style={{ color: '#e8b820' }}>McFarlane DC Multiverse Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/collectors-holiday-gift-guide-canada" style={{ color: '#e8b820' }}>Holiday Gift Guide for Collectors in Canada</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/pokemon-tcg-new-set-launch-buying-guide" style={{ color: '#e8b820' }}>New Pokémon TCG Set: How to Buy Smart on Launch Season</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/buying-collectibles-on-ebay-canada-checklist" style={{ color: '#e8b820' }}>Buying Collectibles on eBay Canada: An 8-Step Buyer's Checklist</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/diecast-funko-storage-display-guide-canada" style={{ color: '#e8b820' }}>Die-Cast and Funko Pop Storage and Display Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/how-to-spot-fake-bootleg-collectibles-canada" style={{ color: '#e8b820' }}>How to Spot Fake and Bootleg Collectibles</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/how-to-check-collectible-value-sold-listings-canada" style={{ color: '#e8b820' }}>How to Check a Collectible's Value Using Sold Listings</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/collectible-condition-terms-explained-canada" style={{ color: '#e8b820' }}>Collectible Condition Terms Explained</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/what-to-check-when-your-collectible-arrives-canada" style={{ color: '#e8b820' }}>What to Check When Your Collectible Arrives</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/jdm-hot-wheels-collecting-guide-canada" style={{ color: '#e8b820' }}>JDM Hot Wheels Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-rlc-elite-64-collecting-guide-canada" style={{ color: '#e8b820' }}>Hot Wheels RLC and Elite 64 Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-formula-1-collecting-guide-canada" style={{ color: '#e8b820' }}>Hot Wheels Formula 1 Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/clean-loose-action-figures-diecast-cars-safely-guide-canada" style={{ color: '#e8b820' }}>How to Clean Loose Die-Cast Cars Safely</Link></li></ul></nav>
    </article>
  )
}
