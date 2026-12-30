import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJobBySlug, getJobs } from "@/lib/api";
import { buildMetadata, jobPostingSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JobApplicationForm } from "@/components/JobApplicationForm";
import { JsonLd } from "@/components/JsonLd";
import { CheckDotIcon } from "@/components/Icons";

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) {
    return buildMetadata({
      title: "Role not found",
      description: "The requested job opening was not found.",
      path: `/careers/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${job.title} — ${job.location} | Careers`,
    description: job.summary,
    path: `/careers/${job.slug}`,
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  return (
    <>
      <JsonLd data={jobPostingSchema(job)} />

      <section className="relative overflow-hidden border-b border-line bg-paper-bright py-12 md:py-16">
        <div
          aria-hidden="true"
          className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers" },
              { name: job.title, path: `/careers/${job.slug}` },
            ]}
          />
          <span className="inline-flex rounded-full border border-accent/20 bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
            {job.department} · {job.workMode}
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-4xl">
            {job.title}
          </h1>
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-paper p-3.5">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Location</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{job.location}</dd>
            </div>
            <div className="rounded-xl border border-line bg-paper p-3.5">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Experience</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{job.experienceRange}</dd>
            </div>
            <div className="rounded-xl border border-line bg-paper p-3.5">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Type</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">
                {job.employmentType.replace("_", " ")}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-5 md:px-8">
          <p className="text-base leading-relaxed text-ink-muted">{job.description}</p>

          {job.responsibilities.length > 0 && (
            <div className="rounded-2xl border border-line bg-paper-bright p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-ink">Responsibilities</h2>
              <ul className="mt-4 space-y-2.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckDotIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {job.requirements.length > 0 && (
            <div className="rounded-2xl border border-line bg-paper-bright p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-ink">Requirements</h2>
              <ul className="mt-4 space-y-2.5">
                {job.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckDotIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div id="apply" className="pt-2">
            <h2 className="mb-1.5 font-serif text-2xl font-semibold">Apply for this role</h2>
            <p className="mb-5 text-sm text-ink-muted">
              PDF or DOCX resume (max 5 MB). Submitting does not guarantee an interview or offer.
            </p>
            <JobApplicationForm jobSlug={job.slug} jobTitle={job.title} />
          </div>
        </div>
      </section>
    </>
  );
}
