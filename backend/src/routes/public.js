import { Router } from 'express';
import { isDbConnected } from '../db.js';
import { Course } from '../models/Course.js';
import { Job } from '../models/Job.js';
import { BlogPost } from '../models/BlogPost.js';
import { Enquiry } from '../models/Enquiry.js';
import { HiringRequest } from '../models/HiringRequest.js';
import { JobApplication } from '../models/JobApplication.js';
import { publicFormLimiter } from '../middleware/rateLimit.js';
import { detectResumeMagicBytes, singleResumeUpload } from '../middleware/upload.js';
import {
  checkSpam,
  enquiryInputSchema,
  formatZodError,
  hiringInputSchema,
  jobApplicationInputSchema,
} from '../middleware/validate.js';
import { savePrivateResume } from '../services/storage.js';
import { sendAlertEmail } from '../services/mailer.js';

const router = Router();

function ensureDb(_req, res, next) {
  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Service temporarily unavailable. Please call or WhatsApp +91 6363419153.',
    });
  }
  return next();
}

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'bridgebee-api',
    dbConnected: isDbConnected(),
    timestamp: new Date().toISOString(),
  });
});

// Public content endpoints
router.get('/courses', ensureDb, async (req, res) => {
  const filter = { published: true };
  if (req.query.category === 'it' || req.query.category === 'finance') {
    filter.category = req.query.category;
  }
  const courses = await Course.find(filter).sort({ order: 1, title: 1 }).lean();
  res.json({ items: courses });
});

router.get('/courses/:slug', ensureDb, async (req, res) => {
  const slug = String(req.params.slug || '').toLowerCase().trim();
  const course = await Course.findOne({ slug, published: true }).lean();
  if (!course) return res.status(404).json({ error: 'Course not found.' });
  res.json({ item: course });
});

router.get('/jobs', ensureDb, async (req, res) => {
  const filter = { published: true };
  if (req.query.category === 'it' || req.query.category === 'non-it' || req.query.category === 'finance') {
    filter.category = req.query.category;
  }
  const jobs = await Job.find(filter).sort({ postedAt: -1 }).lean();
  res.json({ items: jobs });
});

router.get('/jobs/:slug', ensureDb, async (req, res) => {
  const slug = String(req.params.slug || '').toLowerCase().trim();
  const job = await Job.findOne({ slug, published: true }).lean();
  if (!job) return res.status(404).json({ error: 'Job opening not found.' });
  res.json({ item: job });
});

router.get('/blog', ensureDb, async (_req, res) => {
  const posts = await BlogPost.find({ published: true }).sort({ publishedAt: -1 }).lean();
  res.json({ items: posts });
});

router.get('/blog/:slug', ensureDb, async (req, res) => {
  const slug = String(req.params.slug || '').toLowerCase().trim();
  const post = await BlogPost.findOne({ slug, published: true }).lean();
  if (!post) return res.status(404).json({ error: 'Article not found.' });
  res.json({ item: post });
});

// Public lead & application forms
router.post('/enquiries', publicFormLimiter, ensureDb, async (req, res) => {
  const parsed = enquiryInputSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }
  const spam = checkSpam(parsed.data);
  if (spam.isBot) {
    return res.status(200).json({ ok: true, message: 'Thank you. We will reach out shortly.' });
  }

  const enquiry = await Enquiry.create({
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || '',
    interest: parsed.data.interest,
    message: parsed.data.message || '',
    formType: parsed.data.formType,
    sourcePage: parsed.data.sourcePage || '',
    utm: parsed.data.utm || {},
  });

  // Fire-and-forget email alert
  void sendAlertEmail({
    subject: `[BridgeBee Enquiry] ${enquiry.interest} — ${enquiry.name}`,
    lines: [
      `Type: ${enquiry.formType}`,
      `Name: ${enquiry.name}`,
      `Phone: ${enquiry.phone}`,
      enquiry.email ? `Email: ${enquiry.email}` : '',
      `Interest: ${enquiry.interest}`,
      enquiry.sourcePage ? `Source Page: ${enquiry.sourcePage}` : '',
      enquiry.message ? `Message:\n${enquiry.message}` : '',
      enquiry.utm?.utm_source
        ? `UTM: ${enquiry.utm.utm_source} / ${enquiry.utm.utm_medium} / ${enquiry.utm.utm_campaign}`
        : '',
    ],
  });

  return res.status(201).json({
    ok: true,
    id: String(enquiry._id),
    message: 'Thank you. Our team in Bengaluru will reach out soon.',
  });
});

