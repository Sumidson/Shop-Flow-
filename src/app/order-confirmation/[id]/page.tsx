"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, Check, PackageCheck } from "lucide-react";
import { useShop } from "@/components/shop-provider";
import { money } from "@/lib/format";

export default function ConfirmationPage() {
  const params = useParams<{ id: string }>();
  const { orders, ready } = useShop();
  const order = orders.find((item) => item.id === params.id);
  if (!ready) return <div className="wrap confirmation-page"><div className="loading-block">Loading your order…</div></div>;
  if (!order) return <div className="wrap confirmation-page"><span className="eyebrow">ORDER LOOKUP</span><h1>Order details are <em>unavailable.</em></h1><p>This demo order is saved only in the browser where it was placed.</p><Link className="primary-button" href="/orders">View order history <ArrowRight size={16} /></Link></div>;
  return <div className="wrap confirmation-page"><div className="confirmation-check"><Check size={27} /></div><span className="eyebrow">THANK YOU · ORDER RECEIVED</span><h1>That’s a <em>good choice.</em></h1><p>Your demo order has been placed. No payment was collected.</p><div className="confirmation-card"><div><span>ORDER NUMBER</span><b>{order.id}</b></div><div><span>STATUS</span><b className="order-status">{order.status}</b></div><div><span>ORDER TOTAL</span><b>{money(order.total)}</b></div></div><div className="confirmation-next"><PackageCheck size={19} /><span>We’ve added the order to your local order history.</span></div><Link className="primary-button" href={`/orders/${order.id}`}>View order details <ArrowRight size={16} /></Link><Link className="confirmation-home" href="/products">Keep exploring</Link></div>;
}
