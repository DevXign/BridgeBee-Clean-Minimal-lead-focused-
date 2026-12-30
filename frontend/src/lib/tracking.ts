import type { UtmData } from "@/types";

export const CONSENT_STORAGE_KEY = "bb_analytics_consent_v1";
export const UTM_STORAGE_KEY = "bb_utm_attribution_v1";

export type ConsentValue = "accepted" | "declined" | null;

export function getConsent(): ConsentValue {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return null;
}

export function setConsent(value: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent("bb:consent-changed", { detail: value }));
  } catch {
    // Ignore
  }
}

export function captureUtmFromUrl(): UtmData {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const hasNewUtm =
      params.has("utm_source") ||
      params.has("utm_medium") ||
      params.has("utm_campaign") ||
      params.has("utm_term") ||
      params.has("utm_content");

    const existingRaw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    const existing: UtmData = existingRaw ? JSON.parse(existingRaw) : {};

    if (!existingRaw || hasNewUtm) {
      const updated: UtmData = {
        utm_source: params.get("utm_source") || existing.utm_source || "",
        utm_medium: params.get("utm_medium") || existing.utm_medium || "",
        utm_campaign: params.get("utm_campaign") || existing.utm_campaign || "",
        utm_term: params.get("utm_term") || existing.utm_term || "",
        utm_content: params.get("utm_content") || existing.utm_content || "",
        landing_page: existing.landing_page || window.location.pathname + window.location.search,
        referrer: existing.referrer || document.referrer || "",
      };
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    }
    return existing;
  } catch {
    return {};
  }
}

export function getStoredUtm(): UtmData {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmData) : {};
  } catch {
    return {};
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackConversionEvent(eventName: "lead_submit" | "hiring_submit" | "job_apply", label?: string) {
  if (typeof window === "undefined") return;
  if (getConsent() !== "accepted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      event_category: "conversion",
      event_label: label || "",
    });
  }
  if (typeof window.fbq === "function") {
    const fbEvent = eventName === "job_apply" ? "SubmitApplication" : "Lead";
    window.fbq("track", fbEvent, { content_name: label || eventName });
  }
}
