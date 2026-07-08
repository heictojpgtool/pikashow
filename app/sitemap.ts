import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-07-08");
  const pages = [
    ["https://pikshows.com/", 1],
    ["https://pikshows.com/download", 0.9],
    ["https://pikshows.com/privacy-policy", 0.4],
    ["https://pikshows.com/terms-and-conditions", 0.4],
    ["https://pikshows.com/disclaimer", 0.4],
    ["https://pikshows.com/contact-us", 0.4]
  ] as const;

  return pages.map(([url, priority]) => ({
    url,
    lastModified,
    changeFrequency: "weekly" as const,
    priority
  }));
}
