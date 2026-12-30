"use client";

import Link from "next/link";
import { SITE } from "@/lib/site";
import { ArrowRightIcon } from "./Icons";

export function Footer() {
  const reopenConsent = () => {
    window.dispatchEvent(new CustomEvent("bb:open-consent"));
  };

  return (
    <footer className="dark-tech-glow bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-accent-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-glow" />
              Bengaluru · Training &amp; Placement
            </span>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-white md:text-4xl">
              Ready to talk about your next career move or hiring need?
            </h2>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#13855a] sm:py-2.5"
              >
                Get in touch
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:py-2.5"
              >
                WhatsApp {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6 md:pt-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                Training
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link href="/it-training" className="hover:text-white">
                    IT Training
                  </Link>
                </li>
                <li>
                  <Link href="/finance-training" className="hover:text-white">
                    Finance &amp; Business
                  </Link>
                </li>
                <li>
                  <Link href="/courses" className="hover:text-white">
                    All Courses
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/recruitment-placement" className="hover:text-white">
                    Placement
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href={`tel:${SITE.phoneRaw}`} className="hover:text-white">
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                </li>
                <li className="text-xs text-white/50">{SITE.hoursDisplay}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} {SITE.name}. Bengaluru, Karnataka.</span>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <button type="button" onClick={reopenConsent} className="hover:text-white">
              Cookies
            </button>
          </div>
          <div className="flex items-center gap-5">
            <span>No job-guarantee claims</span>
            <Link href="/admin" className="hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
