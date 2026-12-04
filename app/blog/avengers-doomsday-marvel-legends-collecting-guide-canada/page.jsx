import Link from 'next/link'

const BASE = 'https://theshelfcartel.com'
const TITLE = 'Avengers: Doomsday Marvel Legends: How to Collect the New Figures in Canada'
const DESC = 'Avengers: Doomsday hits theatres on December 18, 2026, and Hasbro is releasing new Marvel Legends figures. Here is how to collect them in Canada without overpaying.'
const SEO_TITLE = 'Avengers: Doomsday Marvel Legends Guide'
const SEO_DESC = 'Avengers: Doomsday Marvel Legends figures: what to expect, how to avoid scalper prices, what to check on the box and how to buy in Canada.'
const SLUG = 'avengers-doomsday-marvel-legends-collecting-guide-canada'
const IMG1 = 'https://i.ebayimg.com/images/g/OIkAAeSwcTVo9CDV/s-l1600.jpg'
const IMG2 = 'https://i.ebayimg.com/images/g/3osAAeSwx7pqVtdB/s-l1600.jpg'
const IMG3 = 'https://i.ebayimg.com/images/g/o-EAAeSwObdqVtjd/s-l1600.jpg'
const ALT1 = 'Marvel Legends Fantastic Four Emperor Doom Doctor Doom 6-inch action figure, photographed by The Shelf Cartel'
const ALT2 = 'Marvel Legends Future Foundation The Thing and Invisible Woman figures, photographed by The Shelf Cartel'
const ALT3 = 'Marvel Legends Series Future Foundation Mister Fantastic and Spider-Man two-pack, photographed by The Shelf Cartel'

export const metadata = {
  title: `${SEO_TITLE} | The Shelf Cartel`,
  description: SEO_DESC,
  alternates: { canonical: `${BASE}/blog/${SLUG}` },
  openGraph: { title: SEO_TITLE, description: SEO_DESC, type: 'article', url: `${BASE}/blog/${SLUG}`, siteName: 'The Shelf Cartel', locale: 'en_CA',
    images: [{ url: IMG1, width: 1600, height: 1600, alt: ALT1 }] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESC, images: [IMG1] },
}

const sections = [
  { h: '1. Why everyone is talking about Doomsday figures', p: ['Avengers: Doomsday is scheduled for December 18, 2026, and Hasbro has shown a large wave of Marvel Legends figures tied to the film, with characters from the Fantastic Four, the X-Men and the Avengers. Movie lines usually bring new collectors to the shelf, so demand can jump around the release date.', 'The good news: reports say these figures are meant to be on shelves in time for the movie, which is not always the case with film toy lines.'] },
  { h: '2. Know what you are actually buying', p: ['Not every figure with a Doomsday name is the same product. Some are single figures, some are two-packs, and some are comic-based characters released around the same time. Read the exact name, the line (Marvel Legends Series, Retro Collection, Maximum Series) and the number of figures before you buy.'], list: [
    'Single figure or multi-pack: compare the price per figure.',
    'Movie version or comic version: the same character can look very different.',
    'Presale or in stock: a presale item ships when the manufacturer releases it.'] },
  { h: '3. Presale: how to protect yourself', p: ['Presales are common with new Marvel Legends waves. A fair presale listing says clearly that it is a presale and gives an expected date. If a seller shows only a stock image and no date, ask before you pay. Remember that release dates can move, so do not plan a gift around a presale unless the date is confirmed.'] },
  { h: '4. Compare with sold prices, not asking prices', p: ['In the first weeks, asking prices can be much higher than what figures really sell for. Look at sold listings for the exact figure, then decide what it is worth to you. If the price is far above retail, waiting a few weeks often brings it back down once more stock arrives.'] },
  { h: '5. Check the box and the figure', p: ['For sealed figures, look at the corners, the window and the seal. For loose figures, check that the accessories, hands and any Build-A-Figure part are included. A clear photo of the real item matters more than a stock picture.'] },
  { h: '6. Do not forget the earlier Fantastic Four wave', p: ['The Doomsday wave builds on characters Hasbro has already released, such as Doctor Doom, The Thing, Invisible Woman and Mister Fantastic. If you want a full team on your shelf, the earlier Future Foundation figures are a good place to start and may cost less than new releases.'] },
  { h: '7. Plan for holiday shipping', p: ['If you want a figure under the tree, order early and choose in-stock items. Parcels slow down in December, and a presale cannot be rushed. Check the delivery estimate before you pay, and keep the box safe in transit with proper packing.'] },
  { h: '8. Display and protect your figures', p: ['Keep your shelf out of direct sunlight, which fades paint and yellows plastic. Clear cases protect sealed boxes, and small labeled bags keep loose accessories together. A simple list of what you own and what you paid makes it easy to avoid duplicates.'] },
]

