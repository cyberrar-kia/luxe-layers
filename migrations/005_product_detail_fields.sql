-- Matches the richer product fields Selmo's own product editor has (minus
-- barcode, which this storefront doesn't need): a "was" price for showing a
-- strikethrough discount, a product video (uploaded file or YouTube link),
-- and an optional return policy shown on the product page.
ALTER TABLE products ADD COLUMN compare_at_price_kobo BIGINT CHECK (compare_at_price_kobo IS NULL OR compare_at_price_kobo > 0);
ALTER TABLE products ADD COLUMN video_url TEXT;
ALTER TABLE products ADD COLUMN return_days INTEGER CHECK (return_days IS NULL OR return_days >= 0);
ALTER TABLE products ADD COLUMN return_policy TEXT;
