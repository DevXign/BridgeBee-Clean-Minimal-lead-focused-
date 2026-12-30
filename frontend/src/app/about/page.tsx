import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE, STRENGTHS } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArrowRightIcon, StrengthIcon } from "@/components/Icons";

export const metadata = buildMetadata({
  title: "About BridgeBee — Bengaluru Training & Placement Services",
  description:
    "Learn how BridgeBee approaches IT training, Finance & Business training, and ethical recruitment across Bengaluru without inflated promises.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-paper-bright py-12 md:py-18">
        <div
          aria-hidden="true"
          className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />
          <h1 className="max-w-3xl font-serif text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Built around skill depth and <span className="text-accent">honest hiring</span> support.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            BridgeBee serves learners preparing for IT and corporate finance careers, and Bengaluru
            employers seeking screened permanent hires.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-5">
            <h2 className="font-serif text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
              Our standard
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base md:col-span-7">
            <p>
              We teach durable fundamentals, review real projects, give plain-spoken feedback, and
              communicate transparently with both candidates and hiring teams.
            </p>
            <p>
              We do not publish inflated numbers, invented reviews, or promises of a guaranteed job.
              Every hiring decision rests with the employer.
            </p>
            <div className="flex flex-wrap gap-4 pt-3 text-sm">
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
              >
                {SITE.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-accent underline underline-offset-4"
              >
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="dark-tech-glow bg-ink py-14 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="mb-8 font-serif text-2xl font-semibold text-white md:text-3xl">
            Five habits behind every cohort
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STRENGTHS.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-accent/25 text-accent-glow">
                  <StrengthIcon index={item.index} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-[#13855a] sm:py-2.5"
            >
              View Courses
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/recruitment-placement"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 sm:py-2.5"
            >
              Recruitment Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
