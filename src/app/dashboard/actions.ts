"use server";

import { revalidatePath } from "next/cache";
import {
  setBrandColor,
  setDeliveryFees,
  setHeroMediaUrl,
  setLogoUrl,
  setPixelIds,
  setStoreDetails,
  type DeliveryFee,
} from "@/lib/store-settings";
import { createProduct, getProduct, setProductActive, updateProduct, type ProductInput } from "@/lib/products";
import { uploadProductImage, uploadProductVideo, uploadStoreLogo, UploadError } from "@/lib/storage";
import { createReview, deleteReview } from "@/lib/reviews";

export async function saveDeliveryFeesAction(formData: FormData): Promise<void> {
  const locations = formData.getAll("location") as string[];
  const fees = formData.getAll("feeNaira") as string[];
  const parsed: DeliveryFee[] = [];
  for (let i = 0; i < locations.length; i++) {
    const location = locations[i]?.trim();
    const feeNaira = Number(fees[i]);
    if (!location || !Number.isFinite(feeNaira) || feeNaira < 0) continue;
    parsed.push({ location, feeKobo: Math.round(feeNaira * 100) });
  }
  await setDeliveryFees(parsed);
  revalidatePath("/dashboard");
  revalidatePath("/checkout");
}

/** Parses and validates every field the product form shares between add
 * and edit, uploading a new video file if one was chosen (falling back to
 * the YouTube/video-link field, or null). Image uploads are handled by the
 * caller since add requires them and edit only replaces them when given. */
async function parseProductFields(
  formData: FormData,
): Promise<{ fields: Omit<ProductInput, "images">; imageFiles: File[] } | string> {
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const priceNaira = Number(formData.get("priceNaira"));
  const compareAtNairaRaw = String(formData.get("compareAtPriceNaira") || "").trim();
  const stockRaw = String(formData.get("stock") || "").trim();
  const returnDaysRaw = String(formData.get("returnDays") || "").trim();
  const returnPolicy = String(formData.get("returnPolicy") || "").trim() || null;
  const sizeLabel = String(formData.get("sizeLabel") || "").trim() || null;
  const colorLabel = String(formData.get("colorLabel") || "").trim() || null;
  const videoUrlField = String(formData.get("videoUrl") || "").trim();
  const videoFile = formData.get("video");
  const imageFiles = formData.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);

  if (!name) return "Give the product a name";
  if (!Number.isFinite(priceNaira) || priceNaira <= 0) return "Enter a valid price";
  const compareAtPriceKobo = compareAtNairaRaw ? Math.round(Number(compareAtNairaRaw) * 100) : null;
  if (compareAtNairaRaw && (!Number.isFinite(compareAtPriceKobo) || compareAtPriceKobo! <= 0)) {
    return "Enter a valid 'was' price, or leave it blank";
  }

  let videoUrl: string | null = videoUrlField || null;
  if (videoFile instanceof File && videoFile.size > 0) {
    try {
      videoUrl = await uploadProductVideo(videoFile);
    } catch (err) {
      return err instanceof UploadError ? err.message : "Video upload failed — please try again";
    }
  }

  return {
    fields: {
      name,
      description,
      priceKobo: Math.round(priceNaira * 100),
      compareAtPriceKobo,
      videoUrl,
      stock: stockRaw ? Number(stockRaw) : null,
      returnDays: returnDaysRaw ? Number(returnDaysRaw) : null,
      returnPolicy,
      sizeLabel,
      colorLabel,
    },
    imageFiles,
  };
}

export async function addProductAction(_prevState: string | null, formData: FormData): Promise<string | null> {
  const parsed = await parseProductFields(formData);
  if (typeof parsed === "string") return parsed;
  const { fields, imageFiles } = parsed;
  if (imageFiles.length === 0) return "Add at least one image";

  let images: string[];
  try {
    images = await Promise.all(imageFiles.map(uploadProductImage));
  } catch (err) {
    return err instanceof UploadError ? err.message : "Image upload failed — please try again";
  }

  await createProduct({ ...fields, images });
  revalidatePath("/dashboard/products");
  revalidatePath("/");
  return null;
}

export async function updateProductAction(id: string, _prevState: string | null, formData: FormData): Promise<string | null> {
  const existing = await getProduct(id);
  if (!existing) return "This product no longer exists";

  const parsed = await parseProductFields(formData);
  if (typeof parsed === "string") return parsed;
  const { fields, imageFiles } = parsed;

  let images = existing.images;
  if (imageFiles.length > 0) {
    try {
      images = await Promise.all(imageFiles.map(uploadProductImage));
    } catch (err) {
      return err instanceof UploadError ? err.message : "Image upload failed — please try again";
    }
  }

  await updateProduct(id, { ...fields, images });
  await setProductActive(id, formData.get("isActive") === "1");
  revalidatePath("/dashboard/products");
  revalidatePath(`/dashboard/products/${id}`);
  revalidatePath("/");
  revalidatePath(`/p/${id}`);
  return null;
}

export async function saveStoreDetailsAction(formData: FormData): Promise<void> {
  const businessName = String(formData.get("businessName") || "").trim();
  const tagline = String(formData.get("tagline") || "").trim();
  if (!businessName || !tagline) return;
  await setStoreDetails({ businessName, tagline });
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");
}

export async function saveBrandColorAction(formData: FormData): Promise<void> {
  const color = String(formData.get("brandColor") || "").trim();
  await setBrandColor(/^#[0-9a-fA-F]{6}$/.test(color) ? color : null);
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");
}

export async function saveHeroMediaAction(formData: FormData): Promise<void> {
  const url = String(formData.get("heroMediaUrl") || "").trim();
  await setHeroMediaUrl(url || null);
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");
}

export async function savePixelIdsAction(formData: FormData): Promise<void> {
  const metaPixelId = String(formData.get("metaPixelId") || "").trim();
  const snapPixelId = String(formData.get("snapPixelId") || "").trim();
  await setPixelIds({ metaPixelId: metaPixelId || null, snapPixelId: snapPixelId || null });
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");
}

export async function saveLogoAction(_prevState: string | null, formData: FormData): Promise<string | null> {
  const file = formData.get("logo");
  if (!(file instanceof File) || file.size === 0) return null;
  try {
    const url = await uploadStoreLogo(file);
    await setLogoUrl(url);
  } catch (err) {
    return err instanceof UploadError ? err.message : "Logo upload failed — please try again";
  }
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");
  return null;
}

export async function addReviewAction(_prevState: string | null, formData: FormData): Promise<string | null> {
  const authorName = String(formData.get("authorName") || "").trim();
  const rating = Number(formData.get("rating"));
  const body = String(formData.get("body") || "").trim();
  const productId = String(formData.get("productId") || "").trim() || null;

  if (!authorName) return "Give the reviewer a name";
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return "Pick a rating from 1 to 5";
  if (!body) return "Write the review text";

  await createReview({ productId, authorName, rating, body });
  revalidatePath("/dashboard/reviews");
  revalidatePath("/");
  if (productId) revalidatePath(`/p/${productId}`);
  return null;
}

export async function deleteReviewAction(id: string, productId: string | null): Promise<void> {
  await deleteReview(id);
  revalidatePath("/dashboard/reviews");
  revalidatePath("/");
  if (productId) revalidatePath(`/p/${productId}`);
}
