import Link from "next/link";
import Image from "next/image";
import { listActiveProducts } from "@/lib/products";
import { getStoreSettings } from "@/lib/store-settings";
import { listReviews } from "@/lib/reviews";
import { formatNaira, percentOff } from "@/lib/money";
import { isDirectVideoUrl } from "@/lib/video";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Hero } from "@/components/Hero";
import { TrustBadge } from "@/components/TrustBadge";
import { ReviewsSection } from "@/components/ReviewsSection";

// Product list changes whenever she adds/hides something — never prerender
// a stale snapshot at build time.
export const dynamic = "force-dynamic";

export default async function StoreHomePage() {
  const [products, settings, reviews] = await Promise.all([listActiveProducts(), getStoreSettings(), listReviews(null)]);

  return (
    <>
      <Hero businessName={settings.business_name} tagline={settings.tagline} heroMediaUrl={settings.hero_media_url} />
      <TrustBadge />

      <div id="products" className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">Top Collection</h2>

        {products.length === 0 ? (
          <div className="card text-center text-stone-600">
            <p className="font-semibold text-stone-800">No products yet.</p>
            <p className="mt-1 text-sm">Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {products.map((p) => {
              const image = p.images[0] ?? null;
              const soldOut = p.stock !== null && p.stock <= 0;
              const off = percentOff(p.price_kobo, p.compare_at_price_kobo);
              const hasVideo = !!p.video_url && isDirectVideoUrl(p.video_url);
              return (
                <div key={p.id} className="group">
                  <Link href={`/p/${p.id}`} className="block">
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-stone-200 transition group-hover:shadow-xl">
                      {hasVideo ? (
                        // eslint-disable-next-line jsx-a11y/media-has-caption
                        <video
                          src={p.video_url!}
                          muted
                          autoPlay
                          loop
                          playsInline
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : image ? (
                        <Image
                          src={image}
                          alt={p.name}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                          unoptimized
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-stone-400">No image</div>
                      )}
                      {off !== null && !soldOut && (
                        <span className="absolute bottom-2 left-2 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          {off}% off
                        </span>
                      )}
                      {soldOut && (
                        <span className="absolute inset-0 grid place-items-center bg-black/50 text-sm font-bold text-white">
                          Sold out
                        </span>
                      )}
                    </div>
                    <p className="mt-3 line-clamp-1 text-sm font-semibold text-stone-900">{p.name}</p>
                    <div className="flex items-baseline gap-1.5">
                      <p className="text-base font-extrabold tabular-nums text-midnight">{formatNaira(p.price_kobo)}</p>
                      {off !== null && (
                        <p className="text-xs font-semibold text-stone-400 line-through">{formatNaira(p.compare_at_price_kobo!)}</p>
                      )}
                    </div>
                  </Link>
                  {!soldOut && (
                    <div className="mt-2">
                      <AddToCartButton productId={p.id} name={p.name} unitPriceKobo={p.price_kobo} image={image} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {reviews.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 pb-14 sm:pb-20">
          <ReviewsSection title="What our customers say" reviews={reviews} />
        </div>
      )}
    </>
  );
}
