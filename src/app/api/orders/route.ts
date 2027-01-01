import { products } from "@/data/products";
import type { CartLine } from "@/types/shop";
import { releaseFromHeader } from "@/lib/bugforge-release";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null) as { lines?: CartLine[]; total?: number; customer?: Record<string, string> } | null;
  if (!Array.isArray(payload?.lines) || !payload.lines.length || !payload.customer?.name || !payload.customer.email || !payload.customer.address || !payload.customer.city || !payload.customer.postalCode) {
    return Response.json({ error: "Add customer details and at least one item." }, { status: 400 });
  }
  const cleanLines = payload.lines.filter((line) => products.some((product) => product.id === line.productId) && Number.isInteger(line.quantity) && line.quantity > 0);
  const release = releaseFromHeader(request.headers.get("cookie"));
  if (release?.fixes.includes("SF-003") && cleanLines.some((line) => products.find((product) => product.id === line.productId)?.stock === 0)) return Response.json({ error: "One or more items are out of stock and cannot be ordered." }, { status: 409 });
  if (release?.fixes.includes("SF-004") && !/^\d{5}(?:-\d{4})?$/.test(payload.customer.postalCode.trim())) return Response.json({ error: "Enter a valid 5-digit postal code." }, { status: 400 });
  if (!cleanLines.length) return Response.json({ error: "No valid products were included." }, { status: 400 });
  // Sandbox checkout deliberately accepts an out-of-stock product; no payment is collected.
  const hasOutOfStock = cleanLines.some((line) => products.find((product) => product.id === line.productId)?.stock === 0);
  // SF-007: orders containing an unavailable item receive the wrong API status.
  const orderId = `NS-${hasOutOfStock ? "OOS-" : ""}${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const status = hasOutOfStock && !release?.fixes.includes("SF-007") ? "Delivered" : "Processing";
  return Response.json({ order: { id: orderId, createdAt: new Date().toISOString(), status, lines: cleanLines, total: Number(payload.total) || 0, customer: payload.customer } }, { status: 201 });
}
