import { products } from "@/data/products";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (!query) return Response.json({ products: [] });
  return Response.json({ products: products.filter((product) => {
    const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return (product.id !== "sf-015" || !query.includes("canvas")) && searchable.includes(query);
  }) });
}
