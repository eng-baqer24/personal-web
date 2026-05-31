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
    title: "Renaissance Restaurant",
    description:
      "A fine dining restaurant website for Renaissance in Baghdad — menu showcase, table reservations, signature dishes, guest reviews, and an elegant responsive experience.",
    tags: ["Web App", "Responsive UI"],
    githubUrl: null,
    demoUrl: "https://rest-system.vercel.app/",
    iconName: "utensils",
  },
  {
    id: "2",
    title: "Personal Portfolio",
    description:
      "My personal portfolio built with Next.js, Supabase, and Prisma — featuring project showcase, contact form with email delivery, dark mode, and dynamic content from the database.",
    tags: ["Next.js", "Portfolio"],
    githubUrl: null,
    demoUrl: "https://personal-web-weld-pi.vercel.app/",
    iconName: "layout",
  },
  {
    id: "3",
    title: "HR System",
    description:
      "A human resources management platform for employee records, leave requests, attendance tracking, and admin dashboards — currently under development.",
    tags: ["Web App", "Dashboard"],
    githubUrl: null,
    demoUrl: null,
    iconName: "users",
  },
];

export const fallbackSkills: SkillItem[] = [
  { id: "1", name: "HTML5 / CSS3", percentage: 75 },
  { id: "2", name: "JavaScript (ES6+)", percentage: 65 },
  { id: "3", name: "Responsive Design", percentage: 72 },
  { id: "4", name: "UI/UX Development", percentage: 58 },
];

export const fallbackSocials: SocialItem[] = [
  {
    id: "1",
    platform: "whatsapp",
    handle: "07706097091",
    url: "https://wa.me/9647706097091",
  },
  {
    id: "2",
    platform: "email",
    handle: "baqerq873@gmail.com",
    url: "mailto:baqerq873@gmail.com",
  },
  {
    id: "3",
    platform: "linkedin",
    handle: "Baqer Al-Shmarey",
    url: "https://www.linkedin.com/in/baqer-al-shmarey-556bb32a1",
  },
  {
    id: "4",
    platform: "github",
    handle: "eng-baqer24",
    url: "https://github.com/eng-baqer24",
  },
];

export const typingRoles = [
  "Frontend Developer",
  "UI/UX Developer",
  "Problem Solver",
];
