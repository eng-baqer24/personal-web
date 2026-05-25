import {
  fallbackProjects,
  fallbackSkills,
  fallbackSocials,
  type ProjectItem,
  type SkillItem,
  type SocialItem,
} from "./data";
import { withDatabase } from "./prisma";

export async function getProjects(): Promise<ProjectItem[]> {
  return withDatabase(
    async (db) => {
      const rows = await db.project.findMany({
        where: { published: true },
        orderBy: { sortOrder: "asc" },
      });
      return rows.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        tags: p.tags,
        githubUrl: p.githubUrl,
        demoUrl: p.demoUrl,
        iconName: p.iconName,
      }));
    },
    fallbackProjects,
  );
}

export async function getSkills(): Promise<SkillItem[]> {
  return withDatabase(
    async (db) => {
      const rows = await db.skill.findMany({ orderBy: { sortOrder: "asc" } });
      return rows.map((s) => ({
        id: s.id,
        name: s.name,
        percentage: s.percentage,
      }));
    },
    fallbackSkills,
  );
}

export async function getSocialProfiles(): Promise<SocialItem[]> {
  return withDatabase(
    async (db) => {
      const rows = await db.socialProfile.findMany({
        orderBy: { sortOrder: "asc" },
      });
      return rows.map((s) => ({
        id: s.id,
        platform: s.platform,
        handle: s.handle,
        url: s.url,
      }));
    },
    fallbackSocials,
  );
}
