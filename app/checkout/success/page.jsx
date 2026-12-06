'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '../../../components/CartProvider'
import { useLang } from '../../../components/LangProvider'

export default function SuccessPage() {
  const { clearCart } = useCart()
  const { lang } = useLang()
  const en = lang === 'en'

  // Paiement confirme : vider le panier. On efface aussi le stockage, car cet effet
  // s'execute avant que CartProvider relise le panier sauvegarde.
  useEffect(() => {
    try { localStorage.removeItem('tsc_cart') } catch (e) {}
    if (clearCart) clearCart()
  }, [])

  return (
    <div style={{maxWidth:500,margin:'80px auto',padding:'0 24px',textAlign:'center'}}>
      <div aria-hidden="true" style={{fontSize:72,marginBottom:16}}>🎉</div>
      <h1 style={{fontFamily:'Bebas Neue',fontSize:36,letterSpacing:3,color:'#f0c030',marginBottom:8}}>{en ? 'THANK YOU!' : 'MERCI !'}</h1>
      <p role="status" style={{color:'#9a9aa8',fontSize:15,marginBottom:16,lineHeight:1.7}}>{en ? 'Your payment has been confirmed.' : 'Votre paiement est confirmé.'}<br/>{en ? 'A confirmation email will be sent shortly.' : 'Un courriel de confirmation vous sera envoyé sous peu.'}</p>
      <p style={{color:'#9a9aa8',fontSize:14,marginBottom:32,lineHeight:1.7}}>{en ? 'Questions about your order?' : 'Une question sur votre commande ?'} <Link href="/contact" style={{color:'#f0c030'}}>{en ? 'Contact us' : 'Écrivez-nous'}</Link> {en ? 'or see our' : 'ou consultez nos'} <Link href="/livraison" style={{color:'#f0c030'}}>{en ? 'shipping information' : 'renseignements de livraison'}</Link>.</p>
      <Link href="/shop" style={{display:'inline-block',background:'#cc1100',color:'#fff',padding:'14px 32px',borderRadius:6,fontWeight:800,fontSize:15,textDecoration:'none'}}>
        {en ? 'CONTINUE SHOPPING →' : 'CONTINUER MES ACHATS →'}
      </Link>
    </div>
  )
}
