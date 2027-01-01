import type { Metadata } from "next";
import "./globals.css";
import { ShopProvider } from "@/components/shop-provider";
import { ShopHeader } from "@/components/shop-header";
import { ShopFooter } from "@/components/shop-footer";
import { cookies } from "next/headers";
import { RELEASE_COOKIE, verifyReleaseGrant } from "@/lib/bugforge-release";

export const metadata: Metadata = {
  title: { default: "Northstar Goods — ShopFlow", template: "%s | Northstar Goods" },
  description: "Discover thoughtful goods for home, work, and everyday adventures.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const release = verifyReleaseGrant(cookieStore.get(RELEASE_COOKIE)?.value);
  return <html lang="en"><body className={release?.fixes.includes("SF-008") ? "bf-fix-sf-008" : undefined}><ShopProvider release={release}><ShopHeader /><main>{children}</main><ShopFooter /></ShopProvider></body></html>;
}
