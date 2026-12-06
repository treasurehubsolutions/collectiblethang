'use client'
import { useState, useRef } from 'react'

const CATEGORIES = ['Hot Wheels','Hot Wheels Premium','Matchbox','Star Wars','Marvel','DC Comics','Transformers','Jurassic Park / World','WWE & Wrestling','GI Joe','TMNT','Power Rangers','Masters of the Universe','Sonic','Pokémon','Hallmark Ornaments','Funko Pop','McFarlane Figures','Disney & Pixar','LEGO','VHS Tapes','Bluray DVD','Video Games','Diecast & Scale Models','Action Figures','Dolls & Barbie','Hockey','Apparel','Collectibles']
const EMPTY = { title:'', description:'', price:'', currency:'CAD', condition:'New', category:'Action Figures', stock:'1', weight:'250', release_date:'', photos:[], enabled:true }

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pw, setPw] = useState('')
  const [savedPw, setSavedPw] = useState('')
  const [tab, setTab] = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [uploading, setUploading] = useState(false)
  const [showChangePw, setShowChangePw] = useState(false)
  const [newPw, setNewPw] = useState('')
  const [showDeleted, setShowDeleted] = useState(false)
  const [traffic, setTraffic] = useState(null)
  const [tDays, setTDays] = useState(30)
  const [tLoading, setTLoading] = useState(false)
  const fileRef = useRef()

  // Lit tout le catalogue, tranche par tranche (meme taille que dans app/api/admin/route.js)
  async function fetchAllProducts() {
    const all = []
    for (let from = 0; ; from += 500) {
      const res = await fetch('/api/admin?action=list&from=' + from, { headers: { 'x-admin-pw': pw } })
      if (res.status === 401) throw new Error('Mot de passe incorrect')
      const data = await res.json().catch(() => null)
      if (!res.ok || !Array.isArray(data)) throw new Error('Impossible de charger les produits (erreur ' + res.status + ')')
      all.push(...data)
      if (data.length < 500) break
    }
    // Un produit ajoute pendant le chargement decale les tranches : on retire les doublons
    return [...new Map(all.map(p => [p.id, p])).values()]
  }

  async function login() {
    try {
      setProducts(await fetchAllProducts())
      setAuth(true)
    } catch (e) { alert(e.message) }
  }

  function changePw() {
    setNewPw('')
    setShowChangePw(false)
    setMsg('Le mot de passe se change dans Vercel (variable ADMIN_PASSWORD), puis redeployer.')
    setTimeout(() => setMsg(''), 6000)
  }

  async function loadProducts() {
    setLoading(true)
    try { setProducts(await fetchAllProducts()) } catch (e) { alert(e.message) }
    setLoading(false)
  }

  async function loadOrders() {
    setLoading(true)
    const res = await fetch('/api/admin?action=orders', { headers: { 'x-admin-pw': pw } })
    const data = await res.json()
    setOrders(data || [])
    setLoading(false)
  }

  async function loadTraffic(days = tDays) {
    setTLoading(true)
    try {
      const res = await fetch('/api/admin?action=traffic&days=' + days, { headers: { 'x-admin-pw': pw } })
      setTraffic(await res.json())
    } catch (e) { setTraffic({ error: 'network' }) }
    setTLoading(false)
  }

  async function saveProduct() {
    if (!form.title || !form.price) return alert('Titre et prix requis')
    setSaving(true)
    const body = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock), weight: parseInt(form.weight), release_date: form.release_date || null }
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-pw': pw },
      body: JSON.stringify({ action: editId ? 'update' : 'create', id: editId, product: body })
    })
    const data = await res.json()
    if (data.error) { alert('Erreur: ' + data.error) }
    else {
      setMsg(editId ? '✓ Produit mis à jour !' : '✓ Produit ajouté !')
      setTimeout(() => setMsg(''), 3000)
      setForm(EMPTY); setEditId(null); setTab('products'); loadProducts()
    }
    setSaving(false)
  }

  async function deleteProduct(id) {
    if (!confirm('Retirer ce produit ? Il sera invisible et jamais remis en ligne par le sync eBay.')) return
    await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-pw': pw }, body: JSON.stringify({ action: 'delete', id }) })
    loadProducts()
  }

  async function restoreProduct(id) {
    await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-pw': pw }, body: JSON.stringify({ action: 'restore', id }) })
    loadProducts()
  }

  async function setOOS(id, isOOS) {
    await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-pw': pw }, body: JSON.stringify({ action: isOOS ? 'unoos' : 'oos', id }) })
    setProducts(prev => prev.map(p => p.id === id ? { ...p, admin_oos: !isOOS, stock: isOOS ? p.stock : 0 } : p))
  }

  async function toggleProduct(id, enabled) {
    await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-pw': pw }, body: JSON.stringify({ action: 'toggle', id, enabled: !enabled }) })
    setProducts(prev => prev.map(p => p.id === id ? { ...p, enabled: !enabled } : p))
  }

  async function uploadPhoto(file) {
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', headers: { 'x-admin-pw': pw }, body: fd })
    const data = await res.json()
    setUploading(false)
    if (data.url) setForm(f => ({ ...f, photos: [...f.photos, data.url] }))
    else alert('Erreur upload: ' + (data.error || 'inconnue'))
  }

  function editProduct(p) {
    setEditId(p.id)
    setForm({ title:p.title, description:p.description||'', price:p.price.toString(), currency:p.currency||'CAD', condition:p.condition||'New', category:p.category, stock:p.stock.toString(), weight:(p.weight||250).toString(), release_date:p.release_date||'', photos:p.photos||[], enabled:p.enabled, admin_fields:p.admin_fields||[] })
    setTab('add')
  }

  if (!auth) return (
    <div style={{maxWidth:380,margin:'120px auto',padding:'0 24px',textAlign:'center'}}>
      <div style={{fontFamily:'Bebas Neue',fontSize:36,color:'#e8b820',letterSpacing:3,marginBottom:24}}>ADMIN</div>
      <input type="password" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==='Enter'&&login()}
        placeholder="Mot de passe" style={{width:'100%',padding:'12px 16px',background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,color:'#eee',fontSize:15,outline:'none',marginBottom:12}}/>
      <button onClick={login} style={{width:'100%',background:'#e8b820',color:'#000',border:'none',borderRadius:8,padding:'13px',fontWeight:800,fontSize:15,cursor:'pointer'}}>Se connecter</button>
    </div>
  )

  const filtered = products.filter(p => {
    if (!showDeleted && p.admin_deleted) return false
    if (showDeleted && !p.admin_deleted) return false
    const ms = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
    const mf = filter==='all' || (filter==='enabled'&&p.enabled&&!p.admin_deleted) || (filter==='disabled'&&!p.enabled&&!p.admin_deleted) || (filter==='manual'&&p.admin_created) || (filter==='price_lock'&&p.admin_price!=null)
    return ms && mf
  })

  const F = ({label,k,type='text',options}) => (
    <div style={{marginBottom:14}}>
      <label style={{display:'block',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:'#555',marginBottom:5}}>{label}</label>
      {options
        ? <select value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{width:'100%',padding:'9px 12px',borderRadius:6,background:'#12121e',border:'1px solid #1c1c28',color:'#eee',fontSize:13,outline:'none'}}>
            {options.map(o=><option key={o} value={o}>{o}</option>)}
          </select>
        : <input type={type} value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{width:'100%',padding:'9px 12px',borderRadius:6,background:'#12121e',border:'1px solid #1c1c28',color:'#eee',fontSize:13,outline:'none'}}/>
      }
    </div>
  )

  return (
    <div style={{maxWidth:1300,margin:'0 auto',padding:'24px'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24,flexWrap:'wrap',gap:12}}>
        <div style={{fontFamily:'Bebas Neue',fontSize:28,color:'#e8b820',letterSpacing:3}}>PANNEAU ADMIN</div>
        <div style={{display:'flex',gap:8}}>
          <button onClick={()=>setShowChangePw(!showChangePw)} style={{background:'#12121e',color:'#888',border:'1px solid #1c1c28',borderRadius:6,padding:'9px 14px',fontSize:12,cursor:'pointer'}}>🔑 Changer mot de passe</button>
          <button onClick={()=>{setForm(EMPTY);setEditId(null);setTab('add')}} style={{background:'#e8b820',color:'#000',border:'none',borderRadius:6,padding:'9px 18px',fontWeight:800,fontSize:13,cursor:'pointer'}}>+ Ajouter</button>
          <a href="/" style={{background:'#12121e',color:'#888',border:'1px solid #1c1c28',borderRadius:6,padding:'9px 14px',fontSize:13,textDecoration:'none'}}>← Site</a>
        </div>
      </div>

      {showChangePw && (
        <div style={{background:'#12121e',border:'1px solid #2a2a38',borderRadius:8,padding:'16px',marginBottom:16,display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
          <input type="password" value={newPw} onChange={e=>setNewPw(e.target.value)} placeholder="Nouveau mot de passe"
            style={{flex:1,minWidth:200,padding:'9px 12px',borderRadius:6,background:'#0a0a12',border:'1px solid #1c1c28',color:'#eee',fontSize:13,outline:'none'}}/>
          <button onClick={changePw} style={{background:'#e8b820',color:'#000',border:'none',borderRadius:6,padding:'9px 18px',fontWeight:800,fontSize:13,cursor:'pointer'}}>Sauvegarder</button>
          <button onClick={()=>setShowChangePw(false)} style={{background:'none',color:'#666',border:'none',cursor:'pointer',fontSize:13}}>Annuler</button>
        </div>
      )}

      {msg && <div style={{background:'rgba(74,222,128,.1)',border:'1px solid rgba(74,222,128,.3)',color:'#4ade80',padding:'10px 16px',borderRadius:8,marginBottom:16,fontWeight:600}}>{msg}</div>}

      <div style={{display:'flex',gap:0,marginBottom:24,borderBottom:'1px solid #1c1c28'}}>
        {[['products',`Produits (${products.filter(p=>!p.admin_deleted).length})`],['add',editId?'Modifier':'Ajouter'],['orders','Commandes'],['traffic','Trafic']].map(([t,l])=>(
          <button key={t} onClick={()=>{setTab(t); if(t==='orders'&&orders.length===0) loadOrders(); if(t==='traffic'&&!traffic) loadTraffic()}} style={{padding:'10px 20px',background:'none',border:'none',borderBottom:tab===t?'2px solid #e8b820':'2px solid transparent',color:tab===t?'#e8b820':'#666',fontWeight:tab===t?700:400,fontSize:14,cursor:'pointer'}}>{l}</button>
        ))}
      </div>

      {tab==='products' && (
        <div>
          <div style={{display:'flex',gap:10,marginBottom:14,flexWrap:'wrap'}}>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Rechercher..." style={{flex:1,minWidth:200,padding:'8px 14px',background:'#12121e',border:'1px solid #1c1c28',borderRadius:6,color:'#eee',fontSize:13,outline:'none'}}/>
            {[['all','Tous'],['enabled','Actifs'],['disabled','Masqués'],['manual','Manuel'],['price_lock','Prix fixé']].map(([v,l])=>(
              <button key={v} onClick={()=>setFilter(v)} style={{padding:'8px 14px',borderRadius:6,border:'1px solid #1c1c28',background:filter===v?'#e8b820':'#12121e',color:filter===v?'#000':'#888',fontWeight:filter===v?700:400,fontSize:12,cursor:'pointer'}}>{l}</button>
            ))}
            <button onClick={()=>setShowDeleted(!showDeleted)} style={{padding:'8px 14px',borderRadius:6,border:'1px solid #1c1c28',background:showDeleted?'rgba(220,38,38,.2)':'#12121e',color:showDeleted?'#f87171':'#888',fontSize:12,cursor:'pointer'}}>🗑️ Supprimés</button>
            <button onClick={loadProducts} style={{padding:'8px 14px',borderRadius:6,border:'1px solid #1c1c28',background:'#12121e',color:'#888',fontSize:12,cursor:'pointer'}}>↻ Rafraîchir</button>
          </div>

          {loading ? <div style={{textAlign:'center',padding:60,color:'#555'}}>Chargement...</div> : (
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              {filtered.map(p=>(
                <div key={p.id} style={{display:'flex',alignItems:'center',gap:12,background:p.admin_deleted?'#1a0505':p.enabled?'#12121e':'#0a0a10',border:`1px solid ${p.admin_deleted?'#3a1010':p.enabled?'#1c1c28':'#2a1010'}`,borderRadius:8,padding:'10px 14px',opacity:p.enabled&&!p.admin_deleted?1:.7}}>
                  <div style={{width:52,height:52,borderRadius:6,overflow:'hidden',background:'#0d0d12',flexShrink:0}}>
                    {p.photos?.[0]?<img src={p.photos[0]} alt="" loading="lazy" style={{width:'100%',height:'100%',objectFit:'contain',padding:3}}/>:<div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22}}>🛍️</div>}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:12,fontWeight:500,color:p.enabled&&!p.admin_deleted?'#ddd':'#555',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{p.title}</div>
                    <div style={{display:'flex',gap:10,marginTop:3,flexWrap:'wrap'}}>
                      <span style={{fontSize:10,color:'#555'}}>{p.category}</span>
                      <span style={{fontSize:10,color:'#e8b820',fontWeight:700}}>CA${p.price?.toFixed(2)}</span>
                      <span style={{fontSize:10,color:p.stock>0?'#4ade80':'#f87171'}}>{p.stock>0?`${p.stock} en stock`:'Rupture'}</span>
                      {p.admin_created&&<span style={{fontSize:9,background:'rgba(139,92,246,.2)',color:'#a78bfa',padding:'1px 5px',borderRadius:3,fontWeight:700}}>MANUEL</span>}
                      {p.admin_price!=null&&<span style={{fontSize:9,background:'rgba(234,179,8,.2)',color:'#eab308',padding:'1px 5px',borderRadius:3,fontWeight:700}}>PRIX FIXÉ</span>}
                      {p.admin_oos&&<span style={{fontSize:9,background:'rgba(251,146,60,.2)',color:'#fb923c',padding:'1px 5px',borderRadius:3,fontWeight:700}}>OOS FORCÉ</span>}
                      {p.admin_deleted&&<span style={{fontSize:9,background:'rgba(220,38,38,.2)',color:'#f87171',padding:'1px 5px',borderRadius:3,fontWeight:700}}>RETIRÉ</span>}
                    </div>
                  </div>
                  <div style={{display:'flex',gap:6,flexShrink:0}}>
                    {p.admin_deleted ? (
                      <button onClick={()=>restoreProduct(p.id)} style={{padding:'5px 12px',borderRadius:5,border:'none',background:'rgba(74,222,128,.12)',color:'#4ade80',fontWeight:700,fontSize:11,cursor:'pointer'}}>↩ Restaurer</button>
                    ) : (
                      <>
                        <button onClick={()=>toggleProduct(p.id,p.enabled)} style={{padding:'5px 12px',borderRadius:5,border:'none',background:p.enabled?'rgba(74,222,128,.12)':'rgba(248,113,113,.12)',color:p.enabled?'#4ade80':'#f87171',fontWeight:700,fontSize:11,cursor:'pointer'}}>{p.enabled?'✓ Actif':'✗ Masqué'}</button>
                        <button onClick={()=>setOOS(p.id,p.admin_oos)} title={p.admin_oos?'Annuler OOS':'Forcer Out of Stock (visible mais épuisé, sync ne remet pas en stock)'} style={{padding:'5px 12px',borderRadius:5,border:'none',background:p.admin_oos?'rgba(251,146,60,.2)':'rgba(255,255,255,.05)',color:p.admin_oos?'#fb923c':'#666',fontWeight:700,fontSize:11,cursor:'pointer'}}>{p.admin_oos?'📦 OOS':'📦'}</button>
                        <button onClick={()=>editProduct(p)} style={{padding:'5px 12px',borderRadius:5,border:'1px solid #2a2a38',background:'none',color:'#aaa',fontWeight:600,fontSize:11,cursor:'pointer'}}>✏️</button>
                        <button onClick={()=>deleteProduct(p.id)} title="Retirer — invisible + jamais remis par sync" style={{padding:'5px 10px',borderRadius:5,border:'none',background:'rgba(220,38,38,.1)',color:'#f87171',fontWeight:700,fontSize:11,cursor:'pointer'}}>🚫</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab==='add' && (
        <div style={{maxWidth:700}}>
          <h2 style={{fontFamily:'Bebas Neue',fontSize:22,letterSpacing:2,marginBottom:20,color:'#e8b820'}}>{editId?'✏️ MODIFIER':'+ NOUVEAU PRODUIT'}</h2>
          <F label="Titre *" k="title"/>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
            <F label="Prix *" k="price" type="number"/>
            <F label="Devise" k="currency" options={['CAD','USD']}/>
            <F label="Stock" k="stock" type="number"/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
            <F label="Catégorie" k="category" options={CATEGORIES}/>
            <F label="Condition" k="condition" options={['New','Brand New','Open box','Used','Like New']}/>
          </div>
          <F label="Poids (grammes)" k="weight" type="number"/>
          <F label="Date de sortie (présale) — laisse vide si déjà en stock" k="release_date" type="date"/>
          {editId && (form.admin_fields||[]).length>0 && (
            <div style={{marginBottom:14,fontSize:12,color:'#e8b820'}}>
              🔒 Protégé du sync eBay : {(form.admin_fields||[]).join(', ')}{' '}
              <button type="button" onClick={async()=>{ await fetch('/api/admin',{method:'POST',headers:{'Content-Type':'application/json','x-admin-pw':pw},body:JSON.stringify({action:'unlock',id:editId})}); setForm(f=>({...f,admin_fields:[]})); loadProducts() }} style={{marginLeft:8,padding:'3px 8px',borderRadius:4,background:'#12121e',border:'1px solid #333',color:'#ccc',fontSize:11,cursor:'pointer'}}>Redonner la main à eBay</button>
            </div>
          )}
          <div style={{marginBottom:14}}>
            <label style={{display:'block',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:'#555',marginBottom:5}}>Description</label>
            <textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} rows={4} style={{width:'100%',padding:'9px 12px',borderRadius:6,background:'#12121e',border:'1px solid #1c1c28',color:'#eee',fontSize:13,outline:'none',resize:'vertical'}}/>
          </div>
          <div style={{marginBottom:20}}>
            <label style={{display:'block',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:'#555',marginBottom:8}}>Photos</label>
            <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:10}}>
              {form.photos.map((ph,i)=>(
                <div key={i} style={{position:'relative',width:80,height:80,borderRadius:8,overflow:'hidden',border:'1px solid #1c1c28',background:'#0d0d12'}}>
                  <img src={ph} alt="" style={{width:'100%',height:'100%',objectFit:'contain',padding:4}}/>
                  <button onClick={()=>setForm(f=>({...f,photos:f.photos.filter((_,j)=>j!==i)}))} style={{position:'absolute',top:2,right:2,width:18,height:18,borderRadius:'50%',background:'rgba(220,38,38,.9)',color:'#fff',border:'none',cursor:'pointer',fontSize:10,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>✕</button>
                </div>
              ))}
              <button onClick={()=>fileRef.current.click()} style={{width:80,height:80,borderRadius:8,border:'2px dashed #2a2a38',background:'#12121e',color:'#666',cursor:'pointer',fontSize:24,display:'flex',alignItems:'center',justifyContent:'center'}}>{uploading?'⏳':'+'}</button>
            </div>
            <input ref={fileRef} type="file" accept="image/*" multiple style={{display:'none'}} onChange={async e=>{for(const file of e.target.files) await uploadPhoto(file); e.target.value=''}}/>
          </div>
          <div style={{display:'flex',gap:10}}>
            <button onClick={saveProduct} disabled={saving} style={{flex:1,background:'#e8b820',color:'#000',border:'none',borderRadius:8,padding:'14px',fontWeight:800,fontSize:15,cursor:'pointer',opacity:saving?.7:1}}>
              {saving?'Sauvegarde...':(editId?'💾 Mettre à jour':'✓ Ajouter le produit')}
            </button>
            <button onClick={()=>{setForm(EMPTY);setEditId(null);setTab('products')}} style={{padding:'14px 20px',background:'#12121e',color:'#888',border:'1px solid #1c1c28',borderRadius:8,fontWeight:600,fontSize:14,cursor:'pointer'}}>Annuler</button>
          </div>
        </div>
      )}

      {tab==='traffic' && (
        <div>
          <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:16,flexWrap:'wrap'}}>
            {[1,7,30,90].map(d=>(
              <button key={d} onClick={()=>{setTDays(d);loadTraffic(d)}} style={{padding:'8px 14px',borderRadius:6,border:'1px solid #1c1c28',background:tDays===d?'#e8b820':'#12121e',color:tDays===d?'#000':'#888',fontSize:12,fontWeight:700,cursor:'pointer'}}>{d===1?'24 h':d+' jours'}</button>
            ))}
            <button onClick={()=>loadTraffic()} style={{padding:'8px 14px',borderRadius:6,border:'1px solid #1c1c28',background:'#12121e',color:'#888',fontSize:12,cursor:'pointer'}}>↻ Rafraîchir</button>
          </div>
          {tLoading && <div style={{textAlign:'center',padding:60,color:'#555'}}>Chargement...</div>}
          {!tLoading && traffic?.error && (
            <div style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:16,color:'#aaa',fontSize:13,lineHeight:1.7}}>
              {traffic.error==='table'
                ? <>La table <b>page_views</b> n'existe pas encore dans Supabase. Ouvre Supabase &gt; SQL Editor et colle le contenu du fichier <b>sql-page-views.sql</b> (dossier Agent), puis clique Rafraîchir.</>
                : <>Impossible de charger le trafic. Réessaie.</>}
            </div>
          )}
          {!tLoading && traffic && !traffic.error && (() => {
            const t = traffic
            const maxDay = Math.max(1, ...t.byDay.map(d=>d.views))
            const maxHour = Math.max(1, ...t.byHour.map(h=>h.views))
            let names = null
            try { names = new Intl.DisplayNames(['fr'], { type: 'region' }) } catch (e) {}
            const cName = c => c === '??' ? 'Inconnu' : (names ? (names.of(c) || c) : c)
            const Card = ({label, value}) => (
              <div style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:'14px 16px',flex:'1 1 140px'}}>
                <div style={{fontSize:11,color:'#666',textTransform:'uppercase',letterSpacing:'.08em'}}>{label}</div>
                <div style={{fontSize:26,fontWeight:800,color:'#e8b820',marginTop:4}}>{value}</div>
              </div>
            )
            const Table = ({title, rows, nameFn}) => (
              <div style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:'14px 16px',flex:'1 1 280px'}}>
                <div style={{fontSize:12,fontWeight:700,color:'#e8b820',marginBottom:10,textTransform:'uppercase',letterSpacing:'.08em'}}>{title}</div>
                {rows.length===0 && <div style={{fontSize:12,color:'#555'}}>Aucune donnée</div>}
                {rows.map(r=>(
                  <div key={r.key} style={{display:'flex',justifyContent:'space-between',gap:8,fontSize:12,color:'#bbb',padding:'4px 0',borderBottom:'1px solid #1a1a28'}}>
                    <span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{nameFn?nameFn(r.key):r.key}</span>
                    <span style={{color:'#888',whiteSpace:'nowrap'}}>{r.visitors} visiteurs · {r.views} pages</span>
                  </div>
                ))}
              </div>
            )
            return (
              <div style={{display:'flex',flexDirection:'column',gap:14}}>
                <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                  <Card label="Visiteurs" value={t.visitors}/>
                  <Card label="Pages vues" value={t.views}/>
                  <Card label="Pages / visiteur" value={t.visitors?(t.views/t.visitors).toFixed(1):'0'}/>
                </div>
                <div style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:'14px 16px'}}>
                  <div style={{fontSize:12,fontWeight:700,color:'#e8b820',marginBottom:10,textTransform:'uppercase',letterSpacing:'.08em'}}>Par jour (heure de Montréal)</div>
                  <div style={{display:'flex',alignItems:'flex-end',gap:3,height:90}}>
                    {t.byDay.map(d=>(<div key={d.key} title={d.key+' : '+d.visitors+' visiteurs, '+d.views+' pages'} style={{flex:1,minWidth:3,background:'#e8b820',height:Math.max(3,Math.round(d.views/maxDay*90)),borderRadius:2}}/>))}
                    {t.byDay.length===0 && <div style={{fontSize:12,color:'#555'}}>Aucune visite enregistrée pour l'instant.</div>}
                  </div>
                </div>
                <div style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:'14px 16px'}}>
                  <div style={{fontSize:12,fontWeight:700,color:'#e8b820',marginBottom:10,textTransform:'uppercase',letterSpacing:'.08em'}}>Par heure de la journée (heure de Montréal)</div>
                  <div style={{display:'flex',alignItems:'flex-end',gap:3,height:90}}>
                    {t.byHour.map(h=>(<div key={h.key} title={h.key+' h : '+h.views+' pages'} style={{flex:1,background:'#4ade80',height:Math.max(3,Math.round(h.views/maxHour*90)),borderRadius:2}}/>))}
                  </div>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:10,color:'#555',marginTop:4}}><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>23 h</span></div>
                </div>
                <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
                  <Table title="Sources" rows={t.bySource}/>
                  <Table title="Pays" rows={t.byCountry} nameFn={cName}/>
                </div>
                <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
                  <Table title="Pages les plus vues" rows={t.byPage}/>
                  <Table title="Appareils" rows={t.byDevice}/>
                </div>
                <div style={{fontSize:11,color:'#555'}}>Compteur anonyme (aucune IP ni cookie); les robots sont ignorés. Les visites de /admin ne sont pas comptées.</div>
              </div>
            )
          })()}
        </div>
      )}

      {tab==='orders' && (
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <div style={{fontSize:13,color:'#555'}}>{orders.length} commandes récentes</div>
            <button onClick={loadOrders} style={{padding:'8px 14px',borderRadius:6,border:'1px solid #1c1c28',background:'#12121e',color:'#888',fontSize:12,cursor:'pointer'}}>↻ Rafraîchir</button>
          </div>
          {loading ? <div style={{textAlign:'center',padding:60,color:'#555'}}>Chargement...</div> : (
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {orders.map(o=>(
                <div key={o.id} style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:'14px 16px'}}>
                  <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:8,marginBottom:8}}>
                    <div>
                      <div style={{fontSize:13,fontWeight:700,color:'#ddd'}}>{o.customer} <span style={{color:'#666',fontWeight:400}}>— {o.email}</span></div>
                      <div style={{fontSize:11,color:'#555',marginTop:2}}>{new Date(o.date).toLocaleString('fr-CA')}</div>
                      {o.shipTo&&<div style={{fontSize:12,color:'#bbb',marginTop:4}}>📦 {o.shipTo}</div>}
                    </div>
                    <div style={{textAlign:'right'}}>
                      <div style={{fontSize:14,fontWeight:800,color:'#e8b820'}}>{o.currency} ${o.amount}</div>
                      <div style={{display:'flex',gap:6,marginTop:4,justifyContent:'flex-end'}}>
                        <span style={{fontSize:10,padding:'2px 8px',borderRadius:3,background:o.status==='paid'?'rgba(74,222,128,.15)':'rgba(248,113,113,.15)',color:o.status==='paid'?'#4ade80':'#f87171',fontWeight:700}}>{o.status==='paid'?'✓ Payé':'En attente'}</span>
                        {o.pickup&&<span style={{fontSize:10,padding:'2px 8px',borderRadius:3,background:'rgba(139,92,246,.15)',color:'#a78bfa',fontWeight:700}}>🚗 Ramassage</span>}
                        {o.stockNote&&<span title={o.stockNote==='ok'?'Stock du site baissé. Baisser aussi la quantité sur eBay.':o.stockNote} style={{fontSize:10,padding:'2px 8px',borderRadius:3,background:o.stockNote==='ok'?'rgba(74,222,128,.15)':'rgba(248,113,113,.15)',color:o.stockNote==='ok'?'#4ade80':'#f87171',fontWeight:700}}>{o.stockNote==='ok'?'📉 Stock site baissé':'⚠ '+o.stockNote.slice(0,60)}</span>}
                      </div>
                    </div>
                  </div>
                  {o.items.length>0&&(
                    <div style={{borderTop:'1px solid #1c1c28',paddingTop:8}}>
                      {o.items.map((item,i)=>(
                        <div key={i} style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'#666',marginBottom:3}}>
                          <span>× {item.qty} {item.name}</span>
                          <span style={{color:'#aaa'}}>CA${item.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {orders.length===0&&<div style={{textAlign:'center',padding:60,color:'#555'}}>Aucune commande trouvée</div>}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