export default function Article() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESC,
    image: [IMG1, IMG2, IMG3],
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    mainEntityOfPage: `${BASE}/blog/${SLUG}`,
    author: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
    publisher: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
  }
  const h2 = { fontFamily: 'Bebas Neue', fontSize: 26, letterSpacing: 1.5, color: '#e8b820', margin: '32px 0 10px' }
  const p = { color: '#c8c8d4', fontSize: 16, lineHeight: 1.75, margin: '0 0 12px' }
  const img = { width: '100%', maxWidth: 420, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', background: '#0f0f1c', borderRadius: 10 }
  return (
    <article style={{ maxWidth: 780, margin: '0 auto', padding: '32px 20px 64px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` }, { '@type': 'ListItem', position: 3, name: TITLE, item: `${BASE}/blog/${SLUG}` }] }) }} />
      <Link href="/blog" aria-label="Back to the blog" style={{ color: '#a0a0ae', fontSize: 13, textDecoration: 'none' }}>{'← Blog'}</Link>
      <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(32px,5vw,48px)', letterSpacing: 1.5, color: '#fff', lineHeight: 1.05, margin: '14px 0 16px' }}>{TITLE}</h1>
      <p style={p}>With Avengers: Doomsday arriving on December 18, 2026, Marvel Legends fans are watching the new Hasbro wave closely. Here is a simple guide to collect these figures in Canada, avoid inflated prices and check what you are buying.</p>
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG1} alt={ALT1} width={1600} height={1600} loading="eager" style={img} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>A Doctor Doom Marvel Legends figure from our shop: Doom is one of the big names of this wave.</figcaption>
      </figure>
      {sections.map((s, idx) => (
        <section key={s.h}>
          <h2 style={h2}>{s.h}</h2>
          {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
          {s.list && <ul style={{ ...p, paddingLeft: 22 }}>{s.list.map(l => <li key={l} style={{ marginBottom: 6 }}>{l}</li>)}</ul>}
          {idx === 3 && (
            <figure style={{ margin: '20px 0', textAlign: 'center' }}>
              <img src={IMG2} alt={ALT2} width={1600} height={1600} loading="lazy" style={img} />
              <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>The Thing and Invisible Woman from the Future Foundation line, available in our shop.</figcaption>
            </figure>
          )}
          {idx === 5 && (
            <figure style={{ margin: '20px 0', textAlign: 'center' }}>
              <img src={IMG3} alt={ALT3} width={1600} height={1600} loading="lazy" style={img} />
              <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>Mister Fantastic and Spider-Man two-pack: start your team with figures already released.</figcaption>
            </figure>
          )}
        </section>
      ))}
      <h2 style={h2}>Shop Marvel figures in Canada</h2>
      <p style={p}>Browse our current <Link href="/shop?category=Marvel" style={{ color: '#e8b820' }}>Marvel figures</Link> or the full <Link href="/shop" style={{ color: '#e8b820' }}>shop</Link>, with honest condition and shipping across Canada and the USA. New items arrive every week.</p>
      <p style={{ ...p, color: '#fff', fontWeight: 700 }}>Next step: pick the characters you want, compare sold prices and order early if you want them for the holidays.</p>
      <nav aria-label="Related reading"><h2 style={h2}>Related reading</h2>
      <ul style={{ ...p, paddingLeft: 22 }}><li style={{ marginBottom: 6 }}><Link href="/blog/batman-collectibles-collecting-guide-canada" style={{ color: '#e8b820' }}>Batman Collectibles Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/star-wars-marvel-legends-collecting-guide-canada" style={{ color: '#e8b820' }}>Star Wars and Marvel Legends Collecting Guide</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/order-collectibles-early-holiday-shipping-canada-guide" style={{ color: '#e8b820' }}>Order Collectibles Early for Holiday Shipping in Canada</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/collectors-holiday-gift-guide-canada" style={{ color: '#e8b820' }}>Holiday Gift Guide for Collectors in Canada</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/how-to-check-collectible-value-sold-listings-canada" style={{ color: '#e8b820' }}>How to Check a Collectible's Value with Sold Listings</Link></li><li style={{ marginBottom: 6 }}><Link href="/blog/hallmark-keepsake-ornaments-collecting-guide-canada" style={{ color: '#e8b820' }}>Hallmark Keepsake Ornaments Collecting Guide</Link></li></ul></nav>
    </article>
  )
}
