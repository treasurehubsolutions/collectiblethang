'use client'
import { useState } from 'react'
import { useCart } from './CartProvider'
import { cleanTitle } from '../lib/seo'
import { ebaySize } from '../lib/img'

export default function ProductClient({ product: parent, variants = [] }) {
  const { addItem } = useCart()
  const [mainImg, setMainImg] = useState(0)
  const [added, setAdded] = useState(false)
  // « You Pick » (briquets Fast & Furious Backfire) : la vignette choisie remplace prix, stock, titre, photos et ce qui va au panier
  const allPhotos = parent.photos || []
  const firstFree = variants.findIndex(v => !v.soldOut)
  // Aucun choix au depart : le client doit choisir son style avant d'ajouter au panier
  const [pick, setPick] = useState(variants.length === 1 ? 0 : null)
  const sel = variants.length && pick != null ? variants[pick] : null
  const mustPick = variants.length > 1 && !sel
  const carPhotos = k => allPhotos.filter(u => u.includes(`ffbf-${k}-`))
  const commonPhotos = allPhotos.filter(u => !/ffbf-(supra|eclipse|skyline|s2000)-/.test(u))
  const p = sel ? { ...parent, ...sel, photos: [...carPhotos(sel.key), ...commonPhotos] } : parent
  function choose(i) { setPick(i); setMainImg(0); setAdded(false) }

  const CAT_META = {
    'Hot Wheels':{emoji:'🚗',color:'#e8272a'},
    'Hot Wheels Premium':{emoji:'🏎️',color:'#ff6b00'},
    'Star Wars':{emoji:'⚔️',color:'#ffe81f'},
    'Marvel':{emoji:'⚡',color:'#ec1d24'},
    'DC Comics':{emoji:'🦇',color:'#0078f0'},
    'Transformers':{emoji:'🤖',color:'#a020f0'},
    'Jurassic Park / World':{emoji:'🦕',color:'#4caf50'},
    'WWE & Wrestling':{emoji:'🏆',color:'#ffd700'},
    'Hallmark Ornaments':{emoji:'🎄',color:'#dc2626'},
    'McFarlane Figures':{emoji:'💀',color:'#6b7280'},
    'VHS Tapes':{emoji:'📼',color:'#64748b'},
    'Action Figures':{emoji:'🦸',color:'#7c3aed'},
    'Collectibles':{emoji:'🏺',color:'#a78bfa'},
  }
  const m = CAT_META[p.category] || {emoji:'🛍️',color:'#6b7280'}
  const photos = p.photos || []
  const altBase = cleanTitle(p.title, 110)

  // Meme regle que le paiement : produit desactive ou sans stock = pas d'ajout au panier
  const soldOut = (variants.length && firstFree < 0) || p.enabled === false || (p.stock != null && p.stock <= 0)

  function handleAdd() {
    if (soldOut || mustPick) return
    addItem(p)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:40,alignItems:'start'}}>
      {/* Images */}
      <div>
        <div style={{aspectRatio:'1',background:'#0f0f1c',border:'1px solid #1c1c30',borderRadius:12,overflow:'hidden',marginBottom:10,position:'relative'}}>
          {photos[mainImg]
            ? <img src={ebaySize(photos[mainImg], 960)} alt={`${altBase}${p.category ? ' - ' + p.category : ''}${p.condition ? ' (' + p.condition + ')' : ''}`} width={800} height={800} fetchPriority="high" decoding="async" style={{width:'100%',height:'100%',objectFit:'contain',padding:16}}/>
            : <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:80}}>{m.emoji}</div>}
        </div>
        {photos.length > 1 && (
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {photos.map((ph,i) => (
              <div key={i} onClick={() => setMainImg(i)}
                style={{width:60,height:60,borderRadius:6,overflow:'hidden',background:'#0f0f1c',border:`2px solid ${i===mainImg?m.color:'#1c1c30'}`,cursor:'pointer',flexShrink:0}}>
                <img src={ebaySize(ph, 140)} alt={`${altBase} - photo ${i+1} of ${photos.length}`} width={60} height={60} loading="lazy" style={{width:'100%',height:'100%',objectFit:'contain',padding:4}}/>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <div style={{fontSize:11,color:m.color,textTransform:'uppercase',letterSpacing:'0.1em',fontWeight:700,marginBottom:8}}>{p.category}</div>
        <h1 style={{fontSize:'clamp(18px,2.5vw,26px)',fontWeight:800,lineHeight:1.3,marginBottom:16,color:'#fff'}}>{cleanTitle(p.title, 200) || p.title}</h1>

        <div style={{display:'flex',alignItems:'baseline',gap:12,marginBottom:20}}>
          <span style={{fontFamily:'Bebas Neue',fontSize:40,color:'#f0c030'}}>{mustPick ? `From CA$${Math.min(...variants.filter(v => !v.soldOut).map(v => Number(v.price)).concat([Number(p.price)])).toFixed(2)}` : `CA$${p.price?.toFixed(2)}`}</span>
          {p.condition && <span style={{background:'rgba(74,222,128,.1)',color:'#4ade80',border:'1px solid rgba(74,222,128,.2)',padding:'3px 10px',borderRadius:4,fontSize:11,fontWeight:700}}>{p.condition}</span>}
        </div>

        {String(p.ebay_id || '').startsWith('FFBACKFIRE_') && (
          <div style={{marginBottom:16,padding:'10px 14px',borderRadius:6,background:'rgba(232,184,32,.08)',border:'1px solid rgba(232,184,32,.35)',color:'#e8b820',fontSize:13,fontWeight:700,lineHeight:1.5}}>
            ⚠️ Free delivery doesn't apply to this product.<br/>
            <span style={{color:'#c8c8d4',fontWeight:500}}>Shipping: CA$35 per vehicle, Canada and USA only (no Hawaii, Alaska, Puerto Rico, US territories or military addresses).</span>
          </div>
        )}

        {variants.length > 1 && (
          <div style={{marginBottom:14}}>
            <div style={{fontFamily:'Bebas Neue',fontSize:24,letterSpacing:1.5,color:'#e8b820',marginBottom:8}}>Pick your style{sel ? ` : ${sel.label}` : ''}</div>
            <select value={pick == null ? '' : String(pick)} onChange={e => e.target.value !== '' && choose(Number(e.target.value))}
              style={{width:'100%',background:'#0f0f1c',color:'#fff',border:`2px solid ${sel ? '#e8b820' : '#cc1100'}`,borderRadius:8,padding:'12px 10px',fontSize:15,fontWeight:700,marginBottom:10,cursor:'pointer'}}>
              <option value="">▼ Pick your style</option>
              {variants.map((v, i) => (
                <option key={v.id} value={String(i)} disabled={v.soldOut}>{v.label} - {v.soldOut ? 'Sold out' : `CA$${Number(v.price).toFixed(2)}`}</option>
              ))}
            </select>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8}}>
              {variants.map((v, i) => {
                const th = carPhotos(v.key)[0]
                return (
                  <button key={v.id} type="button" onClick={() => !v.soldOut && choose(i)} disabled={v.soldOut} aria-pressed={i === pick} title={v.label + (v.soldOut ? ' (sold out)' : '')}
                    style={{background:'#0f0f1c',border:`2px solid ${i === pick ? m.color : '#1c1c30'}`,borderRadius:8,padding:4,cursor:v.soldOut?'not-allowed':'pointer',opacity:v.soldOut?0.4:1,textAlign:'center'}}>
                    <div style={{aspectRatio:'1',background:'#07070f',borderRadius:6,overflow:'hidden',marginBottom:4}}>
                      {th && <img src={th} alt={v.label} width={80} height={80} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover'}}/>}
                    </div>
                    <div style={{fontSize:10,color:'#ddd',lineHeight:1.2}}>{v.label}</div>
                    <div style={{fontSize:10,color:'#f0c030',fontWeight:700}}>{v.soldOut ? 'Sold out' : `CA$${Number(v.price).toFixed(2)}`}</div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <button onClick={handleAdd} disabled={soldOut || mustPick}
          style={{width:'100%',background:soldOut?'#333':mustPick?'#2a2a3a':added?'#166534':'#cc1100',color:'#fff',border:mustPick?'2px dashed #e8b820':'none',borderRadius:10,padding:'16px',fontWeight:800,fontSize:16,cursor:(soldOut||mustPick)?'not-allowed':'pointer',marginBottom:12,transition:'background .3s'}}>
          {soldOut ? 'Sold out' : mustPick ? '👆 Pick your style first' : added ? `✓ ${sel ? sel.label : 'Item'} added to cart!` : `🛒 Add ${sel ? sel.label : ''} to Cart`.replace('  ', ' ')}
        </button>

        <div style={{background:'#0f0f1c',border:'1px solid #1c1c30',borderRadius:8,padding:'14px 16px'}}>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {[['Condition', p.condition || 'N/A'],['Category', p.category],['Stock', soldOut ? 'Sold out' : `${p.stock} available`],['SKU', p.sku || p.id]].map(([k,v]) => (
              <div key={k} style={{display:'flex',justifyContent:'space-between',fontSize:12}}>
                <span style={{color:'#555'}}>{k}</span>
                <span style={{color:'#aaa',fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {p.description && (
          <div style={{marginTop:16,background:'#0f0f1c',border:'1px solid #1c1c30',borderRadius:8,padding:'14px 16px'}}>
            <div style={{fontSize:11,color:m.color,textTransform:'uppercase',letterSpacing:'0.1em',fontWeight:700,marginBottom:8}}>Description</div>
            <div style={{maxHeight:160,overflowY:'auto',paddingRight:4}}>
              <p style={{fontSize:13,color:'#bbb',lineHeight:1.7,margin:0}}>{p.description}</p>
            </div>
          </div>
        )}

        <div style={{marginTop:16,fontSize:12,color:'#555',lineHeight:1.8}}>
          📦 Ships from Quebec, Canada<br/>
          🇨🇦 Canada & USA shipping available<br/>
          ↩️ 30-day return policy<br/>
          🔒 Secure payment via Stripe
        </div>
      </div>
    </div>
  )
}
