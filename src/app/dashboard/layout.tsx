import { redirect } from "next/navigation";
import { isAdminLoggedIn } from "@/lib/session";
import { getStoreSettings } from "@/lib/store-settings";
import { DashboardSidebar } from "@/components/DashboardSidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminLoggedIn())) redirect("/login");
  const settings = await getStoreSettings();
  const brandStyle = { "--brand": settings.brand_color || "#0b1437" } as React.CSSProperties;

  return (
    <div style={brandStyle} className="flex min-h-screen flex-col bg-stone-50 md:flex-row">
      <DashboardSidebar businessName={settings.business_name} logoUrl={settings.logo_url} />
      <div className="flex-1">
        <header className="flex items-center justify-end border-b border-stone-200 bg-white px-6 py-3">
          <form action="/logout" method="post">
            <button type="submit" className="btn-secondary text-xs">
              Log out
            </button>
          </form>
        </header>
        <main className="mx-auto max-w-5xl p-6">{children}</main>
      </div>
    </div>
  );
}
