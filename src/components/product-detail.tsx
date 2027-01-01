"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Minus, Plus, ShieldCheck, Star, Truck } from "lucide-react";
import type { Product } from "@/types/shop";
import { money } from "@/lib/format";
import { useShop } from "@/components/shop-provider";

export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { add, hasFix } = useShop();
  const description = hasFix("SF-009") ? product.description.replace("cozey", "cozy") : product.description;
  return <div className="wrap detail-layout"><div className="detail-breadcrumb"><Link href="/products"><ArrowLeft size={14} /> Back to shop</Link><span>/</span><span>{product.category}</span></div><section className="detail-grid"><div className="detail-image">
    <img src={product.image} alt={product.name} />{product.badge && <span className="product-badge">{product.badge}</span>}
  </div><div className="detail-info"><span className="eyebrow">NORTHSTAR GOODS · {product.category.toUpperCase()}</span><h1>{product.name}</h1><div className="detail-rating"><Star size={16} fill="currentColor" /> <b>{product.rating.toFixed(1)}</b><span>({product.reviews} reviews)</span></div><div className="detail-price">{money(product.price)} {product.compareAt && <del>{money(product.compareAt)}</del>}</div><p className="detail-description">{description}</p><div className={product.stock ? "availability" : "availability unavailable"}><i />{product.stock ? `In stock · ${product.stock} ready to ship` : "Currently unavailable"}</div><div className="detail-buy-row"><div className="quantity-control"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(99, value + 1))}><Plus size={15} /></button></div><button className="primary-button detail-add" type="button" onClick={() => { if (add(product.id, quantity)) setAdded(true); }}>{added ? "Added to bag ✓" : "Add to bag"} <ArrowUpRight size={17} /></button></div><div className="detail-service"><span><Truck size={17} /> Free shipping over $75</span><span><ShieldCheck size={17} /> Easy 30-day returns</span></div><div className="detail-accordions"><details open><summary>About this piece</summary><p>{description} Designed for regular use with materials selected for their durability and feel.</p></details><details><summary>Shipping & returns</summary><p>Orders typically leave our studio within 1–2 business days. Try it at home for 30 days.</p></details></div></div></section></div>;
}
