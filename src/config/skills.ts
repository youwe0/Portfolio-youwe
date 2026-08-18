import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGsap,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPhp,
  SiReact,
  SiReactrouter,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbApi, TbKey, TbSql } from "react-icons/tb";

// ---------- Types ----------
export interface SkillCategory {
  category: string;
  items: { name: string; icon: IconType }[];
}

// ---------- Data ----------
export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "SQL", icon: TbSql },
      { name: "PHP", icon: SiPhp },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "SCSS", icon: SiSass },
      { name: "React Router", icon: SiReactrouter },
      { name: "GSAP", icon: SiGsap },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "RESTful APIs", icon: TbApi },
      { name: "JWT Authentication", icon: TbKey },
      { name: "Laravel", icon: SiLaravel },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Docker", icon: SiDocker },
      { name: "Vite", icon: SiVite },
      { name: "NPM", icon: SiNpm },
      { name: "Unix/Linux", icon: SiLinux },
      { name: "Figma", icon: SiFigma },
      { name: "Netlify", icon: SiNetlify },
    ],
  },
];
