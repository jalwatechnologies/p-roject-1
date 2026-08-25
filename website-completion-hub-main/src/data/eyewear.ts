import type { Eyewear, EyewearCategory } from "./types";
import optical from "@/assets/nexaura-cat-optical.jpg";
import sunglasses from "@/assets/nexaura-cat-sunglasses.jpg";
import premium from "@/assets/nexaura-cat-premium.jpg";
import designer from "@/assets/nexaura-cat-designer.jpg";

export const eyewearCategories: {
  id: EyewearCategory;
  title: string;
  blurb: string;
  image: string;
  alt: string;
}[] = [
  {
    id: "optical",
    title: "OPTICAL FRAMES",
    blurb: "Everyday frames fitted with prescription lenses in store.",
    image: optical,
    alt: "Optical eyeglasses frame with clear lenses in dark studio lighting",
  },
  {
    id: "sunglasses",
    title: "SUNGLASSES",
    blurb: "Tinted and polarised options for glare, drive and sun.",
    image: sunglasses,
    alt: "Designer sunglasses with tinted lenses lit by a warm gold light streak",
  },
  {
    id: "premium",
    title: "PREMIUM FRAMES",
    blurb: "Lightweight metal and titanium constructions for long wear.",
    image: premium,
    alt: "Premium thin metal eyeglasses frame on a dark reflective surface",
  },
  {
    id: "designer",
    title: "DESIGNER COLLECTION",
    blurb: "Statement silhouettes for a more expressive look.",
    image: designer,
    alt: "Sculptural designer eyewear displayed on a black pedestal",
  },
];

/**
 * PLACEHOLDER CATALOGUE — no brands, prices or specifications invented.
 * Replace with real store inventory (or a database query) before launch.
 */
export const eyewear: Eyewear[] = [
  {
    id: "e-01",
    slug: "optical-frame-01",
    brand: "",
    model: "Optical Frame 01",
    category: "optical",
    frameType: "Full rim",
    price: null,
    currency: "INR",
    availability: "in-store",
    description:
      "A balanced full-rim optical frame suited to most face shapes. Lens options are selected with you in store.",
    images: [{ src: optical, alt: "Full rim optical eyeglasses frame with clear lenses" }],
    featured: true,
  },
  {
    id: "e-02",
    slug: "sunglasses-01",
    brand: "",
    model: "Sunglasses 01",
    category: "sunglasses",
    frameType: "Metal aviator",
    lensType: "Tinted",
    price: null,
    currency: "INR",
    availability: "in-store",
    description: "A classic tinted sunglass profile with a slim metal frame.",
    images: [{ src: sunglasses, alt: "Metal framed sunglasses with dark tinted lenses" }],
    featured: true,
  },
  {
    id: "e-03",
    slug: "premium-frame-01",
    brand: "",
    model: "Premium Frame 01",
    category: "premium",
    frameType: "Semi rimless",
    frameMaterial: "Lightweight metal",
    price: null,
    currency: "INR",
    availability: "on-request",
    description: "A featherweight semi-rimless construction for all-day comfort.",
    images: [{ src: premium, alt: "Semi rimless lightweight metal eyeglasses frame" }],
    featured: true,
  },
  {
    id: "e-04",
    slug: "designer-frame-01",
    brand: "",
    model: "Designer Frame 01",
    category: "designer",
    frameType: "Bold acetate",
    price: null,
    currency: "INR",
    availability: "in-store",
    description: "A sculptural acetate frame for a bolder, editorial look.",
    images: [{ src: designer, alt: "Bold sculptural acetate designer eyewear frame" }],
    featured: true,
  },
  {
    id: "e-05",
    slug: "optical-frame-02",
    brand: "",
    model: "Optical Frame 02",
    category: "optical",
    frameType: "Rectangular",
    price: null,
    currency: "INR",
    availability: "in-store",
    description: "A quiet rectangular optical frame for professional wear.",
    images: [{ src: optical, alt: "Rectangular optical frame photographed on black" }],
  },
  {
    id: "e-06",
    slug: "sunglasses-02",
    brand: "",
    model: "Sunglasses 02",
    category: "sunglasses",
    frameType: "Square",
    lensType: "Gradient",
    price: null,
    currency: "INR",
    availability: "on-request",
    description: "A square sunglass silhouette with gradient lenses.",
    images: [{ src: sunglasses, alt: "Square sunglasses with gradient lenses on dark background" }],
  },
];

export const getEyewear = (slug: string) => eyewear.find((e) => e.slug === slug);
export const featuredEyewear = () => eyewear.filter((e) => e.featured);
