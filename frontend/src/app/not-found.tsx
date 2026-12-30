import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-28 md:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">404</p>
      <h1 className="mt-4 text-5xl font-normal leading-tight md:text-6xl">
        Page not found.
      </h1>
      <p className="mt-5 max-w-lg text-base text-ink-muted">
        The page you requested may have moved or no longer exists. Return to the homepage or
        explore our training programmes and open roles.
      </p>
      <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
        <Link href="/" className="bg-accent px-5 py-2.5 text-paper hover:bg-accent-hover">
          Go home
        </Link>
        <Link href="/courses" className="self-center underline underline-offset-4 hover:text-accent">
          View courses
        </Link>
        <Link href="/contact" className="self-center underline underline-offset-4 hover:text-accent">
          Contact us
        </Link>
      </div>
    </section>
  );
}
