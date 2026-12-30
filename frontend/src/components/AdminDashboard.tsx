"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";

type Tab = "enquiries" | "hiring" | "applications" | "jobs" | "blog" | "courses";

interface AdminUser {
  id: string;
  email: string;
  name: string;
}

interface Counts {
  enquiries: number;
  newEnquiries: number;
  hiring: number;
  applications: number;
  courses: number;
  jobs: number;
  posts: number;
}

interface EnquiryRow {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  interest: string;
  formType: string;
  sourcePage?: string;
  message?: string;
  status: string;
  createdAt: string;
  utm?: { utm_source?: string; utm_medium?: string; utm_campaign?: string };
}

interface HiringRow {
  _id: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  hiringType: string;
  experienceLevel: string;
  rolesNeeded: string;
  openingsCount: number;
  location: string;
  status: string;
  createdAt: string;
}

interface ApplicationRow {
  _id: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  currentLocation: string;
  experienceYears: string;
  noticePeriod?: string;
  status: string;
  createdAt: string;
  resume: { originalName: string; sizeBytes: number };
}

interface JobRow {
  _id: string;
  slug: string;
  title: string;
  category: string;
  experienceRange: string;
  location: string;
  workMode: string;
  published: boolean;
}

interface PostRow {
  _id: string;
  slug: string;
  title: string;
  category: string;
  readingMinutes: number;
  published: boolean;
}

interface CourseRow {
  _id: string;
  slug: string;
  title: string;
  category: string;
  published: boolean;
}

