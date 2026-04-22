import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trabzon Taksi",
    short_name: "Trabzon Taksi",
    description:
      "Trabzon'da 7/24 havalimanı transferi, şehir içi ulaşım ve özel turlar.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0f0f",
    theme_color: "#F5D021",
    lang: "tr",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "32x32 16x16",
        type: "image/x-icon",
      },
      // TODO: Add 192x192 and 512x512 PNG icons before launch
    ],
  };
}
