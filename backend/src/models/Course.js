import mongoose from 'mongoose';

const faqItemSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    category: { type: String, enum: ['it', 'finance'], required: true },
    shortSummary: { type: String, required: true, trim: true, maxlength: 260 },
    description: { type: String, required: true, trim: true, maxlength: 4000 },
    mode: { type: String, trim: true, default: 'Classroom (Bengaluru) & Live Online' },
    level: { type: String, trim: true, default: 'Beginner to Job-Ready' },
    durationLabel: { type: String, trim: true, default: 'Flexible cohort schedule' },
    audience: { type: String, trim: true, default: 'Fresh graduates & working professionals' },
    modules: [{ type: String, trim: true }],
    tools: [{ type: String, trim: true }],
    outcomes: [{ type: String, trim: true }],
    faqs: [faqItemSchema],
    seoTitle: { type: String, trim: true, maxlength: 160, default: '' },
    seoDescription: { type: String, trim: true, maxlength: 260, default: '' },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

courseSchema.index({ category: 1, order: 1 });

export const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);
