import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { featuredWatches } from "@/data/watches";
import { eyewearCategories, featuredEyewear } from "@/data/eyewear";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: `The Collection | ${siteConfig.name} — Watches & Eyewear` },
      {
        name: "description",
        content:
          "The current NEXAURA collection — signature timepieces and the eyewear edit, curated in Karamana, Thiruvananthapuram.",
      },
      { property: "og:title", content: `The Collection | ${siteConfig.name}` },
      {
        property: "og:description",
        content: "Signature timepieces and the eyewear edit, curated in Karamana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-32 md:px-8 md:pt-44">
        <SectionHeading
          titleAs="h1"
          eyebrow="The Collection"
          title="Everything we keep, in one place"
          description="The watch cabinet and the eyewear edit — the pieces currently on our rails in Karamana. Availability changes daily; enquire before you visit."
        />
      </section>

      {/* Watch cabinet */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Part I</p>
            <h2 className="display-serif mt-4 text-3xl text-foreground md:text-5xl">
              The Watch Cabinet
            </h2>
          </div>
          <Link
            to="/watches"
            className="label-wide hidden items-center gap-2 text-primary transition-opacity hover:opacity-70 md:inline-flex"
          >
            All watches
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWatches().map((w, i) => (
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
        <Reveal className="mt-10 text-center md:hidden">
          <Link
            to="/watches"
            className="label-wide inline-flex items-center gap-3 text-primary transition-opacity hover:opacity-70"
          >
            All watches
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </section>

      {/* Eyewear categories */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="eyebrow">Part II</p>
            <h2 className="display-serif mt-4 text-3xl text-foreground md:text-5xl">
              The Eyewear Edit
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eyewearCategories.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.1}>
                <Link
                  to="/eyewear"
                  search={{ category: c.id }}
                  data-cursor="view"
                  className="group relative block overflow-hidden border border-border transition-colors duration-500 hover:border-primary/50"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={c.image}
                      alt={c.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="display-serif text-2xl text-foreground transition-colors duration-300 group-hover:text-primary">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed tracking-wide text-muted-foreground">
                      {c.blurb}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured eyewear */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">On the Rail</p>
            <h2 className="display-serif mt-4 text-3xl text-foreground md:text-5xl">
              Frames of the season
            </h2>
          </div>
          <Link
            to="/eyewear"
            search={{}}
            className="label-wide hidden items-center gap-2 text-primary transition-opacity hover:opacity-70 md:inline-flex"
          >
            All eyewear
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredEyewear().map((e, i) => (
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
      </section>
    </>
  );
}
