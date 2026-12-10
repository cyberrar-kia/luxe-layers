"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

function timeUntilMidnight(): number {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, midnight.getTime() - now.getTime());
}

function format(ms: number): { h: string; m: string; s: string } {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return { h: pad(h), m: pad(m), s: pad(s) };
}

function Digits({ value }: { value: string }) {
  return <span className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono tabular-nums">{value}</span>;
}

/** A discount-countdown urgency bar above the header — resets nightly at
 * midnight, same "shop now" pressure LATAFFA's own banner uses. */
export function MarqueeBar() {
  const pathname = usePathname();
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    setRemaining(timeUntilMidnight());
    const id = setInterval(() => setRemaining(timeUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  // Only shown at cart/checkout, where the urgency nudge actually matters —
  // not on the homepage or product pages.
  if (pathname !== "/cart" && pathname !== "/checkout") return null;

  const { h, m, s } = format(remaining ?? 0);

  return (
    <div className="overflow-hidden bg-[var(--brand)] py-2.5 text-sm font-bold tracking-wide text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">
          <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
          <circle cx="7" cy="18" r="1.8" />
          <circle cx="17.5" cy="18" r="1.8" />
        </svg>
        <span className="flex items-center gap-2 whitespace-nowrap">
          Order now — current discounts end in
          {remaining !== null && (
            <span className="flex items-center gap-1">
              <Digits value={h} />:<Digits value={m} />:<Digits value={s} />
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
