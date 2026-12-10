import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "One O Eight Lifestyle Cafe",
    short_name: "One O Eight",
    description:
      "A curated sanctuary cafe in Koregaon Park, Pune.",
    start_url: "/",
    display: "browser",
    background_color: "#fbfae6",
    theme_color: "#1e1e1e",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
