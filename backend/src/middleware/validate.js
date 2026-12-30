import { z } from 'zod';

const phoneRegex = /^[+\d][\d\s\-()]{7,20}$/;

export const utmInputSchema = z
  .object({
    utm_source: z.string().trim().max(120).optional().default(''),
    utm_medium: z.string().trim().max(120).optional().default(''),
    utm_campaign: z.string().trim().max(160).optional().default(''),
    utm_term: z.string().trim().max(160).optional().default(''),
    utm_content: z.string().trim().max(160).optional().default(''),
    landing_page: z.string().trim().max(300).optional().default(''),
    referrer: z.string().trim().max(300).optional().default(''),
  })
  .optional()
  .default({});

export const enquiryInputSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone or WhatsApp number.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160)
    .optional()
    .or(z.literal('')),
  interest: z.string().trim().min(2, 'Please select or enter an area of interest.').max(160),
  message: z.string().trim().max(2000).optional().default(''),
  formType: z.enum(['hero-quick', 'contact', 'course', 'landing-page']).optional().default('contact'),
  sourcePage: z.string().trim().max(240).optional().default(''),
  utm: utmInputSchema,
  website: z.string().optional().default(''),
  startedAt: z.coerce.number().optional(),
});

export const hiringInputSchema = z.object({
  companyName: z.string().trim().min(2, 'Please enter your company name.').max(160),
  contactName: z.string().trim().min(2, 'Please enter your name.').max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid work email.').max(160),
  hiringType: z.enum(['it', 'non-it', 'both']).default('it'),
  experienceLevel: z.enum(['fresher', 'experienced', 'both']).default('both'),
  rolesNeeded: z.string().trim().min(2, 'Please describe the roles you are hiring for.').max(300),
  openingsCount: z.coerce.number().int().min(1).max(1000).optional().default(1),
  location: z.string().trim().max(120).optional().default('Bengaluru'),
  details: z.string().trim().max(2500).optional().default(''),
  utm: utmInputSchema,
  website: z.string().optional().default(''),
  startedAt: z.coerce.number().optional(),
});

export const jobApplicationInputSchema = z.object({
  jobSlug: z.string().trim().max(160).optional().default('general'),
  jobTitle: z.string().trim().min(2).max(180),
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone or WhatsApp number.'),
  currentLocation: z.string().trim().max(120).optional().default('Bengaluru'),
  experienceYears: z.string().trim().max(40).optional().default('Fresher'),
  noticePeriod: z.string().trim().max(60).optional().default(''),
  coverNote: z.string().trim().max(2000).optional().default(''),
  utm: utmInputSchema,
  website: z.string().optional().default(''),
  startedAt: z.coerce.number().optional(),
});

export function checkSpam(payload) {
  // Honeypot filled => silently pretend success
  if (payload.website && String(payload.website).trim().length > 0) {
    return { isBot: true, silent: true };
  }
  // Submitted too fast (< 1.2s) => likely automated bot
  if (typeof payload.startedAt === 'number' && Number.isFinite(payload.startedAt)) {
    const elapsed = Date.now() - payload.startedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return { isBot: true, silent: true };
    }
  }
  return { isBot: false, silent: false };
}

export function formatZodError(err) {
  const first = err.issues?.[0];
  return first?.message || 'Invalid form input. Please review your entries.';
}

export function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
