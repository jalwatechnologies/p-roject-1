import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";

import { siteConfig } from "@/config/site";
import { telUrl } from "@/lib/contact";
import logoUrl from "@/assets/nexaura-wordmark.png";

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/watches", label: "Watches" },
  { to: "/eyewear", label: "Eyewear" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About" },
  { to: "/store", label: "Store" },
  { to: "/contact", label: "Contact" },
] as const;

const SOCIALS = [
  { key: "instagram", label: "Instagram", href: siteConfig.social.instagram, Icon: Instagram },
  { key: "facebook", label: "Facebook", href: siteConfig.social.facebook, Icon: Facebook },
  { key: "youtube", label: "YouTube", href: siteConfig.social.youtube, Icon: Youtube },
].filter((s) => s.href);

export function Footer() {
  return (
    <footer className="border-t border-border bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src={logoUrl} alt="NEXAURA — Complete Eye Wear" className="h-9 w-auto" />
            <p className="label-wide mt-4 text-primary">{siteConfig.tagline}</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Premium watches and branded eyewear, curated in {siteConfig.address.locality},{" "}
              {siteConfig.address.city} for those who value precision and timeless style.
            </p>
            {SOCIALS.length > 0 && (
              <div className="mt-6 flex gap-4">
                {SOCIALS.map(({ key, label, href, Icon }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Footer">
            <p className="label-wide text-muted-foreground">Explore</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-foreground/80 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-wide text-muted-foreground">Visit</p>
            <address className="mt-5 text-sm not-italic leading-relaxed text-foreground/80">
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.locality}, {siteConfig.address.city}
              <br />
              {siteConfig.address.region} {siteConfig.address.postalCode}
            </address>
            <a
              href={telUrl}
              className="mt-4 inline-block text-sm text-foreground transition-colors hover:text-primary"
            >
              {siteConfig.phone.display}
            </a>
            <p className="mt-2 text-sm text-muted-foreground">{siteConfig.hours.label}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs tracking-wider text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.legalName}. All Rights Reserved.
          </p>
          <p className="label-wide text-muted-foreground/70">
            {siteConfig.address.locality} · {siteConfig.address.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
