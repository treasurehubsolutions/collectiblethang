import Link from 'next/link'

const BASE = 'https://theshelfcartel.com'
const SLUG = 'mandalorian-and-grogu-collectibles-guide-canada'
const TITLE = 'The Mandalorian and Grogu Collectibles: What to Collect Now the Movie Is on Disney+'
const IMG = 'https://i.ebayimg.com/images/g/HvsAAeSwVZ5qmAgv/s-l1600.jpg'
const ALT = 'Funko Pop Star Wars Cobb Vanth #484 Chase Limited Edition from The Mandalorian, new in box, photographed by The Shelf Cartel'
const IMG2 = 'https://i.ebayimg.com/images/g/19oAAeSw9ERoq3O7/s-l1600.jpg'
const ALT2 = 'Star Wars The Vintage Collection Lando Calrissian 3.75-inch action figure, photographed by The Shelf Cartel'
const IMG3 = 'https://i.ebayimg.com/thumbs/images/g/MfEAAeSwGhFqwXZ7/s-l1600.jpg'
const ALT3 = 'Funko Pop Star Wars Darth Vader #757 Target Exclusive in box, photographed by The Shelf Cartel'
const DESC = 'The Mandalorian and Grogu is now streaming on Disney+. Here is how to pick a line, spot chase and exclusive figures, avoid fakes and buy Mandalorian collectibles smart in Canada.'
const SEO_TITLE = 'The Mandalorian and Grogu Collectibles Guide (Canada)'
const SEO_DESC = 'Black Series, Vintage Collection or Funko Pop? How to collect The Mandalorian and Grogu figures, spot chase editions and buy smart in Canada.'

export const metadata = {
  title: `${SEO_TITLE} | The Shelf Cartel`,
  description: SEO_DESC,
  alternates: { canonical: `${BASE}/blog/${SLUG}` },
  openGraph: { title: SEO_TITLE, description: SEO_DESC, type: 'article', url: `${BASE}/blog/${SLUG}`, siteName: 'The Shelf Cartel', locale: 'en_CA',
    images: [{ url: IMG, width: 1600, height: 1600, alt: ALT }] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESC, images: [IMG] },
}

const sections = [
  { h: '1. Why Mando and Grogu are hot again this December', p: [
    'The Mandalorian and Grogu was the first Star Wars movie in theatres in years, and now that it has reached Disney+, a new wave of fans is discovering the Clan of Two at home. Holiday shopping adds even more interest, so searches for Grogu figures, Funko Pops and Mandalorian helmets climb every December.',
    'For collectors, that means two things: more choice on the shelves, and more hype prices online. A little planning lets you enjoy the first and avoid the second.'] },
  { h: '2. Pick a lane before you buy', p: ['Mandalorian merchandise comes in many sizes and styles. Choosing one line keeps your shelf looking clean and your budget under control:'], list: [
    'The Black Series (6-inch): detailed figures with fabric and accessories, great for display.',
    'The Vintage Collection (3.75-inch): the classic Kenner-style card, loved by long-time Star Wars collectors. Hasbro showed a deluxe Mandalorian with Grogu set for this line.',
    'Funko Pop: affordable, easy to display and full of variants, chase editions and store exclusives.',
    'Plush, interactive Grogu toys and helmets: fun gifts, but check the brand and the packaging carefully.'],
    after: 'Mixing scales is fine for a fun desk display, but a themed shelf in one line usually looks better and is easier to complete.' },
  { h: '3. Funko Pop: read the box before you pay', p: [
    'Funko has released many Grogu and Mandalorian Pops over the years, including new ones tied to the movie. The number on the box, the sticker on the window and the small text on the side tell you exactly what you are buying.',
    'A chase edition has a special sticker and is packed in smaller numbers than the regular figure. A store exclusive also has its own sticker. Older side characters, such as Cobb Vanth from the series, can be harder to find than the newest Grogu. Our Funko Pop chase and exclusives guide explains every sticker.'] },
  { h: '4. Black Series and Vintage Collection: what to check', p: ['For carded or boxed action figures, look at these points before you buy:'], list: [
    'The exact name and wave: the same character often has several releases (series, movie, deluxe, exclusive).',
    'All accessories: blasters, jetpack, cape, and for Grogu sets, the small accessories that are easy to lose.',
    'Box or card condition: soft corners, creases, sun fading or a dented bubble lower the value for sealed collectors.',
    'Loose figures: check joints, paint wear and missing pieces, and ask for photos from several angles.'] },
  { h: '5. Avoid fakes and bootlegs', p: [
    'Popular characters are the most copied, and Grogu is one of the most popular. Watch for blurry box printing, misspelled names, missing logos, very light weight and prices that are far below everyone else. Real photos of the actual item are a must; stock pictures are not enough. Our guide to spotting fake and bootleg collectibles covers the warning signs in detail.'] },
  { h: '6. Do not overpay for the hype', p: [
    'New releases and holiday rushes push asking prices up. What a seller asks is not what a figure is worth: check recently sold listings to see what buyers actually paid. If a new wave is still arriving in stores, waiting a few weeks often saves money. Our guide to checking collectible value with sold listings shows you how.'] },
  { h: '7. Gifting Mando to a fan', p: [
    'A Grogu Pop or a small Vintage Collection figure makes an easy gift under a modest budget, while a Black Series figure or a deluxe set suits a serious fan. If the person collects sealed items, buy with the box in good shape and use a protector case. Order early for the holidays: shipping across Canada slows down in late December.'] },
  { h: '8. Display and protect your Clan of Two', p: [
    'Keep boxes and cards away from direct sunlight and heat, store them upright and use protector cases for the Pops you want to keep mint. Loose figures look great on a shelf with a little space between them, and a dust-free cabinet keeps fabric capes clean.'] },
]

