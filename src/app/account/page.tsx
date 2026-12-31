"use client";

import Link from "next/link";
import { ArrowRight, LogOut, PackageCheck, RotateCcw, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useShop } from "@/components/shop-provider";

export default function AccountPage() {
  const { profile, orders, logout, reset, ready } = useShop();
  const router = useRouter();
  if (!ready) return <div className="wrap account-page"><div className="loading-block">Loading your sandbox account…</div></div>;
  if (!profile) return <div className="wrap account-page"><span className="eyebrow">NORTHSTAR ACCOUNT</span><h1>Your corner of <em>Northstar.</em></h1><p>Sign in to see your profile, saved bag, and order history.</p><Link className="primary-button" href="/login">Sign in <ArrowRight size={16} /></Link></div>;
  return <div className="wrap account-page"><div className="account-intro"><span className="eyebrow">YOUR NORTHSTAR ACCOUNT</span><h1>Good to see you, <em>{profile.name.split(" ")[0]}.</em></h1><p>Your sandbox profile keeps your cart and demo orders private to this browser account.</p></div><div className="account-dashboard"><section className="account-profile-card"><div className="profile-avatar"><UserRound size={23} /></div><span className="eyebrow">PROFILE DETAILS</span><h2>{profile.name}</h2><p>{profile.email}</p><span className="sandbox-chip">Sandbox profile</span><button className="secondary-button" type="button" onClick={() => { logout(); router.push("/"); }}><LogOut size={16} /> Log out</button></section><section className="account-orders-card"><div className="account-card-heading"><div><span className="eyebrow">YOUR RECENT ORDERS</span><h2>Order history</h2></div><PackageCheck size={20} /></div>{orders.length ? <div className="mini-orders">{orders.slice(0, 3).map((order) => <Link href={`/orders/${order.id}`} key={order.id}><span><b>{order.id}</b><small>{new Date(order.createdAt).toLocaleDateString()}</small></span><span className="order-status">{order.status}</span></Link>)}</div> : <div className="no-orders"><p>Your next favorite is waiting to be found.</p><Link className="text-link" href="/products">Explore the shop <ArrowRight size={15} /></Link></div>}<Link className="account-orders-link" href="/orders">View all orders <ArrowRight size={15} /></Link></section></div><section className="reset-sandbox"><div><RotateCcw size={18} /><span><b>Start fresh</b><small>Clear this browser’s profiles, cart, and orders.</small></span></div><button type="button" onClick={async () => { await fetch("/api/sandbox/reset", { method: "POST" }); reset(); router.push("/"); }}>Reset sandbox</button></section></div>;
}