function fmtDate(iso?: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function AdminDashboard() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tab, setTab] = useState<Tab>("enquiries");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [counts, setCounts] = useState<Counts | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [hiring, setHiring] = useState<HiringRow[]>([]);
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [courses, setCourses] = useState<CourseRow[]>([]);
  const [dataError, setDataError] = useState("");
  const [busy, setBusy] = useState(false);

  // Simple create forms
  const [newJobTitle, setNewJobTitle] = useState("");
  const [newJobSummary, setNewJobSummary] = useState("");
  const [newJobDesc, setNewJobDesc] = useState("");
  const [newJobExp, setNewJobExp] = useState("0–2 years");
  const [newJobCat, setNewJobCat] = useState<"it" | "non-it" | "finance">("it");

  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("Career Guidance");
  const [newPostExcerpt, setNewPostExcerpt] = useState("");
  const [newPostContent, setNewPostContent] = useState("");

  const loadAll = useCallback(async () => {
    setBusy(true);
    setDataError("");
    try {
      const [ov, enq, hr, app, jb, bl, cs] = await Promise.all([
        fetch("/api/admin/overview"),
        fetch("/api/admin/enquiries"),
        fetch("/api/admin/hiring"),
        fetch("/api/admin/applications"),
        fetch("/api/admin/jobs"),
        fetch("/api/admin/blog"),
        fetch("/api/admin/courses"),
      ]);
      if (ov.status === 401) {
        setUser(null);
        return;
      }
      if (!ov.ok) {
        setDataError("Could not load admin data. Ensure backend and MongoDB are running.");
        return;
      }
      const [ovD, enqD, hrD, appD, jbD, blD, csD] = await Promise.all([
        ov.json(),
        enq.json(),
        hr.json(),
        app.json(),
        jb.json(),
        bl.json(),
        cs.json(),
      ]);
      setCounts(ovD.counts);
      setEnquiries(enqD.items || []);
      setHiring(hrD.items || []);
      setApplications(appD.items || []);
      setJobs(jbD.items || []);
      setPosts(blD.items || []);
      setCourses(csD.items || []);
    } catch {
      setDataError("Network error contacting API.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
        // Not signed in or API offline
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (user) void loadAll();
  }, [user, loadAll]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || "Sign in failed.");
        return;
      }
      setUser(data.user);
      setPassword("");
    } catch {
      setAuthError("Could not reach the API server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setUser(null);
  };

  const updateStatus = async (endpoint: string, id: string, status: string) => {
    await fetch(`/api/admin/${endpoint}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    void loadAll();
  };

  const togglePublished = async (endpoint: "jobs" | "blog" | "courses", id: string, next: boolean) => {
    await fetch(`/api/admin/${endpoint}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: next }),
    });
    void loadAll();
  };

  const deleteRecord = async (endpoint: "jobs" | "blog", id: string) => {
    await fetch(`/api/admin/${endpoint}/${id}`, { method: "DELETE" });
    void loadAll();
  };

  const createJob = async (e: FormEvent) => {
    e.preventDefault();
    setDataError("");
    const res = await fetch("/api/admin/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newJobTitle,
        category: newJobCat,
        experienceRange: newJobExp,
        summary: newJobSummary,
        description: newJobDesc,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setDataError(data.error || "Could not create job listing.");
      return;
    }
    setNewJobTitle("");
    setNewJobSummary("");
    setNewJobDesc("");
    void loadAll();
  };

  const createPost = async (e: FormEvent) => {
    e.preventDefault();
    setDataError("");
    const res = await fetch("/api/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newPostTitle,
        category: newPostCategory,
        excerpt: newPostExcerpt,
        content: newPostContent,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setDataError(data.error || "Could not publish article.");
      return;
    }
    setNewPostTitle("");
    setNewPostExcerpt("");
    setNewPostContent("");
    void loadAll();
  };

  if (checkingAuth) {
    return (
      <section className="mx-auto max-w-md px-5 py-24 text-sm text-ink-muted">
        Checking session...
      </section>
    );
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-md px-5 py-20 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
          Protected Area
        </p>
        <h1 className="mt-2 text-4xl font-normal">Staff sign in</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Manage enquiries, hiring requests, applications, resumes, jobs, and articles.
        </p>
        <form onSubmit={handleLogin} className="mt-8 space-y-4 border-t border-line pt-6">
          <div>
            <label
              htmlFor="adm-email"
              className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
            >
              Email
            </label>
            <input
              id="adm-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="adm-pass"
              className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
            >
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-line-strong bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-accent px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-paper hover:bg-accent-hover disabled:opacity-60"
          >
            {loggingIn ? "Signing in..." : "Sign in"}
          </button>
          {authError && (
            <p role="alert" className="border-l-2 border-danger px-3 py-2 text-sm text-danger">
              {authError}
            </p>
          )}
        </form>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-accent">BridgeBee Admin</p>
          <h1 className="mt-1 text-3xl font-normal md:text-4xl">Lead &amp; Content Desk</h1>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-ink-soft">{user.email}</span>
          <button
            type="button"
            onClick={() => void loadAll()}
            className="border border-line-strong px-3 py-1.5 uppercase tracking-[0.08em] hover:border-ink"
          >
            {busy ? "Refreshing..." : "Refresh"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="underline underline-offset-4 hover:text-accent"
          >
            Sign out
          </button>
        </div>
      </div>

      {counts && (
        <dl className="mt-6 grid grid-cols-2 gap-6 border-b border-line pb-6 sm:grid-cols-3 md:grid-cols-6">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Enquiries</dt>
            <dd className="mt-1 font-serif text-3xl">{counts.enquiries}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-accent">New</dt>
            <dd className="mt-1 font-serif text-3xl text-accent">{counts.newEnquiries}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Hiring</dt>
            <dd className="mt-1 font-serif text-3xl">{counts.hiring}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Applications</dt>
            <dd className="mt-1 font-serif text-3xl">{counts.applications}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Live Jobs</dt>
            <dd className="mt-1 font-serif text-3xl">{counts.jobs}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Articles</dt>
            <dd className="mt-1 font-serif text-3xl">{counts.posts}</dd>
          </div>
        </dl>
      )}

      <nav className="mt-6 flex flex-wrap gap-6 border-b border-line pb-3 text-sm" aria-label="Admin sections">
        {(
          [
            ["enquiries", "Enquiries"],
            ["hiring", "Hiring Requests"],
            ["applications", "Applications"],
            ["jobs", "Jobs"],
            ["blog", "Blog"],
            ["courses", "Courses"],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={
              tab === id
                ? "border-b-2 border-accent pb-3 -mb-[13px] font-medium text-ink"
                : "text-ink-muted hover:text-accent"
            }
          >
            {label}
          </button>
        ))}
      </nav>

      {dataError && (
        <p role="alert" className="mt-6 border-l-2 border-danger px-4 py-2 text-sm text-danger">
          {dataError}
        </p>
      )}

      <div className="mt-8">
        {tab === "enquiries" && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-normal">Enquiries</h2>
              <a
                href="/api/admin/enquiries.csv"
                className="border border-line-strong px-3.5 py-1.5 text-xs uppercase tracking-[0.08em] hover:border-ink"
              >
                Export CSV
              </a>
            </div>
            {enquiries.length === 0 ? (
              <p className="border-t border-line py-8 text-sm text-ink-muted">No enquiries yet.</p>
            ) : (
              <div className="overflow-x-auto border-t border-line">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line text-xs uppercase tracking-[0.08em] text-ink-soft">
                    <tr>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Name &amp; Contact</th>
                      <th className="py-3 pr-4">Interest</th>
                      <th className="py-3 pr-4">Source / UTM</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {enquiries.map((row) => (
                      <tr key={row._id} className="align-top">
                        <td className="py-4 pr-4 text-xs text-ink-soft whitespace-nowrap">
                          {fmtDate(row.createdAt)}
                        </td>
                        <td className="py-4 pr-4">
                          <p className="font-medium text-ink">{row.name}</p>
                          <p className="text-xs text-ink-muted">{row.phone}</p>
                          {row.email && <p className="text-xs text-ink-soft">{row.email}</p>}
                          {row.message && (
                            <p className="mt-1 max-w-xs text-xs text-ink-muted">{row.message}</p>
                          )}
                        </td>
                        <td className="py-4 pr-4 text-ink">{row.interest}</td>
                        <td className="py-4 pr-4 text-xs text-ink-soft">
                          <p>{row.sourcePage || row.formType}</p>
                          {row.utm?.utm_source && (
                            <p className="mt-0.5 text-accent">
                              {row.utm.utm_source}
                              {row.utm.utm_campaign ? ` / ${row.utm.utm_campaign}` : ""}
                            </p>
                          )}
                        </td>
                        <td className="py-4">
                          <select
                            aria-label={`Status for ${row.name}`}
                            value={row.status}
                            onChange={(e) => void updateStatus("enquiries", row._id, e.target.value)}
                            className="border border-line-strong bg-paper px-2 py-1 text-xs"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="enrolled">Enrolled</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "hiring" && (
          <div>
            <h2 className="mb-4 text-2xl font-normal">Employer hiring requests</h2>
            {hiring.length === 0 ? (
              <p className="border-t border-line py-8 text-sm text-ink-muted">
                No hiring requests yet.
              </p>
            ) : (
              <ul className="divide-y divide-line border-t border-b border-line">
                {hiring.map((row) => (
                  <li key={row._id} className="grid gap-3 py-5 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-4">
                      <p className="font-medium text-ink">{row.companyName}</p>
                      <p className="text-xs text-ink-muted">
                        {row.contactName} · {row.phone}
                      </p>
                      <p className="text-xs text-ink-soft">{row.email}</p>
                    </div>
                    <div className="text-sm text-ink-muted md:col-span-5">
                      <p className="text-ink">{row.rolesNeeded}</p>
                      <p className="text-xs text-ink-soft">
                        {row.hiringType.toUpperCase()} · {row.experienceLevel} · {row.openingsCount}{" "}
                        openings · {row.location}
                      </p>
                    </div>
                    <div className="md:col-span-3 md:text-right">
                      <select
                        value={row.status}
                        onChange={(e) => void updateStatus("hiring", row._id, e.target.value)}
                        className="border border-line-strong bg-paper px-2.5 py-1 text-xs"
                      >
                        <option value="new">New</option>
                        <option value="in-review">In Review</option>
                        <option value="active">Active</option>
                        <option value="closed">Closed</option>
                      </select>
                      <p className="mt-1 text-xs text-ink-soft">{fmtDate(row.createdAt)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === "applications" && (
          <div>
            <h2 className="mb-4 text-2xl font-normal">Job applications &amp; private resumes</h2>
            {applications.length === 0 ? (
              <p className="border-t border-line py-8 text-sm text-ink-muted">
                No job applications yet.
              </p>
            ) : (
              <ul className="divide-y divide-line border-t border-b border-line">
                {applications.map((app) => (
                  <li key={app._id} className="grid gap-3 py-5 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-4">
                      <p className="font-medium text-ink">{app.name}</p>
                      <p className="text-xs text-ink-muted">
                        {app.phone} · {app.email}
                      </p>
                      <p className="text-xs text-ink-soft">
                        {app.experienceYears} · {app.currentLocation}
                      </p>
                    </div>
                    <div className="md:col-span-4">
                      <p className="text-sm text-ink">{app.jobTitle}</p>
                      <a
                        href={`/api/admin/applications/${app._id}/resume`}
                        className="mt-1 inline-block text-xs font-medium text-accent underline underline-offset-4"
                      >
                        Download {app.resume.originalName} (
                        {Math.max(1, Math.round(app.resume.sizeBytes / 1024))} KB)
                      </a>
                    </div>
                    <div className="md:col-span-4 md:text-right">
                      <select
                        value={app.status}
                        onChange={(e) => void updateStatus("applications", app._id, e.target.value)}
                        className="border border-line-strong bg-paper px-2.5 py-1 text-xs"
                      >
                        <option value="new">New</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="interviewing">Interviewing</option>
                        <option value="rejected">Rejected</option>
                        <option value="hired">Hired</option>
                      </select>
                      <p className="mt-1 text-xs text-ink-soft">{fmtDate(app.createdAt)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === "jobs" && (
          <div className="space-y-10">
            <ul className="divide-y divide-line border-t border-b border-line">
              {jobs.map((job) => (
                <li key={job._id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-serif text-xl text-ink">{job.title}</p>
                    <p className="text-xs text-ink-soft">
                      {job.category.toUpperCase()} · {job.experienceRange} · {job.location} ·{" "}
                      {job.workMode}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => void togglePublished("jobs", job._id, !job.published)}
                      className="border border-line-strong px-3 py-1 hover:border-ink"
                    >
                      {job.published ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteRecord("jobs", job._id)}
                      className="text-danger underline underline-offset-4"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <form onSubmit={createJob} className="max-w-xl space-y-4 border-t border-line pt-6">
              <h3 className="font-serif text-2xl">Add open role</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Role title"
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  className="border border-line-strong bg-transparent px-3 py-2 text-sm"
                />
                <input
                  placeholder="Experience (e.g. 0–2 years)"
                  value={newJobExp}
                  onChange={(e) => setNewJobExp(e.target.value)}
                  className="border border-line-strong bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <select
                value={newJobCat}
                onChange={(e) => setNewJobCat(e.target.value as "it" | "non-it" | "finance")}
                className="border border-line-strong bg-paper px-3 py-2 text-sm"
              >
                <option value="it">IT</option>
                <option value="finance">Finance</option>
                <option value="non-it">Non-IT</option>
              </select>
              <input
                required
                placeholder="One-line summary"
                value={newJobSummary}
                onChange={(e) => setNewJobSummary(e.target.value)}
                className="w-full border border-line-strong bg-transparent px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Full role description"
                value={newJobDesc}
                onChange={(e) => setNewJobDesc(e.target.value)}
                className="w-full border border-line-strong bg-transparent px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="bg-accent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-paper hover:bg-accent-hover"
              >
                Create job listing
              </button>
            </form>
          </div>
        )}

        {tab === "blog" && (
          <div className="space-y-10">
            <ul className="divide-y divide-line border-t border-b border-line">
              {posts.map((post) => (
                <li key={post._id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-serif text-xl text-ink">{post.title}</p>
                    <p className="text-xs text-ink-soft">
                      {post.category} · {post.readingMinutes} min read
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => void togglePublished("blog", post._id, !post.published)}
                      className="border border-line-strong px-3 py-1 hover:border-ink"
                    >
                      {post.published ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteRecord("blog", post._id)}
                      className="text-danger underline underline-offset-4"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <form onSubmit={createPost} className="max-w-xl space-y-4 border-t border-line pt-6">
              <h3 className="font-serif text-2xl">Publish article</h3>
              <input
                required
                placeholder="Article title"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                className="w-full border border-line-strong bg-transparent px-3 py-2 text-sm"
              />
              <input
                placeholder="Category"
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value)}
                className="w-full border border-line-strong bg-transparent px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Short excerpt"
                value={newPostExcerpt}
                onChange={(e) => setNewPostExcerpt(e.target.value)}
                className="w-full border border-line-strong bg-transparent px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={6}
                placeholder="Article body (use blank lines for paragraphs and ### for subheadings)"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="w-full border border-line-strong bg-transparent px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="bg-accent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-paper hover:bg-accent-hover"
              >
                Publish article
              </button>
            </form>
          </div>
        )}

        {tab === "courses" && (
          <ul className="divide-y divide-line border-t border-b border-line">
            {courses.map((course) => (
              <li key={course._id} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-serif text-xl text-ink">{course.title}</p>
                  <p className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                    {course.category} · /courses/{course.slug}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void togglePublished("courses", course._id, !course.published)}
                  className="border border-line-strong px-3 py-1 text-xs hover:border-ink"
                >
                  {course.published ? "Published" : "Hidden"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
