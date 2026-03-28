import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pusulam Kendim",
    short_name: "Pusulam",
    description:
      "Seyahat gunlugu, gezi rehberi ve harita uzerinde gezdigim yerler.",
    start_url: "/",
    display: "standalone",
    background_color: "#F0F9FF",
    theme_color: "#0EA5E9",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
