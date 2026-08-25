import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Gem, HandHeart, Star, Watch } from "lucide-react";

import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

import storyImg from "@/assets/nexaura-story.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About | ${siteConfig.name} — Watches & Eyewear in Karamana` },
      {
        name: "description",
        content:
          "The story of NEXAURA — a small, carefully kept showroom for premium watches and complete eyewear in Karamana, Thiruvananthapuram.",
      },
      { property: "og:title", content: `About | ${siteConfig.name}` },
      {
        property: "og:description",
        content: "A small, carefully kept showroom for watches and eyewear in Karamana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    Icon: Gem,
    title: "A tight collection",
    text: "We stock fewer pieces on purpose. Everything on the rail earned its place.",
  },
  {
    Icon: Eye,
    title: "Fitted, not just sold",
    text: "Frames are measured, adjusted and fitted to your face before they leave the store.",
  },
  {
    Icon: Watch,
    title: "Honest guidance",
    text: "No invented heritage, no pressure. We tell you what a piece is — and what it isn't.",
  },
  {
    Icon: HandHeart,
    title: "After the sale",
    text: "Strap changes, adjustments and lens care continue long after you walk out.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-32 md:px-8 md:pt-44">
        <SectionHeading
          titleAs="h1"
          eyebrow="About"
          title="A small showroom, a long memory"
          description={`${siteConfig.name} is a watch and eyewear showroom in ${siteConfig.address.locality}, ${siteConfig.address.city} — built on the belief that the two most personal objects you wear deserve unhurried attention.`}
        />
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <Reveal>
          <div className="luxe-frame overflow-hidden">
            <img
              src={storyImg}
              alt="Inside the NEXAURA showroom — warm light over the watch and eyewear displays"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow">Our Story</p>
          <h2 className="display-serif mt-5 text-4xl text-foreground md:text-5xl">
            Time on the wrist, <span className="gold-text italic">vision on the face.</span>
          </h2>
          <div className="hairline mt-7 w-[180px]" />
          <div className="mt-7 space-y-5 text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
            <p>
              A watch and a pair of glasses share something rare: you wear them every day, and
              they quietly say who you are. {siteConfig.name} was opened in{" "}
              {siteConfig.address.locality} to give both the attention they deserve.
            </p>
            <p>
              We keep the collection deliberately small, confirm every detail personally at the
              counter, and stay open late — because choosing well takes a little time.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 text-muted-foreground">
            <Star className="h-4 w-4 fill-primary text-primary" strokeWidth={1.5} />
            <span className="label-wide">
              {siteConfig.rating.value} on Google · {siteConfig.rating.count} reviews
            </span>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading eyebrow="How We Work" title="Four quiet promises" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="luxe-frame h-full p-8">
                  <v.Icon className="h-6 w-6 text-primary" strokeWidth={1.25} />
                  <h3 className="display-serif mt-6 text-2xl text-foreground">{v.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed tracking-wide text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 text-center md:py-32">
        <Reveal>
          <p className="eyebrow">Come See</p>
          <h2 className="display-serif mt-6 text-4xl text-foreground md:text-6xl">
            The door is open <span className="gold-text italic">until 9:30.</span>
          </h2>
          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <Link
              to="/store"
              className="label-wide inline-flex items-center gap-3 bg-primary px-9 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
            >
              Plan your visit
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link
              to="/collections"
              className="label-wide inline-flex items-center gap-3 border border-border px-9 py-4 text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
            >
              Browse the collection
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
