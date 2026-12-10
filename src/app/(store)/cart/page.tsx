"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/money";

export default function CartPage() {
  const { lines, setQuantity, remove, totalKobo } = useCart();

  if (lines.length === 0) {
    return (
      <div className="card mx-auto mt-10 max-w-lg px-4 text-center">
        <p className="font-semibold text-stone-800">Your cart is empty.</p>
        <Link href="/" className="btn mt-4 inline-flex">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-8">
      <h1 className="text-lg font-extrabold tracking-tight text-midnight">Your cart</h1>
      <div className="card">
        <ul className="divide-y divide-stone-100">
          {lines.map((l) => (
            <li key={l.productId} className="flex gap-3 py-3 first:pt-0 last:pb-0">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-stone-100">
                {l.image && <Image src={l.image} alt="" fill className="object-cover" unoptimized />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-stone-900">{l.name}</p>
                    <p className="truncate text-sm text-stone-500">{formatNaira(l.unitPriceKobo)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(l.productId)}
                    className="shrink-0 text-xs text-stone-400 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="flex shrink-0 items-center gap-1 rounded-lg border border-stone-200">
                    <button
                      type="button"
                      onClick={() => setQuantity(l.productId, Math.max(0, l.quantity - 1))}
                      className="grid h-8 w-8 place-items-center text-stone-500 hover:text-midnight"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-semibold tabular-nums">{l.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(l.productId, l.quantity + 1)}
                      className="grid h-8 w-8 place-items-center text-stone-500 hover:text-midnight"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="truncate tabular-nums text-sm font-semibold text-stone-900">
                    {formatNaira(l.quantity * l.unitPriceKobo)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-lime-soft px-3.5 py-3">
          <span className="font-bold text-midnight">Subtotal</span>
          <span className="tabular-nums text-lg font-extrabold text-midnight">{formatNaira(totalKobo)}</span>
        </div>
      </div>
      <Link href="/checkout" className="btn w-full">
        Checkout
      </Link>
      <Link href="/" className="block text-center text-sm font-semibold text-stone-500 hover:text-midnight">
        ← Continue shopping
      </Link>
    </div>
  );
}
