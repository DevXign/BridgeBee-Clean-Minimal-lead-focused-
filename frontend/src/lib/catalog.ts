import type { BlogPost, Course, FaqItem, Job, LandingPageConfig } from "@/types";

export const FALLBACK_COURSES: Course[] = [
  {
    slug: "java-full-stack",
    title: "Java Full Stack",
    category: "it",
    order: 1,
    shortSummary:
      "Core Java, Spring Boot, SQL, REST APIs, and modern frontend development with guided project work in Bengaluru.",
    description:
      "Build end-to-end web applications using Java, Spring Boot, relational databases, and React fundamentals. Sessions combine structured concepts with code reviews, hands-on projects, resume preparation, and mock technical interviews tailored to hiring expectations in Bengaluru.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner to Intermediate",
    durationLabel: "Structured cohort schedule",
    audience: "Fresh graduates, CS/non-CS learners, and developers moving to full stack roles",
    modules: [
      "Core Java, OOP, collections, and exception handling",
      "SQL, relational modeling, and JDBC/JPA",
      "Spring Boot REST APIs, validation, and authentication basics",
      "HTML, CSS, JavaScript, and React fundamentals",
      "Git workflows, testing basics, and capstone project review",
    ],
    tools: ["Java", "Spring Boot", "MySQL / PostgreSQL", "React", "Git", "Postman"],
    outcomes: [
      "Build and document a working full stack application from scratch",
      "Understand REST API design, database schemas, and debugging workflows",
      "Prepare a clear project-focused resume and practice technical interviews",
    ],
    faqs: [
      {
        question: "Do I need prior Java experience to join?",
        answer:
          "No. We begin with Core Java and programming fundamentals before progressing to Spring Boot and frontend integration.",
      },
      {
        question: "Is placement guaranteed after Java Full Stack training?",
        answer:
          "No. We never promise a guaranteed job. We provide structured project training, mentorship, resume preparation, mock interviews, and placement assistance aligned to active openings.",
      },
    ],
    seoTitle: "Java Full Stack Training in Bengaluru | BridgeBee",
    seoDescription:
      "Hands-on Java Full Stack training in Bangalore covering Core Java, Spring Boot, SQL, and React with project work, mentorship, and interview preparation.",
  },
  {
    slug: "python",
    title: "Python",
    category: "it",
    order: 2,
    shortSummary:
      "Python programming, automation, APIs, and data-handling fundamentals taught through practical assignments.",
    description:
      "Develop practical fluency in Python for backend scripting, web APIs, and data workflows. The programme emphasises readable code, problem solving, guided exercises, and honest interview preparation for junior engineering and automation roles.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner Friendly",
    durationLabel: "Structured cohort schedule",
    audience: "Freshers, analysts, and professionals adding programming skills",
    modules: [
      "Python syntax, data structures, functions, and modules",
      "Object-oriented Python and file/API handling",
      "Database access with SQL and SQLite/PostgreSQL",
      "Web API basics with FastAPI or Flask",
      "Automation scripts, testing basics, and mini-project portfolio",
    ],
    tools: ["Python", "FastAPI / Flask", "SQL", "Pandas", "Git", "pytest"],
    outcomes: [
      "Write maintainable Python scripts and simple backend APIs",
      "Solve common coding and logic problems with confidence",
      "Present a concise project portfolio during recruiter screens",
    ],
    faqs: [
      {
        question: "Is Python suitable for non-IT graduates?",
        answer:
          "Yes. Python is widely used as a first programming language and pairs well with operations, testing, and analytics paths.",
      },
      {
        question: "What career support is included?",
        answer:
          "You receive resume preparation, mentor feedback, mock interviews, and placement assistance when relevant roles open up.",
      },
    ],
    seoTitle: "Python Training in Bengaluru | BridgeBee",
    seoDescription:
      "Practical Python training in Bangalore with coding exercises, APIs, SQL, project guidance, resume prep, and mock interviews.",
  },
  {
    slug: "salesforce",
    title: "Salesforce",
    category: "it",
    order: 3,
    shortSummary:
      "CRM administration, data modeling, automation flows, and Apex/LWC orientation for Salesforce careers.",
    description:
      "Learn how organisations configure, automate, and maintain Salesforce CRM environments. We cover core administration, security models, Flow automation, reporting, and foundational developer concepts through realistic business scenarios.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner to Intermediate",
    durationLabel: "Structured cohort schedule",
    audience: "Graduates, CRM executives, and IT professionals exploring Salesforce",
    modules: [
      "CRM concepts, objects, fields, and relationship modeling",
      "User management, profiles, permission sets, and sharing rules",
      "Automation using Salesforce Flow and validation rules",
      "Reports, dashboards, and data import/export hygiene",
      "Introduction to Apex, SOQL, and Lightning Web Components",
    ],
    tools: ["Salesforce Platform", "Salesforce Flow", "SOQL", "Apex Basics", "Data Loader"],
    outcomes: [
      "Configure standard and custom Salesforce business workflows",
      "Design role-based access and actionable reporting dashboards",
      "Explain CRM administration scenarios clearly in interviews",
    ],
    faqs: [
      {
        question: "Does this cover Salesforce Admin or Developer topics?",
        answer:
          "It focuses on strong Admin foundations first, then introduces core developer concepts such as SOQL, Apex, and LWC orientation.",
      },
      {
        question: "Are certification fees included?",
        answer:
          "No. Third-party Salesforce exam fees are paid directly to Salesforce by the candidate if you choose to sit an exam.",
      },
    ],
    seoTitle: "Salesforce Training in Bengaluru | BridgeBee",
    seoDescription:
      "Salesforce CRM administration and foundational developer training in Bangalore with scenario projects, mentorship, and mock interviews.",
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "it",
    order: 4,
    shortSummary:
      "Responsive HTML, CSS, JavaScript, React, and backend integration built around accessible real-world layouts.",
    description:
      "Master modern web fundamentals without bloated abstractions. Learners build accessible, mobile-first interfaces, work with REST APIs, understand deployment workflows, and ship clean portfolio projects guided by mentors.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner Friendly",
    durationLabel: "Structured cohort schedule",
    audience: "Freshers, designers moving into code, and aspiring frontend/web developers",
    modules: [
      "Semantic HTML5, accessibility, and responsive CSS layouts",
      "Modern JavaScript (ES6+), async programming, and DOM workflows",
      "React components, state management, and routing",
      "Consuming REST APIs and basic Node/Express endpoints",
      "Performance hygiene, Git, and deployment fundamentals",
    ],
    tools: ["HTML / CSS", "JavaScript", "React", "Node.js", "Tailwind CSS", "Git"],
    outcomes: [
      "Build responsive, accessible websites from layout to deployment",
      "Debug browser, layout, and API integration issues methodically",
      "Prepare live project demos and structured interview answers",
    ],
    faqs: [
      {
        question: "Will I build projects I can share with employers?",
        answer:
          "Yes. Learners complete guided web projects and deploy clean, readable code repositories reviewed by mentors.",
      },
      {
        question: "Is this programme mobile-first and focused on modern standards?",
        answer:
          "Yes. Accessibility, semantic HTML, responsive design, and performance fundamentals are built into every module.",
      },
    ],
    seoTitle: "Web Development Training in Bengaluru | BridgeBee",
    seoDescription:
      "Learn HTML, CSS, JavaScript, React, and Node basics in Bangalore with practical projects, code reviews, and interview preparation.",
  },
  {
    slug: "software-testing",
    title: "Software Testing",
    category: "it",
    order: 5,
    shortSummary:
      "Manual QA, test design, API testing, SQL validation, and Selenium automation fundamentals.",
    description:
      "Prepare for QA and software testing teams with balanced training in manual testing discipline and practical automation. Cover test planning, defect lifecycles, API checks, database queries, and browser automation basics.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner Friendly",
    durationLabel: "Structured cohort schedule",
    audience: "Freshers, career switchers, and analysts entering QA & testing",
    modules: [
      "SDLC, STLC, Agile ceremonies, and QA mindset",
      "Test case design, traceability, and defect lifecycle management",
      "API testing with Postman and basic SQL validation",
      "Automation fundamentals with Selenium WebDriver",
      "CI basics, regression reporting, and mock QA interviews",
    ],
    tools: ["Jira concepts", "Postman", "SQL", "Selenium WebDriver", "TestNG / JUnit", "Git"],
    outcomes: [
      "Write clear, reproducible test cases and bug reports",
      "Validate REST APIs and underlying database records",
      "Build and run starter browser automation suites",
    ],
    faqs: [
      {
        question: "Can graduates from non-CS backgrounds learn Software Testing?",
        answer:
          "Yes. Manual QA and API testing provide an accessible entry point, followed by structured automation fundamentals.",
      },
      {
        question: "How do mock interviews work?",
        answer:
          "Mentors conduct realistic QA scenario rounds covering test design, defect triage, SQL, and basic automation questions.",
      },
    ],
    seoTitle: "Software Testing Training in Bengaluru | BridgeBee",
    seoDescription:
      "Manual and automation Software Testing training in Bangalore covering test design, Postman, SQL, Selenium, and mock QA interviews.",
  },
  {
    slug: "ai-ml",
    title: "AI & ML",
    category: "it",
    order: 6,
    shortSummary:
      "Practical machine learning foundations, Python data workflows, model evaluation, and applied AI concepts.",
    description:
      "Build a grounded understanding of applied machine learning without hype. Starting with Python, statistics, and exploratory data analysis, learners train, evaluate, and document supervised and unsupervised models alongside modern AI workflow fundamentals.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Intermediate / Guided Beginner",
    durationLabel: "Structured cohort schedule",
    audience: "Graduates and developers moving toward data science or applied AI roles",
    modules: [
      "Python for data: NumPy, Pandas, and visualization basics",
      "Probability, descriptive statistics, and feature preparation",
      "Supervised learning: regression, classification, and evaluation metrics",
      "Unsupervised learning and model validation hygiene",
      "Applied AI overview, prompt/evaluation basics, and capstone project",
    ],
    tools: ["Python", "NumPy", "Pandas", "scikit-learn", "Jupyter", "SQL"],
    outcomes: [
      "Clean datasets and evaluate baseline machine learning models responsibly",
      "Communicate model trade-offs, limitations, and metrics clearly",
      "Present a well-documented end-to-end project during interviews",
    ],
    faqs: [
      {
        question: "Do I need advanced calculus to start?",
        answer:
          "A comfort with high-school mathematics and willingness to learn practical Python and statistics is enough to begin.",
      },
      {
        question: "Does this cover generative AI topics as well?",
        answer:
          "Yes, we include an applied overview of modern LLM workflows, evaluation practices, and responsible usage alongside core ML.",
      },
    ],
    seoTitle: "AI & ML Training in Bengaluru | BridgeBee",
    seoDescription:
      "Grounded AI and Machine Learning training in Bangalore covering Python, statistics, scikit-learn, model evaluation, and guided projects.",
  },
  {
    slug: "data-engineering",
    title: "Data Engineering",
    category: "it",
    order: 7,
    shortSummary:
      "SQL mastery, ETL pipelines, data warehousing, Python workflows, and cloud data fundamentals.",
    description:
      "Learn how organisations move, transform, and maintain reliable analytical data. Emphasis is placed on strong SQL, dimensional modeling, Python ETL pipelines, orchestration concepts, and cloud warehouse workflows.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Intermediate / Guided Beginner",
    durationLabel: "Structured cohort schedule",
    audience: "Developers, SQL analysts, and graduates targeting data platform roles",
    modules: [
      "Advanced SQL, query tuning basics, and relational design",
      "Dimensional modeling: star schemas, facts, and dimensions",
      "Python ETL scripts, data quality checks, and schema validation",
      "Batch vs streaming concepts and orchestration basics",
      "Cloud storage, warehousing concepts, and capstone pipeline",
    ],
    tools: ["SQL", "Python", "PostgreSQL", "Git", "Cloud Storage Basics", "Pipeline Tools"],
    outcomes: [
      "Model clean analytical tables and write reliable SQL transformations",
      "Design repeatable ETL pipelines with validation and logging",
      "Explain data quality and pipeline trade-offs in interviews",
    ],
    faqs: [
      {
        question: "How is Data Engineering different from AI & ML?",
        answer:
          "Data Engineering focuses on building and maintaining reliable data pipelines and warehouses; AI & ML focuses on statistical modeling and prediction.",
      },
      {
        question: "Is SQL covered thoroughly?",
        answer: "Yes. Strong SQL and data modeling form the foundation of the entire curriculum.",
      },
    ],
    seoTitle: "Data Engineering Training in Bengaluru | BridgeBee",
    seoDescription:
      "Practical Data Engineering training in Bangalore covering SQL, ETL pipelines, data modeling, Python, and cloud warehousing basics.",
  },
  {
    slug: "aws-cloud",
    title: "AWS & Cloud",
    category: "it",
    order: 8,
    shortSummary:
      "Core AWS services, Linux networking basics, IAM security, deployment workflows, and cloud architecture hygiene.",
    description:
      "Understand how production applications are deployed, secured, and monitored on AWS. Learners practise identity management, compute, storage, networking, and cost-aware architecture fundamentals through guided labs.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner to Intermediate",
    durationLabel: "Structured cohort schedule",
    audience: "Graduates, support engineers, and developers building cloud foundations",
    modules: [
      "Linux CLI, SSH, and networking fundamentals",
      "AWS IAM, least-privilege security, and billing hygiene",
      "Compute & storage: EC2, S3, RDS basics, and load balancing",
      "VPC subnets, security groups, and deployment workflows",
      "Logging, monitoring, backup basics, and architecture review",
    ],
    tools: ["AWS Core Services", "Linux", "IAM", "EC2 / S3 / RDS", "VPC Basics", "Git"],
    outcomes: [
      "Deploy and secure a basic web application on AWS",
      "Apply least-privilege access and basic cost controls",
      "Answer foundational cloud support and DevOps interview questions",
    ],
    faqs: [
      {
        question: "Do I need an AWS account for labs?",
        answer:
          "Learners are guided through safe Free Tier setup and strict billing alert configuration before starting hands-on labs.",
      },
      {
        question: "Does BridgeBee guarantee AWS certification or placement?",
        answer:
          "No. Third-party certification exams and hiring decisions are independent. We provide structured preparation, labs, and placement assistance.",
      },
    ],
    seoTitle: "AWS & Cloud Training in Bengaluru | BridgeBee",
    seoDescription:
      "Hands-on AWS and Cloud training in Bangalore covering Linux, IAM, EC2, S3, VPC basics, security hygiene, and interview prep.",
  },
  {
    slug: "business-analyst",
    title: "Business Analyst",
    category: "finance",
    order: 9,
    shortSummary:
      "Requirements gathering, process mapping, SQL/Excel analysis, Agile user stories, and stakeholder communication.",
    description:
      "Bridge business goals and delivery teams with disciplined analysis skills. Learners practise writing clear BRDs, user stories, acceptance criteria, process diagrams, and data-backed recommendations through realistic case work.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner Friendly",
    durationLabel: "Structured cohort schedule",
    audience: "Commerce/management graduates, operations executives, and career switchers",
    modules: [
      "Business analysis lifecycle and stakeholder communication",
      "Requirement elicitation, BRDs, FRDs, and gap analysis",
      "Agile user stories, acceptance criteria, and backlog basics",
      "Process mapping (flowcharts/BPMN basics) and documentation hygiene",
      "Excel analysis, SQL fundamentals, and reporting presentations",
    ],
    tools: ["Excel", "SQL Basics", "Jira Concepts", "Process Mapping", "Presentation Decks"],
    outcomes: [
      "Draft structured requirement documents and Agile user stories",
      "Translate stakeholder discussions into clear action items",
      "Present analytical case studies confidently in interviews",
    ],
    faqs: [
      {
        question: "Do I need coding knowledge to become a Business Analyst?",
        answer:
          "Heavy coding is not required. Comfortable Excel skills and foundational SQL queries are sufficient for most entry-level analyst roles.",
      },
      {
        question: "What industries hire Business Analysts in Bengaluru?",
        answer:
          "IT services, SaaS product teams, banking operations, consulting, retail, and shared-service centres actively hire analysts.",
      },
    ],
    seoTitle: "Business Analyst Training in Bengaluru | BridgeBee",
    seoDescription:
      "Business Analyst training in Bangalore covering requirements gathering, Agile user stories, process mapping, Excel, SQL, and case practice.",
  },
  {
    slug: "financial-analyst",
    title: "Financial Analyst",
    category: "finance",
    order: 10,
    shortSummary:
      "Financial statements, ratio analysis, Excel modeling, forecasting basics, and executive reporting.",
    description:
      "Build practical financial analysis fluency rooted in accounting fundamentals and clean spreadsheet modeling. Learners interpret financial statements, prepare variance reports, and practise structured financial storytelling.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner to Intermediate",
    durationLabel: "Structured cohort schedule",
    audience: "B.Com, BBA, MBA Finance graduates, and junior finance professionals",
    modules: [
      "Three-statement mechanics: P&L, balance sheet, and cash flow",
      "Ratio analysis, margins, liquidity, and working capital review",
      "Advanced Excel: lookups, pivots, structured tables, and checks",
      "Budgeting, variance analysis, and basic forecasting models",
      "Reporting discipline, audit trails, and interview case drills",
    ],
    tools: ["Microsoft Excel", "Financial Modeling Templates", "Reporting Decks"],
    outcomes: [
      "Read and reconcile core financial statements accurately",
      "Build clean, error-checked Excel analysis workbooks",
      "Explain variances and business drivers concisely",
    ],
    faqs: [
      {
        question: "What background helps most for Financial Analyst training?",
        answer:
          "Basic accounting familiarity from commerce, finance, or economics coursework helps, though we revise statement fundamentals early.",
      },
      {
        question: "Will we work on realistic spreadsheets?",
        answer:
          "Yes. Every module includes structured Excel exercises reviewed for formula clarity and accuracy.",
      },
    ],
    seoTitle: "Financial Analyst Training in Bengaluru | BridgeBee",
    seoDescription:
      "Financial Analyst training in Bangalore covering statement analysis, Excel modeling, budgeting, variance reporting, and interview prep.",
  },
  {
    slug: "accounts-payable-receivable",
    title: "Accounts Payable & Receivable",
    category: "finance",
    order: 11,
    shortSummary:
      "End-to-end P2P and O2C workflows, invoice processing, reconciliations, GST/TDS awareness, and month-end routines.",
    description:
      "Prepare for finance operations and shared-service teams with practical Accounts Payable (P2P) and Accounts Receivable (O2C) training. Covers invoice verification, 3-way matching, collections, reconciliations, and disciplined documentation.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner Friendly",
    durationLabel: "Structured cohort schedule",
    audience: "Commerce graduates and accounting associates targeting corporate finance ops",
    modules: [
      "Procure-to-Pay (P2P): POs, GRNs, 3-way match, and invoice coding",
      "Order-to-Cash (O2C): billing, receipts, aging, and collections follow-up",
      "Bank, vendor, and customer account reconciliations",
      "Compliance awareness: TDS/GST basics and approval controls",
      "Month-end closing checklist, Excel hygiene, and mock interviews",
    ],
    tools: ["Excel", "ERP Concepts", "Reconciliation Workbooks", "GST/TDS Basics"],
    outcomes: [
      "Execute complete AP and AR operational checklists accurately",
      "Spot invoice mismatches and prepare clean aging summaries",
      "Communicate professionally with vendors, customers, and auditors",
    ],
    faqs: [
      {
        question: "Is this useful for MNC shared-service roles in Bengaluru?",
        answer:
          "Yes. P2P and O2C processes are central to global capability centres (GCCs) and corporate accounting teams across Bengaluru.",
      },
      {
        question: "Do you cover resume and interview prep?",
        answer:
          "Yes. Resume preparation, mock finance ops interviews, and placement assistance are included.",
      },
    ],
    seoTitle: "Accounts Payable & Receivable Training in Bengaluru | BridgeBee",
    seoDescription:
      "Practical AP/AR training in Bangalore covering P2P, O2C, 3-way matching, reconciliations, month-end close, and interview readiness.",
  },
  {
    slug: "sap-fico",
    title: "SAP FICO",
    category: "finance",
    order: 12,
    shortSummary:
      "SAP Financial Accounting and Controlling concepts, enterprise structure, GL/AP/AR, asset accounting, and cost centers.",
    description:
      "Build structured understanding of SAP FICO business processes used by mid-size and enterprise finance departments. Topics span enterprise structure, General Ledger, AP/AR integration, asset accounting basics, and Controlling fundamentals.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner to Intermediate",
    durationLabel: "Structured cohort schedule",
    audience: "Finance graduates, accountants, and professionals entering ERP roles",
    modules: [
      "ERP fundamentals and SAP enterprise structure overview",
      "General Ledger (FI-GL) configuration concepts and postings",
      "Accounts Payable (FI-AP) and Receivable (FI-AR) integration",
      "Asset accounting and period-end closing concepts",
      "Controlling (CO) basics: cost centres, profit centres, and reporting",
    ],
    tools: ["SAP FICO Concepts", "Process Flows", "Configuration Notes", "Excel"],
    outcomes: [
      "Map real accounting workflows onto SAP FICO modules",
      "Understand key integration points between finance and controlling",
      "Prepare structured functional answers for SAP FICO interviews",
    ],
    faqs: [
      {
        question: "Do I need accounting knowledge before learning SAP FICO?",
        answer:
          "Yes, basic bookkeeping and accounting familiarity makes it much easier to grasp configuration and posting logic.",
      },
      {
        question: "Is this programme affiliated with SAP SE?",
        answer:
          "No. BridgeBee is an independent training and placement provider. Any official SAP certification is administered separately by SAP.",
      },
    ],
    seoTitle: "SAP FICO Training in Bengaluru | BridgeBee",
    seoDescription:
      "Structured SAP FICO training in Bangalore covering GL, AP, AR, asset accounting, controlling basics, and interview preparation.",
  },
  {
    slug: "banking-finance-operations",
    title: "Banking & Finance Operations",
    category: "finance",
    order: 13,
    shortSummary:
      "Retail and corporate banking ops, KYC/AML awareness, trade finance basics, reconciliations, and client servicing.",
    description:
      "Get ready for operational roles across banks, NBFCs, fintechs, and financial capability centres. We focus on accuracy, compliance awareness, KYC/AML fundamentals, settlements, and structured communication.",
    mode: "Classroom (Bengaluru) & Live Online",
    level: "Beginner Friendly",
    durationLabel: "Structured cohort schedule",
    audience: "Graduates across commerce, economics, and management entering banking ops",
    modules: [
      "Banking products, retail vs corporate operations overview",
      "KYC, AML, CDD, and regulatory compliance awareness",
      "Payments, settlements, clearing, and reconciliation workflows",
      "Trade finance and loan operations fundamentals",
      "Audit readiness, professional email writing, and mock interviews",
    ],
    tools: ["Excel", "KYC/AML Checklists", "Reconciliation Sheets", "Operations SOPs"],
    outcomes: [
      "Understand core banking back-office and compliance workflows",
      "Perform accurate document checks and exception logging",
      "Answer banking operations and scenario questions clearly",
    ],
    faqs: [
      {
        question: "Are non-commerce graduates eligible?",
        answer:
          "Yes. Graduates with strong attention to detail and communication skills can enter banking operations with focused preparation.",
      },
      {
        question: "Does BridgeBee promise a bank job?",
        answer:
          "No. Hiring depends on employer criteria and interview performance. We support you with training, resume guidance, mock interviews, and placement assistance.",
      },
    ],
    seoTitle: "Banking & Finance Operations Training in Bengaluru | BridgeBee",
    seoDescription:
      "Banking and Finance Operations training in Bangalore covering KYC/AML, settlements, reconciliations, compliance, and mock interviews.",
  },
];

