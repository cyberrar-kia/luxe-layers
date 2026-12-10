"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartIconLink } from "./CartIconLink";

/** On the homepage, the header floats transparently over the hero video
 * with no banner behind it, so the video runs edge to edge; everywhere
 * else it's a normal sticky bar. */
export function StoreHeader({ businessName }: { businessName: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className={isHome ? "absolute inset-x-0 top-0 z-20" : "sticky top-0 z-10 border-b border-stone-200 bg-stone-50/95 backdrop-blur"}>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className={`flex items-center gap-2 text-lg font-extrabold tracking-tight ${isHome ? "text-white drop-shadow-md" : "text-midnight"}`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-extrabold text-lime">
            {businessName.charAt(0).toUpperCase()}
          </span>
          {businessName}
        </Link>
        <CartIconLink light={isHome} />
      </div>
    </header>
  );
}
