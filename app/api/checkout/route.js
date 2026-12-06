import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getProduct } from '../../../lib/products'
import { calcPromoServer, shippingServer } from '../../../lib/pricing'

const clean = (v, n = 120) => String(v ?? '').slice(0, n)

export async function POST(req) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
    const body = await req.json()
    const { items, customerInfo } = body

    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return NextResponse.json({ error: 'Panier invalide' }, { status: 400 })
    }

    // 1) Prix, titre, photo et stock relus dans Supabase : on ne garde du navigateur que id et qty
    const trusted = []
    for (const it of items) {
      const qty = Math.floor(Number(it && it.qty))
      if (!it || !it.id || !(qty >= 1 && qty <= 99)) {
        return NextResponse.json({ error: 'Panier invalide' }, { status: 400 })
      }
      const p = await getProduct(String(it.id))
      if (!p || p.enabled === false || !(Number(p.price) > 0) || (p.stock != null && p.stock < qty)) {
        return NextResponse.json({ error: 'Un article de votre panier n’est plus disponible. Retirez-le et réessayez.' }, { status: 409 })
      }
      trusted.push({ ...p, price: Number(p.price), qty })
    }

    const info = {
      name: clean(customerInfo && customerInfo.name),
      email: clean(customerInfo && customerInfo.email, 200),
      address: clean(customerInfo && customerInfo.address),
      city: clean(customerInfo && customerInfo.city, 60),
      province: clean(customerInfo && customerInfo.province, 10),
      country: clean(customerInfo && customerInfo.country, 4),
      postal: clean(customerInfo && customerInfo.postal, 12),
    }
    if (!info.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(info.email)) {
      return NextResponse.json({ error: 'Nom ou courriel invalide' }, { status: 400 })
    }

    // 2) Livraison et promo recalculees ici (valeurs du navigateur ignorees)
    const shipping = shippingServer(trusted, info.country, info.province, info.postal)
    if (shipping.error) return NextResponse.json({ error: shipping.error }, { status: 400 })
    const promoDiscount = calcPromoServer(trusted)

    const lineItems = trusted.map(p => ({
      price_data: {
        currency: 'cad',
        product_data: { name: clean(p.title, 250), images: p.photos && p.photos[0] ? [p.photos[0]] : [] },
        unit_amount: Math.round(p.price * 100),
      },
      quantity: p.qty,
    }))

    if (shipping.cost > 0) {
      lineItems.push({
        price_data: {
          currency: 'cad',
          product_data: { name: `Shipping — ${shipping.label}` },
          unit_amount: Math.round(shipping.cost * 100),
        },
        quantity: 1,
      })
    }

    const sessionParams = {
      // Pas de payment_method_types : Stripe affiche les moyens actives dans le tableau de bord
      // (carte, Apple Pay, Google Pay, Link, PayPal si disponible) - demande d'Alex 2026-12-04
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout`,
      customer_email: info.email,
      metadata: {
        customer: JSON.stringify(info).slice(0, 500),
        items: trusted.map(p => `${p.id}x${p.qty}`).join(',').slice(0, 500),
      },
    }

    // Promo 3 pour 2 : Stripe refuse un montant negatif dans une ligne, on utilise un coupon unique
    if (promoDiscount > 0) {
      const coupon = await stripe.coupons.create({
        amount_off: Math.round(promoDiscount * 100),
        currency: 'cad',
        duration: 'once',
        max_redemptions: 1,
        name: 'Promo 3 pour 2 — Hot Wheels gratuit(s)',
      })
      sessionParams.discounts = [{ coupon: coupon.id }]
    }

    const session = await stripe.checkout.sessions.create(sessionParams)
    return NextResponse.json({ url: session.url })
  } catch (e) {
    console.error('checkout error:', e && e.message)
    return NextResponse.json({ error: 'Paiement indisponible, réessayez dans un instant.' }, { status: 500 })
  }
}
