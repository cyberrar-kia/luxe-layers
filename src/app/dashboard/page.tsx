import { listOrders } from "@/lib/orders";
import { getStoreSettings } from "@/lib/store-settings";
import { formatNaira } from "@/lib/money";
import { NIGERIAN_STATES } from "@/lib/nigeria";
import { SaveButton } from "@/components/SaveButton";
import { LogoForm } from "./LogoForm";
import {
  saveBrandColorAction,
  saveDeliveryFeesAction,
  saveHeroMediaAction,
  savePixelIdsAction,
  saveStoreDetailsAction,
} from "./actions";

export default async function DashboardOverviewPage() {
  const [orders, settings] = await Promise.all([listOrders(), getStoreSettings()]);
  const paidOrders = orders.filter((o) => o.status === "paid");
  const revenueKobo = paidOrders.reduce((sum, o) => sum + o.total_kobo, 0);
  const feeByState = new Map(settings.delivery_fees.map((f) => [f.location, f.feeKobo]));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card">
          <p className="text-xs font-semibold uppercase text-stone-500">Orders</p>
          <p className="mt-1 text-2xl font-extrabold text-stone-900">{orders.length}</p>
        </div>
        <div className="card">
          <p className="text-xs font-semibold uppercase text-stone-500">Paid orders</p>
          <p className="mt-1 text-2xl font-extrabold text-stone-900">{paidOrders.length}</p>
        </div>
        <div className="card">
          <p className="text-xs font-semibold uppercase text-stone-500">Revenue</p>
          <p className="mt-1 text-2xl font-extrabold text-midnight">{formatNaira(revenueKobo)}</p>
        </div>
      </div>

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Store details</h2>
        <p className="mb-4 text-xs text-stone-500">Shown on the storefront's homepage hero.</p>
        <form action={saveStoreDetailsAction} className="space-y-3">
          <div>
            <label className="label" htmlFor="businessName">
              Store name
            </label>
            <input id="businessName" name="businessName" defaultValue={settings.business_name} required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="tagline">
              Tagline
            </label>
            <input id="tagline" name="tagline" defaultValue={settings.tagline} required className="input" />
          </div>
          <SaveButton />
        </form>
      </div>

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Store logo</h2>
        <p className="mb-4 text-xs text-stone-500">Shown in the header next to your store name. Leave as-is to keep the current one.</p>
        <LogoForm logoUrl={settings.logo_url} />
      </div>

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Brand colour</h2>
        <p className="mb-4 text-xs text-stone-500">
          Your storefront's accent colour — used for the hero, the logo badge, the marquee, and primary buttons.
        </p>
        <form action={saveBrandColorAction} className="flex items-center gap-3">
          <input
            name="brandColor"
            type="color"
            defaultValue={settings.brand_color ?? "#0b1437"}
            className="h-11 w-16 cursor-pointer rounded-lg border border-stone-300 bg-white p-1"
          />
          <span className="text-sm text-stone-500">{settings.brand_color ?? "#0b1437"}</span>
          <SaveButton />
        </form>
      </div>

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Hero banner</h2>
        <p className="mb-4 text-xs text-stone-500">
          A full-bleed video or photo behind the homepage hero — paste a direct video link (.mp4), a YouTube link, or an
          image URL. Leave blank for the plain background.
        </p>
        <form action={saveHeroMediaAction} className="flex gap-2">
          <input
            name="heroMediaUrl"
            defaultValue={settings.hero_media_url ?? ""}
            placeholder="https://… .mp4 or YouTube link"
            className="input"
          />
          <SaveButton className="shrink-0" />
        </form>
      </div>

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Delivery fees by state</h2>
        <p className="mb-4 text-xs text-stone-500">
          Set a delivery fee for every state you deliver to — leave a state at ₦0 if you don't deliver there yet. The
          customer picks their state at checkout and sees the price once they do.
        </p>
        <form action={saveDeliveryFeesAction} className="space-y-3">
          <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
            {NIGERIAN_STATES.map((state) => (
              <div key={state} className="flex items-center gap-2">
                <input type="hidden" name="location" value={state} />
                <span className="w-32 shrink-0 text-sm text-stone-700">{state}</span>
                <input
                  name="feeNaira"
                  type="number"
                  min={0}
                  step="0.01"
                  defaultValue={feeByState.get(state) ? feeByState.get(state)! / 100 : ""}
                  placeholder="0"
                  className="input"
                />
              </div>
            ))}
          </div>
          <SaveButton />
        </form>
      </div>

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Ad pixels</h2>
        <p className="mb-4 text-xs text-stone-500">
          Tracks page views site-wide and a Purchase event when an order is confirmed paid. Leave blank to turn one off.
        </p>
        <form action={savePixelIdsAction} className="space-y-3">
          <div>
            <label className="label" htmlFor="metaPixelId">
              Meta Pixel ID
            </label>
            <input id="metaPixelId" name="metaPixelId" defaultValue={settings.meta_pixel_id ?? ""} placeholder="e.g. 1234567890123456" className="input" />
          </div>
          <div>
            <label className="label" htmlFor="snapPixelId">
              Snapchat Pixel ID
            </label>
            <input id="snapPixelId" name="snapPixelId" defaultValue={settings.snap_pixel_id ?? ""} placeholder="e.g. a1b2c3d4-e5f6-7890-abcd-ef1234567890" className="input" />
          </div>
          <SaveButton />
        </form>
      </div>
    </div>
  );
}
