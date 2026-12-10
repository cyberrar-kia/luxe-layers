"use client";

import { usePathname } from "next/navigation";

const MESSAGE = "Shop with confidence — fast, secure checkout.";

/** The plain scrolling marquee — only on the homepage. Cart/checkout get
 * the countdown urgency banner instead (see MarqueeBar). */
export function HomeMarquee() {
  const pathname = usePathname();
  if (pathname !== "/") return null;

  const items = Array.from({ length: 8 }, (_, i) => <span key={i}>✦&nbsp;&nbsp;{MESSAGE}&nbsp;&nbsp;</span>);
  return (
    <div className="overflow-hidden bg-[var(--brand)] py-2.5 text-sm font-bold tracking-wide text-lime">
      <div className="store-marquee-track flex w-max whitespace-nowrap">
        <div className="flex">{items}</div>
        <div className="flex" aria-hidden>
          {items}
        </div>
      </div>
    </div>
  );
}
