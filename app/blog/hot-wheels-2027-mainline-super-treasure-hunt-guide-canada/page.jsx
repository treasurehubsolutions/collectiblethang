import Link from 'next/link'

const BASE = 'https://theshelfcartel.com'
const SLUG = 'hot-wheels-2027-mainline-super-treasure-hunt-guide-canada'
const TITLE = 'Hot Wheels 2027 Mainline: The New Super Treasure Hunt and How to Hunt Smart in Canada'
const IMG = 'https://i.ebayimg.com/images/g/vigAAeSw8cpoM3n0/s-l1600.jpg'
const ALT = 'Hot Wheels Treasure Hunt 1978 Dodge Li’L Red Express Truck in green, photographed by The Shelf Cartel'
const IMG2 = 'https://i.ebayimg.com/images/g/1ycAAeSwHOFpXE8G/s-l1600.jpg'
const ALT2 = '2025 Hot Wheels Premium Car Culture Boulevard 16 Bugatti Chiron in black, photographed by The Shelf Cartel'
const IMG3 = 'https://i.ebayimg.com/images/g/~FQAAeSwiXpo0DVC/s-l1600.jpg'
const ALT3 = 'Hot Wheels 1998 Subaru Impreza 22B-STi in white from The 90s series, photographed by The Shelf Cartel'
const DESC = 'The first 2027 Hot Wheels mainline case is out. See what is inside, what we know about the new Super Treasure Hunt, and how to hunt and buy smart in Canada.'
const SEO_TITLE = 'Hot Wheels 2027 Super Treasure Hunt Guide'
const SEO_DESC = 'First look at the 2027 Hot Wheels mainline and its new Super Treasure Hunt, plus tips to hunt, check and buy smart in Canada.'

export const metadata = {
  title: `${SEO_TITLE} | The Shelf Cartel`,
  description: SEO_DESC,
  alternates: { canonical: `${BASE}/blog/${SLUG}` },
  openGraph: { title: SEO_TITLE, description: SEO_DESC, type: 'article', url: `${BASE}/blog/${SLUG}`, siteName: 'The Shelf Cartel', locale: 'en_CA',
    images: [{ url: IMG, width: 1600, height: 1600, alt: ALT }] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESC, images: [IMG] },
}

const sections = [
  { h: '1. What is new in the first 2027 mainline case', p: [
    'Hot Wheels collectors always watch the first mainline case of the year, because it shows the tone of the whole season. Reports on the 2027 Case A, first shown in unboxing videos in September 2026, mention a new Porsche 911 GT3 RS, a McLaren F1, a Mercedes-Benz CLA First Edition, a Ferrari 308 GTS First Edition, a Mazda RX-7 on Aerodisc wheels, an ’84 Audi Sport Quattro and a few cartoon-style “Tooned” castings.',
    'Release timing changes by region and by store, so do not expect every car on pegs the same week in Canada. Case lists are also reported by fans before stores receive them, so treat any list as a guide, not a promise.'] },
  { h: '2. The new 2027 Super Treasure Hunt', p: [
    'The first 2027 Super Treasure Hunt reported so far is the ’64 Lincoln Continental in Spectraflame purple with Whitewall Slotted Real Riders wheels, part of a “Best in Class” mini-collection. The first regular Treasure Hunt reported for 2027 is the El Segundo Coupe.',
    'Remember the basics from our Treasure Hunt guide: a Super has Spectraflame paint, rubber Real Riders tires and a gold flame logo, while a regular Treasure Hunt only has a small silver flame on the car and the card.'] },
  { h: '3. How to spot a Super before you pay', p: ['A sealed card should show all of these signs together:'], list: [
    'Spectraflame (metallic, deep) paint instead of flat paint.',
    'Rubber tires, not plastic wheels, with real tire lettering you can see.',
    'The flame symbol on the car and on the card.',
    'A clean blister: no yellowing, no crushed edges, no resealed look.'],
    after: 'Photos matter. Buy only when the seller shows the actual card from the front and the back, never a stock image.' },
  { h: '4. Hunting in Canadian stores', p: [
    'Cases reach stores at different times, so ask staff when they stock toys and check often, but politely: never open cards or move cars around in the aisle. Dollar and big-box stores, grocery stores and toy shops all stock Hot Wheels, and a car you see in a case list may reach one store weeks before another.',
    'If you cannot hunt in person, a trustworthy online seller saves you time and gas, as long as the listing shows the real card and the condition.'] },
  { h: '5. Check the price before you buy a hyped car', p: [
    'New Super Treasure Hunts get a burst of hype, and the first asking prices online are often much higher than what cars actually sell for later. Check recently sold listings, not asking prices. Our guide on checking collectible value with sold listings walks you through it.'] },
  { h: '6. Premium and Silver Series are part of the 2027 story too', p: [
    'Beyond the mainline, Mattel has shown Premium and Silver Series ideas for 2027, including a Japanese-car mix. If you like detailed paint and metal bases, those lines fit better than a pegged mainline car. Our Premium vs Mainline guide explains what you get for the higher price.'] },
  { h: '7. Protect what you find', p: [
    'Keep carded cars away from heat and sunlight and use protector cases for any Treasure Hunt you want to keep sealed. A soft corner or a dent can lower the value more than people expect, so handle the card by its edges.'] },
]

