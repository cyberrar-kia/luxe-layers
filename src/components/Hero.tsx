import Link from "next/link";
import { HeroMedia } from "./HeroMedia";

// Full-bleed hero — a real video (or photo) edge to edge, the pitch
// overlaid on a dark gradient for legibility. Same treatment Selmo's own
// "marketplace" storefront theme uses (see MarketplaceLanding.tsx), so Luxe
// Layers' real site doesn't feel like a stripped-down stand-in. Falls back
// to the plain midnight gradient when no hero media is set.
export function Hero({ businessName, tagline, heroMediaUrl }: { businessName: string; tagline: string; heroMediaUrl: string | null }) {
  return (
    <div
      className="relative min-h-[28rem] overflow-hidden sm:min-h-[36rem]"
      style={{ background: heroMediaUrl ? "#111" : undefined }}
    >
      {heroMediaUrl ? (
        <HeroMedia url={heroMediaUrl} className="absolute inset-0" />
      ) : (
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-dark))" }} />
      )}
      <div
        className="absolute inset-0"
        style={{
          background: heroMediaUrl
            ? "linear-gradient(100deg, color-mix(in srgb, var(--brand) 82%, black) 0%, color-mix(in srgb, var(--brand) 55%, transparent) 28%, transparent 55%), linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 45%)"
            : "radial-gradient(circle at 20% 20%, rgb(198 242 78 / 0.12), transparent 55%)",
        }}
      />
      <div className="relative flex min-h-[28rem] max-w-xl flex-col justify-center px-6 py-16 sm:min-h-[36rem] sm:px-10 sm:py-24">
        <div className="rise">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-lime drop-shadow-md">New arrivals</p>
          <h1
            className="mt-3 text-5xl leading-[1.05] text-white drop-shadow-lg sm:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {businessName}
          </h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-10 bg-lime/70" />
            <p
              className="max-w-md text-xl text-stone-100 drop-shadow-md"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              {tagline}
            </p>
          </div>
          <Link
            href="#products"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-bold text-midnight shadow-lg transition hover:-translate-y-0.5"
          >
            Shop the collection →
          </Link>
        </div>
      </div>
    </div>
  );
}
