import type { BlogPost, Course, Job } from "@/types";
import { FALLBACK_COURSES, FALLBACK_JOBS, FALLBACK_POSTS } from "./catalog";

const INTERNAL_API = (
  process.env.BACKEND_INTERNAL_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function safeServerFetch<T>(path: string): Promise<T | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${INTERNAL_API}${path}`, {
      signal: controller.signal,
      next: { revalidate: 60 },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getCourses(category?: "it" | "finance"): Promise<Course[]> {
  const qs = category ? `?category=${category}` : "";
  const data = await safeServerFetch<{ items: Course[] }>(`/api/courses${qs}`);
  if (data?.items && data.items.length > 0) return data.items;
  return category
    ? FALLBACK_COURSES.filter((c) => c.category === category)
    : FALLBACK_COURSES;
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const data = await safeServerFetch<{ item: Course }>(`/api/courses/${encodeURIComponent(slug)}`);
  if (data?.item) return data.item;
  return FALLBACK_COURSES.find((c) => c.slug === slug) || null;
}

export async function getJobs(): Promise<Job[]> {
  const data = await safeServerFetch<{ items: Job[] }>("/api/jobs");
  if (data?.items) return data.items;
  return FALLBACK_JOBS;
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  const data = await safeServerFetch<{ item: Job }>(`/api/jobs/${encodeURIComponent(slug)}`);
  if (data?.item) return data.item;
  return FALLBACK_JOBS.find((j) => j.slug === slug) || null;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const data = await safeServerFetch<{ items: BlogPost[] }>("/api/blog");
  if (data?.items && data.items.length > 0) return data.items;
  return FALLBACK_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const data = await safeServerFetch<{ item: BlogPost }>(`/api/blog/${encodeURIComponent(slug)}`);
  if (data?.item) return data.item;
  return FALLBACK_POSTS.find((p) => p.slug === slug) || null;
}
