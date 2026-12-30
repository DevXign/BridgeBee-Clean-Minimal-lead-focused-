"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { getStoredUtm, trackConversionEvent } from "@/lib/tracking";

const MAX_BYTES = 5 * 1024 * 1024;

export function JobApplicationForm({
  jobSlug = "general",
  jobTitle = "General Application — Bengaluru",
}: {
  jobSlug?: string;
  jobTitle?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentLocation, setCurrentLocation] = useState("Bengaluru");
  const [experienceYears, setExperienceYears] = useState("Fresher");
  const [noticePeriod, setNoticePeriod] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [website, setWebsite] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "ok" | "error"; text: string }>({
    type: "idle",
    text: "",
  });

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const handleFileChange = (file: File | null) => {
    setStatus({ type: "idle", text: "" });
    if (!file) {
      setResume(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!lower.endsWith(".pdf") && !lower.endsWith(".docx")) {
      setStatus({ type: "error", text: "Please upload a PDF or DOCX resume." });
      if (fileRef.current) fileRef.current.value = "";
      setResume(null);
      return;
    }
    if (file.size > MAX_BYTES) {
      setStatus({ type: "error", text: "Resume file must be 5 MB or smaller." });
      if (fileRef.current) fileRef.current.value = "";
      setResume(null);
      return;
    }
    setResume(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: "idle", text: "" });

    if (!resume) {
      setStatus({ type: "error", text: "Please attach your resume (PDF or DOCX)." });
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("jobSlug", jobSlug);
      formData.append("jobTitle", jobTitle);
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("currentLocation", currentLocation.trim() || "Bengaluru");
      formData.append("experienceYears", experienceYears);
      formData.append("noticePeriod", noticePeriod.trim());
      formData.append("coverNote", coverNote.trim());
      formData.append("utm", JSON.stringify(getStoredUtm()));
      formData.append("website", website);
      formData.append("startedAt", String(startedAt));
      formData.append("resume", resume);

      const res = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            `Could not submit your application. Please email your resume to ${SITE.email}.`,
        });
        return;
      }

      trackConversionEvent("job_apply", jobTitle);
      setStatus({
        type: "ok",
        text: data.message || "Application received. Our team will review your profile.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setNoticePeriod("");
      setCoverNote("");
      setResume(null);
      if (fileRef.current) fileRef.current.value = "";
      setStartedAt(Date.now());
    } catch {
      setStatus({
        type: "error",
        text: `Network error. You can email your resume directly to ${SITE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-line bg-paper-bright p-6 shadow-[0_12px_35px_-18px_rgba(11,18,16,0.12)] md:p-8"
      noValidate
    >
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="apply-website">Website</label>
        <input
          id="apply-website"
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
            htmlFor="app-name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Full Name
          </label>
          <input
            id="app-name"
            required
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="app-phone"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Phone / WhatsApp
          </label>
          <input
            id="app-phone"
            required
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="app-email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Email
          </label>
          <input
            id="app-email"
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="app-location"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Current City
          </label>
          <input
            id="app-location"
            type="text"
            value={currentLocation}
            onChange={(e) => setCurrentLocation(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="app-exp"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Experience
          </label>
          <select
            id="app-exp"
            value={experienceYears}
            onChange={(e) => setExperienceYears(e.target.value)}
            className="w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            <option value="Fresher">Fresher (0 years)</option>
            <option value="0-1 years">0–1 years</option>
            <option value="1-3 years">1–3 years</option>
            <option value="3-5 years">3–5 years</option>
            <option value="5+ years">5+ years</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="app-notice"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
          >
            Notice Period <span className="font-normal normal-case text-ink-soft">(optional)</span>
          </label>
          <input
            id="app-notice"
            type="text"
            placeholder="e.g. Immediate / 30 days"
            value={noticePeriod}
            onChange={(e) => setNoticePeriod(e.target.value)}
            className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="app-resume"
          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
        >
          Resume (PDF or DOCX, max 5 MB)
        </label>
        <input
          ref={fileRef}
          id="app-resume"
          required
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          className="w-full max-w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-xs text-ink file:mb-1 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-accent-hover sm:text-sm"
        />
        <p className="mt-1.5 text-xs text-ink-soft">
          Stored privately and accessible only to our recruitment team.
        </p>
      </div>

      <div>
        <label
          htmlFor="app-note"
          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
        >
          Short Note <span className="font-normal normal-case text-ink-soft">(optional)</span>
        </label>
        <textarea
          id="app-note"
          rows={3}
          placeholder="Highlight relevant projects, tools, or roles you are targeting."
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
          className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="bg-accent px-7 py-3 text-xs font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {submitting ? "Uploading & submitting..." : "Submit application"}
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
