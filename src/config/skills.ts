// ---------- Types ----------
export interface SkillCategory {
  category: string;
  items: { name: string; icon: string }[];
}

// ---------- Data ----------
export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: "" },
      { name: "TypeScript", icon: "" },
      { name: "HTML5", icon: "" },
      { name: "CSS3", icon: "" },
      { name: "SQL", icon: "" },
      { name: "PHP", icon: "" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: "" },
      { name: "Next.js", icon: "" },
      { name: "Tailwind CSS", icon: "" },
      { name: "SCSS", icon: "" },
      { name: "React Router", icon: "" },
      { name: "GSAP", icon: "" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "" },
      { name: "Express.js", icon: "" },
      { name: "RESTful APIs", icon: "" },
      { name: "JWT Authentication", icon: "" },
      { name: "Laravel", icon: "" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", icon: "" },
      { name: "MySQL", icon: "" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "" },
      { name: "GitHub", icon: "" },
      { name: "Docker", icon: "" },
      { name: "Vite", icon: "" },
      { name: "NPM", icon: "" },
      { name: "Unix/Linux", icon: "" },
      { name: "Figma", icon: "" },
      { name: "Netlify", icon: "" },
    ],
  },
];
