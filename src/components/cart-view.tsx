"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { products } from "@/data/products";
import { money } from "@/lib/format";
import { calculateSubtotal, useShop } from "@/components/shop-provider";

export function CartView() {
  const { cart, setQuantity, remove, hasFix } = useShop();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const subtotal = calculateSubtotal(cart, hasFix("SF-001"));
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 6.95;
  const total = Math.max(0, subtotal + shipping - discount);
  const checkoutHref = discount ? `/checkout?coupon=${encodeURIComponent(coupon)}` : "/checkout";
  async function applyCoupon(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setCouponBusy(true); setCouponMessage("");
    try {
      const response = await fetch("/api/coupons", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: coupon, subtotal }) });
      const result = await response.json() as { discount?: number; message?: string; error?: string };
      setDiscount(response.ok ? result.discount ?? 0 : 0); setCouponMessage(result.message ?? result.error ?? "Could not apply code.");
    } catch { setCouponMessage("Could not apply the code. Try again."); }
    finally { setCouponBusy(false); }
  }
  if (!cart.length) return <div className="wrap empty-cart"><div className="empty-bag-icon"><ShoppingBag size={28} /></div><span className="eyebrow">ROOM FOR SOMETHING GOOD</span><h1>Your bag is <em>waiting.</em></h1><p>Thoughtful everyday finds are just around the corner.</p><Link className="primary-button" href="/products">Browse the collection <ArrowRight size={17} /></Link></div>;
  return <div className="wrap cart-page"><div className="page-kicker"><span className="eyebrow">YOUR NORTHSTAR FINDS</span><h1>Shopping <em>bag.</em></h1><p>{cart.reduce((sum, line) => sum + line.quantity, 0)} pieces selected with care.</p></div><div className="cart-layout"><section className="cart-lines"><div className="cart-table-head"><span>Product</span><span>Quantity</span><span>Total</span></div>{cart.map((line) => { const product = products.find((item) => item.id === line.productId); if (!product) return null; return <article className="cart-line" key={line.productId}><Link href={`/products/${product.id}`} className="cart-thumb"><img src={product.image} alt="" /></Link><div className="cart-line-info"><span>{product.category}</span><Link href={`/products/${product.id}`}>{product.name}</Link><b>{money(product.price)}</b><button className="remove-item mobile-remove" type="button" onClick={() => remove(product.id)}><Trash2 size={14} /> Remove</button></div><div className="quantity-control cart-quantity"><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, line.quantity - 1)}><Minus size={14} /></button><span>{line.quantity}</span><button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, line.quantity + 1)}><Plus size={14} /></button></div><strong className="cart-line-total">{money(product.price * line.quantity)}</strong><button className="remove-item desktop-remove" type="button" onClick={() => remove(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={16} /></button></article>; })}<Link className="continue-shopping" href="/products"><ArrowRight size={15} /> Continue shopping</Link></section><aside className="order-summary"><span className="eyebrow">A LITTLE SUMMARY</span><h2>Your total.</h2><form className="coupon-form" onSubmit={applyCoupon}><div className="coupon-input"><Tag size={16} /><input aria-label={hasFix("SF-010") ? "Promo code" : undefined} value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Enter a promo code" /></div><button disabled={couponBusy || !coupon.trim()}>{couponBusy ? "Checking…" : "Apply"}</button></form>{couponMessage && <p className={discount > 0 ? "coupon-message success" : "coupon-message"} role="status">{couponMessage}</p>}<div className="summary-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="summary-row"><span>Shipping</span><strong>{shipping ? money(shipping) : <i>Free</i>}</strong></div>{discount > 0 && <div className="summary-row discount-row"><span>Discount</span><strong>−{money(discount)}</strong></div>}<div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><p className="shipping-progress">{subtotal >= 75 ? "Nice! Your order ships free." : `You’re ${money(75 - subtotal)} away from free shipping.`}</p><Link className="primary-button checkout-button" href={checkoutHref}>Continue to checkout <ArrowRight size={16} /></Link><div className="payment-note">Secure sandbox checkout <span>Visa · Mastercard · PayPal</span></div></aside></div></div>;
}
