import Link from "next/link";
import { getJobs } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JobApplicationForm } from "@/components/JobApplicationForm";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = buildMetadata({
  title: "Careers & Open Jobs in Bengaluru | BridgeBee",
  description:
    "Browse IT and finance job openings in Bengaluru through BridgeBee and submit your PDF or DOCX resume privately.",
  path: "/careers",
});

export default async function CareersPage() {
  const jobs = await getJobs();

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
              { name: "Careers / Jobs", path: "/careers" },
            ]}
          />
          <h1 className="max-w-3xl font-serif text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Open roles &amp; <span className="text-accent">talent pool</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-ink-muted">
            Apply directly or upload your PDF/DOCX resume privately for upcoming Bengaluru roles.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="mb-6 font-serif text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
            Active listings
          </h2>
          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-line bg-paper-bright p-8 text-sm text-ink-muted">
              No specific listings posted right now. Share your resume below to join our upcoming
              Bengaluru talent pool.
            </div>
          ) : (
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper-bright shadow-[0_1px_3px_rgba(11,18,16,0.04)]">
              {jobs.map((job) => (
                <li key={job.slug}>
                  <Link
                    href={`/careers/${job.slug}`}
                    className="group grid gap-3 px-5 py-5 transition-colors hover:bg-paper-muted/60 sm:px-6 md:grid-cols-12 md:items-center"
                  >
                    <div className="min-w-0 md:col-span-5">
                      <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink group-hover:text-accent">
                        {job.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] font-medium text-ink-muted">
                        <span className="rounded-md bg-paper-muted px-2 py-0.5">{job.workMode}</span>
                        <span className="rounded-md bg-paper-muted px-2 py-0.5">
                          {job.experienceRange}
                        </span>
                        <span className="rounded-md bg-paper-muted px-2 py-0.5">
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <p className="min-w-0 text-sm text-ink-muted md:col-span-5">{job.summary}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent md:col-span-2 md:justify-end">
                      Apply
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section
        id="general-application"
        className="border-t border-line bg-paper-muted/70 py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="min-w-0 md:col-span-4">
            <span className="inline-flex rounded-full border border-line bg-paper-bright px-3 py-1 text-xs font-medium text-accent">
              General Application
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-[-0.03em]">
              Share your resume
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Upload a PDF or DOCX resume (max 5 MB). Files are stored privately and reviewed only
              by our recruitment desk.
            </p>
          </div>
          <div className="min-w-0 md:col-span-8">
            <JobApplicationForm jobSlug="general" jobTitle="General Talent Pool — Bengaluru" />
          </div>
        </div>
      </section>
    </>
  );
}
