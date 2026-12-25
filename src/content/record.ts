import type { RecordEntry } from "@/types/content";

/**
 * Curated Curriculum strictly derived from public/files/TevinWijeratne_CV-1.pdf.
 * Zero invented roles, grades, responsibilities, or dates.
 * Phone number is intentionally kept PDF-only for privacy.
 * Brand name on site remains Tevin Windsor; formal CV PDF is issued under Tevin Wijeratne.
 */
export const recordEntries: RecordEntry[] = [
  {
    id: "independent-pr-study",
    period: "2026 — Present",
    organisation: "Independent study · Colombo",
    role: "Transitioning into PR & strategic communications",
    description:
      "Self-directed research, six essays, and six illustrative strategic dossiers exploring reputation preparedness, positioning, media relations, and cultural communications — built to demonstrate clear editorial judgement before entering the field.",
    category: "independent",
    status: "in-progress",
    highlight: true,
  },
  {
    id: "city-of-dreams-melco",
    period: "May 2025 — Sep 2025",
    organisation: "City of Dreams – Melco Resorts · Colombo, Sri Lanka",
    role: "Trainee Gaming & IT (Pre-Opening)",
    description:
      "Trainee in Pre-Opening operational readiness for complex gaming environments.",
    category: "experience",
    status: "verified",
    highlight: true,
  },
  {
    id: "nibm-business-management",
    period: "Jul 2025 — Sep 2025",
    organisation: "National Institute of Business Management (NIBM – Sri Lanka)",
    role: "Business Management Certificate",
    description:
      "Completed certificate programme in business management, strengthening commercial literacy alongside systems and communications study.",
    category: "education",
    status: "verified",
  },
  {
    id: "nibm-hnd-information-systems",
    period: "Mar 2023 — May 2025",
    organisation: "National Institute of Business Management (NIBM – Sri Lanka)",
    role: "Higher National Diploma in Information Systems",
    description: "Completed with a GPA of 4.0.",
    category: "education",
    status: "verified",
    highlight: true,
    credentialNote: "GPA 4.0",
  },
  {
    id: "lloyds-naval-architecture",
    period: "Nov 2023 — Dec 2024",
    organisation: "Lloyd's Maritime Academy · United Kingdom",
    role: "Diploma in Naval Architecture",
    description:
      "Studied hydrostatics, ship stability, hydrodynamics, sea keeping qualities, ship performance, ship and marine structures, ship design process, and ship construction. Passed all four written assignments including the case study.",
    category: "education",
    status: "verified",
    highlight: true,
  },
  {
    id: "nibm-chess-club",
    period: "Leadership",
    organisation: "National Institute of Business Management (NIBM)",
    role: "Founder — NIBM Chess Club",
    description: "Founded the student chess club at NIBM.",
    category: "leadership",
    status: "verified",
  },
];

export const archiveCertificates = [
  {
    title: "AI/ML Engineer Stage I & II Certificate",
    issuer: "National Institute of Business Management (NIBM – Sri Lanka)",
    period: "Apr 2023 — Jan 2024",
  },
  {
    title: "Cyber Security Certificate",
    issuer: "National Institute of Business Management (NIBM – Sri Lanka)",
    period: "Apr 2023 — Jul 2023",
  },
  {
    title: "Python Programming Certificate",
    issuer: "National Institute of Business Management (NIBM – Sri Lanka)",
    period: "Feb 2023 — Jun 2023",
  },
  {
    title: "Software Engineering Certificate",
    issuer: "National Institute of Business Management (NIBM – Sri Lanka)",
    period: "Feb 2019 — Jul 2019",
  },
  {
    title: "Diploma in AutoCad",
    issuer: "ESOFT Metro Campus Sri Lanka",
    period: "2019",
    note: "Drafting, modelling, and engineering 2D & 3D visualisation.",
  },
] as const;

export const archiveProjects = [
  {
    title: "Job Board Application (C#)",
    description:
      "Designed and developed a platform simulating job listings and application tracking.",
  },
  {
    title: "CRM/ERP/SCM System (Python)",
    description:
      "Built an integrated system to simulate business operations, customer tracking, and inventory management.",
  },
  {
    title: "Logic Gate Coffee Vending Machine (Prototype)",
    description:
      "Created a functioning digital logic simulation for an automated vending concept.",
  },
] as const;

export const archiveSchoolAndActivities = {
  school: {
    institution: "Royal College",
    period: "2008 — 2022",
    summary: "Primary and secondary education · GCE (O/L) & GCE (A/L).",
  },
  activities: [
    "Founder — NIBM Chess Club",
    "Cricket Player — Royal College & SSC",
    "Scouting, Swimming & Volunteering",
  ],
} as const;
