export const PROFILE = {
  name: 'Lokesh Nalamothu',
  shortName: 'Lokesh Nalamothu',
  initials: 'LN',
  headline: 'Full-Stack Software Engineer (MERN & Java) | AI/ML Systems Builder',
  tagline:
    'Architecting production MERN & Spring Boot backends, multi-agent AI workflows, and cloud-deployed systems with clean engineering discipline.',
  availability: 'Available for SWE & Full-Stack Roles',
  location: 'Hyderabad, Telangana, India',
  email: 'lokeshnalamothu89@gmail.com',
  phone: '+91-9490948789',
  githubUsername: 'NalamothuLokesh',
  githubUrl: 'https://github.com/NalamothuLokesh',
  linkedinHandle: 'lokesh-nalamothu',
  linkedinUrl: 'https://in.linkedin.com/in/lokesh-nalamothu',
  resumePath: '/Lokesh_Resume.pdf',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Malla Reddy University',
    location: 'Hyderabad, India',
    period: '2023 – Present',
    cgpa: '8.10+ / 10',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Object-Oriented Programming',
      'Software Project Management',
    ],
  },
  heroMetrics: [
    {
      id: 'internships',
      value: '2+ Internships',
      label: 'Qveto Tech (Lead) & Infosys Springboard 7.0',
      accent: 'cyan',
    },
    {
      id: 'hackathons',
      value: '10+ Hackathons & Builds',
      label: 'National Hackathons, Promptathons & Cloud Arcade',
      accent: 'emerald',
    },
    {
      id: 'location',
      value: 'Hyderabad, India',
      label: 'Open to SWE & Full-Stack Roles',
      accent: 'sky',
    },
  ],
};

