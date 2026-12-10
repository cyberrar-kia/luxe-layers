"use client";

import { useActionState } from "react";
import type { Product } from "@/lib/products";
import { SaveButton } from "@/components/SaveButton";

export interface ProductFormAction {
  (prevState: string | null, formData: FormData): Promise<string | null>;
}

/** Same fields as Selmo's own product editor, minus barcode (not needed
 * here) — shared between "Add a product" and "Edit product", since every
 * field but the image/video requirement (required on add, optional on
 * edit — a re-upload replaces what's there, nothing picked keeps it) is
 * identical either way. */
export function ProductForm({
  action,
  product,
  submitLabel,
}: {
  action: ProductFormAction;
  product?: Product;
  submitLabel: string;
}) {
  const [error, formAction] = useActionState(action, null);

  return (
    <form action={formAction} className="space-y-4">
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
      <div>
        <label className="label" htmlFor="name">
          Product name
        </label>
        <input id="name" name="name" required defaultValue={product?.name} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea id="description" name="description" rows={3} defaultValue={product?.description} className="input" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="priceNaira">
            Price (₦)
          </label>
          <input
            id="priceNaira"
            name="priceNaira"
            type="number"
            min={0}
            step="0.01"
            required
            defaultValue={product ? product.price_kobo / 100 : undefined}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="compareAtPriceNaira">
            Was price (₦) — optional
          </label>
          <input
            id="compareAtPriceNaira"
            name="compareAtPriceNaira"
            type="number"
            min={0}
            step="0.01"
            defaultValue={product?.compare_at_price_kobo ? product.compare_at_price_kobo / 100 : undefined}
            placeholder="Shown crossed out, for a discount"
            className="input"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="sizeLabel">
            Sizes — optional
          </label>
          <input
            id="sizeLabel"
            name="sizeLabel"
            defaultValue={product?.size_label ?? undefined}
            placeholder="46, 48, 50, 52, 54"
            className="input"
          />
          <p className="mt-1 text-xs text-stone-500">Comma-separated. Shown as pickable buttons to shoppers.</p>
        </div>
        <div>
          <label className="label" htmlFor="colorLabel">
            Colours — optional
          </label>
          <input
            id="colorLabel"
            name="colorLabel"
            defaultValue={product?.color_label ?? undefined}
            placeholder="Mustard, Brown"
            className="input"
          />
          <p className="mt-1 text-xs text-stone-500">Comma-separated. Shown as pickable swatches to shoppers.</p>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="stock">
          Stock (optional)
        </label>
        <input
          id="stock"
          name="stock"
          type="number"
          min={0}
          defaultValue={product?.stock ?? undefined}
          className="input"
          placeholder="Leave blank for unlimited"
        />
      </div>
      <div>
        <label className="label" htmlFor="images">
          Photos{product ? " (optional — replaces all existing photos)" : ""}
        </label>
        <input
          id="images"
          name="images"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          required={!product}
          className="input"
        />
        <p className="mt-1 text-xs text-stone-500">Images only (JPEG, PNG, WEBP or GIF, up to 8MB each).</p>
      </div>
      <div>
        <label className="label" htmlFor="video">
          Product video — optional
        </label>
        <input id="video" name="video" type="file" accept="video/mp4,video/webm,video/quicktime" className="input" />
        <p className="mt-1 text-xs text-stone-500">
          A few seconds, up to 4MB — plays automatically, muted, wherever this product is shown.
        </p>
        <div className="mt-2">
          <label className="label" htmlFor="videoUrl">
            Or a video link instead — optional
          </label>
          <input
            id="videoUrl"
            name="videoUrl"
            defaultValue={product?.video_url && !product.video_url.includes("supabase.co") ? product.video_url : undefined}
            placeholder="https://youtube.com/watch?v=…"
            className="input"
          />
          <p className="mt-1 text-xs text-stone-500">A YouTube link works too. Uploading a file above replaces whatever's here.</p>
        </div>
      </div>
      <div className="border-t border-stone-100 pt-4">
        <p className="mb-2 text-sm font-bold text-stone-900">Return policy — optional</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="returnDays">
              Days to return
            </label>
            <input id="returnDays" name="returnDays" type="number" min={0} defaultValue={product?.return_days ?? undefined} className="input" />
          </div>
        </div>
        <div className="mt-3">
          <label className="label" htmlFor="returnPolicy">
            Return policy details
          </label>
          <textarea
            id="returnPolicy"
            name="returnPolicy"
            rows={2}
            defaultValue={product?.return_policy ?? undefined}
            placeholder="Unworn, tags attached, original packaging. Buyer covers return shipping."
            className="input"
          />
        </div>
      </div>
      {product && (
        <label className="flex items-center gap-2 text-sm font-semibold text-stone-800">
          <input type="checkbox" name="isActive" value="1" defaultChecked={product.is_active} className="h-4 w-4" />
          Show this product in my store
        </label>
      )}
      <SaveButton label={submitLabel} />
    </form>
  );
}
