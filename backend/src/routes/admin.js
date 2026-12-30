import { Router } from 'express';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import { z } from 'zod';
import { isDbConnected } from '../db.js';
import { AdminUser } from '../models/AdminUser.js';
import { Enquiry } from '../models/Enquiry.js';
import { HiringRequest } from '../models/HiringRequest.js';
import { JobApplication } from '../models/JobApplication.js';
import { Course } from '../models/Course.js';
import { Job } from '../models/Job.js';
import { BlogPost } from '../models/BlogPost.js';
import {
  clearAdminCookie,
  requireAdmin,
  setAdminCookie,
  signAdminToken,
} from '../middleware/auth.js';
import { adminLoginLimiter } from '../middleware/rateLimit.js';
import { escapeRegex, formatZodError } from '../middleware/validate.js';
import { resolveSafePath, sanitizeDownloadFilename } from '../services/storage.js';
import { toCsv } from '../services/csv.js';

const router = Router();

function ensureDb(_req, res, next) {
  if (!isDbConnected()) {
    return res.status(503).json({ error: 'Database is not connected.' });
  }
  return next();
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

// Auth
const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

router.post('/login', adminLoginLimiter, ensureDb, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Enter a valid email and password.' });
  }
  const email = parsed.data.email.toLowerCase();
  const admin = await AdminUser.findOne({ email });
  if (!admin) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }
  const match = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!match) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }
  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin);
  setAdminCookie(res, token);
  return res.json({
    ok: true,
    user: { id: String(admin._id), email: admin.email, name: admin.name, role: admin.role },
  });
});

router.post('/logout', (_req, res) => {
  clearAdminCookie(res);
  res.json({ ok: true });
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({
    user: {
      id: req.admin.sub,
      email: req.admin.email,
      name: req.admin.name,
      role: req.admin.role,
    },
  });
});

// Protect all routes below
router.use(requireAdmin, ensureDb);

// Dashboard summary
router.get('/overview', async (_req, res) => {
  const [enquiries, newEnquiries, hiring, applications, courses, jobs, posts] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: 'new' }),
    HiringRequest.countDocuments(),
    JobApplication.countDocuments(),
    Course.countDocuments(),
    Job.countDocuments({ published: true }),
    BlogPost.countDocuments({ published: true }),
  ]);

  res.json({
    counts: {
      enquiries,
      newEnquiries,
      hiring,
      applications,
      courses,
      jobs,
      posts,
    },
  });
});

// Enquiries
router.get('/enquiries', async (req, res) => {
  const filter = {};
  if (['new', 'contacted', 'enrolled', 'closed'].includes(String(req.query.status))) {
    filter.status = String(req.query.status);
  }
  if (req.query.q) {
    const rx = new RegExp(escapeRegex(String(req.query.q).trim()), 'i');
    filter.$or = [{ name: rx }, { phone: rx }, { interest: rx }, { email: rx }];
  }
  const items = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(300).lean();
  res.json({ items });
});

router.patch('/enquiries/:id', async (req, res) => {
  const schema = z.object({
    status: z.enum(['new', 'contacted', 'enrolled', 'closed']).optional(),
    notes: z.string().trim().max(1000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });

  const updated = await Enquiry.findByIdAndUpdate(
    req.params.id,
    { $set: parsed.data },
    { new: true }
  ).lean();
  if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
  res.json({ item: updated });
});

router.get('/enquiries.csv', async (_req, res) => {
  const rows = await Enquiry.find().sort({ createdAt: -1 }).limit(2000).lean();
  const csv = toCsv(
    [
      { label: 'Date', value: (r) => new Date(r.createdAt).toISOString() },
      { label: 'Name', value: (r) => r.name },
      { label: 'Phone', value: (r) => r.phone },
      { label: 'Email', value: (r) => r.email || '' },
      { label: 'Interest', value: (r) => r.interest },
      { label: 'Form', value: (r) => r.formType },
      { label: 'Source Page', value: (r) => r.sourcePage || '' },
      { label: 'Status', value: (r) => r.status },
      { label: 'UTM Source', value: (r) => r.utm?.utm_source || '' },
      { label: 'UTM Medium', value: (r) => r.utm?.utm_medium || '' },
      { label: 'UTM Campaign', value: (r) => r.utm?.utm_campaign || '' },
      { label: 'Message', value: (r) => r.message || '' },
      { label: 'Notes', value: (r) => r.notes || '' },
    ],
    rows
  );
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="bridgebee-enquiries.csv"');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.send(csv);
});

// Hiring Requests
router.get('/hiring', async (req, res) => {
  const filter = {};
  if (['new', 'in-review', 'active', 'closed'].includes(String(req.query.status))) {
    filter.status = String(req.query.status);
  }
  const items = await HiringRequest.find(filter).sort({ createdAt: -1 }).limit(300).lean();
  res.json({ items });
});

router.patch('/hiring/:id', async (req, res) => {
  const schema = z.object({
    status: z.enum(['new', 'in-review', 'active', 'closed']).optional(),
    notes: z.string().trim().max(1000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });

  const updated = await HiringRequest.findByIdAndUpdate(
    req.params.id,
    { $set: parsed.data },
    { new: true }
  ).lean();
  if (!updated) return res.status(404).json({ error: 'Hiring request not found.' });
  res.json({ item: updated });
});

// Job Applications & private resume download
router.get('/applications', async (req, res) => {
  const filter = {};
  if (['new', 'shortlisted', 'interviewing', 'rejected', 'hired'].includes(String(req.query.status))) {
    filter.status = String(req.query.status);
  }
  const items = await JobApplication.find(filter)
    .select('-resume.storedName')
    .sort({ createdAt: -1 })
    .limit(300)
    .lean();
  res.json({ items });
});

router.patch('/applications/:id', async (req, res) => {
  const schema = z.object({
    status: z.enum(['new', 'shortlisted', 'interviewing', 'rejected', 'hired']).optional(),
    notes: z.string().trim().max(1000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });

  const updated = await JobApplication.findByIdAndUpdate(
    req.params.id,
    { $set: parsed.data },
    { new: true }
  )
    .select('-resume.storedName')
    .lean();
  if (!updated) return res.status(404).json({ error: 'Application not found.' });
  res.json({ item: updated });
});

router.get('/applications/:id/resume', async (req, res) => {
  const app = await JobApplication.findById(req.params.id).lean();
  if (!app || !app.resume?.storedName) {
    return res.status(404).json({ error: 'Resume not found.' });
  }
  try {
    const filePath = resolveSafePath(app.resume.storedName);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'Resume file is missing from storage.' });
    }
    const safeDownloadName = sanitizeDownloadFilename(app.resume.originalName);
    res.setHeader('Content-Type', app.resume.mimeType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${safeDownloadName}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    return fs.createReadStream(filePath).pipe(res);
  } catch {
    return res.status(400).json({ error: 'Invalid resume reference.' });
  }
});

// Jobs CRUD
const jobWriteSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().max(160).optional(),
  category: z.enum(['it', 'non-it', 'finance']).default('it'),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACTOR', 'INTERN']).default('FULL_TIME'),
  experienceRange: z.string().trim().max(60).default('0–2 years'),
  location: z.string().trim().max(120).default('Bengaluru, Karnataka'),
  workMode: z.enum(['On-site', 'Hybrid', 'Remote']).default('On-site'),
  department: z.string().trim().max(120).default('Active Talent Pool'),
  summary: z.string().trim().min(10).max(400),
  description: z.string().trim().min(20).max(6000),
  responsibilities: z.array(z.string().trim().max(300)).optional().default([]),
  requirements: z.array(z.string().trim().max(300)).optional().default([]),
  published: z.boolean().optional().default(true),
});

