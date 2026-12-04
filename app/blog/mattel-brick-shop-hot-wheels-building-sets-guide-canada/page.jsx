import Link from 'next/link'

const BASE = 'https://theshelfcartel.com'
const TITLE = 'Mattel Brick Shop Hot Wheels: Which Building Set Belongs on Your Shelf?'
const DESC = 'Speed, Elite, Premium and the new Hot Wheels Racer Series announced for January 2027: scales, ages, piece counts and what to check before you buy Mattel Brick Shop sets in Canada.'
const SEO_TITLE = 'Mattel Brick Shop Hot Wheels Guide'
const SEO_DESC = 'Speed, Elite, Premium and the new Racer Series: Mattel Brick Shop Hot Wheels scales, ages, piece counts and buying checks for Canada.'
const SLUG = 'mattel-brick-shop-hot-wheels-building-sets-guide-canada'
const IMG_CIVIC = 'https://i.ebayimg.com/images/g/ouIAAeSwVVVpipuc/s-l1600.jpg'
const ALT_CIVIC = 'Boxed Mattel Brick Shop Hot Wheels Custom 1990 Honda Civic EF building set in teal, 248 pieces, photographed by The Shelf Cartel'
const IMG_NSX = 'https://i.ebayimg.com/images/g/DAsAAeSwHgZo9X2S/s-l1600.jpg'
const ALT_NSX = 'Boxed Mattel Brick Shop Hot Wheels 1990 Acura NSX building set in red, 876 pieces, photographed by The Shelf Cartel'
const IMG_SUPRA = 'https://i.ebayimg.com/images/g/iF4AAeSwstBqcieH/s-l1600.jpg'
const ALT_SUPRA = 'Front of the box of the Mattel Brick Shop Hot Wheels 1994 Toyota Supra MKIV building set in black, 824 pieces, photographed by The Shelf Cartel'
const IMG_SUPRA_BACK = 'https://i.ebayimg.com/images/g/Al8AAeSwxMpqcieX/s-l1600.jpg'
const ALT_SUPRA_BACK = 'Back of the box of the Mattel Brick Shop Hot Wheels 1994 Toyota Supra MKIV set showing the built model and its features, photographed by The Shelf Cartel'

export const metadata = {
  title: `${SEO_TITLE} | The Shelf Cartel`,
  description: SEO_DESC,
  alternates: { canonical: `${BASE}/blog/${SLUG}` },
  openGraph: { title: SEO_TITLE, description: SEO_DESC, type: 'article', url: `${BASE}/blog/${SLUG}`, siteName: 'The Shelf Cartel', locale: 'en_CA',
    images: [{ url: IMG_CIVIC, width: 1599, height: 1199, alt: ALT_CIVIC }] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESC, images: [IMG_CIVIC] },
}

const images = {
  civic: { src: IMG_CIVIC, alt: ALT_CIVIC, w: 1599, h: 1199, cap: 'A Speed Series box from our shop: the age mark, piece count and model name are printed along the bottom.' },
  nsx: { src: IMG_NSX, alt: ALT_NSX, w: 737, h: 503, cap: 'The larger 1990 Acura NSX set from our shop, marked 10+ and 876 pieces.' },
  supra: { src: IMG_SUPRA, alt: ALT_SUPRA, w: 707, h: 500, cap: 'The 1994 Toyota Supra MKIV set from our shop, marked 10+ and 824 pieces.' },
  supraBack: { src: IMG_SUPRA_BACK, alt: ALT_SUPRA_BACK, w: 716, h: 555, cap: 'Always ask for the back of the box: it shows the finished build and its features.' },
}

