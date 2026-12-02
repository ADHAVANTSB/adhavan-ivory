import type { MetadataRoute } from "next";
import { getPortfolioData } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const data = getPortfolioData();
  const lastModified = new Date();

  return [
    {
      url: data.site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${data.site.url}/portfolio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
