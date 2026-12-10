"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function CartIconLink({ light = false }: { light?: boolean }) {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      aria-label="Cart"
      className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
        light ? "text-white hover:bg-white/15" : "text-midnight hover:bg-stone-100"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="20" r="1.4" fill="currentColor" />
        <circle cx="17" cy="20" r="1.4" fill="currentColor" />
      </svg>
      {count > 0 && (
        <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
