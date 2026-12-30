import Image from "next/image";
import Link from "next/link";
import { getCourses } from "@/lib/api";
import { HOME_FAQS } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { PLACEMENT_SERVICES, SITE, STRENGTHS } from "@/lib/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { CourseTrackTabs } from "@/components/CourseTrackTabs";
import { ArrowRightIcon, CheckDotIcon, StrengthIcon } from "@/components/Icons";

export const metadata = buildMetadata({
  title: "BridgeBee — Training & Placement Services in Bengaluru",
  description:
    "Focused IT training, Finance & Business training, and IT/non-IT recruitment in Bengaluru. Project work, mentorship, resume prep, and mock interviews.",
  path: "/",
});

export default async function HomePage() {
  const courses = await getCourses();
  const itCourses = courses.filter((c) => c.category === "it");
  const financeCourses = courses.filter((c) => c.category === "finance");

  return (
    <>
      {/* Modern Tech Hero with Subtle Grid Backdrop & Floating 3-Field Form */}
      <section className="relative overflow-hidden border-b border-line bg-paper-bright">
        <div
          aria-hidden="true"
          className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16 lg:py-20">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-tint px-3.5 py-1 text-xs font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {SITE.tagline} · Bengaluru
              </div>

              <h1 className="mt-5 font-serif text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[48px] lg:text-[58px]">
                Build real tech &amp; finance skills.{" "}
                <span className="text-accent">Move forward</span> with clarity.
              </h1>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-muted sm:text-base md:text-[17px]">
                Practical training cohorts and permanent recruitment in Bengaluru — grounded in
                projects, mentorship, and honest preparation.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent sm:py-2.5"
                >
                  Explore courses
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong bg-paper-bright px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:py-2.5"
                >
                  WhatsApp {SITE.phoneDisplay}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckDotIcon className="h-3.5 w-3.5 text-accent" />8 IT Tracks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckDotIcon className="h-3.5 w-3.5 text-accent" />5 Finance Tracks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckDotIcon className="h-3.5 w-3.5 text-accent" />
                  IT &amp; Non-IT Hiring
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckDotIcon className="h-3.5 w-3.5 text-accent" />
                  Classroom &amp; Online
                </span>
              </div>
            </div>

            <div className="md:col-span-5">
              <EnquiryForm
                mode="compact"
                formType="hero-quick"
                sourcePage="/"
                heading="Request a callback"
                sublabel="Three quick fields — direct reply from Bengaluru."
                submitLabel="Send enquiry"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Course Track Directory */}
      <section className="py-16 md:py-24" aria-labelledby="programmes-heading">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex rounded-full border border-line bg-paper-bright px-3 py-1 text-xs font-medium text-accent">
              Programmes
            </span>
            <h2
              id="programmes-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl"
            >
              Structured tracks for IT &amp; Finance careers
            </h2>
          </div>

          <CourseTrackTabs itCourses={itCourses} financeCourses={financeCourses} />
        </div>
      </section>

      {/* Dark Tech Feature Band — 5 Strengths */}
      <section
        className="dark-tech-glow bg-ink py-16 text-white md:py-24"
        aria-labelledby="strengths-heading"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-accent-glow">
                How We Train
              </span>
              <h2
                id="strengths-heading"
                className="mt-4 font-serif text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl"
              >
                Practical preparation, built like a real team
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/65">
              Zero inflated claims. Focus on fundamentals, review cycles, and interview readiness.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STRENGTHS.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-accent-glow/40 hover:bg-white/[0.07]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-accent/25 text-accent-glow">
                  <StrengthIcon index={item.index} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Studio Visual + Recruitment & Placement Split */}
      <section
        className="border-b border-line bg-paper-bright py-16 md:py-24"
        aria-labelledby="placement-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-line bg-paper-muted shadow-[0_20px_50px_-24px_rgba(11,18,16,0.18)]">
              <Image
                src="/images/studio.jpg"
                alt="Clean modern daylight workspace in Bengaluru representing BridgeBee training and recruitment"
                width={1200}
                height={675}
                className="aspect-[16/10] w-full object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink-muted">
              <span>Bengaluru Hiring Desk · Permanent Staffing</span>
              <a
                href={`mailto:${SITE.email}`}
                className="font-medium text-accent hover:underline"
              >
                {SITE.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <span className="inline-flex rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-accent">
              Recruitment &amp; Placement
            </span>
            <h2
              id="placement-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl"
            >
              Screened talent for Bengaluru employers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Permanent staffing across IT and non-IT teams for both fresher and lateral roles.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {PLACEMENT_SERVICES.map((svc) => (
                <div
                  key={svc.index}
                  className="rounded-xl border border-line bg-paper p-4 transition-colors hover:border-accent/35"
                >
                  <p className="text-[11px] font-semibold text-accent">{svc.index}</p>
                  <h3 className="mt-1 text-sm font-semibold text-ink">{svc.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{svc.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/recruitment-placement"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:py-2.5"
              >
                Hire with us
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center justify-center rounded-lg border border-line-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink sm:py-2.5"
              >
                Browse open roles
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={HOME_FAQS} />
    </>
  );
}
