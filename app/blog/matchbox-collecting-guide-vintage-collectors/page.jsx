import Link from 'next/link'

const BASE = 'https://theshelfcartel.com'
const TITLE = 'Matchbox Collecting Guide: Vintage, Collectors Series and Smart Buying'
const DESC = 'How to collect Matchbox die-cast cars: vintage vs modern, the Collectors line, what to check on the base and the card, and how to buy with confidence in Canada.'
const SEO_TITLE = 'Matchbox Collecting Guide: Vintage & New'
const SEO_DESC = 'Collect Matchbox die-cast cars in Canada: vintage vs modern, the Collectors line, base and card checks, and smart ways to buy.'
const SLUG = 'matchbox-collecting-guide-vintage-collectors'
const IMG1 = 'https://i.ebayimg.com/images/g/tBgAAeSwXA1pYC2c/s-l1600.jpg'
const IMG2 = 'https://i.ebayimg.com/images/g/URsAAeSwPXZpWGiU/s-l1600.jpg'
const ALT1 = 'Vintage Matchbox 1981 4x4 Chevy Van in lime green, photographed by The Shelf Cartel'
const ALT2 = '2025 Matchbox Collectors 1990 Volkswagen Golf Country, new on card, photographed by The Shelf Cartel'

export const metadata = {
  title: `${SEO_TITLE} | The Shelf Cartel`,
  description: SEO_DESC,
  alternates: { canonical: `${BASE}/blog/${SLUG}` },
  openGraph: { title: SEO_TITLE, description: SEO_DESC, type: 'article', url: `${BASE}/blog/${SLUG}`, siteName: 'The Shelf Cartel', locale: 'en_CA',
    images: [{ url: IMG1, width: 1600, height: 1600, alt: ALT1 }] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESC, images: [IMG1] },
}

const sections = [
  { h: '1. Vintage or modern: pick your lane', p: ['Matchbox has been making small die-cast vehicles for decades, so a shelf can mean very different things. Vintage pieces, often sold loose, are about age, wear and the charm of older castings. Modern pieces, usually sold carded, are about clean packaging, series numbers and completing a set. Neither is better: decide which one you enjoy, then stick to it so your collection feels focused.'] },
  { h: '2. Know the Collectors and themed lines', p: ['Besides the regular line, Matchbox releases numbered and themed series, for example Collectors cars with a number such as 02/20, and country or anniversary series. The number and the series name on the card tell you exactly what the piece belongs to, which makes it much easier to track what you already own and what is missing.'] },
  { h: '3. Check condition on loose and carded cars', p: ['For loose vintage cars, look at the paint, the wheels, the axles, the windows and any missing parts, and ask for photos of the base. For carded cars, check the corners, the creases, the blister and whether the pack looks opened or re-sealed. Condition changes what collectors are willing to pay, so clear photos of the real item matter.'], list: [
    'Loose: paint chips, bent axles, cracked windows, missing parts.',
    'Carded: bent corners, creased card, dented or yellowed blister.',
    'Base: casting name, year and country of manufacture should be sharp and readable.'] },
  { h: '4. Build a collection with a theme', p: ['A theme turns random cars into a collection. Popular ideas include a single brand (Porsche, Toyota), a type of vehicle (delivery trucks, 4x4s, emergency vehicles), a country series or one complete numbered set. A clear theme also helps you say no to cars that do not fit, which saves money.'] },
  { h: '5. Buy smart and combine shipping', p: ['Compare the price with recent sold listings for the exact casting and year, and be careful with listings that use only stock photos. Small cars are cheap to ship, so buying several together can save a lot on postage. We offer combined shipping across Canada and the USA on many Matchbox cars.'] },
  { h: '6. Loose lots versus single cars', p: ['Lots of loose cars are a cheap way to discover what you like, but they usually mix condition levels and a few duplicates. Single cars cost more per piece and let you choose exactly the casting you want. A good approach is to buy singles for the cars that matter to your theme and lots for fun, trading and filling gaps.'] },
  { h: '7. Store and display your cars', p: ['Keep cars away from direct sun and humidity, which fade paint and can yellow plastic blisters. Loose cars look great in a shallow display case or a compartment box, each in its own space so they do not chip each other. For carded cars, clear protective cases keep the corners sharp and the card flat.'] },
  { h: '8. Build a wish list and track what you own', p: ['Keep a simple list with the casting name, the year, the series number and whether you own it loose or carded. When you see a good deal, you will know right away whether it fills a gap. A wish list also protects you from buying the same casting twice.'] },
]