export const FALLBACK_JOBS: Job[] = [
  {
    slug: "java-full-stack-developer-bengaluru",
    title: "Java Full Stack Developer",
    category: "it",
    employmentType: "FULL_TIME",
    experienceRange: "0–3 years",
    location: "Bengaluru, Karnataka",
    workMode: "On-site",
    department: "Active Talent Pool",
    summary:
      "Register for Java & Spring Boot openings with hiring partners across Bengaluru. Freshers with strong projects and experienced developers welcome.",
    description:
      "BridgeBee is building a screened shortlist for full-time Java Full Stack openings across Bengaluru technology teams. Candidates should be comfortable with Core Java, REST APIs, relational databases, and modern frontend basics. Shortlisted profiles are shared with hiring managers after a quick screening conversation.",
    responsibilities: [
      "Develop and maintain backend APIs using Java and Spring Boot",
      "Design clean relational database schemas and write reliable SQL",
      "Collaborate on responsive web interfaces and API integration",
      "Participate in code reviews, testing, and issue resolution",
    ],
    requirements: [
      "Working knowledge of Core Java, OOP, and Spring Boot",
      "Familiarity with SQL (MySQL or PostgreSQL) and Git",
      "Basic frontend understanding (HTML, CSS, JavaScript, or React)",
      "Clear communication and demonstrable project work",
    ],
    postedAt: "2026-12-01T00:00:00.000Z",
    published: true,
  },
  {
    slug: "accounts-payable-associate-bengaluru",
    title: "Accounts Payable / Finance Ops Associate",
    category: "finance",
    employmentType: "FULL_TIME",
    experienceRange: "0–2 years",
    location: "Bengaluru, Karnataka",
    workMode: "Hybrid",
    department: "Active Talent Pool",
    summary:
      "Apply for P2P, invoice processing, and reconciliation roles in Bengaluru finance operations and corporate accounting teams.",
    description:
      "We are accepting profiles for Accounts Payable and Finance Operations roles across corporate and shared-service teams in Bengaluru. Ideal candidates bring strong attention to detail, spreadsheet hygiene, and foundational knowledge of invoice matching and vendor reconciliations.",
    responsibilities: [
      "Verify vendor invoices against purchase orders and goods receipts",
      "Maintain accurate vendor ledgers and perform periodic reconciliations",
      "Coordinate internally to resolve billing discrepancies cleanly",
      "Support month-end closing checklists and audit documentation",
    ],
    requirements: [
      "Graduate in Commerce, Accounting, Finance, or related field",
      "Comfort with Microsoft Excel (formulas, lookups, pivot basics)",
      "Understanding of AP/AR workflows and TDS/GST fundamentals",
      "Reliable written and verbal communication skills",
    ],
    postedAt: "2026-12-05T00:00:00.000Z",
    published: true,
  },
  {
    slug: "software-testing-qa-engineer-bengaluru",
    title: "Software Testing / QA Engineer",
    category: "it",
    employmentType: "FULL_TIME",
    experienceRange: "1–4 years",
    location: "Bengaluru, Karnataka",
    workMode: "Hybrid",
    department: "Active Talent Pool",
    summary:
      "Submit your resume for manual QA, API testing, and Selenium automation requirements in Bengaluru.",
    description:
      "BridgeBee supports permanent IT staffing for quality assurance teams seeking thorough testers who understand both manual test design and practical automation. Share your latest PDF or DOCX resume to be considered for current and upcoming QA mandates.",
    responsibilities: [
      "Prepare structured test plans, test cases, and regression checklists",
      "Validate REST APIs and database state alongside UI checks",
      "Document reproducible defects and collaborate on fixes",
      "Automate repeatable user flows where appropriate",
    ],
    requirements: [
      "Hands-on manual testing experience and STLC understanding",
      "Familiarity with API testing (Postman) and basic SQL",
      "Exposure to Selenium WebDriver or similar automation tools is a plus",
      "Structured analytical mindset and clear reporting",
    ],
    postedAt: "2026-12-10T00:00:00.000Z",
    published: true,
  },
];

