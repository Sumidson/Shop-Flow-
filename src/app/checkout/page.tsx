import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout-view";
export const metadata: Metadata = { title: "Checkout" };
export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ coupon?: string }> }) {
  const params = await searchParams;
  return <CheckoutView initialCoupon={params.coupon ?? ""} />;
}
