import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";

import { siteConfig } from "@/config/site";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

import storeImg from "@/assets/nexaura-store.jpg";

export const Route = createFileRoute("/store")({
  head: () => ({
    meta: [
      { title: `Visit the Store | ${siteConfig.name} — Karamana, Thiruvananthapuram` },
      {
        name: "description",
        content: `Find NEXAURA at ${siteConfig.address.full}. ${siteConfig.hours.label}, seven days a week. Call ${siteConfig.phone.display} or message us on WhatsApp.`,
      },
      { property: "og:title", content: `Visit the Store | ${siteConfig.name}` },
      {
        property: "og:description",
        content: `${siteConfig.address.line1}, ${siteConfig.address.locality}, ${siteConfig.address.city}. ${siteConfig.hours.label}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StorePage,
});

function StorePage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.maps.embedQuery,
  )}&output=embed`;

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-32 md:px-8 md:pt-44">
        <SectionHeading
          titleAs="h1"
          eyebrow="Visit Us"
          title="The showroom"
          description="Watches are best wound in the hand and frames are best judged on the face. Come by — we keep the lights on late."
        />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="luxe-frame flex h-full flex-col p-8 md:p-10">
              <div>
                <p className="label-wide flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  Address
                </p>
                <address className="mt-4 text-sm not-italic leading-relaxed tracking-wide text-foreground">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.locality}, {siteConfig.address.city}
                  <br />
                  {siteConfig.address.region} {siteConfig.address.postalCode}
                </address>
              </div>

              <div className="mt-9">
                <p className="label-wide flex items-center gap-3 text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  Hours
                </p>
                <p className="mt-4 text-sm tracking-wide text-foreground">
                  Monday – Sunday · 9:30 AM – 9:30 PM
                </p>
                <p className="mt-1 text-xs tracking-wider text-muted-foreground">
                  {siteConfig.hours.label}
                </p>
              </div>

              <div className="mt-9">
                <p className="label-wide flex items-center gap-3 text-muted-foreground">
                  <Star className="h-4 w-4 fill-primary text-primary" strokeWidth={1.5} />
                  Rating
                </p>
                <p className="mt-4 text-sm tracking-wide text-foreground">
                  {siteConfig.rating.value} on Google · {siteConfig.rating.count} reviews
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8">
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-wide inline-flex items-center justify-center gap-3 bg-primary px-8 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
                >
                  <Navigation className="h-4 w-4" strokeWidth={1.5} />
                  Get directions
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={telUrl}
                    className="label-wide inline-flex items-center justify-center gap-2 border border-border px-4 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.5} />
                    Call
                  </a>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-wide inline-flex items-center justify-center gap-2 border border-border px-4 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="luxe-frame h-full overflow-hidden">
              <iframe
                title={`Map — ${siteConfig.name}, ${siteConfig.address.locality}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full grayscale-[35%] invert-[92%] hue-rotate-180 contrast-[0.9]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <Reveal>
          <div className="luxe-frame overflow-hidden">
            <img
              src={storeImg}
              alt="The NEXAURA storefront in Karamana, Thiruvananthapuram"
              loading="lazy"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
