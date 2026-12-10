import { query, queryOne } from "./db";

export interface Review {
  id: string;
  product_id: string | null;
  author_name: string;
  rating: number;
  body: string;
  created_at: string;
}

/** productId: a product's reviews; null: store-wide reviews shown on the homepage. */
export async function listReviews(productId: string | null): Promise<Review[]> {
  if (productId) {
    return query<Review>("SELECT * FROM reviews WHERE product_id = $1 ORDER BY created_at DESC", [productId]);
  }
  return query<Review>("SELECT * FROM reviews WHERE product_id IS NULL ORDER BY created_at DESC");
}

export async function listAllReviews(): Promise<Review[]> {
  return query<Review>("SELECT * FROM reviews ORDER BY created_at DESC");
}

export async function createReview(input: {
  productId: string | null;
  authorName: string;
  rating: number;
  body: string;
}): Promise<Review> {
  const row = await queryOne<Review>(
    "INSERT INTO reviews (product_id, author_name, rating, body) VALUES ($1, $2, $3, $4) RETURNING *",
    [input.productId, input.authorName.trim(), input.rating, input.body.trim()],
  );
  return row!;
}

export async function deleteReview(id: string): Promise<void> {
  await query("DELETE FROM reviews WHERE id = $1", [id]);
}
