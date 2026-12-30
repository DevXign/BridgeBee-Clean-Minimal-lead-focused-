"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/it-training", label: "IT Training" },
  { href: "/finance-training", label: "Finance & Business" },
  { href: "/recruitment-placement", label: "Recruitment & Placement" },
  { href: "/courses", label: "All Courses" },
  { href: "/careers", label: "Careers / Jobs" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="rounded-lg border border-line-strong bg-paper-bright px-3.5 py-2 text-xs font-semibold text-ink"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[68px] z-30 bg-ink/25 backdrop-blur-[1px]"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-[68px] z-40 max-h-[calc(100dvh-68px)] overflow-y-auto border-b border-line bg-paper-bright px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 shadow-xl"
          >
            <ul className="divide-y divide-line">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-[15px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="flex items-center justify-center rounded-lg border border-line-strong px-4 py-3 text-sm font-semibold text-ink"
              >
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white"
              >
                WhatsApp Us
              </a>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
