"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { IconCard, IconLock, IconTransfer, IconTruck } from "@/components/Icons";
import { formatNaira } from "@/lib/money";
import { NIGERIAN_STATES } from "@/lib/nigeria";
import type { DeliveryFee } from "@/lib/store-settings";

// Same two-column layout as Selmo's own storefront checkout (sticky order
// summary + a "Delivery details" card with an icon header) — kept visually
// in sync even though the feature set underneath is much simpler (no
// coupons, payment plans or international delivery, which this storefront
// doesn't have).
export function CheckoutForm({ deliveryFees }: { deliveryFees: DeliveryFee[] }) {
  const { lines, totalKobo, setQuantity, clear } = useCart();
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const feeByState = new Map(deliveryFees.map((f) => [f.location, f.feeKobo]));
  const deliveryFeeKobo = location ? (feeByState.get(location) ?? 0) : 0;
  const grandTotalKobo = totalKobo + deliveryFeeKobo;

  if (lines.length === 0) {
    return <p className="card text-center text-sm text-stone-500">Your cart is empty.</p>;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.get("customerName"),
          customerPhone: form.get("customerPhone"),
          customerEmail: form.get("customerEmail"),
          deliveryLocation: location,
          deliveryAddress: form.get("deliveryAddress"),
          lines: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })),
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Something went wrong");
      clear();
      router.push(body.checkoutUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_380px] lg:items-start">
      <section className="card">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-soft text-midnight">
            <IconTruck className="h-4 w-4" />
          </span>
          <h2 className="font-bold text-midnight">Delivery details</h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="customerName">
                Full name
              </label>
              <input id="customerName" name="customerName" required autoComplete="name" className="input" />
            </div>
            <div>
              <label className="label" htmlFor="customerPhone">
                Phone number
              </label>
              <input
                id="customerPhone"
                name="customerPhone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="0801 234 5678"
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="customerEmail">
              Email (for your receipt)
            </label>
            <input id="customerEmail" name="customerEmail" type="email" autoComplete="email" className="input" />
          </div>
          <div>
            <label className="label" htmlFor="deliveryLocation">
              Delivery state
            </label>
            <select
              id="deliveryLocation"
              className="input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            >
              <option value="" disabled>
                Choose a state
              </option>
              {NIGERIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                  {feeByState.has(state) ? ` — ${formatNaira(feeByState.get(state)!)}` : ""}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="deliveryAddress">
              Delivery address
            </label>
            <textarea id="deliveryAddress" name="deliveryAddress" required rows={2} className="input" />
          </div>
          <button type="submit" disabled={submitting || !location} className="btn w-full">
            {submitting ? "Starting payment…" : `Pay ${formatNaira(grandTotalKobo)}`}
          </button>
        </form>
        <div className="mt-4 flex items-center justify-center gap-3 border-t border-stone-100 pt-4 text-xs font-medium text-stone-500">
          <IconLock className="h-3.5 w-3.5 shrink-0" />
          <span>Secured by Monnify</span>
          <span className="flex items-center gap-1.5 text-stone-400">
            <IconCard className="h-4 w-4" />
            <IconTransfer className="h-4 w-4" />
          </span>
        </div>
      </section>

      <aside className="lg:sticky lg:top-6">
        <section className="card">
          <h2 className="font-bold text-midnight">Your order</h2>
          <ul className="mt-3 divide-y divide-stone-100">
            {lines.map((l) => (
              <li key={l.productId} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-stone-100">
                  {l.image && <Image src={l.image} alt="" fill className="object-cover" unoptimized />}
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-midnight px-1 text-[10px] font-bold text-white">
                    {l.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="truncate font-semibold text-stone-900">{l.name}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-0.5 text-sm">
                  <span className="tabular-nums font-semibold text-stone-900">
                    {formatNaira(l.quantity * l.unitPriceKobo)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(l.productId, 0)}
                    className="text-xs text-stone-400 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 space-y-1.5 border-t border-stone-200 pt-3 text-sm">
            <p className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatNaira(totalKobo)}</span>
            </p>
            <p className="flex justify-between text-stone-500">
              <span>Delivery</span>
              <span className="tabular-nums">{location ? formatNaira(deliveryFeeKobo) : "Pick a state"}</span>
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-lime-soft px-3.5 py-3">
            <span className="font-bold text-midnight">Total</span>
            <span className="tabular-nums text-lg font-extrabold text-midnight">{formatNaira(grandTotalKobo)}</span>
          </div>
        </section>
      </aside>
    </div>
  );
}
