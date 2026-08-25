import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { getWatch, watches } from "@/data/watches";
import { availabilityLabel } from "@/data/types";
import { formatPrice, productEnquiryMessage, telUrl, whatsappUrl } from "@/lib/contact";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/watches/$slug")({
  loader: ({ params }) => {
    const watch = getWatch(params.slug);
    if (!watch) throw notFound();
    const related = watches.filter((w) => w.slug !== watch.slug).slice(0, 3);
    return { watch, related };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.watch.model} | Watches — ${siteConfig.name}` },
          { name: "description", content: loaderData.watch.description },
          {
            property: "og:title",
            content: `${loaderData.watch.model} | ${siteConfig.name}`,
          },
          { property: "og:description", content: loaderData.watch.description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [
          { title: `Watch unavailable | ${siteConfig.name}` },
          { name: "robots", content: "noindex" },
        ],
  }),
  notFoundComponent: WatchNotFound,
  component: WatchDetail,
});

function WatchNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">The Watch Cabinet</p>
        <h1 className="display-serif mt-6 text-5xl text-foreground">Piece not found</h1>
        <p className="mt-4 text-sm tracking-wide text-muted-foreground">
          This timepiece may have found a wrist already. The rest of the cabinet is still open.
        </p>
        <Link
          to="/watches"
          className="label-wide mt-8 inline-flex items-center justify-center border border-primary/60 px-8 py-3 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
        >
          Back to watches
        </Link>
      </div>
    </div>
  );
}

function WatchDetail() {
  const { watch, related } = Route.useLoaderData();
  const image = watch.images[0]!;

  const specs: [string, string | undefined][] = [
    ["Collection", watch.collection],
    ["Movement", watch.movement],
    ["Case material", watch.caseMaterial],
    ["Case size", watch.caseSize],
    ["Dial", watch.dial],
    ["Strap", watch.strap],
    ["Water resistance", watch.waterResistance],
    ["Crystal", watch.crystal],
    ["Warranty", watch.warranty],
  ];
  const knownSpecs = specs.filter(([, v]) => v);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-40">
        <Reveal>
          <Link
            to="/watches"
            className="label-wide inline-flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            All watches
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="luxe-frame overflow-hidden">
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="eyebrow">{watch.brand || "In-store selection"}</p>
            <h1 className="display-serif mt-5 text-5xl text-foreground md:text-7xl">
              {watch.model}
            </h1>
            <div className="hairline mt-8 w-[180px]" />

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <span className="text-xl tracking-wider text-gold-soft">
                {formatPrice(watch.price, watch.currency)}
              </span>
              <span className="label-wide border border-border px-4 py-2 text-[10px] text-foreground/90">
                {availabilityLabel[watch.availability]}
              </span>
            </div>

            <p className="mt-8 max-w-lg text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
              {watch.description}
            </p>

            {knownSpecs.length > 0 && (
              <dl className="mt-10 divide-y divide-border border-y border-border">
                {knownSpecs.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="label-wide text-muted-foreground">{label}</dt>
                    <dd className="text-sm tracking-wide text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <p className="mt-6 text-xs leading-relaxed tracking-wider text-muted-foreground">
              Full brand, reference and specification details are confirmed personally in store.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappUrl(productEnquiryMessage(watch.model))}
                target="_blank"
                rel="noopener noreferrer"
                className="label-wide inline-flex items-center gap-3 bg-primary px-9 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Enquire on WhatsApp
              </a>
              <a
                href={telUrl}
                className="label-wide inline-flex items-center gap-3 border border-border px-9 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                Call the store
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-surface/40">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <Reveal className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Continue Browsing</p>
                <h2 className="display-serif mt-4 text-3xl text-foreground md:text-5xl">
                  More from the cabinet
                </h2>
              </div>
              <Link
                to="/watches"
                className="label-wide hidden items-center gap-2 text-primary transition-opacity hover:opacity-70 md:inline-flex"
              >
                View all
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((w, i) => (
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
          </div>
        </section>
      )}
    </>
  );
}
