import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Article not found",
      description: "Requested article was not found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function renderBlocks(content: string) {
  return content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) => {
      if (block.startsWith("### ")) {
        return <h3 key={i}>{block.replace(/^###\s+/, "")}</h3>;
      }
      if (block.startsWith("## ")) {
        return <h2 key={i}>{block.replace(/^##\s+/, "")}</h2>;
      }
      // Simple inline *italic* support without raw HTML injection
      const parts = block.split(/(\*[^*]+\*)/g);
      return (
        <p key={i}>
          {parts.map((part, idx) =>
            part.startsWith("*") && part.endsWith("*") ? (
              <em key={idx}>{part.slice(1, -1)}</em>
            ) : (
              part
            )
          )}
        </p>
      );
    });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Organization",
      name: post.author || SITE.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    datePublished: post.publishedAt || undefined,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <article className="py-14 md:py-20">
      <JsonLd data={articleJsonLd} />
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.category, path: `/blog/${post.slug}` },
          ]}
        />
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
          {post.category} · {post.readingMinutes} min read
        </p>
        <h1 className="mt-4 text-4xl font-normal leading-[1.12] md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 border-b border-line pb-8 text-lg leading-relaxed text-ink-muted">
          {post.excerpt}
        </p>

        <div className="editorial-prose mt-8">{renderBlocks(post.content)}</div>

        <div className="mt-14 border-t border-line pt-8 flex flex-wrap items-center justify-between gap-4">
          <Link href="/blog" className="text-sm text-ink-muted hover:text-accent">
            ← Back to all articles
          </Link>
          <Link
            href="/contact"
            className="bg-accent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-paper hover:bg-accent-hover"
          >
            Talk to BridgeBee
          </Link>
        </div>
      </div>
    </article>
  );
}
