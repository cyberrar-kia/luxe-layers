import { queryOne, query } from "./db";

export interface DeliveryFee {
  location: string;
  feeKobo: number;
}

export interface StoreSettings {
  business_name: string;
  tagline: string;
  delivery_fees: DeliveryFee[];
  meta_pixel_id: string | null;
  snap_pixel_id: string | null;
  hero_media_url: string | null;
  brand_color: string | null;
  logo_url: string | null;
}

const FALLBACK: StoreSettings = {
  business_name: "Luxe Layers",
  tagline: "Shop the latest, delivered fast.",
  delivery_fees: [],
  meta_pixel_id: null,
  snap_pixel_id: null,
  hero_media_url: null,
  brand_color: null,
  logo_url: null,
};

export async function getStoreSettings(): Promise<StoreSettings> {
  const row = await queryOne<StoreSettings>(
    "SELECT business_name, tagline, delivery_fees, meta_pixel_id, snap_pixel_id, hero_media_url, brand_color, logo_url FROM store_settings",
  );
  return row ?? FALLBACK;
}

export async function setLogoUrl(url: string | null): Promise<void> {
  await query("UPDATE store_settings SET logo_url = $1, updated_at = now()", [url]);
}

export async function setBrandColor(color: string | null): Promise<void> {
  await query("UPDATE store_settings SET brand_color = $1, updated_at = now()", [color]);
}

export async function setDeliveryFees(fees: DeliveryFee[]): Promise<void> {
  await query("UPDATE store_settings SET delivery_fees = $1, updated_at = now()", [JSON.stringify(fees)]);
}

export async function setPixelIds(ids: { metaPixelId: string | null; snapPixelId: string | null }): Promise<void> {
  await query("UPDATE store_settings SET meta_pixel_id = $1, snap_pixel_id = $2, updated_at = now()", [
    ids.metaPixelId,
    ids.snapPixelId,
  ]);
}

export async function setStoreDetails(details: { businessName: string; tagline: string }): Promise<void> {
  await query("UPDATE store_settings SET business_name = $1, tagline = $2, updated_at = now()", [
    details.businessName,
    details.tagline,
  ]);
}

export async function setHeroMediaUrl(url: string | null): Promise<void> {
  await query("UPDATE store_settings SET hero_media_url = $1, updated_at = now()", [url]);
}
