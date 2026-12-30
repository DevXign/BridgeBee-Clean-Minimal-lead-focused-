import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANDING_PAGES } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";

export function generateStaticParams() {
  return LANDING_PAGES.map((lp) => ({ slug: lp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = LANDING_PAGES.find((lp) => lp.slug === slug);
  if (!page) {
    return buildMetadata({
      title: "Page not found",
      description: "Landing page not found.",
      path: `/lp/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: `/lp/${page.slug}`,
  });
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = LANDING_PAGES.find((lp) => lp.slug === slug);
  if (!page) notFound();

  return (
    <>
      <section className="border-b border-line py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-7 md:pt-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              {page.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-normal leading-[1.08] md:text-5xl lg:text-[56px]">
              {page.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              {page.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-6 text-sm">
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="font-medium text-ink underline underline-offset-4 hover:text-accent"
              >
                {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-4"
              >
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="md:col-span-5">
            <EnquiryForm
              mode="compact"
              formType="landing-page"
              defaultInterest={page.interestDefault}
              sourcePage={`/lp/${page.slug}`}
              heading="Request details"
              sublabel="We will call or message you with clear next steps."
              submitLabel="Submit enquiry"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-normal">What to expect</h2>
          </div>
          <ul className="divide-y divide-line border-t border-b border-line md:col-span-8">
            {page.highlights.map((item, idx) => (
              <li key={item.title} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                <div className="flex items-baseline gap-4 sm:col-span-5">
                  <span className="text-xs tabular-nums text-accent">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-ink">{item.title}</h3>
                </div>
                <p className="pl-8 text-sm leading-relaxed text-ink-muted sm:col-span-7 sm:pl-0">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection items={page.faqs} />

      <section className="border-t border-line py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm md:px-8">
          <p className="text-ink-muted">
            BridgeBee — Training &amp; Placement Services, Bengaluru. No job-guarantee claims.
          </p>
          <Link href="/courses" className="text-accent underline underline-offset-4">
            See all programmes →
          </Link>
        </div>
      </section>
    </>
  );
}
