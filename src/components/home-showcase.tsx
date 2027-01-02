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
      <div className="hero-copy">
        <span className="eyebrow"><i /> THE NORTHSTAR EDIT</span>
        <h1>Good things<br />for everyday <em>living.</em></h1>
        <p>Useful objects for home, work, and time outside. Find something you&apos;ll reach for every day.</p>
        <div className="hero-actions">
          <Link className="primary-button" href="/products">Shop the collection <ArrowUpRight size={17} /></Link>
          <Link className="text-link" href="#collections">Explore categories <ArrowDown size={15} /></Link>
        </div>
        <div className="hero-rating">
          <span className="hero-item-count">{products.length}</span>
          <div><b>Everyday essentials</b><small>Home, work, and outdoors</small></div>
        </div>
      </div>
      <div className="hero-image-wrap">
        <div className="hero-image" style={{ backgroundImage: `url('${products[1].image}')` }} />
        <div className="hero-image-note"><span>THE SLOW HOME</span><b>Comfort, considered.</b><Link href="/products/sf-002">Explore the throw <ArrowUpRight size={14} /></Link></div>
        <span className="hero-image-index">NORTHSTAR / 01</span>
      </div>
    </section>
    <section className="trust-row"><div className="wrap trust-inner"><span><Truck size={19} /> Free shipping over $75</span><span><Leaf size={19} /> Thoughtful materials</span><span><ShieldCheck size={19} /> Easy 30-day returns</span></div></section>
    <section id="collections" className="wrap section-block">
      <div className="section-head"><div><span className="eyebrow">SHOP BY CATEGORY</span><h2>Find your <em>everyday.</em></h2></div><Link className="text-link" href="/products">View all products <ArrowRight size={16} /></Link></div>
      <div className="category-grid">{categories.map((category) => <Link className="category-tile" key={category.category} href={`/products?category=${category.category}`}><div className="category-image" style={{ backgroundImage: `url('${category.image}')` }} /><span>{category.number}</span><div><h3>{category.name}</h3><small>Explore collection <ArrowUpRight size={14} /></small></div></Link>)}</div>
    </section>
    <section className="featured-section"><div className="wrap section-block"><div className="section-head"><div><span className="eyebrow">NORTHSTAR FAVORITES</span><h2>Most <em>loved.</em></h2><p className="section-sub">A few useful things to get you started.</p></div><Link className="text-link" href="/products?sort=rating">Shop favorites <ArrowRight size={16} /></Link></div><div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onAdd={add} />)}</div></div></section>
    <section className="new-arrival wrap"><div className="new-arrival-image" style={{ backgroundImage: `url('${products[9].image}')` }} /><div className="new-arrival-copy"><span className="eyebrow">NEW ARRIVAL / SF-010</span><h2>Out of office,<br /><em>into the good.</em></h2><p>Meet the Canvas Weekender: roomy enough for a plan or a change of scenery.</p><Link className="primary-button" href="/products/sf-010">Meet your weekender <ArrowUpRight size={16} /></Link><span className="new-arrival-mark">NEW<br />SEASON</span></div></section>
    <section className="newsletter"><div className="wrap newsletter-inner"><span className="eyebrow">A NOTE FROM NORTHSTAR</span><h2>A little more <em>good.</em><br />Straight to your inbox.</h2><p>Product stories, useful finds, and a first look at what&apos;s new.</p><Link href="/products" className="newsletter-link">See what&apos;s new <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
