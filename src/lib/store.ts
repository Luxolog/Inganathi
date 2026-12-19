import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
export const STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "inganathi-driving-academy";

export async function getStorefront() {
  const { data: store, error: storeError } = await supabase
    .from("storefront_stores").select("*").eq("slug", STORE_SLUG).maybeSingle();
  if (storeError) throw new Error("Could not load Inganathi store: " + storeError.message);
  if (!store) throw new Error("Inganathi store record not found for slug " + STORE_SLUG);
  const [{ data: products, error: productsError }, { data: images, error: imagesError }, { data: collections }] = await Promise.all([
    supabase.from("storefront_products").select("*").eq("store_id", store.id).order("name"),
    supabase.from("storefront_product_images").select("*").eq("store_id", store.id).order("position"),
    supabase.from("storefront_collections").select("*").eq("store_id", store.id).order("position")
  ]);
  if (productsError) throw new Error("Could not load Inganathi products: " + productsError.message);
  if (imagesError) throw new Error("Could not load Inganathi product images: " + imagesError.message);
  const imageByProduct = new Map<string, string>();
  for (const image of images ?? []) {
    if (!imageByProduct.has(image.product_id)) {
      imageByProduct.set(image.product_id, supabase.storage.from("store-assets").getPublicUrl(image.storage_path).data.publicUrl);
    }
  }
  return { store, products: products ?? [], images: images ?? [], collections: collections ?? [], imageByProduct };
}

export function money(price: number, currency = "ZAR") {
  try { return new Intl.NumberFormat("en-ZA", { style: "currency", currency }).format(price); }
  catch { return "R " + Number(price).toFixed(2); }
}