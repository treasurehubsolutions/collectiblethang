export const dynamic = 'force-dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { getProducts, getCategories, getCatMeta } from '../../lib/products'
import AddToCartBtn from '../../components/AddToCartBtn'
import { cleanTitle } from '../../lib/seo'
import { BLOG_GUIDES } from '../../lib/blog-guides'
import { ebaySize } from '../../lib/img'

// ?page= toujours ramene a un entier >= 1
const pageNumber = v => Math.max(parseInt(v, 10) || 1, 1)

export async function generateMetadata({ searchParams }) {
  const category = searchParams?.category || ''
  const BASE = 'https://theshelfcartel.com'
  if (searchParams?.search) {
    return {
      title: `Search results | The Shelf Cartel`,
      robots: { index: false, follow: true },
      alternates: { canonical: `${BASE}/shop` },
    }
  }
  // Pages 2 et suivantes : chacune a sa propre URL canonique et son titre.
  // Les versions triees (?sort=) continuent de pointer vers la page 1.
  const page = searchParams?.sort ? 1 : pageNumber(searchParams?.page)
  const suffix = page > 1 ? ` - Page ${page}` : ''
  if (!category) {
    return {
      title: `Shop Toys & Collectibles in Canada${suffix} | The Shelf Cartel`,
      description: 'Shop Hot Wheels, Star Wars, Marvel, Funko Pop, LEGO and more. Carefully inspected collectibles shipped from Quebec to Canada and the USA.',
      alternates: { canonical: page > 1 ? `${BASE}/shop?page=${page}` : `${BASE}/shop` },
    }
  }
  return {
    title: `${category} for Sale in Canada${suffix} | The Shelf Cartel`,
    description: metaDesc(category),
    alternates: { canonical: `${BASE}/shop?category=${encodeURIComponent(category)}${page > 1 ? `&page=${page}` : ''}` },
  }
}

const CAT_TEXT = {
  'Hot Wheels': 'Looking for Hot Wheels in Canada? Browse mainline cars, treasure hunts and loose and carded finds, each listed with an honest condition grade. Perfect for starting a collection or filling the gaps in one.',
  'Hot Wheels Premium': 'Hot Wheels Premium cars (Car Culture, Boulevard, Pop Culture and more) feature metal bases and rubber tires for a more detailed, collector-grade display piece. Check the card and the series name in each listing before you buy.',
  'Funko Pop': 'Shop Funko Pop vinyl figures in Canada, from popular franchises to hard-to-find pieces. Box condition matters to collectors, so every listing shows the real box in the photos and notes any wear.',
  'Star Wars': 'Star Wars figures, vehicles and collectibles from vintage to modern lines. Each listing notes the condition, packaging and completeness so you know exactly what is coming to your door.',
  'Marvel': 'Marvel collectibles for fans and collectors: action figures, vinyl figures and more featuring heroes and villains from the comics and films. Honest condition on every item.',
  'LEGO': 'Shop LEGO sets and pieces in Canada. Listings state whether a set is sealed, open box or used, so you can buy with confidence for building, gifting or collecting.',
  'Matchbox': 'Matchbox die-cast vehicles for collectors of all ages, from everyday models to special series. Carefully inspected, photographed and shipped with care.',
  'Transformers': 'Transformers figures from classic Generation 1 styles to modern lines. Check each listing for condition, accessories and completeness before you add it to your collection.',
  'Pokémon': 'Pokémon collectibles and merchandise for trainers and collectors. Each item is described with its real condition and photographed so you see exactly what you are buying.',
  'DC Comics': 'DC Comics collectibles: Batman, Superman and Justice League figures and more. Each listing notes the condition and packaging so you know what you are getting.',
  'WWE & Wrestling': 'WWE and wrestling figures for fans and collectors, from ring-ready action figures to rarer pieces. Condition, packaging and accessories are described on every listing.',
  'McFarlane Figures': 'McFarlane Toys figures with detailed sculpts and posable bodies, from DC Multiverse to other licensed lines. Check each listing for condition, accessories and packaging.',
  'Hallmark Ornaments': 'Hallmark Keepsake ornaments for collectors and gift givers. Listings show the box condition and any wear so you can buy with confidence, especially around the holidays.',
  'TMNT': 'Teenage Mutant Ninja Turtles figures and collectibles, from vintage-style pieces to modern lines. Honest condition and clear photos on every item.',
  'GI Joe': 'G.I. Joe action figures and vehicles for collectors, from classic favourites to newer lines. Each listing notes completeness, condition and packaging.',
  'VHS Tapes': 'VHS tapes for collectors and movie fans: horror, action, family films and more. Listings describe the tape and case condition so you know what to expect.',
  'DVD & Blu-ray': 'DVDs and Blu-rays for movie lovers and collectors, including harder-to-find titles. Disc and case condition are noted on every listing.',
  'Hockey': 'Hockey collectibles for fans, from memorabilia to figures and keepsakes. Condition is described clearly and every item is photographed.',
  'Diecast & Scale Models': 'Diecast and scale model vehicles for display and collecting. Each listing notes the scale, condition and packaging so you can choose with confidence.',
  'Video Games': 'Retro and modern video games for collectors and players. Listings state the platform and condition, and show the real item in the photos.',
  'Jurassic Park / World': 'Jurassic Park and Jurassic World figures and collectibles for dinosaur fans and collectors, with condition and completeness noted on every listing.',
  'Collectibles': 'A mix of collectibles from many lines and eras. Each item is inspected, photographed and described with its real condition.',
  'DEALS': 'Deals on toys and collectibles: bundles, lots and discounted pieces for budget-minded collectors. Quantities are limited, so check back often for new additions.',
}

