import mongoose from 'mongoose';
import { utmSchema } from './utm.js';

const jobApplicationSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', default: null },
    jobSlug: { type: String, trim: true, maxlength: 160, default: 'general' },
    jobTitle: { type: String, required: true, trim: true, maxlength: 180 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    currentLocation: { type: String, trim: true, maxlength: 120, default: 'Bengaluru' },
    experienceYears: { type: String, trim: true, maxlength: 40, default: 'Fresher' },
    noticePeriod: { type: String, trim: true, maxlength: 60, default: '' },
    coverNote: { type: String, trim: true, maxlength: 2000, default: '' },
    resume: {
      storedName: { type: String, required: true },
      originalName: { type: String, required: true },
      mimeType: { type: String, required: true },
      sizeBytes: { type: Number, required: true },
    },
    status: {
      type: String,
      enum: ['new', 'shortlisted', 'interviewing', 'rejected', 'hired'],
      default: 'new',
    },
    notes: { type: String, trim: true, maxlength: 1000, default: '' },
    utm: { type: utmSchema, default: () => ({}) },
  },
  { timestamps: true }
);

jobApplicationSchema.index({ createdAt: -1 });
jobApplicationSchema.index({ status: 1 });
jobApplicationSchema.index({ jobSlug: 1 });

export const JobApplication =
  mongoose.models.JobApplication || mongoose.model('JobApplication', jobApplicationSchema);
