"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureUtmFromUrl } from "@/lib/tracking";

export function UtmTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtmFromUrl();
  }, [pathname]);

  return null;
}