// Descriptions meta dediees (<=160 car.) pour les categories dont la 1re phrase de CAT_TEXT est trop longue ou coupee.
const CAT_META = {
  'Hot Wheels': 'Hot Wheels mainline cars, treasure hunts and carded finds, each with an honest condition grade. Shipped from Quebec to Canada and the USA. 30-day returns.',
  'Hot Wheels Premium': 'Hot Wheels Premium cars (Car Culture, Boulevard, Pop Culture) with metal bases and rubber tires. Shipped from Quebec to Canada and the USA. 30-day returns.',
  'Marvel': 'Marvel action figures, vinyl figures and collectibles with honest condition on every item. Shipped from Quebec to Canada and the USA. 30-day returns.',
  'McFarlane Figures': 'McFarlane Toys figures with detailed sculpts, from DC Multiverse to other licensed lines. Shipped from Quebec to Canada and the USA. 30-day returns.',
  'Jurassic Park / World': 'Jurassic Park and Jurassic World figures and collectibles, condition noted on every listing. Shipped from Quebec to Canada and the USA. 30-day returns.',
  'GI Joe': 'G.I. Joe action figures and vehicles for collectors, with condition noted on each listing. Shipped from Quebec to Canada and the USA. 30-day returns.',
}

function metaDesc(category) {
  if (CAT_META[category]) return CAT_META[category]
  const txt = CAT_TEXT[category]
  const base = txt ? txt.split('. ')[0].replace(/\.$/, '') + '. ' : `Shop ${category} collectibles. `
  return `${base}Shipped from Quebec to Canada and the USA. 30-day returns.`.slice(0, 200)
}

