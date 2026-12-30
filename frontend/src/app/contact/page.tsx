import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata = buildMetadata({
  title: "Contact BridgeBee — Bengaluru Training & Placement Desk",
  description:
    "Call or WhatsApp BridgeBee on +91 6363419153 or email info@BridgeBee.com for IT training, Finance training, and recruitment enquiries in Bengaluru.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden py-12 md:py-20">
      <div
        aria-hidden="true"
        className="tech-grid-bg tech-grid-mask pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
        <div className="min-w-0 md:col-span-5">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <h1 className="font-serif text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Get in <span className="text-accent">touch</span>
          </h1>
          <p className="mt-4 text-base text-ink-muted">
            Questions about upcoming batches, syllabus details, or hiring support in Bengaluru?
            Reach out directly.
          </p>

          <dl className="mt-8 space-y-3 text-sm">
            <div className="rounded-xl border border-line bg-paper-bright p-4">
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-ink-soft">Phone</dt>
              <dd className="mt-1">
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="text-base font-semibold text-ink hover:text-accent"
                >
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-paper-bright p-4">
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-ink-soft">
                WhatsApp
              </dt>
              <dd className="mt-1">
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold text-accent hover:underline"
                >
                  Start a WhatsApp chat →
                </a>
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-paper-bright p-4">
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-ink-soft">Email</dt>
              <dd className="mt-1 break-all">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-base font-semibold text-ink hover:text-accent"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-paper-bright p-4">
              <dt className="text-xs font-medium uppercase tracking-[0.1em] text-ink-soft">
                Location &amp; Hours
              </dt>
              <dd className="mt-1 font-medium text-ink">{SITE.locality}</dd>
              <dd className="mt-0.5 text-xs text-ink-soft">{SITE.hoursDisplay}</dd>
            </div>
          </dl>

          <p className="mt-5 text-xs text-ink-soft">
            Employer hiring? Use the{" "}
            <Link href="/recruitment-placement#hiring-form" className="font-medium text-accent underline">
              hiring request form
            </Link>
            . Applying for a role? Visit{" "}
            <Link href="/careers" className="font-medium text-accent underline">
              Careers
            </Link>
            .
          </p>
        </div>

        <div className="min-w-0 md:col-span-7 md:pt-6">
          <EnquiryForm
            mode="full"
            formType="contact"
            sourcePage="/contact"
            heading="Send an enquiry"
            submitLabel="Send enquiry"
          />
        </div>
      </div>
    </section>
  );
}
