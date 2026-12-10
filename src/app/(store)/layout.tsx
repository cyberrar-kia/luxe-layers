import { CartProvider } from "@/components/CartProvider";
import { StoreHeader } from "@/components/StoreHeader";
import { MarqueeBar } from "@/components/MarqueeBar";
import { getStoreSettings } from "@/lib/store-settings";

export const dynamic = "force-dynamic";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const settings = await getStoreSettings();
  const brandStyle = { "--brand": settings.brand_color || "#0b1437" } as React.CSSProperties;
  return (
    <CartProvider>
      <div style={brandStyle}>
        <MarqueeBar />
        <div className="relative">
          <StoreHeader businessName={settings.business_name} logoUrl={settings.logo_url} />
          <main>{children}</main>
        </div>
        <footer className="mx-auto max-w-5xl px-4 py-10 text-center text-xs text-stone-400">
          {settings.business_name} · Powered by Selmo
        </footer>
      </div>
    </CartProvider>
  );
}
