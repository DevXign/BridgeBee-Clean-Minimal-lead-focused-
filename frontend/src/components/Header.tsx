import Link from "next/link";
import { SITE } from "@/lib/site";
import { MobileNav } from "./MobileNav";

const NAV_LINKS = [
  { href: "/it-training", label: "IT Training" },
  { href: "/finance-training", label: "Finance" },
  { href: "/recruitment-placement", label: "Placement" },
  { href: "/courses", label: "Courses" },
  { href: "/careers", label: "Careers" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper-bright/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-2.5 text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-paper shadow-[0_2px_8px_-2px_rgba(15,110,74,0.45)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M4 17V12a8 8 0 0 1 16 0v5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path d="M12 4v13" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.6" />
              <path d="M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-serif text-lg font-bold tracking-[-0.03em] text-ink">
            BridgeBee
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium text-ink-muted transition-colors hover:bg-paper-muted hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="hidden whitespace-nowrap text-[13px] font-medium text-ink-muted transition-colors hover:text-ink xl:inline-flex"
          >
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-lg bg-accent px-4 py-2 text-[13px] font-medium text-paper shadow-[0_2px_10px_-3px_rgba(15,110,74,0.5)] transition-colors hover:bg-accent-hover"
          >
            Enquire
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
