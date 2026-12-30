import mongoose from 'mongoose';

export const utmSchema = new mongoose.Schema(
  {
    utm_source: { type: String, trim: true, maxlength: 120, default: '' },
    utm_medium: { type: String, trim: true, maxlength: 120, default: '' },
    utm_campaign: { type: String, trim: true, maxlength: 160, default: '' },
    utm_term: { type: String, trim: true, maxlength: 160, default: '' },
    utm_content: { type: String, trim: true, maxlength: 160, default: '' },
    landing_page: { type: String, trim: true, maxlength: 300, default: '' },
    referrer: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { _id: false }
);
