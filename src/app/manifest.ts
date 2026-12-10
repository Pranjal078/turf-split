import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Turf Split — Kota",
    short_name: "Turf Split",
    description:
      "Join cricket and football games in Kota, Rajasthan and split the turf cost per person.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0D10",
    theme_color: "#0A0D10",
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
