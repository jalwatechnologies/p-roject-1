import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { siteConfig } from "@/config/site";
import { watches } from "@/data/watches";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/watches")({
  head: () => ({
    meta: [
      { title: `Watches | ${siteConfig.name} — Premium Timepieces in Karamana` },
      {
        name: "description",
        content:
          "Browse the watch cabinet at NEXAURA, Karamana — dress, sport, chronograph and heritage timepieces. Brands and prices confirmed in store.",
      },
      { property: "og:title", content: `Watches | ${siteConfig.name}` },
      {
        property: "og:description",
        content: "Dress, sport, chronograph and heritage timepieces, curated in Karamana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WatchesPage,
});

function WatchesPage() {
  const collections = useMemo(
    () => ["All", ...Array.from(new Set(watches.map((w) => w.collection).filter(Boolean)))],
    [],
  ) as string[];
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? watches : watches.filter((w) => w.collection === active);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pt-44">
        <SectionHeading
          titleAs="h1"
          eyebrow="The Watch Cabinet"
          title="Timepieces"
          description="Dress, sport, chronograph and heritage profiles from our in-store selection. Reference details and prices are confirmed personally at the counter."
        />
        <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
          {collections.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={cn(
                "label-wide border px-6 py-3 transition-colors duration-300",
                active === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((w, i) => (
            <ProductCard
              key={w.id}
              kind="watches"
              slug={w.slug}
              brand={w.brand}
              model={w.model}
              meta={w.collection}
              description={w.description}
              price={w.price}
              currency={w.currency}
              availability={w.availability}
              image={w.images[0]!}
              index={i}
            />
          ))}
        </div>
        <Reveal className="mt-16 text-center">
          <p className="label-wide text-muted-foreground">
            Looking for a specific reference? Ask us — sourcing is part of the service.
          </p>
        </Reveal>
      </section>
    </>
  );
}
