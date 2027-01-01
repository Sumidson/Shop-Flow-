import { products } from "@/data/products";
import { releaseFromHeader } from "@/lib/bugforge-release";

export function GET(request: Request) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") ?? "").trim().toLowerCase();
  const category = url.searchParams.get("category") ?? "All";
  const min = Number(url.searchParams.get("min") ?? 0);
  const max = Number(url.searchParams.get("max") ?? Number.POSITIVE_INFINITY);
  const sort = url.searchParams.get("sort") ?? "featured";
  const release = releaseFromHeader(request.headers.get("cookie"));

  let result = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    // SF-005: the market tote is omitted only from searches containing “canvas”.
    const matchesSearch = !query || (release?.fixes.includes("SF-005") || product.id !== "sf-015" || !query.includes("canvas")) && searchable.includes(query);
    // SF-006: the lower price boundary is exclusive, although the filter is presented as inclusive.
    const matchesPrice = (release?.fixes.includes("SF-006") ? product.price >= min : product.price > min) && product.price <= max;
    return matchesCategory && matchesSearch && matchesPrice;
  });
  if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
  if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
  return Response.json({ products: result, total: result.length });
}
