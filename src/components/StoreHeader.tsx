"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartIconLink } from "./CartIconLink";

function LogoMark({ businessName, logoUrl, large = false }: { businessName: string; logoUrl: string | null; large?: boolean }) {
  const size = large ? "h-14 w-14 text-xl" : "h-8 w-8 text-sm";
  if (logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logoUrl} alt={businessName} className={`${size} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <span className={`flex ${size} shrink-0 items-center justify-center rounded-full bg-[var(--brand)] font-extrabold text-lime`}>
      {businessName.charAt(0).toUpperCase()}
    </span>
  );
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.5 4.5 5v6.3c0 5 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.2 7.5-10.2V5L12 2.5Z" opacity="0.15" />
      <path
        d="M12 2.5 4.5 5v6.3c0 5 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.2 7.5-10.2V5L12 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8.7 12.3l2.1 2.1 4.2-4.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
      <header className="bg-stone-50">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <Link href="/" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-midnight">
            ← Back to store
          </Link>
          <div className="flex items-center gap-4">
            <LogoMark businessName={businessName} logoUrl={logoUrl} large />
            <div>
              <p className="text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">{businessName}</p>
              <div className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[var(--brand)]">
                <ShieldCheckIcon className="h-4 w-4 shrink-0" />
                Trusted by over 3,000 happy customers
              </div>
            </div>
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
