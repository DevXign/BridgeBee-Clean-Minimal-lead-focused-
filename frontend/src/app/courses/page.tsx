import { getCourses } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CourseTrackTabs } from "@/components/CourseTrackTabs";

export const metadata = buildMetadata({
  title: "All Courses in Bengaluru — IT & Finance Training | BridgeBee",
  description:
    "Browse all 13 BridgeBee training programmes in Bengaluru: 8 IT courses and 5 Finance & Business courses.",
  path: "/courses",
});

export default async function CoursesPage() {
  const courses = await getCourses();
  const itCourses = courses.filter((c) => c.category === "it");
  const financeCourses = courses.filter((c) => c.category === "finance");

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
              { name: "Courses", path: "/courses" },
            ]}
          />
          <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.035em] md:text-5xl">
            All <span className="text-accent">13</span> programmes
          </h1>
          <p className="mt-3 max-w-lg text-base text-ink-muted">
            Switch between IT and Finance &amp; Business to open any course syllabus.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <CourseTrackTabs itCourses={itCourses} financeCourses={financeCourses} />
        </div>
      </section>
    </>
  );
}
