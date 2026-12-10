import { BUSINESS_INFO } from "./constants";
import { SITE_URL } from "./seo";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: BUSINESS_INFO.name,
    description:
      "A curated sanctuary cafe offering artisan coffee, nourishing cuisine, and a premium workspace environment in Koregaon Park, Pune.",
    url: SITE_URL,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Pingale Farms, S Main Rd, behind Blossom Boulevard, Ashok Chakra Society, Iricen Railway Colony, Koregaon Park",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411001",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "21:30",
      },
    ],
    servesCuisine: ["Italian", "International"],
    priceRange: "₹₹",
    hasMap: "https://www.google.com/maps?q=Pingale+Farms,+Koregaon+Park,+Pune",
    image: `${SITE_URL}/opengraph-image.jpg`,
    sameAs: [BUSINESS_INFO.instagram],
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-icon.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_INFO.phone,
      contactType: "reservations",
      availableLanguage: "English",
    },
  };
}
