import type { MetadataRoute } from "next";
import { getCompetitors } from "@/lib/compare-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const competitors = getCompetitors();

  return [
    {
      url: "https://northclaw.org",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://northclaw.org/compare",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...competitors.map((c) => ({
      url: `https://northclaw.org/compare/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: "https://northclaw.org/compliance",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
