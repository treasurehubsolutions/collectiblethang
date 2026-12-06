'use client'
import { useState } from 'react'
import { useCart } from './CartProvider'
import { useLang } from './LangProvider'
import Link from 'next/link'

export default function AddToCartBtn({ product, size = 'sm' }) {
  const { addItem, items } = useCart()
  const { lang } = useLang()
  const fr = lang === 'fr'
  const [added, setAdded] = useState(false)
  const inCart = items.some(i => i.id === product.id)

  function handleAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const small = size === 'sm'
  // Listing « You Pick » (briquets Fast & Furious Backfire) : il faut choisir l'auto sur la fiche, pas d'ajout direct
  if (String(product.ebay_id || '').startsWith('FFBACKFIRE_')) {
    return (
      <Link href={`/product/${product.id}`} onClick={e => e.stopPropagation()}
        style={{background:'#cc1100',color:'#fff',borderRadius:small?5:8,padding:small?'5px 10px':'11px 20px',fontWeight:700,fontSize:small?11:14,textDecoration:'none',whiteSpace:'nowrap',flexShrink:0}}>
        {fr ? 'Choisir' : 'Pick'}
      </Link>
    )
  }
  return (
    <button onClick={handleAdd} aria-label={(fr ? 'Ajouter au panier : ' : 'Add to cart: ') + (product.title || '')}
      style={{
        background: inCart ? '#166534' : '#cc1100',
        color: '#fff', border: 'none',
        borderRadius: small ? 5 : 8,
        padding: small ? '5px 10px' : '11px 20px',
        fontWeight: 700,
        fontSize: small ? 11 : 14,
        cursor: 'pointer',
        transition: 'opacity .15s',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}>
      {added ? '✓' : inCart ? (fr ? '✓ Ajouté' : '✓ Added') : '+'}
    </button>
  )
}
