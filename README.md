# Inganathi Driving Academy — Standalone Storefront

This repository is being separated from the Ekhaya Digital multi-tenant platform so the Inganathi website can run as its own deployment.

## Image/product mapping

The app reads the existing Inganathi store record by slug from Supabase, then loads that store's product rows and image relationship rows. Each product image URL is resolved from the same `store-assets` bucket using the exact `storage_path` stored in `storefront_product_images`. This preserves the current product-to-image mapping instead of manually assigning or guessing pictures.

## Configure

1. Copy `.env.example` to `.env.local`.
2. Set the existing Ekhaya Digital Supabase project URL and public anon key. Do not put a service-role key in client-visible environment variables.
3. Keep `NEXT_PUBLIC_STORE_SLUG=inganathi-driving-academy`.
4. Run `npm install`, `npm run build`, and `npm start`.
5. Deploy this repository as its own Vercel project. Do not change the existing Ekhaya Digital deployment or domain while validating.

## Important

The standalone front end reads the existing store/product/image data; it does not copy, edit, or delete any database records. The initial scaffold is not yet production-verified. Confirm the store's public-read policies, product count, image loading, and current checkout/invoice flow before production domain cutover.
