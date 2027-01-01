import { releaseFromHeader } from "@/lib/bugforge-release";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null) as { code?: string; subtotal?: number } | null;
  const code = payload?.code?.trim().toUpperCase();
  const subtotal = Number(payload?.subtotal);
  const release = releaseFromHeader(request.headers.get("cookie"));
  if (!Number.isFinite(subtotal) || subtotal < 0) return Response.json({ error: "A valid subtotal is required." }, { status: 400 });
  if (code === "WELCOME10") return Response.json({ code, kind: "fixed", discount: Math.min(10, subtotal), message: "$10 off applied." });
  if (code === "SAVE20") {
    const discount = release?.fixes.includes("SF-002") ? Math.min(subtotal * 0.2, subtotal) : Math.min(20, subtotal);
    return Response.json({ code, kind: "percent", percent: 20, discount: Number(discount.toFixed(2)), message: "20% off applied." });
  }
  return Response.json({ error: "That code isn’t available. Try WELCOME10 or SAVE20." }, { status: 404 });
}
