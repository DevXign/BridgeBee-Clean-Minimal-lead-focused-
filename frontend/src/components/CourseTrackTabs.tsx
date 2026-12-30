"use client";

import { useState } from "react";
import Link from "next/link";
import type { Course } from "@/types";
import { ArrowRightIcon, TrackIcon } from "./Icons";

export function CourseTrackTabs({
  itCourses,
  financeCourses,
}: {
  itCourses: Course[];
  financeCourses: Course[];
}) {
  const [active, setActive] = useState<"it" | "finance">("it");
  const list = active === "it" ? itCourses : financeCourses;

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Training tracks"
          className="grid w-full grid-cols-2 rounded-xl border border-line bg-paper-muted p-1 sm:inline-flex sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={active === "it"}
            onClick={() => setActive("it")}
            className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2.5 text-xs font-medium transition-all sm:px-4 sm:py-2 sm:text-sm ${
              active === "it"
                ? "bg-paper-bright text-ink shadow-[0_1px_3px_rgba(11,18,16,0.08)]"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span>IT Training</span>
            <span className="rounded-md bg-accent-tint px-1.5 py-0.5 text-[11px] font-semibold text-accent">
              {itCourses.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === "finance"}
            onClick={() => setActive("finance")}
            className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2.5 text-xs font-medium transition-all sm:px-4 sm:py-2 sm:text-sm ${
              active === "finance"
                ? "bg-paper-bright text-ink shadow-[0_1px_3px_rgba(11,18,16,0.08)]"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span className="sm:hidden">Finance</span>
            <span className="hidden sm:inline">Finance &amp; Business</span>
            <span className="rounded-md bg-accent-tint px-1.5 py-0.5 text-[11px] font-semibold text-accent">
              {financeCourses.length}
            </span>
          </button>
        </div>

        <Link
          href={active === "it" ? "/it-training" : "/finance-training"}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
        >
          Explore {active === "it" ? "IT" : "Finance"} track
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper-bright shadow-[0_1px_3px_rgba(11,18,16,0.04)]">
        {list.map((course) => (
          <li key={course.slug}>
            <Link
              href={`/courses/${course.slug}`}
              className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper-muted/70 sm:px-6 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent-tint">
                  <TrackIcon slug={course.slug} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold tracking-[-0.015em] text-ink group-hover:text-accent sm:text-lg">
                    {course.title}
                  </h3>
                  <p className="truncate text-xs text-ink-soft sm:text-[13px]">
                    {course.tools.slice(0, 3).join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span className="hidden rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-medium text-ink-muted md:inline-block">
                  {course.level}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft transition-all group-hover:bg-accent group-hover:text-paper">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
