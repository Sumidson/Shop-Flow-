import { products } from "@/data/products";
import type { CartLine } from "@/types/shop";
import { releaseFromHeader } from "@/lib/bugforge-release";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null) as { lines?: CartLine[] } | null;
  if (!Array.isArray(payload?.lines)) return Response.json({ error: "Cart lines are required." }, { status: 400 });
  const lines = payload.lines.filter((line) => products.some((product) => product.id === line.productId) && Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99);
  const release = releaseFromHeader(request.headers.get("cookie"));
  if (release?.fixes.includes("SF-003") && lines.some((line) => products.find((product) => product.id === line.productId)?.stock === 0)) return Response.json({ error: "One or more items are out of stock." }, { status: 409 });
  const subtotal = lines.reduce((sum, line) => {
    const item = products.find((product) => product.id === line.productId);
    if (!item) return sum;
    const quantity = !release?.fixes.includes("SF-001") && line.quantity === 3 ? 2 : line.quantity;
    return sum + item.price * quantity;
  }, 0);
  return Response.json({ lines, subtotal: Number(subtotal.toFixed(2)) });
}
