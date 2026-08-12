// ---------- Types ----------
export interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  role: string;
}

// ---------- Data ----------
export const projects: Project[] = [
  {
    title: "ShareAll — P2P File Transfer",
    description:
      "A P2P file-transfer app with 256-bit encryption, tested up to 10GB with no server storage.",
    image: "/projects/shareall-cover.png",
    techStack: ["React", "TypeScript", "GSAP", "WebRTC", "Node.js"],
    liveUrl: "https://sharealll.netlify.app/",
    githubUrl: "https://github.com/youwe0",
    featured: true,
    role: "Solo developer",
  },
  {
    title: "TextEncry — Web Encryption Tool",
    description:
      "A web encryption tool with 4 algorithms and 128–256 bit keys, protecting messages up to 10,000 characters.",
    image: "/projects/textencry-cover.png",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://textencry.netlify.app/",
    githubUrl: "https://github.com/youwe0",
    featured: false,
    role: "Solo developer",
  },
  {
    title: "VisualGorithm — Algorithm Visualizer",
    description:
      "An algorithm-visualizer covering 12 algorithms — sorting, searching, pathfinding, and Game of Life.",
    image: "/projects/visualgorithm-cover.png",
    techStack: ["React", "Tailwind CSS", "React Router"],
    liveUrl: "https://visualgorithum.netlify.app/",
    githubUrl: "https://github.com/youwe0",
    featured: true,
    role: "Solo developer",
  },
  {
    title: "ChatNest — Real-Time Chat App",
    description:
      "A real-time chat application with rooms, presence indicators, and JWT-authenticated messaging.",
    image: "/projects/chatnest-cover.png",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    liveUrl: "https://chatnest.app",
    githubUrl: "https://github.com/youwe0",
    featured: false,
    role: "Solo developer",
  },
  {
    title: "ShopKart — E-Commerce Storefront",
    description:
      "A modern e-commerce storefront with product filtering, cart, and a checkout flow.",
    image: "/projects/shopkart-cover.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    liveUrl: "https://shopkart.dev",
    githubUrl: "https://github.com/youwe0",
    featured: false,
    role: "Solo developer",
  },
  {
    title: "Taskly — Kanban Board",
    description:
      "A drag-and-drop Kanban board for managing tasks and workflows with local persistence.",
    image: "/projects/taskly-cover.png",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://taskly.app",
    githubUrl: "https://github.com/youwe0",
    featured: false,
    role: "Solo developer",
  },
];
