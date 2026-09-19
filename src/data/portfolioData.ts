export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  cardDescription?: string;
  objective?: string;
  tags: string[];
  cardTags?: string[];
  technologies?: string[];
  buttonText?: string;
  keyWorkflow?: string[];
  keyFeatures?: { title: string; description: string }[];
  userRoles?: {
    admin: string[];
    caller: string[];
  };
  callingWorkflow?: string[];
  managerVisibilityQuestions?: string[];
  myRole?: string[];
  operationalImpact?: string[];
  systemComponents?: string[];
  caseStudy?: {
    problem: string;
    solution: string;
    features: string[];
    architecture: string;
  };
  details?: {
    overview: string;
    features: string[];
  };
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  iconName: string;
  metricsLabel: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  specialization?: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialType: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  flagCode: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Mahir Belim",
  designation: "Operations Executive",
  company: "Talent Flow Technologies Private Limited",
  location: "Ahmedabad, Gujarat, India",
  email: "belimmahir05@gmail.com",
  phone: "+91 85116 18931",
  phoneRaw: "+918511618931",
  linkedIn: "https://www.linkedin.com/in/mahirbelim/",
  linkedInDisplay: "linkedin.com/in/mahirbelim",
  github: "https://github.com",
  headline: "I turn complex operations into simple, scalable systems.",
  taglines: [
    "Operations Executive",
    "Process Improvement",
    "Automation",
    "Project Execution",
    "Digital Operations",
  ],
  bioShort:
    "Operations Executive with a technical background and experience across operations, digital workflows, CRM, reporting, web technologies and process improvement. I enjoy turning manual, fragmented workflows into structured and efficient systems.",
  aboutParagraphs: [
    "I'm an Operations Executive with a background in technology and a strong interest in building efficient systems.",
    "My journey started in web development, which gave me an understanding of how digital products and systems work. I later moved deeper into operations, where I discovered my strength in managing workflows, organizing processes, handling business data, coordinating tasks and identifying better ways of working.",
    "Today, I combine operations thinking with technical understanding to help make workflows more structured, scalable and easier to manage.",
    "I'm especially interested in process improvement, automation, project coordination, CRM workflows, analytics and AI-enabled operations.",
  ],
  status: "Open to new opportunities",
};

