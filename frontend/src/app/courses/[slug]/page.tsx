import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourseBySlug, getCourses } from "@/lib/api";
import { buildMetadata, courseSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { CheckDotIcon, TrackIcon } from "@/components/Icons";

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) {
    return buildMetadata({
      title: "Course not found",
      description: "Requested training programme was not found.",
      path: `/courses/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: course.seoTitle || `${course.title} Training in Bengaluru`,
    description: course.seoDescription || course.shortSummary,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const parentTrack =
    course.category === "it"
      ? { name: "IT Training", path: "/it-training" }
      : { name: "Finance & Business", path: "/finance-training" };

  return (
    <>
      <JsonLd data={courseSchema(course)} />

      <section className="relative overflow-hidden border-b border-line bg-paper-bright py-12 md:py-16">
        <div
          aria-hidden="true"
          className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="min-w-0 md:col-span-7">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                parentTrack,
                { name: course.title, path: `/courses/${course.slug}` },
              ]}
            />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-tint text-accent">
                <TrackIcon slug={course.slug} className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                {course.category === "it" ? "IT Training" : "Finance & Business"} · Bengaluru
              </span>
            </div>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              {course.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              {course.description}
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-paper p-3.5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-soft">
                  Mode
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink">{course.mode}</dd>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3.5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-soft">
                  Level
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink">{course.level}</dd>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3.5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-soft">
                  Schedule
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink">{course.durationLabel}</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 md:col-span-5">
            <EnquiryForm
              mode="compact"
              formType="course"
              defaultInterest={course.title}
              sourcePage={`/courses/${course.slug}`}
              heading={`Enquire for ${course.title}`}
              sublabel="Get upcoming batch timings and syllabus."
            />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="min-w-0 md:col-span-4">
            <h2 className="font-serif text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
              Core syllabus
            </h2>
            <p className="mt-2 text-sm text-ink-muted">{course.audience}</p>
            <div className="mt-6 rounded-2xl border border-line bg-paper-bright p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Tools &amp; Concepts
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-8 md:col-span-8">
            <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper-bright">
              {course.modules.map((mod, idx) => (
                <li key={mod} className="flex items-start gap-4 px-5 py-4 text-sm text-ink sm:text-[15px]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent-tint text-xs font-semibold tabular-nums text-accent">
                    {idx + 1}
                  </span>
                  <span>{mod}</span>
                </li>
              ))}
            </ol>

            <div className="rounded-2xl border border-line bg-paper-bright p-6">
              <h3 className="text-lg font-semibold text-ink">Practical outcomes</h3>
              <ul className="mt-4 space-y-2.5">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckDotIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-xs text-ink-soft">
                Note: We provide training, mentorship, resume prep, mock interviews, and placement
                assistance. We do not promise a guaranteed job.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection title={`${course.title} questions`} items={course.faqs} />
    </>
  );
}
