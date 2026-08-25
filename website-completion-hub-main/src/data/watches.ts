import type { Watch } from "./types";
import watchImg from "@/assets/nexaura-hero-watch.jpg";

/**
 * PLACEHOLDER CATALOGUE.
 *
 * No brands, prices or specifications have been invented. Every field below is
 * either generic descriptive copy or left undefined so the store can fill it in.
 * Replace the entries (or swap this array for a database query) to go live.
 */
export const watches: Watch[] = [
  {
    id: "w-01",
    slug: "signature-timepiece-01",
    brand: "",
    model: "Signature Timepiece 01",
    collection: "Classic",
    price: null,
    currency: "INR",
    description:
      "A restrained dress watch silhouette from our in-store selection. Full brand and specification details are confirmed at the counter.",
    availability: "in-store",
    images: [{ src: watchImg, alt: "Premium dress wristwatch on a black studio background" }],
    featured: true,
  },
  {
    id: "w-02",
    slug: "signature-timepiece-02",
    brand: "",
    model: "Signature Timepiece 02",
    collection: "Sport",
    price: null,
    currency: "INR",
    description:
      "A robust everyday sports profile with a steel bracelet. Availability varies — enquire for the current pieces in store.",
    availability: "in-store",
    images: [{ src: watchImg, alt: "Steel sports wristwatch photographed in dark studio light" }],
    featured: true,
  },
  {
    id: "w-03",
    slug: "signature-timepiece-03",
    brand: "",
    model: "Signature Timepiece 03",
    collection: "Chronograph",
    price: null,
    currency: "INR",
    description:
      "A chronograph layout for those who prefer visible mechanics and a technical dial.",
    availability: "on-request",
    images: [{ src: watchImg, alt: "Chronograph wristwatch with dark dial and metal case" }],
    featured: true,
  },
  {
    id: "w-04",
    slug: "signature-timepiece-04",
    brand: "",
    model: "Signature Timepiece 04",
    collection: "Minimal",
    price: null,
    currency: "INR",
    description: "A minimal two-hand dial designed to disappear under a cuff and reappear quietly.",
    availability: "in-store",
    images: [{ src: watchImg, alt: "Minimal two hand wristwatch with leather strap" }],
  },
  {
    id: "w-05",
    slug: "signature-timepiece-05",
    brand: "",
    model: "Signature Timepiece 05",
    collection: "Heritage",
    price: null,
    currency: "INR",
    description: "A heritage-inspired case shape with warm detailing and a leather strap.",
    availability: "in-store",
    images: [{ src: watchImg, alt: "Heritage styled wristwatch with warm gold highlights" }],
  },
  {
    id: "w-06",
    slug: "signature-timepiece-06",
    brand: "",
    model: "Signature Timepiece 06",
    collection: "Contemporary",
    price: null,
    currency: "INR",
    description: "A contemporary architectural case for a modern, understated wardrobe.",
    availability: "on-request",
    images: [{ src: watchImg, alt: "Contemporary wristwatch with architectural steel case" }],
  },
];

export const getWatch = (slug: string) => watches.find((w) => w.slug === slug);
export const featuredWatches = () => watches.filter((w) => w.featured);
