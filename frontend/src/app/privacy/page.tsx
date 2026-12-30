import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy | BridgeBee",
  description:
    "How BridgeBee collects, stores, and protects enquiry details, uploaded resumes, and optional analytics preferences.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]}
        />
        <h1 className="text-4xl font-normal md:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-xs uppercase tracking-[0.12em] text-ink-soft">
          Last updated: December 2026
        </p>

        <div className="editorial-prose mt-10">
          <h3>Information we collect</h3>
          <p>
            When you submit an enquiry, hiring request, or job application, we collect only the
            contact details, area of interest, message, optional resume (PDF/DOCX), and basic
            campaign attribution parameters (such as UTM tags) needed to respond accurately.
          </p>

          <h3>How uploaded resumes are handled</h3>
          <p>
            Resumes uploaded through our Careers pages are validated for file type and stored in a
            private, non-public directory. They are never publicly indexed or linked and are
            accessible solely to authorised BridgeBee recruitment staff.
          </p>

          <h3>Analytics and cookies</h3>
          <p>
            Optional analytics tools (Google Analytics 4 and Meta Pixel) do not load until you
            explicitly click “Accept” on our consent notice. You can change or withdraw your
            preference at any time using “Cookie Preferences” in the footer.
          </p>

          <h3>How we use your data</h3>
          <p>
            We use your information exclusively to follow up on training enquiries, coordinate
            recruitment conversations, and review job applications. We do not sell personal data
            to third-party data brokers.
          </p>

          <h3>Requests and deletion</h3>
          <p>
            To update or request deletion of your enquiry details or resume, email{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 hover:text-accent">
              {SITE.email}
            </a>{" "}
            or call {SITE.phoneDisplay}.
          </p>
        </div>
      </div>
    </article>
  );
}
