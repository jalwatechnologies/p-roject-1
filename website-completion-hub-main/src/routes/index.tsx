import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";

import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/contact";
import { featuredWatches } from "@/data/watches";
import { eyewearCategories, featuredEyewear } from "@/data/eyewear";
import { Loader } from "@/components/site/Loader";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { LuxuryProductScene } from "@/components/three/LuxuryProductScene";

import heroWatch from "@/assets/nexaura-hero-watch.jpg";
import eyewearHero from "@/assets/nexaura-eyewear-hero.jpg";
import storyImg from "@/assets/nexaura-story.jpg";
import storeImg from "@/assets/nexaura-store.jpg";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  openingHours: siteConfig.hours.schema,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: siteConfig.rating.value,
    reviewCount: siteConfig.rating.count,
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${siteConfig.name} | Premium Watches & Eyewear in Karamana, Thiruvananthapuram` },
      { name: "description", content: siteConfig.description },
      { property: "og:title", content: `${siteConfig.name} | Premium Watches & Eyewear` },
      { property: "og:description", content: siteConfig.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

const SERVICES = [
  "Premium Watches",
  "Optical Frames",
  "Sunglasses",
  "Designer Eyewear",
  "Prescription Lenses",
];

function Index() {
  return (
    <>
      <Loader />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 lg:left-1/4">
          <LuxuryProductScene
            kind="watch"
            fallbackImage={heroWatch}
            fallbackAlt="Premium gold wristwatch photographed on a dark studio background"
            priority
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 md:px-8">
          <div className="max-w-2xl pb-24 pt-32">
            <p className="eyebrow rise-in">
              {siteConfig.address.locality} · {siteConfig.address.city}
            </p>
            <h1
              className="display-serif rise-in mt-7 text-6xl text-foreground md:text-8xl"
              style={{ animationDelay: "0.15s" }}
            >
              Time &amp; vision, <span className="gold-text italic">beautifully kept.</span>
            </h1>
            <p
              className="rise-in mt-8 max-w-md text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base"
              style={{ animationDelay: "0.3s" }}
            >
              Premium watches and complete eyewear — optical frames, sunglasses and designer
              silhouettes — curated and fitted in store at {siteConfig.address.locality}.
            </p>
            <div
              className="rise-in mt-11 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "0.45s" }}
            >
              <Link
                to="/watches"
                className="label-wide inline-flex items-center gap-3 bg-primary px-9 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
              >
                Explore watches
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/eyewear"
                className="label-wide inline-flex items-center gap-3 border border-border px-9 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
              >
                Discover eyewear
              </Link>
            </div>
            <div
              className="rise-in mt-12 flex items-center gap-3 text-muted-foreground"
              style={{ animationDelay: "0.6s" }}
            >
              <Star className="h-4 w-4 fill-primary text-primary" strokeWidth={1.5} />
              <span className="label-wide">
                {siteConfig.rating.value} rated · {siteConfig.hours.label}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services strip ───────────────────────────────────── */}
      <section className="border-y border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-8 md:px-8">
          {SERVICES.map((s) => (
            <span key={s} className="label-wide flex items-center gap-10 text-muted-foreground">
              {s}
              <span className="hidden h-1 w-1 rounded-full bg-primary/60 last:hidden md:inline-block" />
            </span>
          ))}
        </div>
      </section>

      {/* ── Featured watches ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading
          eyebrow="The Watch Cabinet"
          title="Signature timepieces"
          description="A rotating selection from the cabinet — dress, sport and chronograph profiles. Brands, references and prices are confirmed personally in store."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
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
        <Reveal className="mt-14 text-center">
          <Link
            to="/watches"
            className="label-wide inline-flex items-center gap-3 border border-primary/50 px-9 py-4 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            View the full cabinet
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </section>

      {/* ── Eyewear categories ───────────────────────────────── */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
          <SectionHeading
            eyebrow="Complete Eye Wear"
            title="Four ways of seeing"
            description="From everyday prescription frames to sculptural designer pieces — every pair is fitted and finished in store."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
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
                    <span className="label-wide mt-4 flex items-center gap-2 text-primary opacity-0 transition-all duration-500 group-hover:opacity-100">
                      Browse
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Eyewear 3D feature ───────────────────────────────── */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-8 md:py-36">
        <Reveal>
          <div className="luxe-frame">
            <LuxuryProductScene
              kind="eyewear"
              fallbackImage={eyewearHero}
              fallbackAlt="Designer eyewear resting on a dark reflective surface under warm light"
              className="aspect-square w-full"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow">In Focus</p>
          <h2 className="display-serif mt-5 text-4xl text-foreground md:text-6xl">
            Frames, studied from <span className="gold-text italic">every angle.</span>
          </h2>
          <div className="hairline mt-7 w-[180px]" />
          <p className="mt-7 max-w-md text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
            Weight, bridge, hinge, finish — the details that decide whether a frame disappears on
            your face or announces it. Turn the piece, then come feel the real thing.
          </p>
          <Link
            to="/eyewear"
            className="label-wide mt-10 inline-flex items-center gap-3 text-primary transition-opacity hover:opacity-70"
          >
            Browse the eyewear edit
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </section>

      {/* ── Featured eyewear ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <SectionHeading
          eyebrow="The Eyewear Edit"
          title="Frames of the season"
          description="A short edit from the current rails. The full collection — including prescription fitting — lives in store."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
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

      {/* ── Story ────────────────────────────────────────────── */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-8 md:py-36">
          <Reveal className="order-2 md:order-1">
            <p className="eyebrow">Our Story</p>
            <h2 className="display-serif mt-5 text-4xl text-foreground md:text-6xl">
              A small showroom, <span className="gold-text italic">a long memory.</span>
            </h2>
            <div className="hairline mt-7 w-[180px]" />
            <p className="mt-7 max-w-md text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
              {siteConfig.name} began with a simple belief: a watch and a pair of glasses are the
              two most personal objects you wear. We keep the collection tight, the advice honest
              and the door open late.
            </p>
            <Link
              to="/about"
              className="label-wide mt-10 inline-flex items-center gap-3 text-primary transition-opacity hover:opacity-70"
            >
              Read our story
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
          <Reveal delay={0.15} className="order-1 md:order-2">
            <div className="luxe-frame overflow-hidden">
              <img
                src={storyImg}
                alt="Inside the NEXAURA showroom — warm light over the watch and eyewear displays"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Visit ────────────────────────────────────────────── */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-8 md:py-36">
        <Reveal>
          <div className="luxe-frame overflow-hidden">
            <img
              src={storeImg}
              alt="The NEXAURA storefront in Karamana, Thiruvananthapuram"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow">Visit Us</p>
          <h2 className="display-serif mt-5 text-4xl text-foreground md:text-6xl">
            The collection is best <span className="gold-text italic">in the hand.</span>
          </h2>
          <div className="hairline mt-7 w-[180px]" />
          <p className="mt-7 max-w-md text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
            {siteConfig.address.line1}, {siteConfig.address.locality},{" "}
            {siteConfig.address.city}. {siteConfig.hours.label}, seven days a week.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={siteConfig.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="label-wide inline-flex items-center gap-3 bg-primary px-9 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.5} />
              Get directions
            </a>
            <Link
              to="/store"
              className="label-wide inline-flex items-center gap-3 border border-border px-9 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
            >
              Store details
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center md:py-36">
          <Reveal>
            <p className="eyebrow">Enquire</p>
            <h2 className="display-serif mt-6 text-5xl text-foreground md:text-7xl">
              Seen something <span className="gold-text italic">you like?</span>
            </h2>
            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
              Message us on WhatsApp with any piece from the collection — we will confirm
              availability, pricing and fitting options personally.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="label-wide inline-flex items-center gap-3 bg-primary px-9 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
              >
                Chat on WhatsApp
              </a>
              <Link
                to="/contact"
                className="label-wide inline-flex items-center gap-3 border border-border px-9 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
              >
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
