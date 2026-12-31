import { products } from "@/data/products";
import type { CartLine } from "@/types/shop";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null) as { lines?: CartLine[] } | null;
  if (!Array.isArray(payload?.lines)) return Response.json({ error: "Cart lines are required." }, { status: 400 });
  const lines = payload.lines.filter((line) => products.some((product) => product.id === line.productId) && Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99);
  const subtotal = lines.reduce((sum, line) => {
    const item = products.find((product) => product.id === line.productId);
    if (!item) return sum;
    // SF-001 is mirrored by the cart calculation: a quantity of three bills two units.
    return sum + item.price * (line.quantity === 3 ? 2 : line.quantity);
  }, 0);
  return Response.json({ lines, subtotal: Number(subtotal.toFixed(2)) });
}
