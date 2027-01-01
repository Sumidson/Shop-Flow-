"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { products } from "@/data/products";
import type { CartLine, ShopOrder, ShopProfile } from "@/types/shop";

type ShopContextValue = {
  release: { appCode: "shopflow"; releaseId: string; learnerId: string; version: string; sourceVersion: string; challengeId: string; fixes: string[]; expiresAt: number } | null;
  hasFix: (id: string) => boolean;
  profile: ShopProfile | null;
  cart: CartLine[];
  orders: ShopOrder[];
  ready: boolean;
  count: number;
  login: (email: string, password: string) => { ok: boolean; message?: string };
  register: (name: string, email: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
  add: (id: string, quantity?: number) => boolean;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clearCart: () => void;
  saveOrder: (order: ShopOrder) => void;
  cancelOrder: (id: string) => void;
  reset: () => void;
};

const Context = createContext<ShopContextValue | null>(null);
const SESSION_KEY = "shopflow:session:v1";
const PROFILES_KEY = "shopflow:profiles:v1";
const stateKey = (id: string) => `shopflow:account:${id}:v1`;
const demo: ShopProfile = { id: "shopper-demo", name: "Alex Morgan", email: "shopper@shopflow.test" };

export function ShopProvider({ children, release }: { children: React.ReactNode; release: ShopContextValue["release"] }) {
  const [profile, setProfile] = useState<ShopProfile | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<ShopOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(SESSION_KEY);
      if (savedProfile) {
        const nextProfile = JSON.parse(savedProfile) as ShopProfile;
        // Browser-only storage is restored after hydration to keep the server render deterministic.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProfile(nextProfile);
        const savedState = localStorage.getItem(stateKey(nextProfile.id));
        if (savedState) {
          const parsed = JSON.parse(savedState) as { cart?: CartLine[]; orders?: ShopOrder[] };
          setCart(parsed.cart ?? []);
          setOrders(parsed.orders ?? []);
        }
      }
    } catch { /* A damaged browser sandbox starts with a clean cart. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !profile) return;
    localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    localStorage.setItem(stateKey(profile.id), JSON.stringify({ cart, orders }));
  }, [cart, orders, profile, ready]);

  const activateProfile = useCallback((next: ShopProfile) => {
    setProfile(next);
    const savedState = localStorage.getItem(stateKey(next.id));
    const parsed = savedState ? JSON.parse(savedState) as { cart?: CartLine[]; orders?: ShopOrder[] } : {};
    setCart(parsed.cart ?? []);
    setOrders(parsed.orders ?? []);
    localStorage.setItem(SESSION_KEY, JSON.stringify(next));
  }, []);

  const register = useCallback((name: string, email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (name.trim().length < 2) return { ok: false, message: "Enter a name with at least 2 characters." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, message: "Enter a valid email address." };
    if (password.length < 8) return { ok: false, message: "Use at least 8 characters for this sandbox password." };
    const profiles = JSON.parse(localStorage.getItem(PROFILES_KEY) || "{}") as Record<string, ShopProfile>;
    if (profiles[cleanEmail] || cleanEmail === demo.email) return { ok: false, message: "That sandbox account already exists. Try signing in." };
    const next = { id: `shopper-${crypto.randomUUID()}`, name: name.trim(), email: cleanEmail };
    profiles[cleanEmail] = next;
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    activateProfile(next);
    return { ok: true };
  }, [activateProfile]);

  const login = useCallback((email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || !password) return { ok: false, message: "Enter a valid email and password." };
    if (cleanEmail === demo.email && password !== "FlowDemo2026!") return { ok: false, message: "Those sandbox credentials do not match." };
    const profiles = JSON.parse(localStorage.getItem(PROFILES_KEY) || "{}") as Record<string, ShopProfile>;
    const next = cleanEmail === demo.email ? demo : profiles[cleanEmail];
    if (!next) return { ok: false, message: "No sandbox profile found. Create an account first." };
    activateProfile(next);
    return { ok: true };
  }, [activateProfile]);

  const add = useCallback((id: string, quantity = 1) => {
    if (release?.fixes.includes("SF-003") && products.find((product) => product.id === id)?.stock === 0) return false;
    setCart((current) => {
    const found = current.find((line) => line.productId === id);
    return found ? current.map((line) => line.productId === id ? { ...line, quantity: line.quantity + quantity } : line) : [...current, { productId: id, quantity }];
    });
    return true;
  }, [release]);
  const setQuantity = useCallback((id: string, quantity: number) => setCart((current) => quantity <= 0 ? current.filter((line) => line.productId !== id) : current.map((line) => line.productId === id ? { ...line, quantity } : line)), []);
  const remove = useCallback((id: string) => setCart((current) => current.filter((line) => line.productId !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const saveOrder = useCallback((order: ShopOrder) => setOrders((current) => [order, ...current]), []);
  const cancelOrder = useCallback((id: string) => setOrders((current) => current.map((order) => order.id === id && order.status === "Processing" ? { ...order, status: "Cancelled" } : order)), []);
  const logout = useCallback(() => { localStorage.removeItem(SESSION_KEY); setProfile(null); setCart([]); setOrders([]); }, []);
  const reset = useCallback(() => {
    Object.keys(localStorage).filter((key) => key.startsWith("shopflow:")).forEach((key) => localStorage.removeItem(key));
    setProfile(null); setCart([]); setOrders([]);
  }, []);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const hasFix = useCallback((id: string) => Boolean(release && release.expiresAt > Date.now() && release.fixes.includes(id)), [release]);
  const value = useMemo(() => ({ release, hasFix, profile, cart, orders, ready, count, login, register, logout, add, setQuantity, remove, clearCart, saveOrder, cancelOrder, reset }), [release, hasFix, profile, cart, orders, ready, count, login, register, logout, add, setQuantity, remove, clearCart, saveOrder, cancelOrder, reset]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useShop() {
  const value = useContext(Context);
  if (!value) throw new Error("useShop must be used inside ShopProvider");
  return value;
}

export function calculateSubtotal(lines: CartLine[], correctedQuantity = false) {
  return lines.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId);
    if (!product) return sum;
    const billedQuantity = !correctedQuantity && line.quantity === 3 ? 2 : line.quantity;
    return sum + product.price * billedQuantity;
  }, 0);
}
