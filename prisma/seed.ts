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
        title: "Renaissance Restaurant",
        description:
          "A fine dining restaurant website for Renaissance in Baghdad — menu showcase, table reservations, signature dishes, guest reviews, and an elegant responsive experience.",
        tags: ["Web App", "Responsive UI"],
        githubUrl: null,
        demoUrl: "https://rest-system.vercel.app/",
        iconName: "utensils",
        sortOrder: 1,
      },
      {
        title: "Personal Portfolio",
        description:
          "My personal portfolio built with Next.js, Supabase, and Prisma — featuring project showcase, contact form with email delivery, dark mode, and dynamic content from the database.",
        tags: ["Next.js", "Portfolio"],
        githubUrl: null,
        demoUrl: "https://personal-web-weld-pi.vercel.app/",
        iconName: "layout",
        sortOrder: 2,
      },
      {
        title: "HR System",
        description:
          "A human resources management platform for employee records, leave requests, attendance tracking, and admin dashboards — currently under development.",
        tags: ["Web App", "Dashboard"],
        githubUrl: null,
        demoUrl: null,
        iconName: "users",
        sortOrder: 3,
      },
    ],
  });

  await prisma.skill.createMany({
    data: [
      { name: "HTML5 / CSS3", percentage: 75, sortOrder: 1 },
      { name: "JavaScript (ES6+)", percentage: 65, sortOrder: 2 },
      { name: "Responsive Design", percentage: 72, sortOrder: 3 },
      { name: "UI/UX Development", percentage: 58, sortOrder: 4 },
    ],
  });

  await prisma.socialProfile.createMany({
    data: [
      {
        platform: "whatsapp",
        handle: "07706097091",
        url: "https://wa.me/9647706097091",
        sortOrder: 1,
      },
      {
        platform: "email",
        handle: "baqerq873@gmail.com",
        url: "mailto:baqerq873@gmail.com",
        sortOrder: 2,
      },
      {
        platform: "linkedin",
        handle: "Baqer Al-Shmarey",
        url: "https://www.linkedin.com/in/baqer-al-shmarey-556bb32a1",
        sortOrder: 3,
      },
      {
        platform: "github",
        handle: "eng-baqer24",
        url: "https://github.com/eng-baqer24",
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
