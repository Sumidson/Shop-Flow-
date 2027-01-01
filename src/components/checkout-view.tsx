"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { money } from "@/lib/format";
import { calculateSubtotal, useShop } from "@/components/shop-provider";
import type { ShopOrder } from "@/types/shop";

export function CheckoutView({ initialCoupon = "" }: { initialCoupon?: string }) {
  const { profile, cart, saveOrder, clearCart, ready, hasFix } = useShop();
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [payment, setPayment] = useState("card-demo");
  const [discount, setDiscount] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const subtotal = calculateSubtotal(cart, hasFix("SF-001"));
  const shipping = shippingMethod === "express" ? 14.95 : subtotal >= 75 ? 0 : 6.95;
  const total = subtotal + shipping - discount;
  useEffect(() => {
    if (!initialCoupon) return;
    fetch("/api/coupons", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: initialCoupon, subtotal }) })
      .then((response) => response.ok ? response.json() as Promise<{ discount?: number }> : { discount: 0 })
      .then((result) => setDiscount(result.discount ?? 0)).catch(() => setDiscount(0));
  }, [initialCoupon, subtotal]);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const data = new FormData(event.currentTarget);
    const customer = { name: String(data.get("name") || ""), email: String(data.get("email") || ""), address: String(data.get("address") || ""), city: String(data.get("city") || ""), postalCode: String(data.get("postalCode") || "") };
    if (hasFix("SF-004") && !/^\d{5}(?:-\d{4})?$/.test(customer.postalCode.trim())) { setError("Enter a valid 5-digit postal code."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lines: cart, total, customer, payment }) });
      const result = await response.json() as { order?: ShopOrder; error?: string };
      if (!response.ok || !result.order) { setError(result.error ?? "Could not place the demo order."); setBusy(false); return; }
      saveOrder(result.order); clearCart(); router.push(`/order-confirmation/${result.order.id}`);
    } catch { setError("Something went wrong. Please try again."); setBusy(false); }
  }
  if (!ready) return <div className="wrap checkout-page"><div className="loading-block">Preparing your checkout…</div></div>;
  if (!cart.length) return <div className="wrap empty-cart"><span className="eyebrow">CHECKOUT</span><h1>Your bag is <em>empty.</em></h1><p>Add something lovely before checking out.</p><Link className="primary-button" href="/products">Browse the collection <ArrowRight size={16} /></Link></div>;
  if (!profile) return <div className="wrap empty-cart"><span className="eyebrow">CHECKOUT</span><h1>One quick <em>sign in.</em></h1><p>Use your sandbox profile to keep this demo order with your order history.</p><Link className="primary-button" href="/login?next=/checkout">Sign in to continue <ArrowRight size={16} /></Link><Link className="text-link" href="/register">Create a sandbox profile</Link></div>;
  return <div className="wrap checkout-page"><div className="checkout-title"><Link href="/cart"><ArrowLeft size={15} /> Back to bag</Link><span className="eyebrow">NORTHSTAR GOODS · SECURE DEMO</span><h1>Checkout, <em>made easy.</em></h1><p>Just a few details, then your order is on its way.</p></div><form className="checkout-grid" onSubmit={submit}><div className="checkout-fields"><section className="checkout-section"><div className="checkout-section-title"><span>01</span><div><h2>Contact details</h2><p>Where should we send your receipt?</p></div></div><div className="field-grid"><label className="field-wide">Full name<input name="name" defaultValue={profile.name} autoComplete="name" required minLength={2} /></label><label className="field-wide">Email address<input name="email" type="email" defaultValue={profile.email} autoComplete="email" required /></label></div></section><section className="checkout-section"><div className="checkout-section-title"><span>02</span><div><h2>Shipping address</h2><p>We’ll get your Northstar finds to you.</p></div></div><div className="field-grid"><label className="field-wide">Street address<input name="address" autoComplete="street-address" required placeholder="123 Sample Street" /></label><label>City<input name="city" autoComplete="address-level2" required /></label><label>Postal code<input name="postalCode" autoComplete="postal-code" required /></label></div></section><section className="checkout-section"><div className="checkout-section-title"><span>03</span><div><h2>Shipping method</h2><p>Choose what works for you.</p></div></div><div className="choice-list"><label className={shippingMethod === "standard" ? "choice-card selected" : "choice-card"}><input type="radio" name="shipping" value="standard" checked={shippingMethod === "standard"} onChange={() => setShippingMethod("standard")} /><span><b>Standard delivery</b><small>3–5 business days</small></span><strong>{subtotal >= 75 ? "Free" : "$6.95"}</strong></label><label className={shippingMethod === "express" ? "choice-card selected" : "choice-card"}><input type="radio" name="shipping" value="express" checked={shippingMethod === "express"} onChange={() => setShippingMethod("express")} /><span><b>Express delivery</b><small>1–2 business days</small></span><strong>$14.95</strong></label></div></section><section className="checkout-section"><div className="checkout-section-title"><span>04</span><div><h2>Payment method</h2><p>Simulation only. No payment information is collected.</p></div></div><div className="choice-list"><label className="choice-card"><input type="radio" name="payment" value="card-demo" checked={payment === "card-demo"} onChange={() => setPayment("card-demo")} /><span><b>Card · demo simulation</b><small>No card number needed</small></span><LockKeyhole size={17} /></label><label className="choice-card"><input type="radio" name="payment" value="paypal-demo" checked={payment === "paypal-demo"} onChange={() => setPayment("paypal-demo")} /><span><b>PayPal · demo simulation</b><small>No external account connection</small></span><ShieldCheck size={17} /></label></div></section>{error && <p className="form-error" role="alert">{error}</p>}</div><aside className="checkout-summary"><span className="eyebrow">YOUR NORTHSTAR BAG</span><h2>Order summary</h2><div className="checkout-products">{cart.map((line) => { const product = products.find((item) => item.id === line.productId); return product ? <div className="checkout-product" key={line.productId}><span className="checkout-product-image"><img src={product.image} alt="" /><i>{line.quantity}</i></span><span><b>{product.name}</b><small>{money(product.price)} each</small></span><strong>{money(product.price * line.quantity)}</strong></div> : null; })}</div><div className="summary-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="summary-row"><span>Shipping</span><strong>{shipping ? money(shipping) : <i>Free</i>}</strong></div>{discount > 0 && <div className="summary-row discount-row"><span>Promo discount</span><strong>−{money(discount)}</strong></div>}<div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><button className="primary-button checkout-button" disabled={busy}>{busy ? "Placing your order…" : "Place demo order"} <ArrowRight size={16} /></button><p className="checkout-safe"><ShieldCheck size={15} /> This is a sandbox order. Nothing will be charged.</p></aside></form></div>;
}
