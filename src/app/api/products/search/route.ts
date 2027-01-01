import { products } from "@/data/products";
import { releaseFromHeader } from "@/lib/bugforge-release";

export function GET(request: Request) {
  const release = releaseFromHeader(request.headers.get("cookie"));
  const query = new URL(request.url).searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (!query) return Response.json({ products: [] });
  return Response.json({ products: products.filter((product) => {
    const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return (release?.fixes.includes("SF-005") || product.id !== "sf-015" || !query.includes("canvas")) && searchable.includes(query);
  }) });
}