export default function Article() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESC,
    image: [IMG, IMG2, IMG3],
    datePublished: '2026-12-02',
    dateModified: '2026-12-02',
    mainEntityOfPage: `${BASE}/blog/${SLUG}`,
    author: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
    publisher: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
  }
  const h2 = { fontFamily: 'Bebas Neue', fontSize: 26, letterSpacing: 1.5, color: '#e8b820', margin: '32px 0 10px' }
  const p = { color: '#c8c8d4', fontSize: 16, lineHeight: 1.75, margin: '0 0 12px' }
  const imgStyle = { width: '100%', maxWidth: 420, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', background: '#0f0f1c', borderRadius: 10 }
  const a = { color: '#e8b820' }
  return (
    <article style={{ maxWidth: 780, margin: '0 auto', padding: '32px 20px 64px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` }, { '@type': 'ListItem', position: 3, name: TITLE, item: `${BASE}/blog/${SLUG}` }] }) }} />
      <Link href="/blog" aria-label="Back to the blog" style={{ color: '#a0a0ae', fontSize: 13, textDecoration: 'none' }}>{'← Blog'}</Link>
      <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(32px,5vw,48px)', letterSpacing: 1.5, color: '#fff', lineHeight: 1.05, margin: '14px 0 16px' }}>{TITLE}</h1>
      <p style={p}>The 2027 Hot Wheels season has started to show up, and the buzz is already about one car: the new Super Treasure Hunt. Whether you hunt on the pegs or buy online, a few simple checks will help you spot the real thing, avoid hype prices and build a shelf you enjoy.</p>
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG} alt={ALT} width={1600} height={1600} loading="eager" style={imgStyle} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>A Treasure Hunt from our shop: look for the flame symbol and a clean card.</figcaption>
      </figure>
      {sections.slice(0, 3).map(s => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
          {s.list && <ul style={{ ...p, paddingLeft: 22 }}>{s.list.map(l => <li key={l} style={{ marginBottom: 6 }}>{l}</li>)}</ul>}
          {s.after && <p style={p}>{s.after}</p>}
        </section>
      ))}
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG2} alt={ALT2} width={1600} height={1600} loading="lazy" style={imgStyle} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>Premium cars have metal bases and rubber tires: a different level from a pegged mainline car.</figcaption>
      </figure>
      {sections.slice(3, 6).map(s => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
        </section>
      ))}
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG3} alt={ALT3} width={1600} height={1600} loading="lazy" style={imgStyle} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>JDM favourites like this Subaru Impreza 22B-STi are always popular with collectors.</figcaption>
      </figure>
      {sections.slice(6).map(s => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
        </section>
      ))}
      <h2 style={h2}>Where to find Hot Wheels in Canada</h2>
      <p style={p}>Browse our current <Link href="/shop?category=Hot%20Wheels" style={a}>Hot Wheels</Link> and <Link href="/shop?category=Hot%20Wheels%20Premium" style={a}>Hot Wheels Premium</Link> selection at The Shelf Cartel, with honest condition notes, real photos and shipping across Canada and the USA. New items arrive every week.</p>
      <p style={{ ...p, color: '#fff', fontWeight: 700 }}>Next step: pick the cars you really want from the 2027 list, set a price limit and check sold prices before you pay.</p>
      <nav aria-label="Related reading"><h2 style={h2}>Related reading</h2>
      <ul style={{ ...p, paddingLeft: 22 }}>
        <li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-treasure-hunt-guide" style={a}>Hot Wheels Treasure Hunts: How to Spot a Regular or Super</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-premium-vs-mainline" style={a}>Hot Wheels Premium vs Mainline: How to Tell the Difference</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/mattel-brick-shop-hot-wheels-building-sets-guide-canada" style={a}>Mattel Brick Shop Hot Wheels: Series, Sizes and Racer Series</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/jdm-hot-wheels-collecting-guide-canada" style={a}>JDM Hot Wheels Collecting Guide</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/how-to-check-collectible-value-sold-listings-canada" style={a}>How to Check What a Collectible Is Really Worth</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/guide-debuter-collection-hot-wheels" style={a}>How to Start a Hot Wheels Collection</Link></li>
      </ul></nav>
    </article>
  )
}
