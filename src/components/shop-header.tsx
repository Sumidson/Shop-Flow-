"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useShop } from "@/components/shop-provider";

export function ShopHeader() {
  const { profile, count } = useShop();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    setMobileOpen(false);
  }
  return <>
    <div className="promo-strip">Free standard shipping on orders over $75 <span>•</span> Thoughtful goods, delivered.</div>
    <header className="shop-header">
      <div className="shop-nav wrap">
        <Link className="shop-logo" href="/">north<span>star</span><i>.</i></Link>
        <nav className="shop-nav-links" aria-label="Main navigation">
          <Link href="/products">Shop all</Link><Link href="/products?category=Home">Home</Link><Link href="/products?category=Accessories">Accessories</Link><Link href="/products?category=Tech">Tech</Link>
        </nav>
        <form className="header-search" role="search" onSubmit={search}><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" aria-label="Search products" /></form>
        <div className="shop-nav-actions">
          <Link className="icon-link account-nav" href={profile ? "/account" : "/login"} aria-label={profile ? "Your account" : "Log in"}><UserRound size={19} /></Link>
          <Link className="icon-link cart-nav" href="/cart" aria-label={`Shopping cart with ${count} items`}><ShoppingBag size={19} /><span>{count}</span></Link>
          <button type="button" className="shop-mobile-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {mobileOpen && <div className="shop-mobile-panel"><Link href="/products" onClick={() => setMobileOpen(false)}>Shop all</Link><Link href="/products?category=Home" onClick={() => setMobileOpen(false)}>Home</Link><Link href="/products?category=Accessories" onClick={() => setMobileOpen(false)}>Accessories</Link><Link href="/products?category=Tech" onClick={() => setMobileOpen(false)}>Tech</Link><Link href={profile ? "/account" : "/login"} onClick={() => setMobileOpen(false)}>{profile ? "My account" : "Log in"}</Link></div>}
    </header>
  </>;
}
