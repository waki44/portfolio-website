import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const baseUrl = "https://syedwaqarraza.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${baseUrl}/og-image.jpg`, `${baseUrl}/hero-navy-suit.jpg`],
    },
    ...projects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: project.slug === "billmind" || project.slug === "clockwrk-question-bot" ? 0.9 : 0.8,
      images: [`${baseUrl}${project.image}`],
    })),
  ];
}
