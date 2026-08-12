// ---------- Types ----------
export interface About {
  name: string;
  role: string;
  bio: string;
  location: string;
  availability: string;
  yearsOfExperience: number;
  resumeUrl: string;
  photo: string;
  highlightSkills: string[];
}

// ---------- Data ----------
export const about: About = {
  name: "Yuvraj Singh",
  role: "Software Developer",
  bio: "Software developer shipping production web apps — CRM & HRMS platforms, micro-frontend features, and P2P tools. I build with React, TypeScript, Node.js and Laravel, with a focus on clean architecture, performance, and great UX.",
  location: "New Delhi, India",
  availability: "Open to work",
  yearsOfExperience: 2,
  resumeUrl: "/Yuvraj_singh_CV_lts.pdf",
  photo: "/hero.png",
  highlightSkills: ["React", "TypeScript", "Node.js", "Laravel"],
};
