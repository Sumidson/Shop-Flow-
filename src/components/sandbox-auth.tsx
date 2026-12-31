"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Sparkles } from "lucide-react";
import { useShop } from "@/components/shop-provider";

export function SandboxAuth({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, register } = useShop();
  const router = useRouter();
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (mode === "register" && password !== confirm) { setError("Your passwords don’t match."); return; }
    setBusy(true);
    const result = mode === "register" ? register(name, email, password) : login(email, password);
    if (!result.ok) { setBusy(false); setError(result.message ?? "Please check your details and try again."); return; }
    router.push("/account");
  }
  const isRegister = mode === "register";
  return <div className="auth-page wrap"><div className="auth-card"><span className="eyebrow">NORTHSTAR GOODS · SHOPFLOW SANDBOX</span><div className="auth-icon"><LockKeyhole size={22} /></div><h1>{isRegister ? <>Make yourself<br /><em>at home.</em></> : <>Welcome<br /><em>back.</em></>}</h1><p>{isRegister ? "Create a local demo profile to keep your bag and order history together." : "Sign in to your Northstar sandbox account."}</p><form onSubmit={submit} className="auth-form">{isRegister && <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required minLength={2} placeholder="Alex Morgan" /></label>}<label>Email address<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>Password<span className="password-field"><input value={password} onChange={(event) => setPassword(event.target.value)} type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} required minLength={8} placeholder="At least 8 characters" /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>{isRegister && <label>Confirm password<input value={confirm} onChange={(event) => setConfirm(event.target.value)} type={showPassword ? "text" : "password"} autoComplete="new-password" required minLength={8} placeholder="Enter password again" /></label>}{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button auth-submit" disabled={busy}>{busy ? "One moment…" : isRegister ? "Create sandbox account" : "Sign in to ShopFlow"} <ArrowRight size={17} /></button></form>{!isRegister && <div className="demo-credentials"><Sparkles size={16} /><p><b>Demo account</b><br />shopper@shopflow.test<br />FlowDemo2026!</p><button type="button" onClick={() => { setEmail("shopper@shopflow.test"); setPassword("FlowDemo2026!"); }}>Use demo details</button></div>}<div className="auth-switch">{isRegister ? <>Already have a profile? <Link href="/login">Sign in</Link></> : <>New around here? <Link href="/register">Create a profile</Link></>}</div><p className="sandbox-disclaimer">Sandbox only. Don’t enter real or reused passwords; password inputs are discarded after sign-in.</p></div><div className="auth-side" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')" }}><div><span>THE NORTHSTAR DIFFERENCE</span><h2>Everyday objects,<br /><em>with a little soul.</em></h2><p>Considered pieces for a home and life that feel like yours.</p></div></div></div>;
}
