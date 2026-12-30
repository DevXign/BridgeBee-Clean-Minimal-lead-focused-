import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Terms of Use | BridgeBee",
  description:
    "Terms governing use of the BridgeBee website, training enquiries, resume submissions, and placement assistance services in Bengaluru.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms of Use", path: "/terms" },
          ]}
        />
        <h1 className="text-4xl font-normal md:text-5xl">Terms of Use</h1>
        <p className="mt-3 text-xs uppercase tracking-[0.12em] text-ink-soft">
          Last updated: December 2026
        </p>

        <div className="editorial-prose mt-10">
          <h3>Scope of services</h3>
          <p>
            BridgeBee provides IT training, Finance &amp; Business training, career preparation,
            and recruitment &amp; placement assistance services in Bengaluru.
          </p>

          <h3>No job guarantee</h3>
          <p>
            Training, mentorship, resume preparation, mock interviews, and application submissions
            do not constitute a promise or guarantee of employment, interview selection, salary, or
            third-party certification. Final hiring decisions always rest with the respective
            employer.
          </p>

          <h3>Accurate submissions</h3>
          <p>
            By submitting an enquiry, hiring request, or resume, you confirm that the information
            and files provided are accurate and belong to you (or that you are authorised to submit
            them on behalf of your organisation). Malicious or fraudulent submissions are prohibited.
          </p>

          <h3>Third-party trademarks</h3>
          <p>
            Product and platform names mentioned in course syllabi (such as Java, Salesforce, AWS,
            or SAP FICO) belong to their respective owners and are used purely to describe
            curriculum topics. BridgeBee is an independent training and placement provider.
          </p>

          <h3>Contact</h3>
          <p>
            For questions regarding these terms, reach out to{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 hover:text-accent">
              {SITE.email}
            </a>{" "}
            or {SITE.phoneDisplay}.
          </p>
        </div>
      </div>
    </article>
  );
}
