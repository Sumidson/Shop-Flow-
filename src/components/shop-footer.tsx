import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ShopFooter() {
  return <footer className="shop-footer"><div className="wrap footer-grid"><div><Link className="shop-logo footer-logo" href="/">north<span>star</span><i>.</i></Link><p>Useful things for everyday living.<br />Considered materials, lasting design.</p></div><div><b>Explore</b><Link href="/products">All products</Link><Link href="/products?category=Home">Home goods</Link><Link href="/products?category=Tech">Technology</Link></div><div><b>Your account</b><Link href="/account">Profile</Link><Link href="/orders">Orders</Link><Link href="/cart">Shopping bag</Link></div><div className="footer-note"><span>THE NORTHSTAR EDIT</span><h3>Good finds, less noise.</h3><p>Discover thoughtful picks for your everyday.</p><Link href="/products">Explore the collection <ArrowUpRight size={15} /></Link></div></div><div className="wrap footer-bottom"><span>© 2026 Northstar Goods. ShopFlow practice store.</span><span>Demo storefront · no real payments</span></div></footer>;
}
