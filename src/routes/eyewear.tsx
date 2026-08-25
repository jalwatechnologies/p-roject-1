import { createFileRoute } from "@tanstack/react-router";

import { siteConfig } from "@/config/site";
import { eyewear, eyewearCategories } from "@/data/eyewear";
import type { EyewearCategory } from "@/data/types";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

const isCategory = (v: unknown): v is EyewearCategory =>
  v === "optical" || v === "sunglasses" || v === "premium" || v === "designer";

export const Route = createFileRoute("/eyewear")({
  validateSearch: (search: Record<string, unknown>) =>
    isCategory(search["category"]) ? { category: search["category"] } : {},
  head: () => ({
    meta: [
      { title: `Eyewear | ${siteConfig.name} — Optical Frames & Sunglasses` },
      {
        name: "description",
        content:
          "Optical frames, sunglasses, premium and designer eyewear at NEXAURA, Karamana — with prescription lenses fitted in store.",
      },
      { property: "og:title", content: `Eyewear | ${siteConfig.name}` },
      {
        property: "og:description",
        content: "Optical frames, sunglasses, premium and designer eyewear — fitted in store.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EyewearPage,
});

function EyewearPage() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();

  const visible = category ? eyewear.filter((e) => e.category === category) : eyewear;
  const activeMeta = eyewearCategories.find((c) => c.id === category);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pt-44">
        <SectionHeading
          titleAs="h1"
          eyebrow="Complete Eye Wear"
          title={activeMeta ? activeMeta.title : "The Eyewear Edit"}
          description={
            activeMeta?.blurb ??
            "Optical frames, sunglasses, premium constructions and designer silhouettes — with prescription lenses measured and fitted in store."
          }
        />
        <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ search: {}, replace: true })}
            className={cn(
              "label-wide border px-6 py-3 transition-colors duration-300",
              !category
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
            )}
          >
            All
          </button>
          {eyewearCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => navigate({ search: { category: c.id }, replace: true })}
              className={cn(
                "label-wide border px-6 py-3 transition-colors duration-300",
                category === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {c.title}
            </button>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        {visible.length === 0 ? (
          <Reveal className="py-16 text-center">
            <p className="display-serif text-3xl text-foreground">Nothing on the rail here yet</p>
            <p className="label-wide mt-4 text-muted-foreground">
              Ask us on WhatsApp — new frames arrive regularly.
            </p>
          </Reveal>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((e, i) => (
              <ProductCard
                key={e.id}
                kind="eyewear"
                slug={e.slug}
                brand={e.brand}
                model={e.model}
                meta={e.frameType}
                description={e.description}
                price={e.price}
                currency={e.currency}
                availability={e.availability}
                image={e.images[0]!}
                index={i}
              />
            ))}
          </div>
        )}
        <Reveal className="mt-16 text-center">
          <p className="label-wide text-muted-foreground">
            Prescription lenses are measured, edged and fitted in store.
          </p>
        </Reveal>
      </section>
    </>
  );
}
