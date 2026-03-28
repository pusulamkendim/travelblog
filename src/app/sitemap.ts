import type { MetadataRoute } from "next";
import { getTravels } from "@/lib/db";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://pusulamkendim.com";
  const travels = await getTravels();

  const blogPages: MetadataRoute.Sitemap = travels
    .filter((place) => place.blog)
    .map((place) => ({
      url: `${baseUrl}/blog/${place.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/map`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogPages,
  ];
}
