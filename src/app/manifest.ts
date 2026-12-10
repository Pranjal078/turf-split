import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Turf Split — Kota",
    short_name: "Turf Split",
    description:
      "Join cricket and football games in Kota, Rajasthan and split the turf cost per person.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F8F1",
    theme_color: "#19D36B",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
