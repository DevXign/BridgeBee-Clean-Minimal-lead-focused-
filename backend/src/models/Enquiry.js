import mongoose from 'mongoose';
import { utmSchema } from './utm.js';

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160, default: '' },
    interest: { type: String, required: true, trim: true, maxlength: 160 },
    message: { type: String, trim: true, maxlength: 2000, default: '' },
    formType: {
      type: String,
      enum: ['hero-quick', 'contact', 'course', 'landing-page'],
      default: 'contact',
    },
    sourcePage: { type: String, trim: true, maxlength: 240, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'enrolled', 'closed'],
      default: 'new',
    },
    notes: { type: String, trim: true, maxlength: 1000, default: '' },
    utm: { type: utmSchema, default: () => ({}) },
    consentGiven: { type: Boolean, default: true },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1 });

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
