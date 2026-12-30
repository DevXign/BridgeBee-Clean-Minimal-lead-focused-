import mongoose from 'mongoose';
import { utmSchema } from './utm.js';

const hiringRequestSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true, trim: true, maxlength: 160 },
    contactName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    hiringType: {
      type: String,
      enum: ['it', 'non-it', 'both'],
      default: 'it',
    },
    experienceLevel: {
      type: String,
      enum: ['fresher', 'experienced', 'both'],
      default: 'both',
    },
    rolesNeeded: { type: String, required: true, trim: true, maxlength: 300 },
    openingsCount: { type: Number, min: 1, max: 1000, default: 1 },
    location: { type: String, trim: true, maxlength: 120, default: 'Bengaluru' },
    details: { type: String, trim: true, maxlength: 2500, default: '' },
    status: {
      type: String,
      enum: ['new', 'in-review', 'active', 'closed'],
      default: 'new',
    },
    notes: { type: String, trim: true, maxlength: 1000, default: '' },
    utm: { type: utmSchema, default: () => ({}) },
  },
  { timestamps: true }
);

hiringRequestSchema.index({ createdAt: -1 });
hiringRequestSchema.index({ status: 1 });

export const HiringRequest =
  mongoose.models.HiringRequest || mongoose.model('HiringRequest', hiringRequestSchema);