export const FALLBACK_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-it-training-in-bengaluru",
    title: "How to Choose an IT Training Programme in Bengaluru Without Falling for Hype",
    category: "Career Guidance",
    excerpt:
      "A straightforward checklist for evaluating syllabus depth, mentorship, project reviews, and honest placement support before enrolling.",
    author: "BridgeBee Editorial",
    readingMinutes: 4,
    publishedAt: "2026-12-02T00:00:00.000Z",
    seoTitle: "How to Choose IT Training in Bengaluru | BridgeBee",
    seoDescription:
      "A practical guide for students and professionals in Bangalore evaluating IT training programmes, mentors, projects, and placement support.",
    content: `Choosing a training programme in Bengaluru can feel overwhelming. Every street and ad feed promises fast results, sweeping packages, and guaranteed jobs. A calmer approach saves both time and money.

### 1. Look past slogans to the actual syllabus
Ask to see the week-by-week topics and tools. Strong programmes focus on durable fundamentals—problem solving, SQL, version control, testing, and clear architecture—not just buzzwords.

### 2. Ask how projects are reviewed
Building a tutorial clone rarely prepares you for an interview. Check whether mentors actually review your code, question your trade-offs, and expect you to explain every module clearly.

### 3. Be cautious of "guaranteed job" promises
No training centre controls an employer's hiring bar. Trust teams that talk plainly about what they *do* control: structured practice, honest feedback, resume preparation, mock interviews, and connecting prepared candidates to relevant openings.

### 4. Practise interviews early
Many capable learners struggle not with knowledge, but with explaining it aloud under time pressure. Consistent mock interviews turn quiet preparation into calm clarity.`,
  },
  {
    slug: "finance-operations-careers-in-bengaluru",
    title: "Building a Career in Finance Operations, AP/AR, and SAP FICO in Bengaluru",
    category: "Finance & Business",
    excerpt:
      "Why global capability centres and growing companies in Bangalore value fundamentals in P2P, O2C, reconciliations, and ERP discipline.",
    author: "BridgeBee Editorial",
    readingMinutes: 4,
    publishedAt: "2026-12-08T00:00:00.000Z",
    seoTitle: "Finance Operations & SAP FICO Careers in Bengaluru | BridgeBee",
    seoDescription:
      "Explore career foundations in Accounts Payable, Receivable, Financial Analysis, and SAP FICO across Bengaluru finance teams.",
    content: `Bengaluru is well known for software engineering, yet its finance and business operations ecosystem is equally active. Corporate headquarters, fintechs, and global capability centres rely on disciplined professionals to keep ledgers accurate and audits clean.

### Start with process clarity
Whether your interest lies in Accounts Payable (P2P), Accounts Receivable (O2C), or Banking Operations, interviewers check whether you truly understand the end-to-end flow: how documents match, where exceptions arise, and how controls prevent errors.

### Treat Excel as a craft
Clean formulas, sensible checks, reconciliation templates, and concise summaries immediately differentiate an entry-level candidate from a crowd of generic resumes.

### Connect accounting to systems
Tools like SAP FICO only make sense when anchored to accounting fundamentals. Learn *why* a posting hits a particular account before memorising transaction codes.`,
  },
  {
    slug: "fresher-resume-checklist-it-and-finance",
    title: "A Quiet, Honest Resume Checklist for Freshers Applying in Bengaluru",
    category: "Resume & Interviews",
    excerpt:
      "Strip out filler phrases, highlight real project decisions, and make your resume effortless for recruiters to scan in 20 seconds.",
    author: "BridgeBee Editorial",
    readingMinutes: 3,
    publishedAt: "2026-12-14T00:00:00.000Z",
    seoTitle: "Fresher Resume Checklist for IT & Finance Jobs | BridgeBee",
    seoDescription:
      "Simple, recruiter-friendly resume tips for fresh graduates applying to IT, testing, and finance operations roles in Bengaluru.",
    content: `A strong fresher resume doesn't need multi-column templates, skill progress bars, or paragraphs of borrowed objectives. It needs calm structure and verifiable detail.

### Lead with evidence, not adjectives
Replace phrases like "hardworking team player" with two lines showing what you actually built, reconciled, tested, or analysed—and which tools you used.

### Keep formatting boring and accessible
Single column, readable sans-serif font, consistent dates, and a clean PDF file. Simple layouts parse reliably across applicant tracking systems and read smoothly on a phone screen.

### Tailor without exaggerating
Reorder your projects and skills to match the role you are applying for, and never list a tool you cannot comfortably discuss in a five-minute technical screen.`,
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Does BridgeBee promise a guaranteed job?",
    answer:
      "No. Hiring decisions always rest with employers and depend on individual readiness and interview performance. We focus on what we can genuinely deliver: structured training, project guidance, resume preparation, mock interviews, and honest placement assistance.",
  },
  {
    question: "Are classes available offline in Bengaluru and online?",
    answer:
      "Yes. Programmes are offered in classroom sessions in Bengaluru alongside live online options so learners can choose what fits their schedule.",
  },
  {
    question: "Who can join IT or Finance & Business training?",
    answer:
      "Fresh graduates, final-year students, and working professionals looking to build or update skills across software, testing, cloud, data, or finance operations.",
  },
  {
    question: "How can employers partner with BridgeBee for hiring?",
    answer:
      "Use the hiring request form on our Recruitment & Placement page or contact us directly at info@BridgeBee.com or +91 6363419153 for IT, non-IT, permanent staffing, fresher, and experienced requirements.",
  },
];

