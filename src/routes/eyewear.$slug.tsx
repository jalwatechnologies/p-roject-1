import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { eyewear, eyewearCategories, getEyewear } from "@/data/eyewear";
import { availabilityLabel } from "@/data/types";
import { formatPrice, productEnquiryMessage, telUrl, whatsappUrl } from "@/lib/contact";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/eyewear/$slug")({
  loader: ({ params }) => {
    const frame = getEyewear(params.slug);
    if (!frame) throw notFound();
    const related = eyewear
      .filter((e) => e.slug !== frame.slug)
      .sort((a, b) => Number(b.category === frame.category) - Number(a.category === frame.category))
      .slice(0, 3);
    return { frame, related };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.frame.model} | Eyewear — ${siteConfig.name}` },
          { name: "description", content: loaderData.frame.description },
          {
            property: "og:title",
            content: `${loaderData.frame.model} | ${siteConfig.name}`,
          },
          { property: "og:description", content: loaderData.frame.description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [
          { title: `Frame unavailable | ${siteConfig.name}` },
          { name: "robots", content: "noindex" },
        ],
  }),
  notFoundComponent: EyewearNotFound,
  component: EyewearDetail,
});

function EyewearNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">The Eyewear Edit</p>
        <h1 className="display-serif mt-6 text-5xl text-foreground">Frame not found</h1>
        <p className="mt-4 text-sm tracking-wide text-muted-foreground">
          This frame may have left the rail. The rest of the edit is still here.
        </p>
        <Link
          to="/eyewear"
          search={{}}
          className="label-wide mt-8 inline-flex items-center justify-center border border-primary/60 px-8 py-3 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
        >
          Back to eyewear
        </Link>
      </div>
    </div>
  );
}

function EyewearDetail() {
  const { frame, related } = Route.useLoaderData();
  const image = frame.images[0]!;
  const categoryTitle = eyewearCategories.find((c) => c.id === frame.category)?.title;

  const specs: [string, string | undefined][] = [
    ["Category", categoryTitle],
    ["Frame type", frame.frameType],
    ["Frame material", frame.frameMaterial],
    ["Lens type", frame.lensType],
    ["Lens colour", frame.lensColor],
    ["Frame colour", frame.frameColor],
    ["Size", frame.size],
    ["Style", frame.style],
  ];
  const knownSpecs = specs.filter(([, v]) => v);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-40">
        <Reveal>
          <Link
            to="/eyewear"
            search={{}}
            className="label-wide inline-flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            All eyewear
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
            <p className="eyebrow">{frame.brand || categoryTitle || "In-store selection"}</p>
            <h1 className="display-serif mt-5 text-5xl text-foreground md:text-7xl">
              {frame.model}
            </h1>
            <div className="hairline mt-8 w-[180px]" />

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <span className="text-xl tracking-wider text-gold-soft">
                {formatPrice(frame.price, frame.currency)}
              </span>
              <span className="label-wide border border-border px-4 py-2 text-[10px] text-foreground/90">
                {availabilityLabel[frame.availability]}
              </span>
            </div>

            <p className="mt-8 max-w-lg text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
              {frame.description}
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
              Prescription lenses are measured, edged and fitted in store. Brand and size details
              are confirmed at the counter.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappUrl(productEnquiryMessage(frame.model))}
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
                  More from the edit
                </h2>
              </div>
              <Link
                to="/eyewear"
                search={{}}
                className="label-wide hidden items-center gap-2 text-primary transition-opacity hover:opacity-70 md:inline-flex"
              >
                View all
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((e, i) => (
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
          </div>
        </section>
      )}
    </>
  );
}