const sections = [
  { h: '1. What Mattel Brick Shop is', img: null, p: [
    'Mattel Brick Shop is a line of brick-built collector vehicles that Mattel launched in 2025, starting with Hot Wheels. Instead of buying a finished model, you assemble the car yourself and then display it. Mattel describes the sets as having real metal parts, and its launch announcement said every set comes with a matching 1:64 die-cast metal car.',
    'That mix is the appeal: Hot Wheels collectors get another version of a casting they know, and builders get a car with more shine than a plain brick model.'] },
  { h: '2. Speed, Elite and Premium: three sizes', img: 'civic', p: [
    'Published coverage of the line describes three main series. The easiest way to choose is to think about shelf space and building time before you think about the car.'], list: [
    'Speed Series: about 1:32 scale, ages 10 and up, usually a few hundred pieces. Our Custom 1990 Honda Civic EF box shows 248 pieces.',
    'Elite Series: about 1:16 scale, ages 10 and up, several hundred pieces. Our 1990 Acura NSX box shows 876 pieces and our 1994 Toyota Supra MKIV box shows 824.',
    'Premium Series: about 1:12 scale, ages 17 and up, the biggest builds. The Mercedes-Benz 300 SL was the Premium set at launch.'],
    after: 'Piece counts change from one car to the next, so read the front of the box for the exact set instead of relying on the series name.' },
  { h: '3. New for January 2027: the Hot Wheels Racer Series', img: 'nsx', p: [
    'On November 4, 2026, Mattel announced a smaller format called the Mattel Brick Shop Hot Wheels Racer Series. These are buildable 1:64 cars for ages 6 and up, announced as available as of January 2027 with a suggested retail price starting at $4.99. The announcement does not mention Canadian pricing or name retailers, so wait for a Canadian listing before you budget.',
    'Mattel lists a metal base plate, metal axles with rolling wheels and rubber-like tires. The first six models are:'], list: [
    '2024 Camaro ZL1 (29 pieces)',
    '2018 Audi TT RS (29 pieces)',
    'Maserati MCPura (27 pieces)',
    '1991 Acura NSX (29 pieces)',
    '1999 Honda S2000 (29 pieces)',
    'Hot Wheels Bone Shaker (28 pieces)'],
    after: 'Mattel says the series should grow to 20 models by the end of 2027. The Toy Book also reports that buyers will not know which car they have until they open it, so expect duplicates if you want the full set. Do not confuse these small builds with the larger sets: a similar car name can exist at very different sizes.' },
  { h: '4. Read the title carefully before you buy', img: 'supra', p: [
    'The same car name can appear on a mainline die-cast, a Premium die-cast, a small build and a large building set. Before you pay, confirm each of these points:'], list: [
    'The words Brick Shop, so you know you are buying a building set and not only a die-cast car.',
    'The series and approximate scale.',
    'The piece count printed on the box.',
    'The exact car, year and colour.',
    'Whether the set is sealed, opened, built or incomplete.'] },
  { h: '5. Check the box and the contents', img: 'supraBack', p: [
    'For a sealed set, ask for photos of the front, back, corners and seals. Look for crushed edges, tears, sticker residue and fading. A box with shelf wear can be a good deal if you plan to build it, but it matters if you collect sealed items.',
    'For an opened or built set, ask whether the instructions, spare parts, extra wheels, metal pieces and the exclusive die-cast car are all there. A missing metal part or car is much harder to replace than a common brick. If the seller has not counted the pieces, treat the set as incomplete when you decide what to pay.'] },
  { h: '6. Build it or keep it sealed?', img: null, p: [
    'Building is the point of the product, and a finished car makes a strong shelf display. Keeping it sealed preserves the box and the contents in their original state. Some collectors buy one of each, but it is fine to simply choose what you will enjoy. Treat any future resale value as uncertain: demand can change, and many sets may stay available for a long time.'] },
  { h: '7. Display, storage and gifting', img: null, p: [
    'Measure your shelf before moving up a size. Keep built models away from direct sun, heat and curious pets, and dust them with a soft dry brush. Store spare wheels and extra parts in a labelled bag with the instructions. If a set is a holiday gift, check the age mark on the box and order early enough for tracked delivery.'] },
  { h: '8. Compare sold prices and total cost', img: null, p: [
    'Search the exact set name and piece count, filter to sold listings and compare several recent sales. Asking prices only show what sellers hope for. Add shipping to every price, especially for large boxes, and confirm duties, taxes and delivery time when you order from outside Canada. A set announced but not yet released may be listed as a pre-order, so read the expected ship date.'] },
]

