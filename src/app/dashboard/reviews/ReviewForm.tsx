"use client";

import { useActionState } from "react";
import { SaveButton } from "@/components/SaveButton";
import { addReviewAction } from "../actions";
import type { Product } from "@/lib/products";

export function ReviewForm({ products }: { products: Product[] }) {
  const [error, formAction] = useActionState(addReviewAction, null);
  return (
    <form action={formAction} className="space-y-3">
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="authorName">
            Customer name
          </label>
          <input id="authorName" name="authorName" required className="input" />
        </div>
        <div>
          <label className="label" htmlFor="rating">
            Rating
          </label>
          <select id="rating" name="rating" defaultValue="5" className="input">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} star{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="productId">
          Product — optional
        </label>
        <select id="productId" name="productId" defaultValue="" className="input">
          <option value="">General store review (shown on the homepage)</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="body">
          Review
        </label>
        <textarea id="body" name="body" rows={3} required className="input" />
      </div>
      <SaveButton label="Add review" />
    </form>
  );
}
