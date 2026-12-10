import Image from "next/image";
import { notFound } from "next/navigation";
import { getProduct, splitLabel } from "@/lib/products";
import { listReviews } from "@/lib/reviews";
import { formatNaira, percentOff } from "@/lib/money";
import { AddToCartButton } from "@/components/AddToCartButton";
import { HeroMedia } from "@/components/HeroMedia";
import { VariantPicker } from "@/components/VariantPicker";
import { ReviewsSection } from "@/components/ReviewsSection";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, reviews] = await Promise.all([getProduct(id), listReviews(id)]);
  if (!product || !product.is_active) notFound();

  const soldOut = product.stock !== null && product.stock <= 0;
  const off = percentOff(product.price_kobo, product.compare_at_price_kobo);
  const hasVideo = !!product.video_url;
  // When there's a video, it takes the main tile and every photo becomes a
  // thumbnail; otherwise the first photo is the main tile and the rest are
  // thumbnails, same as before this field existed.
  const thumbnails = hasVideo ? product.images : product.images.slice(1);

  return (
    <>
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:grid-cols-2">
      <div className="space-y-3">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
          {hasVideo ? (
            <HeroMedia url={product.video_url!} className="absolute inset-0" />
          ) : product.images[0] ? (
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" unoptimized />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-stone-400">No image</div>
          )}
        </div>
        {thumbnails.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {thumbnails.map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-xl bg-stone-100">
                <Image src={src} alt={product.name} fill className="object-cover" unoptimized />
              </div>
            ))}
          </div>
        )}
      </div>
      <div>
        <h1 className="text-xl font-extrabold text-stone-900">{product.name}</h1>
        <div className="mt-1 flex items-baseline gap-2">
          <p className="text-lg font-bold text-midnight">{formatNaira(product.price_kobo)}</p>
          {off !== null && (
            <>
              <p className="text-sm font-semibold text-stone-400 line-through">{formatNaira(product.compare_at_price_kobo!)}</p>
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">{off}% off</span>
            </>
          )}
        </div>
        {product.description && <p className="mt-4 whitespace-pre-wrap text-sm text-stone-600">{product.description}</p>}
        <div className="mt-5">
          <VariantPicker sizes={splitLabel(product.size_label)} colors={splitLabel(product.color_label)} />
        </div>
        <div className="mt-6">
          {soldOut ? (
            <p className="text-sm font-semibold text-stone-500">Sold out</p>
          ) : (
            <AddToCartButton productId={product.id} name={product.name} unitPriceKobo={product.price_kobo} image={product.images[0] ?? null} />
          )}
        </div>
        {(product.return_days || product.return_policy) && (
          <div className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-sm">
            <p className="font-semibold text-stone-800">
              {product.return_days ? `${product.return_days}-day returns` : "Returns accepted"}
            </p>
            {product.return_policy && <p className="mt-1 text-stone-500">{product.return_policy}</p>}
          </div>
        )}
      </div>
    </div>
    {reviews.length > 0 && (
      <div className="mx-auto max-w-5xl px-4 pb-14">
        <ReviewsSection title="Customer reviews" reviews={reviews} />
      </div>
    )}
    </>
  );
}
