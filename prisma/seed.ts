import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run the seed script");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.contactMessage.deleteMany();
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.socialProfile.deleteMany();

  await prisma.project.createMany({
    data: [
      {
        title: "Aether Dashboard",
        description:
          "A premium cloud-analytics visualization interface featuring dynamic chart simulations, dark theme, and grid-based responsive cards.",
        tags: ["Web App", "JavaScript"],
        githubUrl: "https://github.com/baqerqasim",
        demoUrl: "#",
        iconName: "chart-pie",
        sortOrder: 1,
      },
      {
        title: "NovaCommerce",
        description:
          "A responsive shop interface detailing interactive cart modules, filter panels, and premium glassmorphic list components.",
        tags: ["E-Commerce", "HTML5/CSS3"],
        githubUrl: "https://github.com/baqerqasim",
        demoUrl: "#",
        iconName: "shopping-cart",
        sortOrder: 2,
      },
      {
        title: "Zenith Showcase",
        description:
          "An interactive portfolio shell with complex CSS animation keyframes, scroll trackers, and tailored modern typography.",
        tags: ["UI/UX", "Animations"],
        githubUrl: "https://github.com/baqerqasim",
        demoUrl: "#",
        iconName: "briefcase",
        sortOrder: 3,
      },
    ],
  });

  await prisma.skill.createMany({
    data: [
      { name: "HTML5 / CSS3", percentage: 95, sortOrder: 1 },
      { name: "JavaScript (ES6+)", percentage: 90, sortOrder: 2 },
      { name: "Responsive Design", percentage: 95, sortOrder: 3 },
      { name: "UI/UX Development", percentage: 85, sortOrder: 4 },
    ],
  });

  await prisma.socialProfile.createMany({
    data: [
      {
        platform: "twitter",
        handle: "@baqerqasim",
        url: "https://twitter.com/baqerqasim",
        sortOrder: 1,
      },
      {
        platform: "instagram",
        handle: "@baqerqasim",
        url: "https://instagram.com/baqerqasim",
        sortOrder: 2,
      },
      {
        platform: "linkedin",
        handle: "baqerqasim",
        url: "https://linkedin.com/in/baqerqasim",
        sortOrder: 3,
      },
      {
        platform: "github",
        handle: "baqerqasim",
        url: "https://github.com/baqerqasim",
        sortOrder: 4,
      },
    ],
  });

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
