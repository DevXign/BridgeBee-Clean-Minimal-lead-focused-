import Link from "next/link";
import { getCourses } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { ArrowRightIcon, TrackIcon } from "@/components/Icons";

export const metadata = buildMetadata({
  title: "Finance & Business Training in Bengaluru — BA, AP/AR, SAP FICO",
  description:
    "Practical Finance & Business training in Bangalore: Business Analyst, Financial Analyst, Accounts Payable & Receivable, SAP FICO, and Banking & Finance Operations.",
  path: "/finance-training",
});

const FINANCE_FAQS = [
  {
    question: "Which Finance & Business tracks do you offer?",
    answer:
      "Business Analyst, Financial Analyst, Accounts Payable & Receivable (P2P/O2C), SAP FICO, and Banking & Finance Operations.",
  },
  {
    question: "Can B.Com, BBA, and MBA freshers join?",
    answer:
      "Yes — we start from core fundamentals before moving into spreadsheets, reconciliations, and ERP concepts.",
  },
  {
    question: "Do you guarantee placement?",
    answer:
      "No. We provide resume prep, mock interviews, and honest placement assistance.",
  },
];

export default async function FinanceTrainingPage() {
  const courses = await getCourses("finance");

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-paper-bright py-12 md:py-16">
        <div
          aria-hidden="true"
          className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-7">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Finance & Business", path: "/finance-training" },
              ]}
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
              5 Practical Tracks
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.06] tracking-[-0.035em] md:text-5xl">
              Finance &amp; Business in <span className="text-accent">Bengaluru</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-ink-muted">
              Corporate analysis, AP/AR operations, SAP FICO, and banking operations cohorts.
            </p>
          </div>
          <div className="md:col-span-5">
            <EnquiryForm
              mode="compact"
              formType="course"
              defaultInterest="Business Analyst"
              sourcePage="/finance-training"
              heading="Ask about Finance batches"
              sublabel="Syllabus and upcoming schedules."
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper-bright shadow-[0_1px_3px_rgba(11,18,16,0.04)]">
            {courses.map((course) => (
              <li key={course.slug}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="group flex flex-wrap items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-paper-muted/60 sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-accent group-hover:border-accent/30 group-hover:bg-accent-tint">
                      <TrackIcon slug={course.slug} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold tracking-[-0.015em] text-ink group-hover:text-accent">
                        {course.title}
                      </h2>
                      <p className="text-xs text-ink-soft">
                        {course.tools.slice(0, 4).join(" · ")}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    Syllabus
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection items={FINANCE_FAQS} />
    </>
  );
}
