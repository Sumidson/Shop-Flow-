import type { Metadata } from "next";
import { OrdersView } from "@/components/orders-view";
export const metadata: Metadata = { title: "Order details" };
export default function OrderDetailPage() { return <OrdersView detail />; }
