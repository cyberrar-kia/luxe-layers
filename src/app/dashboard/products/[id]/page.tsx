import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyLink } from "@/components/CopyLink";
import { env } from "@/lib/env";
import { getProduct } from "@/lib/products";
import { updateProductAction } from "../../actions";
import { ProductForm } from "../ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const boundAction = updateProductAction.bind(null, id);
  const shareUrl = `${env().APP_URL}/p/${id}`;

  return (
    <div className="mx-auto max-w-xl">
      <Link href="/dashboard/products" className="text-sm text-stone-500">
        ← Products
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-stone-900">Edit product</h1>
        <CopyLink url={shareUrl} />
      </div>
      <p className="mt-1 text-xs text-stone-500">
        Share this product's own link — it opens straight to this product's photos, video and description.
      </p>
      <div className="card mt-4">
        <ProductForm action={boundAction} product={product} submitLabel="Save changes" />
      </div>
    </div>
  );
}
