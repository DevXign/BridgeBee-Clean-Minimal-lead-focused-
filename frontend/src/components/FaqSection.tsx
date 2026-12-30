import type { FaqItem } from "@/types";
import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";

export function FaqSection({
  title = "Frequently asked questions",
  items,
}: {
  title?: string;
  items: FaqItem[];
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-16 md:py-24" aria-labelledby="faq-heading">
      <JsonLd data={faqSchema(items)} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <span className="inline-flex rounded-full border border-line bg-paper-bright px-3 py-1 text-xs font-medium text-accent">
            FAQ
          </span>
          <h2 id="faq-heading" className="mt-4 font-serif text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="space-y-3 md:col-span-8">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-line bg-paper-bright px-5 py-4 transition-colors open:border-accent/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-semibold text-ink transition-colors group-hover:text-accent">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="faq-plus flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-paper-muted text-lg font-normal text-accent transition-transform duration-150"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-ink-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
