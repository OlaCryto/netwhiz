import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://netwhiz.work/sitemap.xml",
    host: "https://netwhiz.work",
  };
}