export const TECH_STACK = [
  {
    category: 'Languages',
    description: 'Core algorithmic problem solving & polyglot application logic',
    accent: 'cyan',
    items: ['Java (DSA)', 'Python', 'JavaScript (ES6+)', 'SQL'],
  },
  {
    category: 'Frontend & Mobile',
    description: 'Accessible, responsive interfaces and cross-platform experiences',
    accent: 'emerald',
    items: ['React.js', 'React Native (Expo)', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend & Databases',
    description: 'Normalized relational schemas, NoSQL stores & resilient REST APIs',
    accent: 'sky',
    items: [
      'Node.js',
      'Express.js',
      'Spring Boot',
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'REST APIs',
    ],
  },
  {
    category: 'AI & Cloud Tooling',
    description: 'LLM orchestration, RAG pipelines & cloud deployment workflows',
    accent: 'violet',
    items: [
      'Local LLMs (Ollama)',
      'Gemini API',
      'Groq API',
      'Google Cloud',
      'Git / GitHub',
      'Vercel',
      'Render',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'qveto',
    role: 'Group Lead & Web Development Intern',
    organization: 'Qveto Technologies',
    period: 'Team Leadership & Client Delivery',
    type: 'Leadership & Backend Architecture',
    location: 'Hyderabad, India',
    badge: 'Group Lead (5-Member Team)',
    summary:
      'Led backend architecture, relational & NoSQL database schema design, and API delivery while coordinating a 5-member engineering squad across multiple client web applications.',
    highlights: [
      'Designed normalized backend schemas, JWT-secured REST endpoints, and modular service layers for rapid client delivery.',
      'Mentored and coordinated a 5-member team across sprint planning, Git code reviews, and production deployment handoffs.',
      'Standardized API error contracts and environment configurations to cut integration friction between frontend and backend developers.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'Git'],
  },
  {
    id: 'infosys',
    role: 'Java Full-Stack & AI Virtual Intern',
    organization: 'Infosys Springboard (Internship 7.0)',
    period: 'June 2026 – September 2026',
    type: 'Enterprise Agile Internship',
    location: 'Remote / Hybrid',
    badge: 'Internship 7.0',
    summary:
      'Engineered an Autonomous Property Research & Real Estate Risk Intelligence System in an Agile environment using Java Spring Boot, React/Next.js, PostgreSQL, and Groq AI.',
    highlights: [
      'Built a six-factor algorithmic risk engine evaluating legal, zoning, flood, tax, valuation, and environmental datasets into BUY/NEGOTIATE/AVOID verdicts.',
      'Integrated Groq LLaMA 3.3 70B via Spring WebFlux Server-Sent Events (SSE) for low-latency streaming due-diligence chat.',
      'Implemented multilingual support (i18next), role-based access control (JWT + OAuth2), and automated iText 7 PDF report generation.',
    ],
    tech: ['Java 17', 'Spring Boot', 'React.js', 'PostgreSQL', 'Groq API', 'Tailwind CSS'],
  },
  {
    id: 'aicte-eduskills',
    role: 'AI-ML & MERN Virtual Intern',
    organization: 'AICTE EduSkills & Kodacy (SPACE)',
    period: 'October 2025 – June 2026',
    type: 'Verified Industry Virtual Internships',
    location: 'Remote',
    badge: 'Grade O (Outstanding)',
    summary:
      'Completed multi-track virtual internships in Artificial Intelligence & Machine Learning (supported by Google for Developers India Edu Program) and MERN Full Stack Development.',
    highlights: [
      'Earned Grade O (Outstanding, 90–100) in the 10-week AICTE–EduSkills AI-ML Virtual Internship supported by Google for Developers.',
      'Delivered end-to-end MERN stack project modules during the 8-week EduSkills Academy Full Stack Virtual Internship (Grade A).',
      'Completed Kodacy SPACE 30-day AI & Machine Learning internship focusing on applied classification and data preprocessing pipelines.',
    ],
    tech: ['Python', 'Machine Learning', 'MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 'hackathons-community',
    role: 'Hackathon Builder & Tech Community Contributor',
    organization: 'National Hackathons, T-Works & Google Cloud Arcade',
    period: '2024 – 2026',
    type: 'Hackathons & Ecosystem',
    location: 'Hyderabad & National',
    badge: '10+ Builds & Events',
    summary:
      'Active builder across 24-hour hackathons, space-tech challenges, open-source sprints, and hardware/AI maker meetups in Hyderabad.',
    highlights: [
      'Competed in Bharatiya Antariksh Hackathon, RAMpage v2.6 (24-hour hackathon at KLH University), and MRUH Hackathon 2K25.',
      'Participated in Hacktoberfest open-source contributions, Promptathons, and Google Cloud Skills Arcade cloud labs.',
      'Engaged with the Hyderabad builder ecosystem at TRIBE MEET 2026 hosted at T-Works Hyderabad.',
    ],
    tech: ['Rapid Prototyping', 'Google Cloud', 'AI Agents', 'Open Source', 'System Design'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack MERN',
  'AI & LLM Systems',
  'Mobile & Cloud',
];

export const PROJECTS = [
  {
    id: 'codesense',
    title: 'CodeSense',
    subtitle: 'AI-Powered Code Review & Technical Documentation Platform',
    tagline:
      'Automates full-codebase audits, generates 18–22 section architectural specifications with Mermaid flowcharts, and powers source-cited RAG chat.',
    categories: ['AI & LLM Systems', 'Full-Stack MERN', 'Mobile & Cloud'],
    architectureTag: 'MERN + Python RAG + Local Ollama / Gemini',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-emerald-500/20',
    accentColor: 'cyan',
    metrics: [
      '18–22 Section Codebase Audits',
      'ChromaDB RAG Chat',
      'Live on Vercel',
    ],
    tech: [
      'React (Vite)',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Python RAG',
      'Ollama / Gemini API',
      'ChromaDB',
    ],
    githubUrl: 'https://github.com/NalamothuLokesh/Codesense',
    liveUrl: 'https://codesense-lake.vercel.app',
    problem:
      'Engineering teams struggle with incomplete documentation, delayed peer code reviews, and hidden OWASP security flaws across fast-moving repositories.',
    solution:
      'Built a multi-tier analysis engine that clones GitHub repositories or local workspaces, maps module boundaries into live Mermaid.js diagrams, runs OWASP/complexity checks, and indexes chunks into ChromaDB for interactive natural-language Q&A.',
    architectureFlow: [
      'React + TypeScript Studio UI submits GitHub Repo URL or workspace path',
      'Node.js/Express Gateway manages JWT/Google OAuth2 auth, OTP onboarding & job queues',
      'Python AI Engine parses AST/high-signal files & embeds context into ChromaDB',
      'Local Ollama (qwen2.5:3b) or Gemini/Groq synthesizes 18+ section specs & RAG answers',
    ],
    highlights: [
      'Multi-stage sequential AI review pipeline covering entry points, schemas, controllers, and middleware.',
      'Automated Mermaid.js architectural maps and categorized severity issues (Critical, Major, Minor, Info).',
      'Supports both local privacy-first Ollama models and cloud Gemini/Groq inference.',
    ],
  },
  {
    id: 'smart-ats',
    title: 'Smart ATS (SR&ATS)',
    subtitle: 'Enterprise-Grade Smart Recruitment & Applicant Tracking System',
    tagline:
      'Full-stack recruitment platform with a 6-stage Kanban pipeline, candidate scoring, Cmd+K command palette, private resume vault, and strict RBAC.',
    categories: ['Full-Stack MERN'],
    architectureTag: 'Full-Stack REST + RBAC + Kanban Engine',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    accentColor: 'emerald',
    metrics: [
      '6-Stage Kanban Pipeline',
      '3-Role Strict RBAC',
      'Cmd+K Command Palette',
    ],
    tech: [
      'React (Vite)',
      'Node.js',
      'Express.js',
      'MySQL 8.0 / MongoDB',
      'Multer Storage',
      'JWT RBAC',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/NalamothuLokesh/smart-recruitment-ats',
    liveUrl: null,
    problem:
      'High-velocity hiring teams lose candidate context across spreadsheets, manual interview notes, and fragmented resume folders without audit trails.',
    solution:
      'Engineered an end-to-end ATS uniting candidates, HR recruiters, and admins with validated Kanban transitions, weighted 1–5 interview scorecards, automated offer generation, and real-time hiring SLA KPIs.',
    architectureFlow: [
      'React (Vite) dual-theme shell with Cmd+K palette & responsive drawer workflows',
      'Express.js REST API enforcing JWT RBAC across ADMIN, HR & CANDIDATE roles',
      'Multer private disk storage validating PDF/DOCX resumes with strict MIME guards',
      'Normalized relational schema storing requisitions, Kanban states, scorecards & audit logs',
    ],
    highlights: [
      '6-stage recruitment Kanban (APPLIED -> SCREENING -> INTERVIEW -> SELECTED -> OFFERED -> HIRED) with required rejection rationales.',
      'Real-time executive KPIs: conversion funnel, time-to-hire, and offer acceptance analytics.',
      'Keyboard-first Command Palette (Ctrl+K / Cmd+K) and persistent theme engine.',
    ],
  },
  {
    id: 'real-estate-risk',
    title: 'Real Estate Risk Intelligence',
    subtitle: 'Autonomous Property Research & Due Diligence Platform',
    tagline:
      'Infosys Springboard 7.0 flagship platform aggregating multi-source property records to compute 6-factor risk scores and stream Groq AI verdicts.',
    categories: ['AI & LLM Systems', 'Mobile & Cloud'],
    architectureTag: 'Java Spring Boot + Next.js + Groq LLaMA 3.3',
    gradient: 'from-sky-500/20 via-indigo-500/10 to-cyan-500/20',
    accentColor: 'sky',
    metrics: [
      '6-Factor Risk Engine',
      'Groq SSE ~500 tok/s',
      'iText 7 PDF Dossiers',
    ],
    tech: [
      'Java 17',
      'Spring Boot',
      'React / Next.js',
      'PostgreSQL',
      'Groq API (LLaMA 3.3 70B)',
      'i18next',
      'Bucket4j + JWT',
    ],
    githubUrl: 'https://github.com/AkshayAlgoX/due-deligence-platform',
    liveUrl: 'https://due-deligence-platform.vercel.app',
    problem:
      'Property due diligence traditionally requires weeks of manual checks across tax liens, zoning setbacks, FEMA flood maps, and legal encumbrances.',
    solution:
      'Built an automated due-diligence platform during Infosys Springboard 7.0 that fuses six risk dimensions into a 0–100 composite score, delivers BUY/NEGOTIATE/AVOID verdicts, and streams source-grounded AI answers.',
    architectureFlow: [
      'Next.js / React frontend with Leaflet mapping, Recharts telemetry & i18next localization',
      'Spring Boot 4 REST & WebFlux SSE backend protected by JWT, Google OAuth2 & Bucket4j',
      'Six-Factor Risk Scorer (Legal, Zoning, Flood, Tax, Valuation, Environmental) + PostgreSQL',
      'Groq LLaMA 3.3 70B streaming assistant + iText 7 / JFreeChart automated PDF dossier export',
    ],
    highlights: [
      'Real-time Server-Sent Events (SSE) AI due-diligence chat grounded in retrieved property dossiers.',
      'Automated PDF & Excel report generation with embedded JFreeChart risk spectrum visualizations.',
      'Production security with stateless JWT, OAuth2 verification, and Bucket4j rate limiting.',
    ],
  },
  {
    id: 'urbanspot',
    title: 'UrbanSpot',
    subtitle: 'Smart Parking Spot Rental & Booking Platform',
    tagline:
      'Cloud-deployed MERN marketplace connecting urban apartment owners with drivers for hourly, daily, and monthly parking reservations.',
    categories: ['Full-Stack MERN', 'Mobile & Cloud'],
    architectureTag: 'MERN Stack + MongoDB Atlas + Render',
    gradient: 'from-amber-500/15 via-emerald-500/10 to-cyan-500/20',
    accentColor: 'emerald',
    metrics: [
      'Role-Based Marketplace',
      'Real-Time Slot Tracking',
      'MongoDB Atlas Cloud',
    ],
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'JWT Auth',
      'REST APIs',
      'Render',
    ],
    githubUrl: 'https://github.com/NalamothuLokesh/UrbanSpot',
    liveUrl: null,
    problem:
      'Dense urban neighborhoods suffer from acute parking shortages while residential apartment spots sit idle during work hours.',
    solution:
      'Developed a MERN-stack rental platform enabling verified owners to monetize unused parking slots with dynamic search filters, live availability status, and flexible booking durations.',
    architectureFlow: [
      'React UI with city, spot-type & price-range filtering and booking management',
      'Express.js REST API with JWT authentication for Owner, Renter & Admin roles',
      'MongoDB Atlas storing spot inventory, booking windows & verified user reviews',
    ],
    highlights: [
      'Real-time availability tracking with conflict-free hourly, daily, and monthly reservation slots.',
      'Owner listing dashboard plus renter review and rating workflows.',
      'Cloud-ready deployment architecture targeting MongoDB Atlas and Render.',
    ],
  },
  {
    id: 'supportbridge',
    title: 'SupportBridge',
    subtitle: 'SmartRoute AI — Support Ticket Classification & SLA Routing',
    tagline:
      'Machine learning ticket triage system predicting support category and urgency to automate team assignment and SLA enforcement.',
    categories: ['AI & LLM Systems', 'Mobile & Cloud'],
    architectureTag: 'Python ML + Streamlit Cloud',
    gradient: 'from-violet-500/20 via-cyan-500/10 to-emerald-500/15',
    accentColor: 'cyan',
    metrics: [
      '4-Class ML Classifier',
      'Automated SLA Timers',
      'Batch Ticket Triage',
    ],
    tech: [
      'Python',
      'Scikit-Learn / NLP',
      'Streamlit',
      'Batch Processing',
      'Cloud Deployment',
    ],
    githubUrl: 'https://github.com/NalamothuLokesh/SupportBridge',
    liveUrl: 'https:supportbridge.streamlit.app/',
    problem:
      'Manual ticket triage creates bottlenecks for support teams, delaying critical incidents and violating customer SLAs.',
    solution:
      'Created an ML classification and routing engine that predicts both issue category (Account, Billing, Technical, Feature) and urgency (Critical 1h to Low 24h) with confidence scoring.',
    architectureFlow: [
      'Interactive Streamlit dashboard supporting single-ticket & batch CSV ingestion',
      'Pre-trained NLP/ML inference pipeline outputting Category, Urgency & Confidence',
      'Dynamic Routing Engine assigning agents by specialization, workload & SLA deadline',
    ],
    highlights: [
      'Eliminates manual ticket sorting with automated SLA deadline calculation (1h / 4h / 8h / 24h).',
      'Real-time team workload distribution and confidence telemetry charts.',
      'Supports high-volume batch ticket processing.',
    ],
  },
  {
    id: 'bookmymockinterview',
    title: 'BookMyMockInterview',
    subtitle: '1-on-1 Technical Mock Interview Scheduling Platform',
    tagline:
      'Full-stack MERN platform connecting candidates with industry interviewers across DSA, Frontend, Backend, System Design, and DevOps.',
    categories: ['Full-Stack MERN'],
    architectureTag: 'MERN Stack + Role Workflows',
    gradient: 'from-cyan-500/15 via-blue-500/15 to-indigo-500/20',
    accentColor: 'sky',
    metrics: [
      '8 Tech Domains',
      '3-Role RBAC',
      'Automated Slot Booking',
    ],
    tech: ['React (Vite)', 'Node.js', 'Express.js', 'MongoDB', 'JWT + bcrypt'],
    githubUrl: 'https://github.com/NalamothuLokesh/BookMyMockInterview',
    liveUrl: null,
    problem:
      'Students preparing for software engineering interviews struggle to find structured, domain-specific mock sessions with clear scheduling.',
    solution:
      'Built a role-aware scheduling platform for Interviewees, Interviewers, and Admins with domain filtering, availability management, and secure JWT/bcrypt authentication.',
    architectureFlow: [
      'React + Vite responsive UI with domain filters (DSA, System Design, Fullstack, DevOps)',
      'Express API managing interviewer availability slots & booking state transitions',
      'MongoDB persistence with bcrypt hashing & password reset workflows',
    ],
    highlights: [
      'Dedicated portals for Interviewees, Interviewers, and Platform Admins.',
      'Domain-based discovery across 8 engineering specializations.',
    ],
  },
  {
    id: 'farmeasy',
    title: 'FarmEasy',
    subtitle: 'Java Desktop Agricultural Operations & Payroll System',
    tagline:
      'Structured Java Swing + MySQL management suite handling farm workforce payroll, deductions, location tracking, and gross profit analytics.',
    categories: ['Mobile & Cloud'],
    architectureTag: 'Java Swing + MySQL Relational DB',
    gradient: 'from-emerald-500/20 via-lime-500/10 to-teal-500/15',
    accentColor: 'emerald',
    metrics: [
      'MySQL Relational Core',
      'Payroll & Profit Engine',
      'Multi-Location Ops',
    ],
    tech: ['Java', 'Swing', 'MySQL', 'JDBC', 'OOP Architecture'],
    githubUrl: 'https://github.com/NalamothuLokesh/FarmEasy',
    liveUrl: null,
    problem:
      'Multi-location farm operations often rely on disconnected paper ledgers for worker attendance, deductions, and seasonal expense tracking.',
    solution:
      'Architected a Java Swing desktop suite backed by MySQL to unify employee payroll, expense categorization, location tracking, and profit margin reporting.',
    architectureFlow: [
      'Role-authenticated Java Swing desktop interface with modular operations views',
      'JDBC data access layer handling transactional payroll, expense & deduction queries',
      'Normalized MySQL database powering multi-location profit analytics',
    ],
    highlights: [
      'End-to-end salary calculation engine accounting for deductions and allowances.',
      'Clean OOP separation between UI screens, business rules, and MySQL persistence.',
    ],
  },
];

export const CERTIFICATE_CATEGORIES = [
  'All',
  'Internships',
  'Cloud & AI',
  'Hackathons',
];

export const CERTIFICATES = [
  {
    id: 'infosys-springboard-7',
    title: 'Internship 7.0 (B1): Autonomous Property Research & Real Estate Risk Intelligence',
    issuer: 'Infosys Springboard · Infosys Limited',
    date: 'Jun – Aug 2026 (Issued Oct 14, 2026)',
    category: 'Internships',
    tags: ['Internships', 'Cloud & AI'],
    badge: 'Infosys Verified Completion',
    credentialId: 'verify.onwingspan.com',
    fileType: 'pdf',
    filePath: '/certificates/Infosys Springboard Internship Completion Certificate.pdf',
    description:
      'Certificate of Completion for Internship 7.0 (B1), building the Autonomous Property Research and Real Estate Risk Assessment Intelligence System.',
  },
  {
    id: 'eduskills-aiml',
    title: 'AI-ML Virtual Internship (10 Weeks)',
    issuer: 'AICTE – EduSkills & Google for Developers',
    date: 'Jan – Mar 2026',
    category: 'Internships',
    tags: ['Internships', 'Cloud & AI'],
    badge: 'Grade O (Outstanding · 90–100)',
    credentialId: '4d5882acfeee8139d00a',
    fileType: 'pdf',
    filePath: '/certificates/Eduskills AIML Internship.pdf',
    description:
      'Completed the 10-week AI-ML Virtual Internship supported by the Google for Developers India Edu Program with the highest Grade O distinction.',
  },
  {
    id: 'eduskills-mern',
    title: 'MERN Full Stack Development With Project Virtual Internship',
    issuer: 'AICTE – EduSkills Academy',
    date: 'Apr – Jun 2026',
    category: 'Internships',
    tags: ['Internships'],
    badge: 'Grade A · 8-Week Project Track',
    credentialId: '4e62890be1c0ae38ecea',
    fileType: 'pdf',
    filePath: '/certificates/MERN full Stack Development With Project Virtual Internship.pdf',
    description:
      '8-week project-based virtual internship building full-stack MongoDB, Express.js, React.js, and Node.js applications.',
  },
  {
    id: 'kodacy-aiml',
    title: 'Artificial Intelligence & Machine Learning Internship',
    issuer: 'Kodacy & SPACE (AICTE)',
    date: 'Oct 15, 2025',
    category: 'Internships',
    tags: ['Internships', 'Cloud & AI'],
    badge: '30-Day Virtual Internship',
    credentialId: 'd4fba5a43d3cef6d',
    fileType: 'pdf',
    filePath: '/certificates/AIML-Internship Certificate.pdf',
    description:
      'Successfully completed the 30-day virtual internship programme in AI & ML conducted by Kodacy in association with SPACE.',
  },
  {
    id: 'nptel-spm',
    title: 'Software Project Management (Top 5% Topper)',
    issuer: 'NPTEL · IIT Kharagpur (MoE, Govt. of India)',
    date: 'Jul – Oct 2025',
    category: 'Cloud & AI',
    tags: ['Cloud & AI'],
    badge: 'Elite + Silver · 79% (Top 5%)',
    credentialId: 'NPTEL25CS109S558202145',
    fileType: 'pdf',
    filePath: '/certificates/NPTEL-SoftwareProjectManagement.pdf',
    description:
      '12-week IIT Kharagpur proctored certification ranked in the Top 5% nationally among 3,742 certified candidates.',
  },
  {
    id: 'nptel-dbms',
    title: 'Data Base Management System',
    issuer: 'NPTEL · IIT Kharagpur (MoE, Govt. of India)',
    date: 'Jul – Sep 2024',
    category: 'Cloud & AI',
    tags: ['Cloud & AI'],
    badge: 'Elite Certification · 66%',
    credentialId: 'NPTEL24CS75S236801051',
    fileType: 'pdf',
    filePath: '/certificates/NPTEL-Data Base Management System .pdf',
    description:
      '8-week IIT Kharagpur proctored certification covering relational algebra, normalization, indexing, and transaction concurrency.',
  },
  {
    id: 'rampage-v26',
    title: 'RAMpage v2.6 — 24-Hour Hackathon',
    issuer: 'KLH University · IEEE SB & GFG Student Chapter',
    date: 'Jan 23–24, 2026',
    category: 'Hackathons',
    tags: ['Hackathons'],
    badge: '24-Hour National Hackathon',
    credentialId: 'KLH-IEEE-GFG-2026',
    fileType: 'pdf',
    filePath: '/certificates/RAMpage v2.6 Certificate of Participation.pdf',
    description:
      'Built and pitched a working software prototype during the intense 24-hour RAMpage v2.6 hackathon at KLH University Bachupally Campus.',
  },
  {
    id: 'mruh-hackathon-2k25',
    title: 'MRUH Hackathon 2K25 — Web Development Challenge',
    issuer: 'Malla Reddy University · Dept. of CSE',
    date: '2025',
    category: 'Hackathons',
    tags: ['Hackathons'],
    badge: '8-Hour Web Dev Sprint',
    credentialId: '2311CS010477',
    fileType: 'image',
    filePath: '/certificates/MRUH-Hackathon 2K25 Participation Certificate.jpeg',
    description:
      'Designed, developed, and deployed a full-stack web solution during the 8-hour Department of CSE coding challenge.',
  },
];

export const EXTRAS_ACHIEVEMENTS = [
  {
    title: 'Bharatiya Antariksh Hackathon',
    detail: 'Space-tech problem solving & rapid geospatial/AI prototyping.',
    tag: 'National Hackathon',
  },
  {
    title: 'TRIBE MEET 2026 @ T-Works',
    detail: 'Engaged with Hyderabad builders, hardware/AI startups & product founders.',
    tag: 'T-Works Hyderabad',
  },
  {
    title: 'Google Cloud Skills Arcade',
    detail: 'Hands-on labs in GCP compute, storage, IAM & generative AI workflows.',
    tag: 'Cloud & AI',
  },
  {
    title: 'Cambridge English Empower B2',
    detail: 'Certified upper-intermediate technical & professional communication.',
    tag: 'Cambridge University',
  },
];
