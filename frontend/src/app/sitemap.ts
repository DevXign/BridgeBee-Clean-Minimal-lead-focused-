import type { MetadataRoute } from "next";
import { getBlogPosts, getCourses, getJobs } from "@/lib/api";
import { LANDING_PAGES } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, jobs, posts] = await Promise.all([
    getCourses(),
    getJobs(),
    getBlogPosts(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/it-training",
    "/finance-training",
    "/recruitment-placement",
    "/courses",
    "/careers",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
    })),
    ...courses.map((c) => ({
      url: `${SITE.url}/courses/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...jobs.map((j) => ({
      url: `${SITE.url}/careers/${j.slug}`,
      lastModified: j.postedAt ? new Date(j.postedAt) : now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${SITE.url}/blog/${p.slug}`,
      lastModified: p.publishedAt ? new Date(p.publishedAt) : now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...LANDING_PAGES.map((lp) => ({
      url: `${SITE.url}/lp/${lp.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
