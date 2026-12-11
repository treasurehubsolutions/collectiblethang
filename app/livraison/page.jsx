'use client'
import Link from 'next/link'
import { useLang } from '../../components/LangProvider'

export default function LivraisonPage() {
  const { lang } = useLang()
  const en = lang === 'en'

  return (
    <div style={{maxWidth:860,margin:'0 auto',padding:'60px 24px'}}>
      <h1 style={{fontFamily:'Bebas Neue',fontSize:'clamp(32px,5vw,52px)',letterSpacing:2,color:'#fff',marginBottom:40,lineHeight:1}}>
        {en ? 'Shipping & Returns' : 'Livraison & Retours'}
      </h1>

      {/* Delivery times */}
      <S title={en ? '📦 Delivery Times' : '📦 Délais de livraison'}>
        <R l={en ? 'Canada (all regions)' : 'Canada (toutes les régions)'} v={en ? '5–14 business days' : '5 à 14 jours ouvrables'} />
        <R l={en ? 'United States' : 'États-Unis'} v={en ? '7–14 business days' : '7 à 14 jours ouvrables'} />
        <R l={en ? 'Other countries' : 'Autres pays'} v={en ? 'Varies by destination' : 'Selon la destination'} />
      </S>

      {/* Rates : identical to each eBay listing (lib/ebayShipping.js) */}
      <S title={en ? '🌎 Shipping Rates' : '🌎 Frais de livraison'}>
        <p style={{fontSize:14,color:'#a0a0ae',lineHeight:1.8,margin:'0 0 12px'}}>
          {en
            ? 'Shipping is set item by item and depends on your destination (province or country). Items that are alike may be combined at a reduced additional-item rate. Your exact cost, in Canadian dollars, is shown at checkout before you pay.'
            : "La livraison est fixée article par article et dépend de votre destination (province ou pays). Certains articles semblables sont combinés à un tarif réduit par article additionnel. Le coût exact, en dollars canadiens, s'affiche au paiement avant de payer."}
        </p>
        <p style={{fontSize:14,color:'#a0a0ae',lineHeight:1.8,margin:'0 0 12px'}}>
          {en
            ? 'We ship to Canada, the United States and many other countries. Availability varies by item; if an item cannot be shipped to your destination, checkout will tell you.'
            : "Nous expédions au Canada, aux États-Unis et dans plusieurs autres pays. La disponibilité varie selon l'article; s'il ne peut pas être livré à votre destination, le paiement vous l'indiquera."}
        </p>
        <R l={en ? 'Not shipped to' : 'Aucune livraison vers'} v={en ? 'Puerto Rico, US territories, Hawaii, Alaska, military addresses' : 'Porto Rico, territoires américains, Hawaï, Alaska, adresses militaires'} />
        <div style={{background:'rgba(232,184,32,.06)',border:'1px solid rgba(232,184,32,.15)',borderRadius:8,padding:'12px 16px',marginTop:12,fontSize:13,color:'#a0a0ae',lineHeight:1.7}}>
          {en
            ? '⚠️ Import duties and taxes outside Canada are the responsibility of the buyer. For the USA, applicable tariffs on packages 250g or under are prepaid by the seller.'
            : "⚠️ Les droits de douane et taxes d'importation hors du Canada sont à la charge de l'acheteur. Vers les États-Unis, les tarifs applicables aux colis de 250 g ou moins sont prépayés par le vendeur."}
        </div>
      </S>

      {/* Return policy */}
      <S title={en ? '↩️ Return Policy' : '↩️ Politique de retour'}>
        <p style={{fontSize:14,color:'#a0a0ae',lineHeight:1.8,marginBottom:16}}>
          {en
            ? 'Returns accepted within 30 days of receiving your order. Items must be new, unopened, unused, and in original condition. Returns accepted for both defective and non-defective items (change of mind included). Method: by post. To start a return, email us first; we reply within 24 hours with the return instructions and address. Refunds are issued to the original payment method within 3–5 business days of receiving the returned item.'
            : "Retours acceptés dans les 30 jours suivant la réception de votre commande. Les articles doivent être neufs, non ouverts, non utilisés et dans leur état d'origine. Retours acceptés pour les articles défectueux ET non défectueux (changement d'avis inclus). Méthode : par envoi postal. Pour amorcer un retour, écrivez-nous d'abord; nous répondons dans les 24 heures avec les instructions et l'adresse de retour. Les remboursements sont émis au mode de paiement d'origine dans les 3 à 5 jours ouvrables suivant la réception de l'article retourné."}
        </p>
        {[
          ['✅',
            en ? 'Item not as described' : 'Article non conforme à la description',
            en ? 'Full refund + return shipping covered by seller' : 'Remboursement complet + frais de retour remboursés par le vendeur'],
          ['✅',
            en ? 'Item damaged in transit' : 'Article endommagé durant le transport',
            en ? 'Full refund or replacement + return shipping covered' : 'Remboursement complet ou remplacement + frais de retour remboursés'],
          ['⚠️',
            en ? 'Change of mind (item unopened & intact)' : "Changement d'avis (article non ouvert et intact)",
            en ? 'Refund issued — return shipping at buyer\'s expense. No restocking fee.' : "Remboursement accordé — frais de retour à la charge de l'acheteur. Aucun frais de remise en stock."],
        ].map(([icon,cas,action])=>(
          <div key={cas} style={{background:'#12121e',border:'1px solid #1c1c28',borderRadius:8,padding:'12px 16px',marginBottom:8}}>
            <div style={{fontSize:13,fontWeight:600,color:'#ddd',marginBottom:3}}>{icon} {cas}</div>
            <div style={{fontSize:12,color:'#9a9aa8'}}>{action}</div>
          </div>
        ))}
      </S>

      {/* Contact */}
      <S title={en ? '📧 Contact Us' : '📧 Nous contacter'}>
        <p style={{fontSize:14,color:'#a0a0ae',lineHeight:1.8,margin:'0 0 16px'}}>
          {en
            ? 'Questions about your order, a return, or anything else? We reply within 24 hours.'
            : 'Questions sur votre commande, un retour ou autre chose ? Nous répondons dans les 24 heures.'}
        </p>
        <a href="mailto:theshelfcartel@gmail.com"
          style={{display:'inline-block',background:'#e8b820',color:'#000',padding:'10px 20px',borderRadius:6,fontWeight:700,fontSize:13,textDecoration:'none',marginRight:12}}>
          <span aria-hidden="true">✉️</span> theshelfcartel@gmail.com
        </a>
        <nav aria-label={en ? 'Related pages' : 'Pages connexes'} style={{fontSize:13,color:'#9a9aa8',lineHeight:1.8,margin:'16px 0 0'}}>
          <Link href="/contact" style={{color:'#e8b820'}}>{en ? 'All contact options' : 'Toutes les façons de nous joindre'}</Link>{' · '}
          <Link href="/returns" style={{color:'#e8b820'}}>{en ? 'Full return policy' : 'Politique de retour complète'}</Link>{' · '}
          <Link href="/faq" style={{color:'#e8b820'}}>FAQ</Link>
        </nav>
      </S>
    </div>
  )
}

function S({title,children}) {
  return (
    <div style={{marginBottom:32}}>
      <h2 style={{fontFamily:'Bebas Neue',fontSize:20,letterSpacing:1.5,color:'#fff',marginBottom:16,borderBottom:'1px solid #1c1c28',paddingBottom:8}}>{title}</h2>
      {children}
    </div>
  )
}
function R({l,v}) {
  return (
    <div style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #1a1a28'}}>
      <span style={{fontSize:13,color:'#a0a0ae'}}>{l}</span>
      <span style={{fontSize:13,fontWeight:700,color:'#e8b820'}}>{v}</span>
    </div>
  )
}
