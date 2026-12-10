const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });

export function formatNaira(kobo: number): string {
  return naira.format(kobo / 100);
}

/** Null when there's no discount (no "was" price, or it's not actually
 * higher than the current price) — never a 0% badge. */
export function percentOff(priceKobo: number, compareAtPriceKobo: number | null): number | null {
  if (!compareAtPriceKobo || compareAtPriceKobo <= priceKobo) return null;
  return Math.round(((compareAtPriceKobo - priceKobo) / compareAtPriceKobo) * 100);
}
