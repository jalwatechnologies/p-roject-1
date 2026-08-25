import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { formatPrice } from "@/lib/contact";
import { availabilityLabel, type Availability, type ProductImage } from "@/data/types";
import { Reveal } from "./Reveal";

interface Props {
  kind: "watches" | "eyewear";
  slug: string;
  brand: string;
  model: string;
  meta?: string | undefined;
  description: string;
  price?: number | null | undefined;
  currency?: string | undefined;
  availability: Availability;
  image: ProductImage;
  index?: number;
}

/** Luxury editorial product card — fine borders, slow zoom, gold accent on hover. */
export function ProductCard({
  kind,
  slug,
  brand,
  model,
  meta,
  description,
  price,
  currency,
  availability,
  image,
  index = 0,
}: Props) {
  return (
    <Reveal delay={(index % 3) * 0.12}>
      <Link
        to={kind === "watches" ? "/watches/$slug" : "/eyewear/$slug"}
        params={{ slug }}
        data-cursor="view"
        className="group relative block overflow-hidden border border-border bg-surface transition-colors duration-500 hover:border-primary/50"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
          <span className="label-wide absolute left-4 top-4 border border-border bg-ink/60 px-3 py-1.5 text-[10px] text-foreground/90 backdrop-blur-sm">
            {availabilityLabel[availability]}
          </span>
        </div>

        <div className="relative p-6 md:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <p className="eyebrow text-[10px]">{brand || "In-store selection"}</p>
            {meta && <p className="label-wide text-[10px] text-muted-foreground">{meta}</p>}
          </div>
          <h3 className="display-serif mt-3 text-2xl text-foreground transition-colors duration-300 group-hover:text-primary md:text-3xl">
            {model}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm tracking-wider text-gold-soft">
              {formatPrice(price, currency)}
            </span>
            <span className="label-wide flex items-center gap-2 text-primary opacity-0 transition-all duration-500 group-hover:opacity-100">
              View details
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
          <div className="hairline absolute bottom-0 left-0 scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        </div>
      </Link>
    </Reveal>
  );
}
