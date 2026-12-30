"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { getStoredUtm, trackConversionEvent } from "@/lib/tracking";

export function HiringForm() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [hiringType, setHiringType] = useState<"it" | "non-it" | "both">("it");
  const [experienceLevel, setExperienceLevel] = useState<"fresher" | "experienced" | "both">("both");
  const [rolesNeeded, setRolesNeeded] = useState("");
  const [openingsCount, setOpeningsCount] = useState("1");
  const [location, setLocation] = useState("Bengaluru");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState("");
  const [startedAt, setStartedAt] = useState(0);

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
    setSubmitting(true);

    try {
      const res = await fetch("/api/hiring", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: companyName.trim(),
          contactName: contactName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          hiringType,
          experienceLevel,
          rolesNeeded: rolesNeeded.trim(),
          openingsCount: Number(openingsCount || 1),
          location: location.trim() || "Bengaluru",
          details: details.trim(),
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
            `Could not submit right now. Email us directly at ${SITE.email}.`,
        });
        return;
      }

      trackConversionEvent("hiring_submit", `${hiringType}:${rolesNeeded.trim()}`);
      setStatus({
        type: "ok",
        text: data.message || "Thank you. Our recruitment desk will reply shortly.",
      });
      setCompanyName("");
      setContactName("");
      setPhone("");
      setEmail("");
      setRolesNeeded("");
      setDetails("");
      setOpeningsCount("1");
      setStartedAt(Date.now());
    } catch {
      setStatus({
        type: "error",
        text: `Network error. Please email your requirement to ${SITE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-line bg-paper-bright p-5 shadow-[0_12px_35px_-18px_rgba(11,18,16,0.12)] sm:p-8"
      noValidate
    >
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="hiring-website">Website</label>
        <input
          id="hiring-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="hr-company"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Company Name
          </label>
          <input
            id="hr-company"
            required
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="hr-contact"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Your Name
          </label>
          <input
            id="hr-contact"
            required
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="hr-email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Work Email
          </label>
          <input
            id="hr-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="hr-phone"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Phone
          </label>
          <input
            id="hr-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="hr-type"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Hiring Track
          </label>
          <select
            id="hr-type"
            value={hiringType}
            onChange={(e) => setHiringType(e.target.value as "it" | "non-it" | "both")}
            className="w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            <option value="it">IT Recruitment</option>
            <option value="non-it">Non-IT Recruitment</option>
            <option value="both">Both IT &amp; Non-IT</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="hr-level"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Experience
          </label>
          <select
            id="hr-level"
            value={experienceLevel}
            onChange={(e) =>
              setExperienceLevel(e.target.value as "fresher" | "experienced" | "both")
            }
            className="w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            <option value="fresher">Freshers</option>
            <option value="experienced">Experienced</option>
            <option value="both">Both</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="hr-openings"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Openings
          </label>
          <input
            id="hr-openings"
            type="number"
            min={1}
            max={1000}
            value={openingsCount}
            onChange={(e) => setOpeningsCount(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="hr-roles"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Role(s) Needed
          </label>
          <input
            id="hr-roles"
            required
            type="text"
            placeholder="e.g. Java Developer, AP Associate"
            value={rolesNeeded}
            onChange={(e) => setRolesNeeded(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="hr-location"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Work Location
          </label>
          <input
            id="hr-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="hr-details"
          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
        >
          Key Skills / Notes
        </label>
        <textarea
          id="hr-details"
          rows={4}
          placeholder="Brief outline of must-have skills, shift/mode, and timeline."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="bg-accent px-7 py-3 text-xs font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit hiring request"}
      </button>

      {status.type === "ok" && (
        <p role="status" className="border-l-2 border-accent bg-accent-tint px-4 py-3 text-sm text-ink">
          {status.text}
        </p>
      )}
      {status.type === "error" && (
        <p role="alert" className="border-l-2 border-danger px-4 py-2 text-sm text-danger">
          {status.text}
        </p>
      )}
    </form>
  );
}
