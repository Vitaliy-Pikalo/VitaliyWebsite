import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.vitaliypikalo.com", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.vitaliypikalo.com/play", changeFrequency: "monthly", priority: 0.5 },
  ];
}
