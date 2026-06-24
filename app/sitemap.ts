import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://netwhiz.work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/concept`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