export default function Article() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESC,
    image: [IMG_CIVIC, IMG_NSX, IMG_SUPRA],
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    mainEntityOfPage: `${BASE}/blog/${SLUG}`,
    author: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
    publisher: { '@type': 'Organization', name: 'The Shelf Cartel', url: BASE },
  }
  const h2 = { fontFamily: 'Bebas Neue', fontSize: 26, letterSpacing: 1.5, color: '#e8b820', margin: '32px 0 10px' }
  const p = { color: '#c8c8d4', fontSize: 16, lineHeight: 1.75, margin: '0 0 12px' }
  const a = { color: '#e8b820' }
  const li = { marginBottom: 6 }
  return (
    <article style={{ maxWidth: 780, margin: '0 auto', padding: '32px 20px 64px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` }, { '@type': 'ListItem', position: 3, name: TITLE, item: `${BASE}/blog/${SLUG}` }] }) }} />
      <Link href="/blog" aria-label="Back to the blog" style={{ color: '#a0a0ae', fontSize: 13, textDecoration: 'none' }}>{'← Blog'}</Link>
      <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(32px,5vw,48px)', letterSpacing: 1.5, color: '#fff', lineHeight: 1.05, margin: '14px 0 16px' }}>{TITLE}</h1>
      <p style={p}>Hot Wheels cars you build brick by brick now come in several sizes, and a new pocket-sized series is on the way for January 2027. Here is how to tell the Mattel Brick Shop series apart, what to check on the box and how to buy the right set in Canada.</p>
      {sections.map(s => {
        const im = s.img ? images[s.img] : null
        return (
          <section key={s.h}>
            <h2 style={h2}>{s.h}</h2>
            {s.p.map((t, i) => <p key={i} style={p}>{t}</p>)}
            {s.list && <ul style={{ ...p, paddingLeft: 22 }}>{s.list.map(l => <li key={l} style={li}>{l}</li>)}</ul>}
            {s.after && <p style={p}>{s.after}</p>}
            {im && (
              <figure style={{ margin: '20px 0', textAlign: 'center' }}>
                <img src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" style={{ width: '100%', maxWidth: 520, height: 'auto', background: '#0f0f1c', borderRadius: 10 }} />
                <figcaption style={{ color: '#a0a0ae', fontSize: 13, marginTop: 6 }}>{im.cap}</figcaption>
              </figure>
            )}
          </section>
        )
      })}
      <h2 style={h2}>Shop Brick Shop sets in Canada</h2>
      <p style={p}>See the <Link href="/shop?search=brick%20shop" style={a}>Mattel Brick Shop sets</Link> currently in our shop, or browse all <Link href="/shop?category=Hot%20Wheels" style={a}>Hot Wheels</Link>. Check each listing for its condition and photos; we ship across Canada and the USA.</p>
      <p style={{ ...p, color: '#fff', fontWeight: 700 }}>Next step: measure your shelf, pick a series that fits it, then check the piece count and box photos before you order.</p>
      <nav aria-label="Related reading"><h2 style={h2}>Related reading</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          <li style={li}><Link href="/blog/hot-wheels-premium-vs-mainline" style={a}>Hot Wheels Premium vs Mainline</Link></li>
          <li style={li}><Link href="/blog/jdm-hot-wheels-collecting-guide-canada" style={a}>JDM Hot Wheels Collecting Guide</Link></li>
          <li style={li}><Link href="/blog/large-scale-diecast-model-cars-1-18-1-24-1-43-guide-canada" style={a}>Large-Scale Die-Cast Car Guide</Link></li>
          <li style={li}><Link href="/blog/lego-technic-sets-collecting-guide-canada" style={a}>LEGO Technic Sets Collecting Guide</Link></li>
          <li style={li}><Link href="/blog/keep-collectibles-in-box-or-open-them-guide-canada" style={a}>Keep Collectibles in the Box or Open Them?</Link></li>
          <li style={li}><Link href="/blog/how-to-check-collectible-value-sold-listings-canada" style={a}>How to Check a Collectible Value With Sold Listings</Link></li>
          <li style={li}><Link href="/blog/order-collectibles-early-holiday-shipping-canada-guide" style={a}>Order Early for the Holidays: Shipping Guide</Link></li>
        </ul>
      </nav>
    </article>
  )
}