export default async function ShopPage({ searchParams }) {
  const category = searchParams?.category || ''
  const search = searchParams?.search || ''
  const sort = searchParams?.sort || ''
  const page = pageNumber(searchParams?.page)
  const [{ items, total, totalPages }, categories] = await Promise.all([
    getProducts({ category, search, sort, page }),
    getCategories()
  ])
  const meta = category ? getCatMeta(category) : null

  function buildHref(params) {
    const q = new URLSearchParams({ ...(category&&{category}), ...(sort&&{sort}), ...(search&&{search}), ...params })
    // Liens internes identiques a l'URL canonique : pas de page=1, espaces en %20
    if (q.get('page') === '1') q.delete('page')
    const s = q.toString().replace(/\+/g, '%20')
    return s ? `/shop?${s}` : '/shop'
  }

  const BASE = 'https://theshelfcartel.com'
  const crumbs = [{ '@type':'ListItem', position:1, name:'Home', item:BASE },
    { '@type':'ListItem', position:2, name:'Shop', item:`${BASE}/shop` }]
  if (category) crumbs.push({ '@type':'ListItem', position:3, name:category, item:`${BASE}/shop?category=${encodeURIComponent(category)}` })
  const faq = category ? [
    { q:`Where do you ship ${category} orders from?`, a:'Every order ships from Quebec, Canada, to addresses in Canada and the USA.' },
    { q:'Can I return an item?', a:'Yes. Items can be returned within 30 days under our return policy. See the Returns page for the details.' },
    { q:'How is the condition of each item described?', a:'Every listing shows the real item in the photos and states its condition, so you know exactly what you are buying.' },
  ] : []
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:crumbs },
    ...(faq.length ? [{ '@context':'https://schema.org', '@type':'FAQPage',
      mainEntity: faq.map(f=>({ '@type':'Question', name:f.q, acceptedAnswer:{ '@type':'Answer', text:f.a } })) }] : []),
    { '@context':'https://schema.org', '@type':'ItemList',
      itemListElement: (items||[]).slice(0,24).map((p,i)=>({ '@type':'ListItem', position:i+1, url:`${BASE}/product/${p.id}`, name:p.title })) },
  ]

  return (
    <div style={{maxWidth:1300,margin:'0 auto',padding:'16px 16px'}}>
      {!search && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g,'\\u003c')}} />}

      {/* Search bar - always visible */}
      <form action="/shop" role="search" style={{marginBottom:12,display:'flex',gap:0}}>
        <input name="search" type="search" aria-label="Search the shop" defaultValue={search} placeholder="Search..."
          style={{flex:1,padding:'10px 14px',background:'#0f0f1c',border:'1px solid #1c1c30',borderRight:'none',borderRadius:'6px 0 0 6px',color:'#eee',fontSize:14,outline:'none'}}/>
        <button type="submit" style={{padding:'10px 18px',background:'#cc1100',color:'#fff',border:'none',borderRadius:'0 6px 6px 0',fontWeight:700,fontSize:13,cursor:'pointer'}}>Search</button>
      </form>

      <style>{`
        .shop-layout{display:block}
        .shop-side{display:none}
        @media (min-width:900px){
          .shop-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:20px;align-items:start}
          .shop-side{display:block;position:sticky;top:150px;max-height:calc(100vh - 170px);overflow-y:auto}
          .shop-pills{display:none !important}
          .shop-mobile-cats{display:none !important}
        }
      `}</style>
      <div className="shop-layout">
      <aside className="shop-side" aria-label="Shop categories">
        <div style={{fontFamily:'Bebas Neue',fontSize:18,letterSpacing:1.5,color:'#e8b820',marginBottom:8}}>CATEGORIES</div>
        <Link href="/shop" aria-current={!category ? 'true' : undefined} style={{display:'flex',justifyContent:'space-between',padding:'8px 10px',marginBottom:2,borderRadius:6,fontSize:13,textDecoration:'none',background:!category?'#cc1100':'transparent',color:!category?'#fff':'#c4c4d0',fontWeight:!category?700:400}}>
          <span>All</span>
        </Link>
        {categories.map(([cat,n])=>{
          const m = getCatMeta(cat)
          const on = category===cat
          return (
            <Link key={cat} href={buildHref({category:cat,page:1})} aria-current={on ? 'true' : undefined} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,padding:'8px 10px',marginBottom:2,borderRadius:6,fontSize:13,textDecoration:'none',background:on?m.color:'transparent',color:on?'#fff':'#c4c4d0',fontWeight:on?700:400,borderLeft:`3px solid ${m.color}`}}>
              <span>{m.emoji} {cat}</span>
              <span style={{fontSize:11,opacity:.7}}>{n}</span>
            </Link>
          )
        })}
      </aside>
      <div style={{minWidth:0}}>
      {/* Mobile: bouton "Categories" qui ouvre la liste complete (cache sur ordinateur) */}
      <details className="shop-mobile-cats" style={{marginBottom:12,background:'#0f0f1c',border:'1px solid #1c1c30',borderRadius:8}}>
        <summary style={{cursor:'pointer',padding:'11px 14px',fontSize:14,fontWeight:700,color:'#e8b820',listStyle:'none'}}>{'☰ Categories'}{category ? ` · ${category}` : ''}</summary>
        <div style={{padding:'4px 8px 10px',display:'flex',flexDirection:'column',gap:2}}>
          <Link href="/shop" style={{display:'flex',justifyContent:'space-between',padding:'10px 10px',borderRadius:6,fontSize:14,textDecoration:'none',background:!category?'#cc1100':'transparent',color:!category?'#fff':'#c4c4d0',fontWeight:!category?700:400}}>
            <span>All</span>
          </Link>
          {categories.map(([cat,n])=>{
            const m = getCatMeta(cat)
            const on = category===cat
            return (
              <Link key={cat} href={buildHref({category:cat,page:1})} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,padding:'10px 10px',borderRadius:6,fontSize:14,textDecoration:'none',background:on?m.color:'transparent',color:on?'#fff':'#c4c4d0',fontWeight:on?700:400,borderLeft:`3px solid ${m.color}`}}>
                <span>{m.emoji} {cat}</span>
                <span style={{fontSize:12,opacity:.7}}>{n}</span>
              </Link>
            )
          })}
        </div>
      </details>
      {/* Mobile: horizontal category pills */}
      <nav className="shop-pills" aria-label="Categories" style={{overflowX:'auto',marginBottom:12,display:'flex',gap:6,paddingBottom:4}}>
        <CatPill href="/shop" on={!category}>All</CatPill>
        {categories.map(([cat,n])=>{
          const m = getCatMeta(cat)
          return <CatPill key={cat} href={buildHref({category:cat,page:1})} on={category===cat} color={m.color}>{m.emoji} {cat}</CatPill>
        })}
      </nav>

      {/* Sort pills */}
      <div role="group" aria-label="Sort products" style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:14}}>
        {[['','Default'],['new','New'],['popular','Popular'],['sold','Best sellers'],['price_asc','Price ↑'],['price_desc','Price ↓']].map(([v,l])=>(
          <SortPill key={v} href={buildHref({sort:v,page:1})} on={sort===v}>{l}</SortPill>
        ))}
        <span style={{marginLeft:'auto',fontSize:12,color:'#9a9aa8',alignSelf:'center'}}>
          <strong style={{color:'#aaa'}}>{total.toLocaleString()}</strong> items
        </span>
      </div>

      {/* Page heading (always one h1) */}
      {!meta && (
        <h1 style={{fontFamily:'Bebas Neue',fontSize:20,letterSpacing:1.5,color:'#fff',marginBottom:12}}>
          {search ? `Search results for "${search}"` : 'Toys & Collectibles'}
        </h1>
      )}
      {/* Category header */}
      {meta && (
        <h1 style={{fontFamily:'Bebas Neue',fontSize:20,letterSpacing:1.5,color:'#fff',marginBottom:12}}>
          {meta.emoji} {category}
        </h1>
      )}
      {meta && (
        <p style={{color:'#9a9ab0',fontSize:14,lineHeight:1.6,marginBottom:16,maxWidth:820}}>
          {CAT_TEXT[category] || `Browse our ${category} collection: authentic collectibles, carefully inspected, photographed and packed with care.`} Every listing shows the real condition. Shipping from Quebec to Canada and the USA, with a 30-day return policy.
        </p>
      )}

      {/* Pagination (top) : les numeros de page visibles aussi au-dessus de la grille */}
      {totalPages>1&&(
        <nav aria-label="Pagination (top)" style={{display:'flex',gap:4,justifyContent:'center',margin:'0 0 14px',flexWrap:'wrap'}}>
          {page>1&&<PG href={buildHref({page:page-1})} label="Previous page">‹</PG>}
          {Array.from({length:totalPages},(_,i)=>i+1).filter(n=>n===1||n===totalPages||Math.abs(n-page)<=2).map((n,i,arr)=>[
            arr[i-1]&&n-arr[i-1]>1?<span key={`e${n}`} style={{padding:'6px 8px',color:'#9a9aa8'}} aria-hidden="true">…</span>:null,
            <PG key={n} href={buildHref({page:n})} on={n===page} label={`Page ${n}`}>{n}</PG>
          ])}
          {page<totalPages&&<PG href={buildHref({page:page+1})} label="Next page">›</PG>}
        </nav>
      )}

      {/* Product grid — full width, no sidebar */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:10}}>
        {items.map(p => {
          const m = getCatMeta(p.category)
          const isNew = p.condition==='New'||p.condition==='Brand New'
          return (
            <div key={p.id} style={{background:'#0f0f1c',border:'1px solid #1c1c30',borderRadius:8,overflow:'hidden',display:'flex',flexDirection:'column',position:'relative'}}>
              <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:m.color,zIndex:1}}/>
              <Link href={`/product/${p.id}`} aria-label={p.title} style={{textDecoration:'none'}}>
                <div style={{position:'relative',aspectRatio:'1',background:'#07070f'}}>
                  {p.photos?.[0]
                    ? <Image src={ebaySize(p.photos[0], 400)} alt={cleanTitle(p.title, 125)} fill style={{objectFit:'contain',padding:8}} unoptimized/>
                    : <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:40}}>{m.emoji}</div>}
                  {isNew&&<span style={{position:'absolute',bottom:4,left:4,background:'#166534',color:'#86efac',fontSize:9,fontWeight:700,padding:'2px 5px',borderRadius:3}}>NEW</span>}
                  {p.condition==='Open box'&&<span style={{position:'absolute',bottom:4,left:4,background:'#713f12',color:'#fde68a',fontSize:9,fontWeight:700,padding:'2px 5px',borderRadius:3}}>OPEN BOX</span>}
                  {p.watchers>10&&<span style={{position:'absolute',top:4,right:4,background:'rgba(204,17,0,.9)',color:'#fff',fontSize:9,fontWeight:700,padding:'2px 5px',borderRadius:3}}>🔥{p.watchers}</span>}
                </div>
              </Link>
              <div style={{padding:'8px 9px',flex:1,display:'flex',flexDirection:'column'}}>
                <div style={{fontSize:10,color:m.color,textTransform:'uppercase',letterSpacing:'0.06em',fontWeight:700,marginBottom:3}}>{p.category}</div>
                <Link href={`/product/${p.id}`} style={{textDecoration:'none'}}>
                  <div style={{fontSize:11,fontWeight:500,lineHeight:1.35,flex:1,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden',color:'#c4c4d0',marginBottom:7}}>{p.title}</div>
                </Link>
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:4,marginTop:'auto',flexWrap:'wrap'}}>
                  <span style={{fontFamily:'Bebas Neue',fontSize:16,color:'#d4a800'}}>{p.currency==='CAD'?'CA$':'$'}{p.price.toFixed(2)}</span>
                  <AddToCartBtn product={p}/>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pagination */}
      {totalPages>1&&(
        <nav aria-label="Pagination" style={{display:'flex',gap:4,justifyContent:'center',marginTop:32,flexWrap:'wrap'}}>
          {page>1&&<PG href={buildHref({page:page-1})} label="Previous page">‹</PG>}
          {Array.from({length:totalPages},(_,i)=>i+1).filter(n=>n===1||n===totalPages||Math.abs(n-page)<=2).map((n,i,arr)=>[
            arr[i-1]&&n-arr[i-1]>1?<span key={`e${n}`} style={{padding:'6px 8px',color:'#9a9aa8'}} aria-hidden="true">…</span>:null,
            <PG key={n} href={buildHref({page:n})} on={n===page} label={`Page ${n}`}>{n}</PG>
          ])}
          {page<totalPages&&<PG href={buildHref({page:page+1})} label="Next page">›</PG>}
        </nav>
      )}
      {/* Category FAQ (matches the FAQPage JSON-LD above) - under the pagination, collapsed */}
      {faq.length>0 && !search && (
        <section aria-label="Frequently asked questions" style={{marginTop:40,maxWidth:820}}>
          <h2 style={{fontFamily:'Bebas Neue',fontSize:18,letterSpacing:1.2,color:'#fff',marginBottom:10}}>{category} FAQ</h2>
          {faq.map(f=>(
            <details key={f.q} style={{marginBottom:8,borderBottom:'1px solid #1c1c30',paddingBottom:8}}>
              <summary style={{fontSize:13,fontWeight:700,color:'#c4c4d0',cursor:'pointer'}}>{f.q}</summary>
              <p style={{fontSize:13,lineHeight:1.6,color:'#9a9ab0',margin:'6px 0 0'}}>{f.a}</p>
            </details>
          ))}
        </section>
      )}

      {/* Related blog guides (internal links) */}
      {category && !search && BLOG_GUIDES[category] && (
        <nav aria-label="Related guides" style={{marginTop:28,fontSize:13,color:'#9a9aa8',lineHeight:1.8}}>
          <span style={{fontWeight:700,color:'#c4c4d0'}}>Related guides: </span>
          {BLOG_GUIDES[category].map(([slug,label],i)=>(
            <span key={slug}>{i>0&&' · '}<Link href={`/blog/${slug}`} style={{color:'#e8b820'}}>{label}</Link></span>
          ))}
        </nav>
      )}

      </div>
      </div>
    </div>
  )
}

