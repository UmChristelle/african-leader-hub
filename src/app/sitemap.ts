import { MetadataRoute } from "next";
import { getPublishedLegalPages, getPublishedPrograms, getPublishedPosts, getPublishedStoryPaths } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://africanleadershub.org";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/programs`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/get-involved`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/donate`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/volunteer`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/partner`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/news`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/careers`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/terms-of-service`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
  ];

  try {
    const [programs, posts, legalPages, stories] = await Promise.all([
      getPublishedPrograms(),
      getPublishedPosts(),
      getPublishedLegalPages(),
      getPublishedStoryPaths(),
    ]);

    return [
      ...staticPages,
      ...programs.map((program) => ({
        url: `${baseUrl}/programs/${program.slug}`,
        lastModified: program.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...stories.flatMap((story) =>
        story.slug
          ? [{
              url: `${baseUrl}/programs/${story.program.slug}/stories/${story.slug}`,
              lastModified: story.updatedAt,
              changeFrequency: "monthly" as const,
              priority: 0.5,
            }]
          : []
      ),
      ...posts.map((article) => ({
        url: `${baseUrl}/news/${article.slug}`,
        lastModified: article.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...legalPages
        .filter((page) => page.slug !== "privacy-policy" && page.slug !== "terms-of-service")
        .map((page) => ({
          url: `${baseUrl}/legal/${page.slug}`,
          lastModified: page.updatedAt,
          changeFrequency: "yearly" as const,
          priority: 0.4,
        })),
    ];
  } catch {
    return staticPages;
  }
}
