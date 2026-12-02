import raw from "./profile.json";

export type Experience = { company: string; title: string; dates: string; impact: string };
export type Hobby = { name: string; detail: string; highlight?: boolean };
export type Project = { name: string; description: string; tech: string[]; link: string };

export const profile = raw as {
  name: string;
  role: string;
  pitch: string;
  email: string;
  linkedin: string;
  github: string;
  resume: string;
  about: string;
  experience: Experience[];
  projects: Project[];
  skills: string[];
  certificates: string[];
  hobbies: Hobby[];
  mug: { emblem: string; color: string };
};

/** Books on the shelf: skills first, then certificates (same order sand3d/shelf.py uses). */
export const books = [
  ...profile.skills.map((label) => ({ label, kind: "skill" as const })),
  ...profile.certificates.map((label) => ({ label, kind: "certificate" as const })),
];
