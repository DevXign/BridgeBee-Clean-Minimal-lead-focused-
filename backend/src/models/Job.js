import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: { type: String, enum: ['it', 'non-it', 'finance'], default: 'it' },
    employmentType: {
      type: String,
      enum: ['FULL_TIME', 'PART_TIME', 'CONTRACTOR', 'INTERN'],
      default: 'FULL_TIME',
    },
    experienceRange: { type: String, trim: true, default: '0–2 years' },
    location: { type: String, trim: true, default: 'Bengaluru, Karnataka' },
    workMode: { type: String, enum: ['On-site', 'Hybrid', 'Remote'], default: 'On-site' },
    department: { type: String, trim: true, default: 'Open Requirement' },
    summary: { type: String, required: true, trim: true, maxlength: 400 },
    description: { type: String, required: true, trim: true, maxlength: 6000 },
    responsibilities: [{ type: String, trim: true }],
    requirements: [{ type: String, trim: true }],
    postedAt: { type: Date, default: Date.now },
    validThrough: { type: Date },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

jobSchema.index({ published: 1, postedAt: -1 });

export const Job = mongoose.models.Job || mongoose.model('Job', jobSchema);
