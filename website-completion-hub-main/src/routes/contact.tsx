import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";

import { siteConfig } from "@/config/site";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact | ${siteConfig.name} — Karamana, Thiruvananthapuram` },
      {
        name: "description",
        content: `Reach NEXAURA — call ${siteConfig.phone.display}, message us on WhatsApp, or visit the showroom in Karamana, Thiruvananthapuram.`,
      },
      { property: "og:title", content: `Contact | ${siteConfig.name}` },
      {
        property: "og:description",
        content: "Call, WhatsApp or visit the showroom in Karamana, Thiruvananthapuram.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const TOPICS = ["Watches", "Eyewear", "Prescription lenses", "Repair & adjustment", "Other"];

const inputClass =
  "w-full border border-border bg-surface px-5 py-4 text-sm tracking-wide text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 focus:outline-none";

function ContactPage() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.name},`,
      name.trim() ? `my name is ${name.trim()}.` : "",
      `Topic: ${topic}.`,
      message.trim(),
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join(" ")), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-32 md:px-8 md:pt-44">
        <SectionHeading
          titleAs="h1"
          eyebrow="Contact"
          title="Talk to the showroom"
          description="Questions about a piece, a fitting or a repair — message us and a person, not a bot, will reply."
        />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <a
                href={telUrl}
                className="luxe-frame group flex items-center gap-5 p-7 transition-colors duration-300 hover:border-primary/50"
              >
                <Phone className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="label-wide text-muted-foreground">Call us</p>
                  <p className="mt-2 text-sm tracking-wider text-foreground transition-colors group-hover:text-primary">
                    {siteConfig.phone.display}
                  </p>
                </div>
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="luxe-frame group flex items-center gap-5 p-7 transition-colors duration-300 hover:border-primary/50"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="label-wide text-muted-foreground">WhatsApp</p>
                  <p className="mt-2 text-sm tracking-wider text-foreground transition-colors group-hover:text-primary">
                    Chat with the store
                  </p>
                </div>
              </a>
              <a
                href={siteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxe-frame group flex items-center gap-5 p-7 transition-colors duration-300 hover:border-primary/50"
              >
                <MapPin className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="label-wide text-muted-foreground">Visit</p>
                  <p className="mt-2 text-sm leading-relaxed tracking-wider text-foreground transition-colors group-hover:text-primary">
                    {siteConfig.address.line1}, {siteConfig.address.locality}
                  </p>
                </div>
              </a>
              <div className="luxe-frame flex items-center gap-5 p-7">
                <Clock className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="label-wide text-muted-foreground">Hours</p>
                  <p className="mt-2 text-sm tracking-wider text-foreground">
                    Mon – Sun · 9:30 AM – 9:30 PM
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form onSubmit={onSubmit} className="luxe-frame flex h-full flex-col p-8 md:p-10">
              <p className="eyebrow">Write to us</p>
              <h2 className="display-serif mt-4 text-3xl text-foreground md:text-4xl">
                Send an enquiry
              </h2>
              <p className="mt-4 text-xs leading-relaxed tracking-wider text-muted-foreground">
                This opens WhatsApp with your message ready to send — nothing is stored online.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="label-wide text-muted-foreground">Your name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className={`${inputClass} mt-3`}
                  />
                </label>
                <label className="block">
                  <span className="label-wide text-muted-foreground">Topic</span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={`${inputClass} mt-3 appearance-none`}
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t} className="bg-surface">
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-5 block flex-1">
                <span className="label-wide text-muted-foreground">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Tell us what you're looking for…"
                  className={`${inputClass} mt-3 resize-none`}
                />
              </label>

              <button
                type="submit"
                className="label-wide mt-8 inline-flex items-center justify-center gap-3 bg-primary px-9 py-4 text-primary-foreground transition-opacity duration-300 hover:opacity-85"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
                Send via WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
