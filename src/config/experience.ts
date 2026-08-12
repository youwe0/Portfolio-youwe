// ---------- Types ----------
export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  logo: string;
  description: string[];
  techStack: string[];
}

// ---------- Data ----------
export const experience: Experience[] = [
  {
    company: "V-MARC",
    role: "Software Developer",
    startDate: "2026-02",
    endDate: "Present",
    location: "Haridwar, Uttarakhand",
    logo: "/logos/vmarc.png",
    description: [
      "Engineered 3 CRM modules live for 400+ sales staff and 220 customers; integrated CRM with SAP for data sync",
      "Architected the company's HRMS from scratch, now used by 900+ employees across 5 locations",
      "Delivered employee-side modules: attendance, leave, gate pass, and expense reimbursement",
      "Shipped HR-side modules: manpower requisition, performance metrics, and salary, shift, and leave-policy masters",
      "Designed a reporting and dashboard tool for HR and management data",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "JavaScript"],
  },
  {
    company: "CHITCHAT24",
    role: "Frontend Developer — Part-Time",
    startDate: "2025-08",
    endDate: "2026-03",
    location: "Remote",
    logo: "/logos/chitchat24.png",
    description: [
      "Crafted 10+ UI features using a micro-frontend architecture with 15+ components",
      "Managed 50+ states and integrated 15+ REST APIs (sub-200ms); cut code duplication by 40%",
      "Launched 5+ production features, improving load time by 30% while maintaining 99% uptime",
    ],
    techStack: ["React", "TypeScript", "Micro-frontend", "REST APIs"],
  },
  {
    company: "KUMARTRIP",
    role: "Frontend Developer — Freelance",
    startDate: "2024-12",
    endDate: "2025-01",
    location: "Remote",
    logo: "/logos/kumartrip.png",
    description: [
      "Constructed a 12-page responsive site for a travel agency showcasing 18+ tour packages and 40+ destinations",
      "Created 20+ reusable React components with Tailwind CSS; lazy-loaded images cut initial load by 65%",
      "Increased customer inquiries by 50% in the first 2-month period",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS"],
  },
];
