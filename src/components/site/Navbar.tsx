import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, MessageCircle, Search, X } from "lucide-react";

import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/contact";
import { watches } from "@/data/watches";
import { eyewear } from "@/data/eyewear";
import { cn } from "@/lib/utils";
import logoUrl from "@/assets/nexaura-wordmark.png";

const NAV_LINKS = [
  { to: "/watches", label: "Watches" },
  { to: "/eyewear", label: "Eyewear" },
  { to: "/collections", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/store", label: "Store" },
] as const;

type SearchResult = { label: string; hint: string; to: string; params: Record<string, string> };

function useSearchIndex(): SearchResult[] {
  return useMemo(
    () => [
      ...watches.map((w) => ({
        label: w.model,
        hint: `Watch — ${w.collection ?? "Signature"}`,
        to: "/watches/$slug",
        params: { slug: w.slug },
      })),
      ...eyewear.map((e) => ({
        label: e.model,
        hint: `Eyewear — ${e.category}`,
        to: "/eyewear/$slug",
        params: { slug: e.slug },
      })),
    ],
    [],
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const index = useSearchIndex();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = query.trim()
    ? index.filter((r) => `${r.label} ${r.hint}`.toLowerCase().includes(query.trim().toLowerCase()))
    : index;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass-nav" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link to="/" aria-label="NEXAURA home" className="flex items-center">
            <img
              src={logoUrl}
              alt="NEXAURA — Complete Eye Wear"
              className="h-7 w-auto md:h-9"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="label-wide text-muted-foreground transition-colors duration-300 hover:text-foreground"
                activeProps={{ className: "label-wide text-primary" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <button
              type="button"
              aria-label="Search the collection"
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Search className="h-4.5 w-4.5" strokeWidth={1.5} />
            </button>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with NEXAURA on WhatsApp"
              className="hidden h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-primary md:flex"
            >
              <MessageCircle className="h-4.5 w-4.5" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-foreground lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-xl"
        >
          <div className="mx-auto flex w-full max-w-3xl items-center gap-4 px-5 pt-24 md:pt-32">
            <Search className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search watches & eyewear"
              className="display-serif w-full border-b border-border bg-transparent pb-4 text-3xl text-foreground placeholder:text-muted-foreground/50 focus:outline-none md:text-4xl"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
              className="flex h-10 w-10 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <div className="mx-auto mt-8 w-full max-w-3xl flex-1 overflow-y-auto px-5 pb-16">
            {results.length === 0 ? (
              <p className="label-wide text-muted-foreground">No pieces match “{query}”.</p>
            ) : (
              <ul className="divide-y divide-border">
                {results.map((r) => (
                  <li key={`${r.to}-${r.params["slug"]}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                        navigate({ to: r.to, params: r.params });
                      }}
                      className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                    >
                      <span className="display-serif text-xl text-foreground transition-colors group-hover:text-primary md:text-2xl">
                        {r.label}
                      </span>
                      <span className="label-wide shrink-0 text-muted-foreground">{r.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] flex flex-col bg-ink"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <img src={logoUrl} alt="NEXAURA" className="h-7 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center text-foreground"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-2 px-8">
            {[{ to: "/", label: "Home" }, ...NAV_LINKS, { to: "/contact", label: "Contact" }].map(
              (link, i) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="display-serif border-b border-border py-4 text-3xl text-foreground transition-colors hover:text-primary"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <p className="label-wide px-8 pb-10 text-muted-foreground">
            {siteConfig.address.locality}, {siteConfig.address.city}
          </p>
        </div>
      )}
    </>
  );
}
