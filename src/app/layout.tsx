import type { Metadata } from "next";
import "./globals.css";
import { ShopProvider } from "@/components/shop-provider";
import { ShopHeader } from "@/components/shop-header";
import { ShopFooter } from "@/components/shop-footer";

export const metadata: Metadata = {
  title: { default: "Northstar Goods — ShopFlow", template: "%s | Northstar Goods" },
  description: "Discover thoughtful goods for home, work, and everyday adventures.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ShopProvider><ShopHeader /><main>{children}</main><ShopFooter /></ShopProvider></body></html>;
}
