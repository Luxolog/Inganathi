# Inganathi Driving Academy standalone site

This repository contains a standalone copy of the public Inganathi Driving Academy storefront source from Ekhaya Digital branch `foundation/ekhaya-digital-multitenant-platform`, with the same storefront page, booking enquiry form, catalog/product/collection/contact/cart/checkout routes, theme components, and original Inganathi image assets. The home page redirects to the same public path `/s/inganathi-driving-academy`.

## Product image mapping
The storefront page preserves the original static image mapping in `public/images/inganathi/` (classroom photos, tablet/test images, and Code 8/10/14 vehicle artwork). The catalogue product images continue to resolve from the existing Supabase `storefront_product_images` rows by `product_id` and `storage_path` using the `store-assets` public bucket. Do not rename assets or alter product-image rows unless explicitly approved.

## Configure / deploy
Set the existing Digital Supabase URL and publishable key, and configure the academy enquiry SMTP/recipient variables and confirmed EFT information in the Vercel project environment. Do not use service-role keys in NEXT_PUBLIC variables. Deploy this repo as a new, separate Vercel project for preview first; keep the existing Digital project and domains unchanged while testing.

The source is copied; build, live DB access, form mail delivery, checkout/EFT settings and visual regression still require validation before production use.
