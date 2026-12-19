import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { StorefrontShell } from "@/components/storefront";
import CheckoutClient from "./checkout-client";

export default async function CheckoutPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const supabase=await createClient();
 const {data:store}=await supabase.from("storefront_stores").select("*").eq("slug",slug).maybeSingle();
 if(!store)notFound();
 const {data:shipping}=await supabase.from("storefront_shipping_settings").select("*").eq("store_id",store.id).maybeSingle();
 const delivery=shipping??{enabled:false,method:"quote",fee:0,free_threshold:null,delivery_name:"Delivery",notes:""};
 const isDrivingSchool = store.industry === "driving_school" || store.industry === "driving";
 const eft = { bankName: process.env.INGANATHI_EFT_BANK_NAME || "", accountHolder: process.env.INGANATHI_EFT_ACCOUNT_HOLDER || "", accountNumber: process.env.INGANATHI_EFT_ACCOUNT_NUMBER || "", branchCode: process.env.INGANATHI_EFT_BRANCH_CODE || "", accountType: process.env.INGANATHI_EFT_ACCOUNT_TYPE || "", popEmail: process.env.INGANATHI_POP_EMAIL || "" };
 const eftConfigured = Object.values(eft).every(value => value.trim().length > 0);
 return <StorefrontShell store={store}><section className="public-store-section checkout-page"><span className="public-store-eyebrow">{isDrivingSchool ? (eftConfigured ? "EFT PAYMENT INSTRUCTIONS" : "ORDER · ACADEMY FOLLOW-UP") : "SECURE ORDER DETAILS"}</span><h1 className="checkout-title">Checkout</h1><p className="checkout-intro">{isDrivingSchool ? (eftConfigured ? "Review your selected service and follow the academy’s manual EFT payment instructions." : "Review your order. The academy will contact you with verified payment instructions.") : "Complete your details to send your order to the store."}</p><CheckoutClient storeSlug={slug} currency={store.currency} shipping={delivery} isDrivingSchool={isDrivingSchool} eft={eft} eftConfigured={eftConfigured}/></section></StorefrontShell>;
}