export const HIGHLIGHT_CARDS = [
  {
    title: "Operations",
    description: "Aligning daily business tasks, team handoffs, and resource routing to ensure timely project delivery.",
    icon: "Layers",
  },
  {
    title: "Process Improvement",
    description: "Identifying operational bottlenecks and refining procedures to eliminate manual delays and friction.",
    icon: "Cpu",
  },
  {
    title: "Automation",
    description: "Leveraging modern digital tools, scripts, and integrations to make standard workflows seamless.",
    icon: "Cog",
  },
  {
    title: "Technology",
    description: "Applying foundational web and database knowledge to evaluate software and communicate with tech teams.",
    icon: "Laptop",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "talent-flow",
    role: "Operations Executive",
    company: "Talent Flow Technologies Private Limited",
    period: "2026 – Present",
    location: "Ahmedabad, Gujarat, India",
    description:
      "Working across business operations, digital workflows, process management, reporting, coordination and technology-enabled operations.",
    tags: [
      "Operations",
      "Workflow Management",
      "Process Improvement",
      "Reporting",
      "CRM",
      "Digital Operations",
      "AI Tools",
      "Project Coordination",
    ],
    responsibilities: [
      "Coordinating cross-functional business operations and information flows across teams.",
      "Overseeing digital workflow pipelines, maintaining process clarity and transparency.",
      "Managing CRM systems, lead handling protocols, and operational reporting cycles.",
      "Evaluating and incorporating AI-enabled tools to support operational consistency and speed.",
    ],
  },
  {
    id: "petpooja",
    role: "Trainee – Operations",
    company: "Petpooja (Prayosha Food Services Private Limited)",
    period: "April 2025 – May 2026",
    location: "Ahmedabad, Gujarat, India",
    description:
      "Ensured the accuracy of AI-generated purchase records by auditing and correcting incorrect, missing or mismatched data in the Purchase Software module to maintain reliable client results.",
    tags: [
      "Operations",
      "Data Validation",
      "Quality Control",
      "Software Operations",
      "AI-assisted Processes",
    ],
    responsibilities: [
      "Audited high-volume AI-generated invoice and purchase records within Petpooja's Purchase Software module.",
      "Identified and rectified mismatched data fields, missing vendor information, and item discrepancies.",
      "Maintained rigorous quality control standards to deliver dependable data outputs for clients.",
      "Provided feedback on AI edge cases to help improve downstream data processing accuracy.",
    ],
  },
  {
    id: "excel-ptp",
    role: "Jr. Front End Developer",
    company: "Excel PTP",
    period: "May 2024 – December 2024",
    location: "Ahmedabad, Gujarat, India",
    description:
      "Developed responsive and user-friendly web interfaces using HTML, CSS and JavaScript and implemented UI components and layouts based on design requirements.",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
      "UI Development",
    ],
    responsibilities: [
      "Built standards-compliant, responsive web interfaces from visual wireframes and design specs.",
      "Developed interactive UI components and ensured cross-browser layout consistency.",
      "Collaborated with senior developers on modular styling architectures and DOM optimizations.",
    ],
  },
  {
    id: "technohacks",
    role: "Web Development Intern",
    company: "Technohacks Edutech Official",
    period: "May 2024 – June 2024",
    location: "Remote",
    description:
      "Worked on creating, optimizing and maintaining web applications while contributing to educational technology projects in a collaborative remote environment.",
    tags: [
      "Web Development",
      "HTML/CSS",
      "JavaScript",
      "EdTech",
      "Remote Collaboration",
    ],
    responsibilities: [
      "Contributed to frontend web applications serving edtech learning portals.",
      "Optimized layout responsiveness and tested cross-platform compatibility.",
      "Participated in agile code reviews and task sprints with remote team members.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "influencer-calling-tracker",
    title: "Influencer Calling Tracker",
    category: "CRM • Operations • Lead Management • Calling Workflow",
    description:
      "A web-based CRM system designed to manage the complete influencer calling workflow — from lead import and caller assignment to call tracking, follow-ups, onboarding status and performance reporting.",
    cardDescription:
      "A centralized CRM for managing influencer leads, calling activity, follow-ups and team performance.",
    objective:
      "Create one centralized system where influencer leads, calling activity, follow-ups and team performance can be managed and tracked clearly.",
    tags: [
      "CRM",
      "Influencer Management",
      "Lead Management",
      "Operations",
      "Call Tracking",
      "Follow-ups",
      "Workflow Design",
      "Reporting",
      "Dashboard",
    ],
    cardTags: [
      "CRM",
      "Operations",
      "Influencer Management",
      "Call Tracking",
    ],
    technologies: [
      "Web CRM",
      "Lead Pipeline",
      "Call Tracking",
      "CSV Import/Export",
      "Activity Logging",
      "Role-Based Dashboards",
    ],
    buttonText: "View Case Study →",
    keyWorkflow: [
      "CSV Lead Import",
      "Lead Assignment",
      "Call Attempts",
      "Follow-up",
      "Contacted / Completed",
      "Reporting",
    ],
    keyFeatures: [
      {
        title: "Lead Management",
        description: "Manage influencer records in one centralized system.",
      },
      {
        title: "CSV Import",
        description: "Import influencer lead data in bulk.",
      },
      {
        title: "Lead Assignment",
        description: "Distribute influencer leads among callers.",
      },
      {
        title: "Call Tracking",
        description: "Track every call attempt and call outcome.",
      },
      {
        title: "Follow-up Management",
        description: "Schedule and manage influencer follow-ups with date, time and notes.",
      },
      {
        title: "Lead Lifecycle",
        description: "Track influencer progress through: Pending → Contacted → Follow-up → Completed.",
      },
      {
        title: "Call History",
        description: "Maintain activity history for each influencer.",
      },
      {
        title: "Caller Dashboard",
        description: "Callers can view their assigned leads, pending leads, contacted leads, follow-ups and call history.",
      },
      {
        title: "Admin Dashboard",
        description: "Provides visibility into overall team activity, assignments, follow-up workload and influencer progress.",
      },
      {
        title: "Daily Performance Tracking",
        description: "Track calling activity and caller-wise workload/performance.",
      },
      {
        title: "Influencer Details",
        description: "Quick access to influencer contact details, social profiles and relevant lead information.",
      },
      {
        title: "Reporting & Export",
        description: "Support operational reporting and CSV / Excel export.",
      },
      {
        title: "Responsive UI",
        description: "Designed for practical daily usage across different screen sizes.",
      },
    ],
    userRoles: {
      admin: [
        "Manage influencer database",
        "Manage and distribute leads",
        "View calling activity",
        "Track follow-ups",
        "Monitor onboarding progress",
        "View caller-wise performance",
        "Export reports",
      ],
      caller: [
        "View assigned influencer leads",
        "Record call outcomes",
        "Add notes",
        "Schedule follow-ups",
        "View call history",
        "Update influencer status",
        "Track assigned workload",
      ],
    },
    callingWorkflow: [
      "Influencer Lead Assigned",
      "Caller Attempts Contact",
      "Call Outcome Recorded",
      "Notes Added",
      "Follow-up Scheduled if Required",
      "Lead Status Updated",
      "Manager Gets Visibility",
    ],
    managerVisibilityQuestions: [
      "Who has been assigned which influencer?",
      "How many calls were made today?",
      "Which influencers were contacted?",
      "Who needs a follow-up?",
      "Which leads are completed?",
      "How can a manager quickly see the team's performance?",
    ],
    myRole: [
      "Operations Workflow Planning",
      "CRM Structure",
      "Process Mapping",
      "Feature Planning",
      "Lead Lifecycle Design",
      "Calling Workflow Design",
      "Follow-up Process",
      "Dashboard Requirements",
      "Operational Reporting",
    ],
    operationalImpact: [
      "Centralized influencer outreach into a unified operational system, eliminating scattered spreadsheets.",
      "Prevented duplicate calling efforts with transparent caller-to-lead distribution.",
      "Maintained zero dropped leads with scheduled follow-up notifications and timestamped notes.",
      "Provided leadership complete real-time visibility into daily outreach velocity and caller workloads.",
    ],
    systemComponents: [
      "Centralized Web CRM Architecture",
      "CSV Data Ingestion & Field Mapping Engine",
      "Lead Distribution & Assignment Rules",
      "Multi-State Call Outcome & Activity Logging",
      "Caller & Admin Role-Based Dashboards",
      "Structured Operational Reporting & Excel Export",
    ],
    caseStudy: {
      problem:
        "Managing high-volume influencer outreach across disjointed spreadsheets led to duplicated calls, lost follow-up notes, lack of clarity on lead status, and zero real-time visibility for managers into daily team performance.",
      solution:
        "Designed and structured a centralized web-based CRM tailored to the end-to-end influencer calling lifecycle — unifying bulk CSV import, caller assignment, call tracking, scheduled follow-ups, and executive operational reporting.",
      features: [
        "Bulk CSV lead import with structured assignment distribution among calling team members.",
        "Granular call outcome tracking with mandatory notes, timestamped activity history, and follow-up scheduling.",
        "Multi-stage lead lifecycle (Pending → Contacted → Follow-up → Completed) with real-time status updates.",
        "Role-specific dashboards for Callers (assigned queue, follow-ups) and Admins (team workload, call totals, exportable reports).",
      ],
      architecture:
        "Web CRM System • Relational Lead Database • Role-Based Dashboards • CSV/Excel Export",
    },
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Understand",
    description:
      "Understand the current workflow, people involved, tools being used and operational challenges.",
    iconName: "Search",
    metricsLabel: "Audit & Analysis",
  },
  {
    step: "02",
    title: "Structure",
    description:
      "Convert scattered processes into clearly defined steps, responsibilities and information flows.",
    iconName: "GitBranch",
    metricsLabel: "Architecture & SOPs",
  },
  {
    step: "03",
    title: "Optimize",
    description:
      "Identify repetitive work, bottlenecks and opportunities for better tools or automation.",
    iconName: "Zap",
    metricsLabel: "Friction Removal",
  },
  {
    step: "04",
    title: "Measure",
    description:
      "Use reporting, tracking and operational visibility to continuously improve the process.",
    iconName: "BarChart3",
    metricsLabel: "Visibility & Iteration",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Operations",
    description: "Core operational methodologies, workflow governance, and coordination.",
    skills: [
      "Operations Management",
      "Process Improvement",
      "Workflow Management",
      "Project Coordination",
      "CRM Handling",
      "Business Operations",
      "Data Validation",
      "Problem Solving",
    ],
  },
  {
    category: "Analytics & Productivity",
    description: "Tools and frameworks for data structuring, visibility, and tracking.",
    skills: [
      "Microsoft Excel",
      "Google Sheets",
      "Reporting",
      "Data Organization",
    ],
  },
  {
    category: "Technology",
    description: "Technical foundations in web development, databases, and version control.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Laravel",
      "SQL",
      "MySQL",
      "Git",
      "WordPress",
    ],
  },
  {
    category: "Design",
    description: "Visual communication, prototyping, and asset preparation.",
    skills: [
      "Figma",
      "Canva",
      "Photoshop",
    ],
  },
  {
    category: "Emerging Technology",
    description: "Modern AI leverage and workflow acceleration tools.",
    skills: [
      "AI Tools",
      "Automation",
      "AI-assisted Workflows",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "LJ University, Ahmedabad",
    period: "September 2021 – May 2024",
    specialization: "Web Designing & Development",
    description:
      "Completed degree with coursework covering web technologies, database management, software engineering principles, UI/UX implementation, and computer application architectures.",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Balkrishna Vidhyapith, Rajula",
    period: "August 2019 – May 2021",
    description:
      "Completed higher secondary schooling developing strong logical and analytical foundations.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AWS Academy Graduate",
    issuer: "AWS Academy Introduction to Cloud",
    date: "March 2024",
    credentialType: "Cloud Architecture Foundations",
  },
  {
    title: "Introduction to HTML5",
    issuer: "Coursera / University of Michigan",
    date: "January 2022",
    credentialType: "Web Standards & Semantic Markup",
  },
  {
    title: "Interactivity with JavaScript",
    issuer: "Coursera / University of Michigan",
    date: "July 2022",
    credentialType: "DOM Manipulation & Client-side Logic",
  },
  {
    title: "Creating Desktop & Mobile Friendly Web Pages with Canva",
    issuer: "Coursera Project Network",
    date: "May 2022",
    credentialType: "Responsive Visual Layouts",
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: "English",
    proficiency: "Professional Working Proficiency",
    flagCode: "EN",
    description: "Effective written and verbal business communication across operational stakeholders.",
  },
  {
    name: "Hindi",
    proficiency: "Full Professional / Native Proficiency",
    flagCode: "HI",
    description: "Fluent communication for team coordination and nationwide collaboration.",
  },
  {
    name: "Gujarati",
    proficiency: "Native / Bilingual Proficiency",
    flagCode: "GU",
    description: "Native tongue, ideal for regional operational syncs and local stakeholder rapport.",
  },
];
