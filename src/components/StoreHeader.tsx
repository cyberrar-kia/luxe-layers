"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartIconLink } from "./CartIconLink";

function LogoMark({ businessName, logoUrl }: { businessName: string; logoUrl: string | null }) {
  if (logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logoUrl} alt={businessName} className="h-8 w-8 shrink-0 rounded-full object-cover" />;
  }
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-extrabold text-lime">
      {businessName.charAt(0).toUpperCase()}
    </span>
  );
}

/** On the homepage, the header floats transparently over the hero video
 * with no banner behind it, so the video runs edge to edge. Cart/checkout
 * drop the usual nav entirely for a calmer, centered "Secure checkout"
 * strip (same idea LATAFFA's own checkout header uses). Everywhere else
 * it's a normal sticky bar. */
export function StoreHeader({ businessName, logoUrl }: { businessName: string; logoUrl: string | null }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCheckoutFlow = pathname === "/cart" || pathname === "/checkout";

  if (isCheckoutFlow) {
    return (
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-1.5 px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-midnight">
            <LogoMark businessName={businessName} logoUrl={logoUrl} />
            {businessName}
          </Link>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
              <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
            </svg>
            Secure checkout
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={isHome ? "absolute inset-x-0 top-0 z-20" : "sticky top-0 z-10 border-b border-stone-200 bg-stone-50/95 backdrop-blur"}>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className={`flex items-center gap-2 text-lg font-extrabold tracking-tight ${isHome ? "text-white drop-shadow-md" : "text-midnight"}`}
        >
          <LogoMark businessName={businessName} logoUrl={logoUrl} />
          {businessName}
        </Link>
        <CartIconLink light={isHome} />
      </div>
    </header>
  );
}
