"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { useShop } from "@/components/shop-provider";
import type { Product } from "@/types/shop";

export function Catalog({ initialQuery = "", initialCategory = "All", initialSort = "featured" }: { initialQuery?: string; initialCategory?: string; initialSort?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState(initialSort);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [items, setItems] = useState<Product[]>(products);
  const { add } = useShop();
  const router = useRouter();

  useEffect(() => {
    const params = new URLSearchParams({ q: query, category, sort });
    if (min) params.set("min", min);
    if (max) params.set("max", max);
    let alive = true;
    fetch(`/api/products?${params.toString()}`).then((response) => response.json()).then((data: { products: Product[] }) => { if (alive) setItems(data.products); }).catch(() => { if (alive) setItems([]); });
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (category !== "All") next.set("category", category);
    if (sort !== "featured") next.set("sort", sort);
    router.replace(`/products${next.size ? `?${next}` : ""}`, { scroll: false });
    return () => { alive = false; };
  }, [query, category, sort, min, max, router]);

  return <div className="wrap catalog-layout"><aside className="filter-panel"><div className="filter-title"><SlidersHorizontal size={17} /><b>Refine by</b><button type="button" onClick={() => { setQuery(""); setCategory("All"); setMin(""); setMax(""); setSort("featured"); }}>Reset</button></div><label className="filter-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" /></label><div className="filter-group"><h3>Category</h3>{categories.map((item) => <button className={category === item ? "filter-category active" : "filter-category"} key={item} onClick={() => setCategory(item)} type="button"><span>{item}</span><span>{item === "All" ? products.length : products.filter((product) => product.category === item).length}</span></button>)}</div><div className="filter-group"><h3>Price range</h3><div className="price-inputs"><label><span>From</span><input type="number" min="0" value={min} onChange={(event) => setMin(event.target.value)} placeholder="$0" /></label><label><span>To</span><input type="number" min="0" value={max} onChange={(event) => setMax(event.target.value)} placeholder="No max" /></label></div></div><div className="filter-note"><span>GOOD TO KNOW</span><p>Every order ships free over $75, with easy 30-day returns.</p></div></aside><section className="catalog-results"><div className="catalog-heading"><div><span className="eyebrow">THE NORTHSTAR COLLECTION</span><h1>Shop <em>everything.</em></h1><p>Useful things, chosen with care.</p></div><label className="sort-select">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Top rated</option></select></label></div><div className="catalog-count">Showing {items.length} thoughtfully chosen items{(query || category !== "All" || min || max) && <button type="button" onClick={() => { setQuery(""); setCategory("All"); setMin(""); setMax(""); }}><X size={13} /> Clear filters</button>}</div>{items.length ? <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} onAdd={add} />)}</div> : <div className="empty-state"><Search size={27} /><h2>No matches just yet.</h2><p>Try a different search or clear your filters.</p><button className="primary-button" type="button" onClick={() => { setQuery(""); setCategory("All"); setMin(""); setMax(""); }}>View everything</button></div>}</section></div>;
}
