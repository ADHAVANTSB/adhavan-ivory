import type { MetadataRoute } from "next";
import { getPortfolioData } from "@/data/portfolio";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const data = getPortfolioData();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${data.site.url}/sitemap.xml`,
    host: data.site.url,
  };
}
