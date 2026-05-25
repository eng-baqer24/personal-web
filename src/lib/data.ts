export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  iconName: string;
};

export type SkillItem = {
  id: string;
  name: string;
  percentage: number;
};

export type SocialItem = {
  id: string;
  platform: string;
  handle: string;
  url: string;
};

export const fallbackProjects: ProjectItem[] = [
  {
    id: "1",
    title: "Aether Dashboard",
    description:
      "A premium cloud-analytics visualization interface featuring dynamic chart simulations, dark theme, and grid-based responsive cards.",
    tags: ["Web App", "JavaScript"],
    githubUrl: "#",
    demoUrl: "#",
    iconName: "chart-pie",
  },
  {
    id: "2",
    title: "NovaCommerce",
    description:
      "A responsive shop interface detailing interactive cart modules, filter panels, and premium glassmorphic list components.",
    tags: ["E-Commerce", "HTML5/CSS3"],
    githubUrl: "#",
    demoUrl: "#",
    iconName: "shopping-cart",
  },
  {
    id: "3",
    title: "Zenith Showcase",
    description:
      "An interactive portfolio shell with complex CSS animation keyframes, scroll trackers, and tailored modern typography.",
    tags: ["UI/UX", "Animations"],
    githubUrl: "#",
    demoUrl: "#",
    iconName: "briefcase",
  },
];

export const fallbackSkills: SkillItem[] = [
  { id: "1", name: "HTML5 / CSS3", percentage: 95 },
  { id: "2", name: "JavaScript (ES6+)", percentage: 90 },
  { id: "3", name: "Responsive Design", percentage: 95 },
  { id: "4", name: "UI/UX Development", percentage: 85 },
];

export const fallbackSocials: SocialItem[] = [
  {
    id: "1",
    platform: "twitter",
    handle: "@baqerqasim",
    url: "https://twitter.com/baqerqasim",
  },
  {
    id: "2",
    platform: "instagram",
    handle: "@baqerqasim",
    url: "https://instagram.com/baqerqasim",
  },
  {
    id: "3",
    platform: "linkedin",
    handle: "baqerqasim",
    url: "https://linkedin.com/in/baqerqasim",
  },
  {
    id: "4",
    platform: "github",
    handle: "baqerqasim",
    url: "https://github.com/baqerqasim",
  },
];

export const typingRoles = [
  "Frontend Developer",
  "UI/UX Developer",
  "Problem Solver",
];