export default function Article() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESC,
    image: [IMG, IMG2, IMG3],
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    mainEntityOfPage: `${BASE}/blog/${SLUG}`,
    author: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
    publisher: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
  }
  const h2 = { fontFamily: 'Bebas Neue', fontSize: 26, letterSpacing: 1.5, color: '#e8b820', margin: '32px 0 10px' }
  const p = { color: '#c8c8d4', fontSize: 16, lineHeight: 1.75, margin: '0 0 12px' }
  const imgStyle = { width: '100%', maxWidth: 420, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', background: '#0f0f1c', borderRadius: 10 }
  const a = { color: '#e8b820' }
  const renderSection = s => (
    <section key={s.h}>
      <h2 style={h2}>{s.h}</h2>
      {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
      {s.list && <ul style={{ ...p, paddingLeft: 22 }}>{s.list.map(l => <li key={l} style={{ marginBottom: 6 }}>{l}</li>)}</ul>}
      {s.after && <p style={p}>{s.after}</p>}
    </section>
  )
  return (
    <article style={{ maxWidth: 780, margin: '0 auto', padding: '32px 20px 64px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` }, { '@type': 'ListItem', position: 3, name: TITLE, item: `${BASE}/blog/${SLUG}` }] }) }} />
      <Link href="/blog" aria-label="Back to the blog" style={{ color: '#a0a0ae', fontSize: 13, textDecoration: 'none' }}>{'← Blog'}</Link>
      <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(32px,5vw,48px)', letterSpacing: 1.5, color: '#fff', lineHeight: 1.05, margin: '14px 0 16px' }}>{TITLE}</h1>
      <p style={p}>Din Djarin and Grogu are back in the spotlight. With the movie now streaming on Disney+ and the holidays around the corner, Mandalorian figures, Funko Pops and Grogu toys are on many wish lists. This guide helps you choose what to collect, check what you buy and avoid paying hype prices in Canada.</p>
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG} alt={ALT} width={1600} height={1600} loading="eager" style={imgStyle} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>A chase Pop from The Mandalorian in our shop: note the special sticker on the window.</figcaption>
      </figure>
      {sections.slice(0, 3).map(renderSection)}
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG2} alt={ALT2} width={1600} height={1600} loading="lazy" style={imgStyle} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>The Vintage Collection keeps the classic 3.75-inch scale and card style.</figcaption>
      </figure>
      {sections.slice(3, 6).map(renderSection)}
      <figure style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={IMG3} alt={ALT3} width={1600} height={1600} loading="lazy" style={imgStyle} />
        <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>Store exclusives carry their own sticker: check it before you pay an exclusive price.</figcaption>
      </figure>
      {sections.slice(6).map(renderSection)}
      <h2 style={h2}>Where to find Star Wars collectibles in Canada</h2>
      <p style={p}>Browse our current <Link href="/shop?category=Star%20Wars" style={a}>Star Wars</Link> and <Link href="/shop?category=Funko%20Pop" style={a}>Funko Pop</Link> selection, or the whole <Link href="/shop" style={a}>shop</Link>, at The Shelf Cartel. Every listing has real photos and honest condition notes, and we ship across Canada and the USA.</p>
      <p style={{ ...p, color: '#fff', fontWeight: 700 }}>Next step: choose one line (Black Series, Vintage Collection or Funko Pop), list the Mando and Grogu pieces you really want, and check sold prices before you buy.</p>
      <nav aria-label="Related reading"><h2 style={h2}>Related reading</h2>
      <ul style={{ ...p, paddingLeft: 22 }}>
        <li style={{ marginBottom: 6 }}><Link href="/blog/star-wars-marvel-legends-collecting-guide-canada" style={a}>Star Wars and Marvel Legends Collecting Guide</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/funko-pop-chase-exclusives-holiday-guide-canada" style={a}>Funko Pop Chase and Exclusives: How to Read the Box</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/lego-star-wars-sets-collecting-guide-canada" style={a}>LEGO Star Wars Sets Collecting Guide</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/how-to-spot-fake-bootleg-collectibles-canada" style={a}>How to Spot Fake and Bootleg Collectibles</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/how-to-check-collectible-value-sold-listings-canada" style={a}>How to Check What a Collectible Is Really Worth</Link></li>
        <li style={{ marginBottom: 6 }}><Link href="/blog/diecast-funko-storage-display-guide-canada" style={a}>Storage and Display Guide for Diecast and Funko</Link></li>
      </ul></nav>
    </article>
  )
}
