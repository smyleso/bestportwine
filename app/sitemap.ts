import { MetadataRoute } from "next";
import { getAllWines } from "@/lib/wines";
import { getAllCategorySlugs } from "@/lib/categories";
import { getAllGuideSlugs } from "@/lib/guides";
import { PRICE_TIERS } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bestportwine.com";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-04-30"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/find-your-port`,
      lastModified: new Date("2026-04-30"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-04-30"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = getAllCategorySlugs().map(
    (slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date("2026-04-30"),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })
  );

  const winePages: MetadataRoute.Sitemap = getAllWines().map((wine) => ({
    url: `${baseUrl}/${wine.category}/${wine.slug}`,
    lastModified: new Date(wine.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guidePages: MetadataRoute.Sitemap = getAllGuideSlugs().map((slug) => ({
    url: `${baseUrl}/guides/${slug}`,
    lastModified: new Date("2026-04-30"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const pricePages: MetadataRoute.Sitemap = PRICE_TIERS.map((tier) => ({
    url: `${baseUrl}/${tier.slug}`,
    lastModified: new Date("2026-04-30"),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...winePages,
    ...guidePages,
    ...pricePages,
  ];
}
