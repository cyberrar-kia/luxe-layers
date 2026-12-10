import Link from "next/link";
import { listOrders } from "@/lib/orders";
import { listAllProducts } from "@/lib/products";
import { formatNaira } from "@/lib/money";
import { PageHeader } from "@/components/dashboard/PageHeader";

function StatCard({ label, value, icon, accent }: { label: string; value: string; icon: React.ReactNode; accent?: boolean }) {
  return (
    <div className="card flex items-center gap-4">
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          accent ? "bg-[var(--brand)] text-white" : "bg-stone-100 text-stone-500"
        }`}
      >
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{label}</p>
        <p className="mt-0.5 text-2xl font-extrabold text-stone-900">{value}</p>
      </div>
    </div>
  );
}

function QuickLink({ href, title, description, icon }: { href: string; title: string; description: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="card flex items-start gap-4 transition hover:-translate-y-0.5 hover:shadow-pop">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-soft text-midnight">{icon}</span>
      <div>
        <p className="text-sm font-bold text-stone-900">{title}</p>
        <p className="mt-0.5 text-xs text-stone-500">{description}</p>
      </div>
    </Link>
  );
}

export default async function DashboardOverviewPage() {
  const [orders, products] = await Promise.all([listOrders(), listAllProducts()]);
  const paidOrders = orders.filter((o) => o.status === "paid");
  const revenueKobo = paidOrders.reduce((sum, o) => sum + o.total_kobo, 0);
  const activeProducts = products.filter((p) => p.is_active);

  return (
    <div className="space-y-6">
      <PageHeader title="Overview" description="A quick look at how your store is doing." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Revenue"
          value={formatNaira(revenueKobo)}
          accent
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M17 7.5c0-1.9-2.2-3.5-5-3.5s-5 1.6-5 3.5 2.2 3.3 5 3.5c2.8.2 5 1.6 5 3.5s-2.2 3.5-5 3.5-5-1.6-5-3.5" />
            </svg>
          }
        />
        <StatCard
          label="Paid orders"
          value={String(paidOrders.length)}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
            </svg>
          }
        />
        <StatCard
          label="Total orders"
          value={String(orders.length)}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h10" />
            </svg>
          }
        />
        <StatCard
          label="Active products"
          value={`${activeProducts.length} / ${products.length}`}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7 12 3 4 7m16 0-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
        />
      </div>

      <div>
        <h2 className="mb-3 text-sm font-extrabold text-stone-900">Quick actions</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <QuickLink
            href="/dashboard/products"
            title="Add a product"
            description="Upload photos, set a price, sizes and colours."
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            }
          />
          <QuickLink
            href="/dashboard/orders"
            title="View orders"
            description="See every order placed, paid or pending."
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            }
          />
          <QuickLink
            href="/dashboard/reviews"
            title="Manage reviews"
            description="Add testimonials shown on your storefront."
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.9L12 16.9l-5.25 2.8 1-5.9L3.5 9.7l5.9-.9L12 3.5Z"
                />
              </svg>
            }
          />
          <QuickLink
            href="/dashboard/settings"
            title="Store settings"
            description="Logo, brand colour, delivery fees and more."
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <circle cx="12" cy="12" r="3" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15 1.65 1.65 0 0 0 3.17 14H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.13.47.4.9.77 1.23.37.33.83.53 1.32.6H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
              </svg>
            }
          />
        </div>
      </div>
    </div>
  );
}
