import type { Metadata } from "next";

// Production URL. Override with NEXT_PUBLIC_BASE_URL in Vercel when a
// custom domain is connected.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL ||
  "https://one-o-eight-lifestyle-cafe.vercel.app"
).replace(/\/$/, "");

const SITE_TITLE = "One O Eight Lifestyle Cafe | Koregaon Park, Pune";
const SITE_DESCRIPTION =
  "One O Eight is a curated sanctuary cafe in Koregaon Park, Pune. Experience slow mornings, nourishing cuisine, artisan coffee, and architectural beauty. Reserve your table today.";

// Favicon, Apple touch icon and Open Graph / Twitter images are provided via
// Next.js file conventions in src/app (favicon.ico, icon.svg, apple-icon.png,
// opengraph-image.jpg, twitter-image.jpg, manifest.ts).
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | One O Eight Lifestyle Cafe",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "one o eight cafe",
    "one o eight lifestyle cafe",
    "cafe koregaon park",
    "lifestyle cafe pune",
    "koregaon park cafe",
    "artisan coffee pune",
    "brunch koregaon park",
    "quiet cafe pune",
    "work friendly cafe pune",
    "sourdough pizza pune",
  ],
  authors: [{ name: "One O Eight" }],
  creator: "One O Eight",
  publisher: "One O Eight",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "One O Eight Lifestyle Cafe",
    title: SITE_TITLE,
    description:
      "A curated sanctuary for calm mornings and meaningful conversations — artisan coffee, nourishing food and a calm workspace in Koregaon Park, Pune.",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "A curated sanctuary for calm mornings and meaningful conversations. Koregaon Park, Pune.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};
