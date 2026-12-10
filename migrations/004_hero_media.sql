-- A merchant-set hero banner (video or image URL) for the storefront home
-- page's full-bleed hero — same field Selmo's own merchants.hero_media_url
-- does. NULL keeps the plain gradient hero with no backdrop.
ALTER TABLE store_settings ADD COLUMN hero_media_url TEXT;
