import Link from "next/link";
import { getCourses } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { ArrowRightIcon, TrackIcon } from "@/components/Icons";

export const metadata = buildMetadata({
  title: "IT Training in Bengaluru — Java, Python, Cloud, QA & AI/ML",
  description:
    "Job-focused IT training in Bangalore covering Java Full Stack, Python, Salesforce, Web Development, Software Testing, AI & ML, Data Engineering, and AWS & Cloud.",
  path: "/it-training",
});

const IT_FAQS = [
  {
    question: "Which IT courses are offered?",
    answer:
      "Java Full Stack, Python, Salesforce, Web Development, Software Testing, AI & ML, Data Engineering, and AWS & Cloud.",
  },
  {
    question: "Are projects and mock interviews included?",
    answer:
      "Yes — guided projects, resume preparation, mentorship, and mock technical rounds.",
  },
  {
    question: "Do you guarantee placement?",
    answer:
      "No. Hiring depends on employer criteria. We provide honest placement assistance for relevant openings.",
  },
];

export default async function ItTrainingPage() {
  const courses = await getCourses("it");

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
                { name: "IT Training", path: "/it-training" },
              ]}
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
              8 Practical Tracks
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.06] tracking-[-0.035em] md:text-5xl">
              IT Training in <span className="text-accent">Bengaluru</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-ink-muted">
              Software engineering, cloud, testing, data, and AI/ML cohorts — classroom and live
              online.
            </p>
          </div>
          <div className="md:col-span-5">
            <EnquiryForm
              mode="compact"
              formType="course"
              defaultInterest="Java Full Stack"
              sourcePage="/it-training"
              heading="Ask about IT batches"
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

      <FaqSection items={IT_FAQS} />
    </>
  );
}
