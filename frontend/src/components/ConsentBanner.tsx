"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getConsent, setConsent, type ConsentValue } from "@/lib/tracking";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

function loadGa4(id: string) {
  if (!id || document.getElementById("bb-ga4-script")) return;
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id, { anonymize_ip: true });

  const script = document.createElement("script");
  script.id = "bb-ga4-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

interface MetaPixelFn {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
}

function loadMetaPixel(id: string) {
  if (!id || document.getElementById("bb-pixel-script")) return;
  const fbq: MetaPixelFn = Object.assign(
    (...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    },
    { queue: [] as unknown[][], loaded: true, version: "2.0" }
  );
  window.fbq = fbq;

  const script = document.createElement("script");
  script.id = "bb-pixel-script";
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", id);
  fbq("track", "PageView");
}

export function ConsentBanner() {
  const [consent, setLocalConsent] = useState<ConsentValue>("declined");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = getConsent();
    setLocalConsent(saved);
    setReady(true);

    if (saved === "accepted") {
      if (GA4_ID) loadGa4(GA4_ID);
      if (META_PIXEL_ID) loadMetaPixel(META_PIXEL_ID);
    }

    const onOpen = () => setLocalConsent(null);
    window.addEventListener("bb:open-consent", onOpen);
    return () => window.removeEventListener("bb:open-consent", onOpen);
  }, []);

  if (!ready || consent !== null) return null;

  const handleAccept = () => {
    setConsent("accepted");
    setLocalConsent("accepted");
    if (GA4_ID) loadGa4(GA4_ID);
    if (META_PIXEL_ID) loadMetaPixel(META_PIXEL_ID);
  };

  const handleDecline = () => {
    setConsent("declined");
    setLocalConsent("declined");
  };

  return (
    <aside
      aria-label="Analytics consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper-bright/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_30px_-15px_rgba(11,18,16,0.18)] backdrop-blur-md sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-[13px]">
          We use optional analytics (GA4 / Meta Pixel) only with your consent. No tracking scripts
          load until you accept.{" "}
          <Link href="/privacy" className="font-medium text-ink underline underline-offset-4 hover:text-accent">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex sm:items-center">
          <button
            type="button"
            onClick={handleDecline}
            className="rounded-lg border border-line-strong bg-paper-bright px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink sm:py-2"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover sm:py-2"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
