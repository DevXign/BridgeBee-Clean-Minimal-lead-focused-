import Link from "next/link";
import { getBlogPosts } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Blog — Career, IT & Finance Guides for Bengaluru | BridgeBee",
  description:
    "Plain-spoken notes on choosing training programmes, preparing fresher resumes, and building IT or finance operations careers in Bengaluru.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <section className="border-b border-line py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />
          <h1 className="text-4xl font-normal leading-[1.08] md:text-5xl lg:text-6xl">
            Notes on careers, skills &amp; hiring.
          </h1>
          <p className="mt-5 max-w-xl text-base text-ink-muted md:text-lg">
            Practical reading for learners and early-career professionals navigating Bengaluru’s IT
            and finance job market.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <ul className="divide-y divide-line border-t border-b border-line">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-4 py-8 transition-colors hover:bg-paper-muted/70 md:grid-cols-12 md:items-baseline md:px-4"
                >
                  <div className="text-xs uppercase tracking-[0.12em] text-ink-soft md:col-span-3">
                    <p className="text-accent">{post.category}</p>
                    <p className="mt-1">{post.readingMinutes} min read</p>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="font-serif text-2xl font-normal leading-snug text-ink group-hover:text-accent md:text-3xl">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
                  </div>
                  <span className="text-sm text-ink-soft group-hover:text-accent md:col-span-1 md:text-right">
                    Read →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
