import { siteConfig } from "@/config/site";

/** Build a wa.me link with a dynamic, product-aware message. */
export function whatsappUrl(message?: string) {
  const text = encodeURIComponent(message?.trim() || siteConfig.whatsapp.defaultMessage);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}

export function productEnquiryMessage(productName: string) {
  return `Hello NEXAURA, I am interested in the ${productName}. Please share availability and details.`;
}

export const telUrl = `tel:${siteConfig.phone.tel}`;

/** Prices are optional in the data layer — show a neutral label when unset. */
export function formatPrice(price?: number | null, currency = "INR") {
  if (price === null || price === undefined) return "Price on request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
