import { MessageCircle, Phone, Navigation } from "lucide-react";

import { siteConfig } from "@/config/site";
import { telUrl, whatsappUrl } from "@/lib/contact";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.24-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

/** Floating WhatsApp button (all devices) + mobile quick-action bar (call / WhatsApp / directions). */
export function FloatingActions() {
  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NEXAURA on WhatsApp"
        className="fixed bottom-24 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[var(--glow-gold)] transition-transform duration-300 hover:scale-105 md:bottom-8 md:right-8 md:h-14 md:w-14"
      >
        <WhatsAppGlyph className="h-6 w-6" />
      </a>

      {/* Mobile bottom actions */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-ink/92 backdrop-blur-lg md:hidden">
        <a
          href={telUrl}
          className="label-wide flex items-center justify-center gap-2 py-4 text-foreground"
        >
          <Phone className="h-4 w-4 text-primary" strokeWidth={1.5} />
          Call
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="label-wide flex items-center justify-center gap-2 border-x border-border py-4 text-foreground"
        >
          <MessageCircle className="h-4 w-4 text-primary" strokeWidth={1.5} />
          WhatsApp
        </a>
        <a
          href={siteConfig.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="label-wide flex items-center justify-center gap-2 py-4 text-foreground"
        >
          <Navigation className="h-4 w-4 text-primary" strokeWidth={1.5} />
          Directions
        </a>
      </div>
    </>
  );
}
