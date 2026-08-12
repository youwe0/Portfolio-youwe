// ---------- Education ----------
export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export const education: Education[] = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "COER University, Roorkee",
    year: "June 2021 - June 2025",
  },
];

// ---------- Certifications ----------
export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export const certifications: Certification[] = [];