router.post('/hiring', publicFormLimiter, ensureDb, async (req, res) => {
  const parsed = hiringInputSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }
  const spam = checkSpam(parsed.data);
  if (spam.isBot) {
    return res.status(200).json({ ok: true, message: 'Thank you. Our placement desk will contact you.' });
  }

  const record = await HiringRequest.create({
    companyName: parsed.data.companyName,
    contactName: parsed.data.contactName,
    phone: parsed.data.phone,
    email: parsed.data.email,
    hiringType: parsed.data.hiringType,
    experienceLevel: parsed.data.experienceLevel,
    rolesNeeded: parsed.data.rolesNeeded,
    openingsCount: parsed.data.openingsCount,
    location: parsed.data.location || 'Bengaluru',
    details: parsed.data.details || '',
    utm: parsed.data.utm || {},
  });

  void sendAlertEmail({
    subject: `[BridgeBee Hiring Request] ${record.companyName} — ${record.rolesNeeded}`,
    lines: [
      `Company: ${record.companyName}`,
      `Contact: ${record.contactName}`,
      `Phone: ${record.phone}`,
      `Email: ${record.email}`,
      `Type: ${record.hiringType.toUpperCase()} | Level: ${record.experienceLevel} | Openings: ${record.openingsCount}`,
      `Roles: ${record.rolesNeeded}`,
      `Location: ${record.location}`,
      record.details ? `Details:\n${record.details}` : '',
      record.utm?.utm_source
        ? `UTM: ${record.utm.utm_source} / ${record.utm.utm_medium} / ${record.utm.utm_campaign}`
        : '',
    ],
  });

  return res.status(201).json({
    ok: true,
    id: String(record._id),
    message: 'Thank you. Our recruitment desk will review your requirement and reply shortly.',
  });
});

router.post('/applications', publicFormLimiter, ensureDb, singleResumeUpload, async (req, res) => {
  // Parse optional JSON UTM field when sent as multipart/form-data
  let parsedUtm = {};
  if (typeof req.body?.utm === 'string' && req.body.utm.trim()) {
    try {
      parsedUtm = JSON.parse(req.body.utm);
    } catch {
      parsedUtm = {};
    }
  } else if (req.body?.utm && typeof req.body.utm === 'object') {
    parsedUtm = req.body.utm;
  }

  const parsed = jobApplicationInputSchema.safeParse({
    ...req.body,
    utm: parsedUtm,
  });
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }

  const spam = checkSpam(parsed.data);
  if (spam.isBot) {
    return res.status(200).json({ ok: true, message: 'Application received.' });
  }

  if (!req.file || !req.file.buffer) {
    return res.status(400).json({ error: 'Please attach your resume (PDF or DOCX).' });
  }

  const verifiedFile = detectResumeMagicBytes(req.file.buffer, req.file.originalname);
  if (!verifiedFile) {
    return res.status(400).json({
      error: 'Invalid resume file. Please upload a genuine PDF or DOCX document.',
    });
  }

  let linkedJob = null;
  if (parsed.data.jobSlug && parsed.data.jobSlug !== 'general') {
    linkedJob = await Job.findOne({ slug: parsed.data.jobSlug.toLowerCase(), published: true }).lean();
  }

  const storedName = await savePrivateResume(req.file.buffer, verifiedFile.ext);

  const application = await JobApplication.create({
    jobId: linkedJob?._id || null,
    jobSlug: parsed.data.jobSlug || 'general',
    jobTitle: linkedJob?.title || parsed.data.jobTitle,
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    currentLocation: parsed.data.currentLocation || 'Bengaluru',
    experienceYears: parsed.data.experienceYears || 'Fresher',
    noticePeriod: parsed.data.noticePeriod || '',
    coverNote: parsed.data.coverNote || '',
    resume: {
      storedName,
      originalName: req.file.originalname.slice(0, 140),
      mimeType: verifiedFile.mimeType,
      sizeBytes: req.file.size,
    },
    utm: parsed.data.utm || {},
  });

  void sendAlertEmail({
    subject: `[BridgeBee Application] ${application.jobTitle} — ${application.name}`,
    lines: [
      `Role: ${application.jobTitle}`,
      `Candidate: ${application.name}`,
      `Email: ${application.email}`,
      `Phone: ${application.phone}`,
      `Experience: ${application.experienceYears}`,
      `Location: ${application.currentLocation}`,
      application.noticePeriod ? `Notice Period: ${application.noticePeriod}` : '',
      `Resume: ${application.resume.originalName} (stored privately — download in Admin)`,
      application.coverNote ? `Note:\n${application.coverNote}` : '',
    ],
  });

  return res.status(201).json({
    ok: true,
    id: String(application._id),
    message: 'Application received. If your profile matches an opening, our team will contact you.',
  });
});

export default router;
