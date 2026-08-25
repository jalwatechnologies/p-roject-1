/**
 * Central site configuration.
 * Update phone numbers, social links and map URLs here — nothing is hardcoded in components.
 */

export const siteConfig = {
  name: "NEXAURA",
  tagline: "COMPLETE EYE WEAR",
  legalName: "NEXAURA",
  /** Canonical site URL — update to the final domain when published. */
  url: "https://project--07d0c506-c759-43ce-ae84-94f9d43fc044.lovable.app",
  description:
    "Discover premium watches, branded eyewear, optical frames and sunglasses at NEXAURA in Karamana, Thiruvananthapuram. Visit our store or contact us on WhatsApp.",
  phone: {
    display: "7736230623",
    tel: "+917736230623",
  },
  whatsapp: {
    // International format without "+" for wa.me links
    number: "917736230623",
    defaultMessage:
      "Hello NEXAURA, I would like to know more about your watches and eyewear collection.",
  },
  address: {
    line1: "PJ/1031, Thirumala Rd",
    locality: "Karamana",
    city: "Thiruvananthapuram",
    region: "Kerala",
    postalCode: "695002",
    country: "IN",
    full: "PJ/1031, Thirumala Rd, Karamana, Thiruvananthapuram, Kerala 695002, India",
  },
  hours: {
    label: "Open until 9:30 PM",
    // Schema.org opening hours — update if the store confirms different timings.
    schema: ["Mo-Su 09:30-21:30"],
  },
  rating: {
    // Provided by the store owner from their Google Business Profile.
    value: 4.1,
    count: 7,
  },
  maps: {
    // Directions link — works without any API key.
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(
        "NEXAURA, PJ/1031, Thirumala Rd, Karamana, Thiruvananthapuram, Kerala 695002",
      ),
    embedQuery: "PJ/1031, Thirumala Rd, Karamana, Thiruvananthapuram, Kerala 695002",
  },
  /** Add official profile URLs when the store supplies them. Empty entries are hidden. */
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