router.get('/jobs', async (_req, res) => {
  const items = await Job.find().sort({ postedAt: -1 }).lean();
  res.json({ items });
});

router.post('/jobs', async (req, res) => {
  const parsed = jobWriteSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });
  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (!slug) return res.status(400).json({ error: 'Valid slug or title is required.' });
  const exists = await Job.exists({ slug });
  if (exists) return res.status(409).json({ error: 'A job with that slug already exists.' });
  const created = await Job.create({ ...parsed.data, slug });
  res.status(201).json({ item: created });
});

router.patch('/jobs/:id', async (req, res) => {
  const parsed = jobWriteSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });
  const update = { ...parsed.data };
  if (update.slug) update.slug = slugify(update.slug);
  const updated = await Job.findByIdAndUpdate(req.params.id, { $set: update }, { new: true }).lean();
  if (!updated) return res.status(404).json({ error: 'Job not found.' });
  res.json({ item: updated });
});

router.delete('/jobs/:id', async (req, res) => {
  const deleted = await Job.findByIdAndDelete(req.params.id).lean();
  if (!deleted) return res.status(404).json({ error: 'Job not found.' });
  res.json({ ok: true });
});

// Courses read + toggle/update
router.get('/courses', async (_req, res) => {
  const items = await Course.find().sort({ order: 1, title: 1 }).lean();
  res.json({ items });
});

router.patch('/courses/:id', async (req, res) => {
  const schema = z.object({
    title: z.string().trim().min(2).max(140).optional(),
    shortSummary: z.string().trim().max(260).optional(),
    description: z.string().trim().max(4000).optional(),
    mode: z.string().trim().max(120).optional(),
    durationLabel: z.string().trim().max(120).optional(),
    published: z.boolean().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });
  const updated = await Course.findByIdAndUpdate(
    req.params.id,
    { $set: parsed.data },
    { new: true }
  ).lean();
  if (!updated) return res.status(404).json({ error: 'Course not found.' });
  res.json({ item: updated });
});

// Blog CRUD
const postWriteSchema = z.object({
  title: z.string().trim().min(4).max(180),
  slug: z.string().trim().max(160).optional(),
  category: z.string().trim().max(80).default('Career Guidance'),
  excerpt: z.string().trim().min(10).max(320),
  content: z.string().trim().min(20),
  author: z.string().trim().max(80).default('BridgeBee Editorial'),
  readingMinutes: z.coerce.number().int().min(1).max(60).optional().default(4),
  published: z.boolean().optional().default(true),
});

router.get('/blog', async (_req, res) => {
  const items = await BlogPost.find().sort({ publishedAt: -1 }).lean();
  res.json({ items });
});

router.post('/blog', async (req, res) => {
  const parsed = postWriteSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });
  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (!slug) return res.status(400).json({ error: 'Valid slug or title is required.' });
  const exists = await BlogPost.exists({ slug });
  if (exists) return res.status(409).json({ error: 'An article with that slug already exists.' });
  const created = await BlogPost.create({ ...parsed.data, slug });
  res.status(201).json({ item: created });
});

router.patch('/blog/:id', async (req, res) => {
  const parsed = postWriteSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: formatZodError(parsed.error) });
  const update = { ...parsed.data };
  if (update.slug) update.slug = slugify(update.slug);
  const updated = await BlogPost.findByIdAndUpdate(
    req.params.id,
    { $set: update },
    { new: true }
  ).lean();
  if (!updated) return res.status(404).json({ error: 'Article not found.' });
  res.json({ item: updated });
});

router.delete('/blog/:id', async (req, res) => {
  const deleted = await BlogPost.findByIdAndDelete(req.params.id).lean();
  if (!deleted) return res.status(404).json({ error: 'Article not found.' });
  res.json({ ok: true });
});

export default router;
