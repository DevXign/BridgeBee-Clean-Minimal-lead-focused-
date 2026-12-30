export const SITE = {
  name: "BridgeBee",
  tagline: "Training & Placement Services",
  fullTitle: "BridgeBee — Training & Placement Services, Bengaluru",
  description:
    "Focused IT training, Finance & Business training, and IT/non-IT recruitment & placement services in Bengaluru. Honest mentorship, project practice, and interview preparation.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://bridgebee.com").replace(/\/$/, ""),
  phoneDisplay: "+91 63634 19153",
  phoneRaw: "+916363419153",
  whatsappNumber: "916363419153",
  whatsappHref:
    "https://wa.me/916363419153?text=Hello%20BridgeBee%2C%20I%20would%20like%20to%20enquire%20about%20training%20or%20placement%20services.",
  email: "info@BridgeBee.com",
  city: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  locality: "Bengaluru, Karnataka, India",
  hoursDisplay: "Mon–Sat, 9:30 AM – 6:30 PM IST",
} as const;

export const STRENGTHS = [
  {
    index: "01",
    title: "Project training",
    description: "Practical assignments reviewed for real workplace clarity.",
  },
  {
    index: "02",
    title: "Mentorship",
    description: "Small-group guidance and candid technical feedback.",
  },
  {
    index: "03",
    title: "Resume prep",
    description: "Clean, recruiter-ready single-column resumes.",
  },
  {
    index: "04",
    title: "Mock interviews",
    description: "Realistic technical, finance, and HR practice rounds.",
  },
  {
    index: "05",
    title: "Career guidance",
    description: "Honest direction on tracks and hiring cycles.",
  },
] as const;

export const PLACEMENT_SERVICES = [
  {
    index: "01",
    title: "IT recruitment",
    description: "Software, QA, cloud, data, Salesforce, and AI/ML talent.",
  },
  {
    index: "02",
    title: "Non-IT recruitment",
    description: "Finance ops, AP/AR, banking ops, and analyst roles.",
  },
  {
    index: "03",
    title: "Permanent staffing",
    description: "Full-time hires matched carefully to role fundamentals.",
  },
  {
    index: "04",
    title: "Fresher & experienced",
    description: "Entry-level graduate sourcing and lateral hiring.",
  },
] as const;

export const INTEREST_OPTIONS = [
  "Java Full Stack",
  "Python",
  "Salesforce",
  "Web Development",
  "Software Testing",
  "AI & ML",
  "Data Engineering",
  "AWS & Cloud",
  "Business Analyst",
  "Financial Analyst",
  "Accounts Payable & Receivable",
  "SAP FICO",
  "Banking & Finance Operations",
  "Recruitment & Placement Support",
  "Hire Candidates (Employer)",
] as const;
