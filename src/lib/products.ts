import { query, queryOne } from "./db";

export interface Product {
  id: string;
  name: string;
  description: string;
  price_kobo: number;
  compare_at_price_kobo: number | null;
  images: string[];
  video_url: string | null;
  stock: number | null;
  return_days: number | null;
  return_policy: string | null;
  size_label: string | null;
  color_label: string | null;
  is_active: boolean;
  created_at: string;
}

/** "46, 48, 50" -> ["46", "48", "50"]; blank -> []. */
export function splitLabel(label: string | null): string[] {
  return (label ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function listActiveProducts(): Promise<Product[]> {
  return query<Product>("SELECT * FROM products WHERE is_active ORDER BY created_at DESC");
}

export async function listAllProducts(): Promise<Product[]> {
  return query<Product>("SELECT * FROM products ORDER BY created_at DESC");
}

export async function getProduct(id: string): Promise<Product | undefined> {
  return queryOne<Product>("SELECT * FROM products WHERE id = $1", [id]);
}

export interface ProductInput {
  name: string;
  description: string;
  priceKobo: number;
  compareAtPriceKobo: number | null;
  images: string[];
  videoUrl: string | null;
  stock: number | null;
  returnDays: number | null;
  returnPolicy: string | null;
  sizeLabel: string | null;
  colorLabel: string | null;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const row = await queryOne<Product>(
    `INSERT INTO products (name, description, price_kobo, compare_at_price_kobo, images, video_url, stock, return_days, return_policy, size_label, color_label)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    [
      input.name.trim(),
      input.description.trim(),
      input.priceKobo,
      input.compareAtPriceKobo,
      input.images,
      input.videoUrl,
      input.stock,
      input.returnDays,
      input.returnPolicy?.trim() || null,
      input.sizeLabel?.trim() || null,
      input.colorLabel?.trim() || null,
    ],
  );
  return row!;
}

export async function updateProduct(id: string, input: ProductInput): Promise<void> {
  await query(
    `UPDATE products SET name = $2, description = $3, price_kobo = $4, compare_at_price_kobo = $5,
            images = $6, video_url = $7, stock = $8, return_days = $9, return_policy = $10,
            size_label = $11, color_label = $12
       WHERE id = $1`,
    [
      id,
      input.name.trim(),
      input.description.trim(),
      input.priceKobo,
      input.compareAtPriceKobo,
      input.images,
      input.videoUrl,
      input.stock,
      input.returnDays,
      input.returnPolicy?.trim() || null,
      input.sizeLabel?.trim() || null,
      input.colorLabel?.trim() || null,
    ],
  );
}

export async function setProductActive(id: string, isActive: boolean): Promise<void> {
  await query("UPDATE products SET is_active = $2 WHERE id = $1", [id, isActive]);
}
