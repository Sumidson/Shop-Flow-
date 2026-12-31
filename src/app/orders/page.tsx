import type { Metadata } from "next";
import { OrdersView } from "@/components/orders-view";
export const metadata: Metadata = { title: "Order history" };
export default function OrdersPage() { return <OrdersView />; }
