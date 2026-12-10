import type { Review } from "@/lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill={i < rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.2" className="h-4 w-4">
          <path d="M10 1.8l2.5 5.3 5.8.6-4.3 4 1.2 5.8L10 14.6l-5.2 2.9 1.2-5.8-4.3-4 5.8-.6L10 1.8Z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection({ title, reviews }: { title: string; reviews: Review[] }) {
  if (reviews.length === 0) return null;
  return (
    <div>
      <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <div key={r.id} className="card">
            <Stars rating={r.rating} />
            <p className="mt-3 text-sm text-stone-600">&ldquo;{r.body}&rdquo;</p>
            <p className="mt-3 text-sm font-bold text-stone-900">{r.author_name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
