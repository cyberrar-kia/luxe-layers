import { listAllReviews } from "@/lib/reviews";
import { listAllProducts } from "@/lib/products";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { ReviewForm } from "./ReviewForm";
import { deleteReviewAction } from "../actions";

export default async function ReviewsPage() {
  const [reviews, products] = await Promise.all([listAllReviews(), listAllProducts()]);
  const productById = new Map(products.map((p) => [p.id, p.name]));

  return (
    <div className="space-y-6">
      <PageHeader title="Reviews" description="Testimonials shown on your homepage and product pages." />

      <div className="card">
        <h2 className="mb-1 text-sm font-extrabold text-stone-900">Add a review</h2>
        <p className="mb-4 text-xs text-stone-500">
          Leave "Product" blank for a general review shown on the homepage, or pick a product to show it on that
          product's page instead.
        </p>
        <ReviewForm products={products} />
      </div>

      <div className="card">
        <h2 className="mb-4 text-sm font-extrabold text-stone-900">All reviews ({reviews.length})</h2>
        {reviews.length === 0 ? (
          <p className="text-sm text-stone-500">No reviews yet.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {reviews.map((r) => (
              <li key={r.id} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-stone-900">{r.author_name}</span>
                    <span className="text-xs text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                    {r.product_id && (
                      <span className="pill bg-lime-soft text-midnight">{productById.get(r.product_id) ?? "Deleted product"}</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-stone-600">{r.body}</p>
                </div>
                <form action={deleteReviewAction.bind(null, r.id, r.product_id)}>
                  <button type="submit" className="shrink-0 text-xs font-semibold text-red-600 hover:underline">
                    Delete
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
