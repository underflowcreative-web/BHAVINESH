import type { MetadataRoute } from "next";
import { categories } from "@/data/portfolio";

const BASE_URL = "https://www.bhavineshbharathan.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${BASE_URL}/category/${cat.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...categoryRoutes,
  ];
}
