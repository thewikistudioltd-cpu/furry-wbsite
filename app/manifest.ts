import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Refpaw",
    short_name: "Refpaw",
    description: "Hand-drawn fursona ref sheets, icons and sticker packs.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7FAFE",
    theme_color: "#F7FAFE",
    icons: [
      { src: "/favicon-180.png", sizes: "180x180", type: "image/png" },
      { src: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
