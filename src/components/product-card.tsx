import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { Product } from "@/types/shop";
import { money } from "@/lib/format";

export function ProductCard({ product, onAdd }: { product: Product; onAdd?: (id: string) => void }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`} className={`product-photo ${product.id === "sf-012" ? "product-photo-alignment" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </Link>
      <div className="product-meta"><span>{product.category}</span><span><Star size={13} fill="currentColor" /> {product.rating.toFixed(1)} ({product.reviews})</span></div>
      <Link href={`/products/${product.id}`} className="product-name">{product.name}</Link>
      <div className="product-bottom"><div><strong>{money(product.price)}</strong>{product.compareAt && <del>{money(product.compareAt)}</del>}</div>
        {onAdd && <button className="quick-add" type="button" onClick={() => onAdd(product.id)} aria-label={`Add ${product.name} to cart`}><ArrowUpRight size={16} /></button>}
      </div>
      {product.stock === 0 && <span className="stock-note">Currently unavailable</span>}
    </article>
  );
}