export const LANDING_PAGES: LandingPageConfig[] = [
  {
    slug: "java-full-stack-bengaluru",
    eyebrow: "Bengaluru Training Cohort",
    headline: "Java Full Stack training built around real projects and clear code.",
    subheadline:
      "Core Java, Spring Boot, SQL, and React taught with mentor reviews, resume preparation, and mock interviews in Bengaluru.",
    interestDefault: "Java Full Stack",
    seoTitle: "Java Full Stack Training in Bengaluru — Enquire | BridgeBee",
    seoDescription:
      "Enquire for upcoming Java Full Stack training batches in Bangalore. Hands-on projects, mentorship, resume prep, and mock interviews.",
    highlights: [
      { title: "Core Java to Spring Boot", detail: "OOP, collections, REST APIs, validation, and database modeling." },
      { title: "Frontend & API integration", detail: "Modern HTML, CSS, JavaScript, and React basics connected to live endpoints." },
      { title: "Interview readiness", detail: "Resume refinement, code review sessions, and mock technical rounds." },
    ],
    faqs: [
      {
        question: "Who is this Java Full Stack batch for?",
        answer: "Fresh graduates and junior developers aiming for backend or full stack roles in Bengaluru.",
      },
      {
        question: "Do you offer placement assistance?",
        answer: "Yes. We provide honest placement assistance, resume help, and mock interviews — without making false job-guarantee claims.",
      },
    ],
  },
  {
    slug: "finance-training-bengaluru",
    eyebrow: "Finance & Business Track",
    headline: "Practical Finance & Business training for corporate careers in Bengaluru.",
    subheadline:
      "Focused cohorts in Business Analysis, Financial Analysis, AP/AR, SAP FICO, and Banking Operations.",
    interestDefault: "Business Analyst",
    seoTitle: "Finance & Business Analyst Training in Bengaluru | BridgeBee",
    seoDescription:
      "Explore practical Business Analyst, Financial Analyst, AP/AR, SAP FICO, and Banking Operations training in Bangalore.",
    highlights: [
      { title: "Accounting & process depth", detail: "Clear P2P, O2C, reconciliation, and statement analysis foundations." },
      { title: "Spreadsheet & ERP fluency", detail: "Practical Excel discipline, SQL basics, and SAP FICO process mapping." },
      { title: "Structured career prep", detail: "Recruiter-ready resumes, mock interviews, and honest placement assistance." },
    ],
    faqs: [
      {
        question: "Can fresh B.Com, BBA, or MBA graduates join?",
        answer: "Yes. The curriculum begins with core fundamentals and builds step by step into corporate workflows.",
      },
      {
        question: "How do I get syllabus and batch timing details?",
        answer: "Submit your name, phone number, and preferred track above, or message us on WhatsApp at +91 6363419153.",
      },
    ],
  },
  {
    slug: "hire-talent-bengaluru",
    eyebrow: "Employer Recruitment Desk",
    headline: "IT & Non-IT hiring support across Bengaluru.",
    subheadline:
      "Permanent staffing for fresher and experienced roles with calm screening and straightforward communication.",
    interestDefault: "Hire Candidates (Employer)",
    seoTitle: "IT & Non-IT Recruitment Agency in Bengaluru | BridgeBee",
    seoDescription:
      "Partner with BridgeBee for permanent staffing, IT recruitment, non-IT hiring, and fresher or experienced talent across Bangalore.",
    highlights: [
      { title: "IT & Non-IT coverage", detail: "Engineering, QA, cloud, Salesforce, data, finance ops, and business roles." },
      { title: "Screened shortlists", detail: "Profiles matched against role basics before reaching your hiring panel." },
      { title: "Fresher & lateral hiring", detail: "Flexible support whether you are building a graduate cohort or filling a key seat." },
    ],
    faqs: [
      {
        question: "How quickly can we share a job description?",
        answer: "Share your name and phone number here, or use the detailed employer form on our Recruitment & Placement page.",
      },
      {
        question: "Do you handle permanent staffing?",
        answer: "Yes, permanent staffing for both IT and non-IT positions in Bengaluru is a core service.",
      },
    ],
  },
];
