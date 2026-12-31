"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, PackageCheck } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import { money } from "@/lib/format";
import { useShop } from "@/components/shop-provider";

export function OrdersView({ detail = false }: { detail?: boolean }) {
  const { orders, cancelOrder, profile, ready } = useShop();
  const params = useParams<{ id?: string }>();
  const router = useRouter();
  if (!ready) return <div className="wrap orders-page"><div className="loading-block">Loading your order history…</div></div>;
  if (!profile) return <div className="wrap empty-cart"><span className="eyebrow">YOUR ORDERS</span><h1>Find your <em>orders.</em></h1><p>Sign in to see demo orders saved with your sandbox profile.</p><Link className="primary-button" href="/login">Sign in <ArrowRight size={16} /></Link></div>;
  if (detail) {
    const order = orders.find((item) => item.id === params.id);
    if (!order) return <div className="wrap orders-page"><Link className="back-link" href="/orders"><ArrowLeft size={15} /> All orders</Link><h1>We couldn’t find <em>that order.</em></h1><p>Orders are saved only in this browser’s sandbox account.</p></div>;
    return <div className="wrap orders-page"><Link className="back-link" href="/orders"><ArrowLeft size={15} /> All orders</Link><span className="eyebrow">NORTHSTAR ORDER DETAIL</span><h1>Order <em>{order.id}</em></h1><p>Placed {new Date(order.createdAt).toLocaleString()}</p><div className="order-detail-card"><div className="order-detail-top"><div><span className="eyebrow">CURRENT STATUS</span><div className="order-status large-status">{order.status}</div></div>{order.status === "Processing" && <button className="secondary-button" type="button" onClick={() => cancelOrder(order.id)}>Cancel order</button>}</div><div className="order-detail-lines">{order.lines.map((line) => { const product = products.find((item) => item.id === line.productId); return product ? <div key={line.productId}><span>{product.name} <small>× {line.quantity}</small></span><strong>{money(product.price * line.quantity)}</strong></div> : null; })}</div><div className="order-detail-total"><span>Order total</span><b>{money(order.total)}</b></div><div className="order-address"><span className="eyebrow">DELIVERY TO</span><p>{order.customer.name}<br />{order.customer.address}<br />{order.customer.city}, {order.customer.postalCode}</p></div></div></div>;
  }
  return <div className="wrap orders-page"><span className="eyebrow">NORTHSTAR GOODS · YOUR ACCOUNT</span><h1>Order <em>history.</em></h1><p>A record of your sandbox purchases.</p>{orders.length ? <div className="orders-list">{orders.map((order) => <article className="order-list-card" key={order.id}><div className="order-list-icon"><PackageCheck size={19} /></div><div className="order-list-info"><b>{order.id}</b><span>{new Date(order.createdAt).toLocaleDateString()} · {order.lines.reduce((sum, line) => sum + line.quantity, 0)} items</span></div><span className="order-status">{order.status}</span><strong>{money(order.total)}</strong><Link href={`/orders/${order.id}`} aria-label={`View order ${order.id}`}><ArrowRight size={17} /></Link></article>)}</div> : <div className="no-orders orders-empty"><p>No orders yet. Your next everyday favorite is waiting.</p><Link className="primary-button" href="/products">Explore the collection <ArrowRight size={16} /></Link></div>}<button className="text-link reload-orders" type="button" onClick={() => router.refresh()}>Refresh order history</button></div>;
}