function CatPill({href, on, color, children}) {
  return (
    <Link href={href} aria-current={on ? 'true' : undefined} style={{
      display:'inline-flex',alignItems:'center',gap:4,
      padding:'6px 12px',borderRadius:20,fontSize:12,
      whiteSpace:'nowrap',textDecoration:'none',flexShrink:0,
      background: on ? (color||'#cc1100') : '#0f0f1c',
      color: on ? '#fff' : '#a0a0ae',
      border: `1px solid ${on ? (color||'#cc1100') : '#1c1c30'}`,
      fontWeight: on ? 700 : 400,
    }}>
      {children}
    </Link>
  )
}

function SortPill({href, on, children}) {
  return (
    <Link href={href} aria-current={on ? 'true' : undefined} style={{
      padding:'5px 12px',borderRadius:5,fontSize:11,
      background: on ? '#cc1100' : '#0f0f1c',
      color: on ? '#fff' : '#9a9aa8',
      border:`1px solid ${on?'#cc1100':'#1c1c30'}`,
      fontWeight: on ? 700 : 400,
      textDecoration:'none',whiteSpace:'nowrap',
    }}>
      {children}
    </Link>
  )
}

function PG({href, on, children, label}) {
  return (
    <Link href={href} aria-label={label} aria-current={on ? 'page' : undefined} style={{
      padding:'8px 13px',display:'flex',alignItems:'center',
      borderRadius:5,fontSize:13,
      background: on ? '#cc1100' : '#0f0f1c',
      color: on ? '#fff' : '#a0a0ae',
      border:'1px solid #1c1c30',
      fontWeight: on ? 800 : 400,
      textDecoration:'none',minWidth:38,justifyContent:'center'
    }}>
      {children}
    </Link>
  )
}
