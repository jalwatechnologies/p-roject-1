/**
 * Product data contracts.
 *
 * These types are storage-agnostic: the arrays in `watches.ts` / `eyewear.ts`
 * can later be replaced by a Supabase / Firebase / CMS query returning the
 * same shape without touching any UI component.
 */

export type Availability = "in-store" | "on-request" | "sold-out";

export interface ProductImage {
  /** Imported asset URL or absolute CDN URL. */
  src: string;
  alt: string;
}

export interface Watch {
  id: string;
  slug: string;
  /** Leave empty until the store confirms the brand — the UI degrades gracefully. */
  brand: string;
  model: string;
  collection?: string;
  price?: number | null;
  currency?: string;
  description: string;
  movement?: string;
  caseMaterial?: string;
  caseSize?: string;
  dial?: string;
  strap?: string;
  waterResistance?: string;
  crystal?: string;
  warranty?: string;
  availability: Availability;
  images: ProductImage[];
  /** Optional path to a .glb/.gltf placed in /public/models */
  model3D?: string;
  featured?: boolean;
}

export type EyewearCategory = "optical" | "sunglasses" | "premium" | "designer";

export interface Eyewear {
  id: string;
  slug: string;
  brand: string;
  model: string;
  category: EyewearCategory;
  frameType?: string;
  frameMaterial?: string;
  lensType?: string;
  lensColor?: string;
  frameColor?: string;
  size?: string;
  style?: string;
  price?: number | null;
  currency?: string;
  availability: Availability;
  description: string;
  images: ProductImage[];
  model3D?: string;
  featured?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  category: "watches" | "eyewear" | "both";
  /** Optional logo asset URL supplied by the store. */
  logo?: string;
}

export const availabilityLabel: Record<Availability, string> = {
  "in-store": "Available in store",
  "on-request": "Available on request",
  "sold-out": "Currently unavailable",
};
