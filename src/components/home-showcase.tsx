"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, ShieldCheck, Truck } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { useShop } from "@/components/shop-provider";

const categories = [
  { name: "For the home", category: "Home", image: products[1].image, number: "01" },
  { name: "Work, made easy", category: "Office", image: products[3].image, number: "02" },
  { name: "Out there", category: "Outdoors", image: products[9].image, number: "03" },
];

export function HomeShowcase() {
  const { add } = useShop();
  return <>
    <section className="hero wrap">
      <div className="hero-copy"><span className="eyebrow"><i /> THE EVERYDAY EDIT · VOL. 04</span><h1>Make room<br />for <em>good things.</em></h1><p>Considered objects for the corners of life that matter most. Find your next everyday favorite.</p><div className="hero-actions"><Link className="primary-button" href="/products">Shop the collection <ArrowUpRight size={17} /></Link><Link className="text-link" href="#collections">Explore the edit <ArrowDown size={15} /></Link></div><div className="hero-rating"><div className="avatar-stack"><span>A</span><span>M</span><span>J</span></div><div><b>Made for real life</b><small>Thoughtful picks, loved by 2,400+ shoppers</small></div></div></div>
      <div className="hero-image-wrap"><div className="hero-image" style={{ backgroundImage: `url('${products[1].image}')` }} /><div className="hero-image-note"><span>THE SLOW HOME</span><b>Comfort, considered.</b><Link href="/products/sf-002">Explore the throw <ArrowUpRight size={14} /></Link></div><span className="hero-image-index">N° 01 — 04</span></div>
      <div className="hero-side-label">OBJECTS WITH PURPOSE · EST. 2026</div>
    </section>
    <section className="trust-row"><div className="wrap trust-inner"><span><Truck size={19} /> Free shipping over $75</span><span><Leaf size={19} /> Thoughtful materials</span><span><ShieldCheck size={19} /> Easy 30-day returns</span></div></section>
    <section id="collections" className="wrap section-block"><div className="section-head"><div><span className="eyebrow">CURATED FOR YOU</span><h2>Find your <em>everyday.</em></h2></div><Link className="text-link" href="/products">View all categories <ArrowRight size={16} /></Link></div><div className="category-grid">{categories.map((category) => <Link className="category-tile" key={category.category} href={`/products?category=${category.category}`}><div className="category-image" style={{ backgroundImage: `url('${category.image}')` }} /><span>{category.number}</span><div><h3>{category.name}</h3><small>Explore collection <ArrowUpRight size={14} /></small></div></Link>)}</div></section>
    <section className="featured-section"><div className="wrap section-block"><div className="section-head"><div><span className="eyebrow">THE GOOD STUFF</span><h2>Most <em>loved.</em></h2><p className="section-sub">A few everyday favorites, picked by you.</p></div><Link className="text-link" href="/products?sort=rating">Shop bestsellers <ArrowRight size={16} /></Link></div><div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onAdd={add} />)}</div></div></section>
    <section className="new-arrival wrap"><div className="new-arrival-image" style={{ backgroundImage: `url('${products[9].image}')` }} /><div className="new-arrival-copy"><span className="eyebrow">JUST LANDED · SF-010</span><h2>Out of office,<br /><em>into the good.</em></h2><p>Meet the Canvas Weekender: roomy enough for the plans you haven’t made yet.</p><Link className="primary-button" href="/products/sf-010">Meet your weekender <ArrowUpRight size={16} /></Link><span className="new-arrival-mark">NEW<br />SEASON</span></div></section>
    <section className="newsletter"><div className="wrap newsletter-inner"><span className="eyebrow">A NOTE FROM NORTHSTAR</span><h2>A little more <em>good.</em><br />Straight to your inbox.</h2><p>Product stories, thoughtful finds, and a first look at what’s next.</p><Link href="/products" className="newsletter-link">See what’s new <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