export default function Article() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESC,
    image: [IMG1, IMG2],
    datePublished: '2026-11-10',
    dateModified: '2026-11-12',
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
      <p style={p}>Matchbox cars are small, affordable and full of variety, which makes them one of the easiest ways to start a die-cast collection. Whether you like worn vintage pieces or fresh carded cars from the Collectors line, here are five quick tips to collect with confidence.</p>
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG1} alt={ALT1} width={1600} height={1600} loading="eager" style={{ width: '100%', maxWidth: 420, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', background: '#0f0f1c', borderRadius: 10 }} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>A vintage loose Matchbox from our shop: look at the paint, wheels and base.</figcaption>
      </figure>
      {sections.map(s => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
          {s.list && <ul style={{ ...p, paddingLeft: 22 }}>{s.list.map(l => <li key={l} style={{ marginBottom: 6 }}>{l}</li>)}</ul>}
          {s.after && <p style={p}>{s.after}</p>}
        </section>
      ))}
      <figure style={{ margin: '24px 0', textAlign: 'center' }}>
        <img src={IMG2} alt={ALT2} width={1600} height={1600} loading="lazy" style={{ width: '100%', maxWidth: 420, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', background: '#0f0f1c', borderRadius: 10 }} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>A carded Matchbox Collectors car: the series number is printed on the card.</figcaption>
      </figure>
      <h2 style={h2}>Shop Matchbox in Canada</h2>
      <p style={p}>You can browse our current selection of <Link href="/shop?category=Matchbox" style={{ color: '#e8b820' }}>Matchbox</Link> cars at The Shelf Cartel, with honest condition and shipping across Canada and the USA. Check back often: new items arrive every week.</p>
      <p style={{ ...p, color: '#fff', fontWeight: 700 }}>Next step: pick a theme, check the base and the card, then compare with recent sold prices before you buy.</p>
      <nav aria-label="Related reading"><h2 style={h2}>Related reading</h2>
      <ul style={{ ...p, paddingLeft: 22 }}><li style={{ marginBottom: 6 }}><Link href="/blog/vintage-lunch-boxes-thermos-collecting-guide-canada" style={{ color: '#e8b820' }}>Vintage Lunch Boxes and Thermos Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/disney-pixar-cars-diecast-collecting-guide-canada" style={{ color: '#e8b820' }}>Disney Pixar Cars Die-Cast Collecting Guide for Canadian Collectors</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/model-trains-ho-n-scale-collecting-guide-canada" style={{ color: '#e8b820' }}>Model Trains HO and N Scale Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/guide-debuter-collection-hot-wheels" style={{ color: '#e8b820' }}>How to Start a Hot Wheels Collection</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-premium-vs-mainline" style={{ color: '#e8b820' }}>Hot Wheels Premium vs Mainline: How to Tell the Difference</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hot-wheels-treasure-hunt-guide" style={{ color: '#e8b820' }}>Hot Wheels Treasure Hunt Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/collectors-holiday-gift-guide-canada" style={{ color: '#e8b820' }}>Holiday Gift Guide for Collectors in Canada</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/buying-collectibles-on-ebay-canada-checklist" style={{ color: '#e8b820' }}>Buying Collectibles on eBay Canada: An 8-Step Buyer's Checklist</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/diecast-funko-storage-display-guide-canada" style={{ color: '#e8b820' }}>Die-Cast and Funko Pop Storage and Display Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/clean-loose-action-figures-diecast-cars-safely-guide-canada" style={{ color: '#e8b820' }}>How to Clean Loose Action Figures and Die-Cast Cars Safely</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/large-scale-diecast-model-cars-1-18-1-24-1-43-guide-canada" style={{ color: '#e8b820' }}>Large-Scale Die-Cast Model Cars: 1:18, 1:24 and 1:43 Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/vintage-tin-toys-wind-up-toys-collecting-guide-canada" style={{ color: '#e8b820' }}>Vintage Tin Toys and Wind-Up Toys Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/retro-80s-90s-nostalgia-toys-collecting-guide-canada" style={{ color: '#e8b820' }}>Retro 80s and 90s Nostalgia Toys Collecting Guide</Link></li></ul></nav>
    </article>
  )
}
