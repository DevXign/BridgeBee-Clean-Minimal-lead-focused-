"use client";

import { useEffect, useState, type FormEvent } from "react";
import { INTEREST_OPTIONS, SITE } from "@/lib/site";
import { getStoredUtm, trackConversionEvent } from "@/lib/tracking";
import { ArrowRightIcon } from "./Icons";

interface EnquiryFormProps {
  mode?: "compact" | "full";
  formType?: "hero-quick" | "contact" | "course" | "landing-page";
  defaultInterest?: string;
  sourcePage?: string;
  heading?: string;
  sublabel?: string;
  submitLabel?: string;
}

export function EnquiryForm({
  mode = "compact",
  formType = "hero-quick",
  defaultInterest = "",
  sourcePage = "",
  heading = "Request a callback",
  sublabel = "Three fields. Quick reply from our Bengaluru team.",
  submitLabel = "Request callback",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(defaultInterest || "");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [startedAt, setStartedAt] = useState<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "ok" | "error"; text: string }>({
    type: "idle",
    text: "",
  });

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: "idle", text: "" });

    if (name.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your name." });
      return;
    }
    if (!/^[+\d][\d\s\-()]{7,20}$/.test(phone.trim())) {
      setStatus({ type: "error", text: "Please enter a valid phone or WhatsApp number." });
      return;
    }
    if (!interest.trim()) {
      setStatus({ type: "error", text: "Please select an area of interest." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          interest: interest.trim(),
          message: message.trim(),
          formType,
          sourcePage: sourcePage || window.location.pathname,
          utm: getStoredUtm(),
          website,
          startedAt,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            `Could not send right now. Call or WhatsApp ${SITE.phoneDisplay}.`,
        });
        return;
      }

      trackConversionEvent("lead_submit", interest.trim());
      setStatus({
        type: "ok",
        text: data.message || "Thank you. Our Bengaluru desk will reach out soon.",
      });
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setStartedAt(Date.now());
    } catch {
      setStatus({
        type: "error",
        text: `Network error. Reach us at ${SITE.phoneDisplay}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldCls =
    "w-full rounded-lg border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 transition-all focus:border-accent focus:bg-paper-bright focus:outline-none focus:ring-2 focus:ring-accent/15";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        mode === "compact"
          ? "rounded-2xl border border-line bg-paper-bright p-6 shadow-[0_24px_60px_-24px_rgba(11,18,16,0.16)] md:p-7"
          : "rounded-2xl border border-line bg-paper-bright p-6 shadow-[0_4px_20px_-8px_rgba(11,18,16,0.08)] md:p-8"
      }
      aria-label={heading}
    >
      {mode === "compact" && (
        <div className="mb-5">
          <h2 className="font-serif text-xl font-semibold tracking-[-0.02em] text-ink">
            {heading}
          </h2>
          <p className="mt-1 text-xs text-ink-soft">{sublabel}</p>
        </div>
      )}

      {/* Honeypot field */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`website-${formType}`}>Website</label>
        <input
          id={`website-${formType}`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor={`enq-name-${formType}`}
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Name
          </label>
          <input
            id={`enq-name-${formType}`}
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldCls}
          />
        </div>

        <div>
          <label
            htmlFor={`enq-phone-${formType}`}
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Phone / WhatsApp
          </label>
          <input
            id={`enq-phone-${formType}`}
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={fieldCls}
          />
        </div>

        {mode === "full" && (
          <div>
            <label
              htmlFor={`enq-email-${formType}`}
              className="mb-1.5 block text-xs font-medium text-ink"
            >
              Email <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <input
              id={`enq-email-${formType}`}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={fieldCls}
            />
          </div>
        )}

        <div>
          <label
            htmlFor={`enq-interest-${formType}`}
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Interest
          </label>
          <select
            id={`enq-interest-${formType}`}
            required
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className={fieldCls}
          >
            <option value="">Select course or service</option>
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {mode === "full" && (
          <div>
            <label
              htmlFor={`enq-message-${formType}`}
              className="mb-1.5 block text-xs font-medium text-ink"
            >
              Message <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <textarea
              id={`enq-message-${formType}`}
              rows={3}
              placeholder="Preferred timing or question."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={fieldCls}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white shadow-[0_6px_18px_-6px_rgba(15,110,74,0.55)] transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          <span>{submitting ? "Sending..." : submitLabel}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </button>

        {status.type === "ok" && (
          <p
            role="status"
            className="rounded-lg border border-accent/25 bg-accent-tint px-3.5 py-2.5 text-xs font-medium text-ink"
          >
            {status.text}
          </p>
        )}
        {status.type === "error" && (
          <p
            role="alert"
            className="rounded-lg border border-danger/25 bg-red-50 px-3.5 py-2 text-xs font-medium text-danger"
          >
            {status.text}
          </p>
        )}

        <p className="text-center text-[11px] text-ink-soft">
          Direct desk · No spam · No job-guarantee claims
        </p>
      </div>
    </form>
  );
}
