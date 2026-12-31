import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";
export const metadata: Metadata = { title: "Shop all" };
export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; sort?: string }> }) {
  const params = await searchParams;
  return <Catalog initialQuery={params.q ?? ""} initialCategory={params.category ?? "All"} initialSort={params.sort ?? "featured"} />;
}
