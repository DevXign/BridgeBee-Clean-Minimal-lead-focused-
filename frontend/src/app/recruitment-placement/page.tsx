import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PLACEMENT_SERVICES, SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HiringForm } from "@/components/HiringForm";
import { FaqSection } from "@/components/FaqSection";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = buildMetadata({
  title: "Recruitment & Placement Services in Bengaluru — IT & Non-IT",
  description:
    "Permanent staffing, IT recruitment, non-IT hiring, and fresher or experienced talent sourcing in Bengaluru. Share your hiring requirement with BridgeBee.",
  path: "/recruitment-placement",
});

const HIRING_FAQS = [
  {
    question: "Do you handle both IT and non-IT recruitment?",
    answer:
      "Yes. We source for software, QA, cloud, data, and Salesforce positions as well as finance operations, AP/AR, banking ops, and corporate business roles.",
  },
  {
    question: "Can we hire both freshers and experienced professionals?",
    answer:
      "Yes. Our permanent staffing desk supports graduate/fresher hiring as well as lateral roles across Bengaluru.",
  },
  {
    question: "How do job seekers apply for open positions?",
    answer:
      "Visit our Careers / Jobs page to browse open listings and upload your PDF or DOCX resume privately.",
  },
];

export default function RecruitmentPlacementPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-paper-bright py-12 md:py-16">
        <div
          aria-hidden="true"
          className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Recruitment & Placement", path: "/recruitment-placement" },
            ]}
          />
          <span className="inline-flex rounded-full border border-accent/20 bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
            Permanent Staffing · Bengaluru
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            IT &amp; non-IT recruitment built on <span className="text-accent">clear screening</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            Hiring freshers and experienced professionals across Bengaluru with direct communication.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#hiring-form"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Share a hiring requirement
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center rounded-lg border border-line-strong bg-paper-bright px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Job seeker? View open roles
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLACEMENT_SERVICES.map((svc) => (
              <div
                key={svc.index}
                className="min-w-0 rounded-2xl border border-line bg-paper-bright p-5 shadow-[0_1px_3px_rgba(11,18,16,0.04)]"
              >
                <span className="text-xs font-semibold text-accent">{svc.index}</span>
                <h2 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-ink">
                  {svc.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {svc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hiring-form" className="border-t border-line bg-paper-muted/70 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="min-w-0 md:col-span-4">
            <span className="inline-flex rounded-full border border-line bg-paper-bright px-3 py-1 text-xs font-medium text-accent">
              For Employers
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-[-0.03em]">
              Share your requirement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Send your role details, experience band, and location. We reply with a clear next step.
            </p>
            <div className="mt-6 space-y-2 rounded-xl border border-line bg-paper-bright p-4 text-sm">
              <p className="text-ink-muted">
                Phone:{" "}
                <a href={`tel:${SITE.phoneRaw}`} className="font-medium text-ink hover:text-accent">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="break-all text-ink-muted">
                Email:{" "}
                <a href={`mailto:${SITE.email}`} className="font-medium text-ink hover:text-accent">
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>
          <div className="min-w-0 md:col-span-8">
            <HiringForm />
          </div>
        </div>
      </section>

      <FaqSection items={HIRING_FAQS} />
    </>
  );
}
