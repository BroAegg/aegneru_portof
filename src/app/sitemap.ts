import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://aegneru-portof-dun.vercel.app";
  const currentDate = new Date();

  const projectSlugs = [
    { slug: "manasuka", priority: 0.95 },
    { slug: "tekpang", priority: 0.85 },
    { slug: "ocr-pmb", priority: 0.85 },
    { slug: "pbf-erp", priority: 0.8 },
    { slug: "lazismu", priority: 0.8 },
    { slug: "rfid-qc", priority: 0.8 },
  ];

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...projectSlugs.map(({ slug, priority }) => ({
      url: `${baseUrl}/projects/${slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority,
    })),
  ];
}
