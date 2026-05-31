import {
  ArrowUpRight,
  Briefcase,
  ChartPie,
  Layout,
  ShoppingCart,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ProjectItem } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap = {
  "chart-pie": ChartPie,
  "shopping-cart": ShoppingCart,
  briefcase: Briefcase,
  layout: Layout,
  utensils: UtensilsCrossed,
  users: Users,
} as const;

type ProjectsSectionProps = {
  projects: ProjectItem[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto max-w-6xl px-6">
        <h2 className="section-title">Featured Work</h2>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const Icon =
              iconMap[project.iconName as keyof typeof iconMap] ?? Layout;
            const isComingSoon = !project.demoUrl;

            return (
              <Card
                key={project.id}
                className={cn(
                  "group overflow-hidden transition-transform hover:-translate-y-2 hover:border-indigo-500/30",
                  isComingSoon && "opacity-95",
                )}
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
                  <Icon className="size-16 drop-shadow-lg" />
                </div>
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="pb-6">
                  {isComingSoon ? (
                    <span className="inline-flex cursor-default items-center gap-1 rounded-full border border-dashed border-muted-foreground/40 px-4 py-2 text-sm font-semibold text-muted-foreground">
                      Coming Soon
                    </span>
                  ) : (
                    <Link
                      href={project.demoUrl!}
                      className="inline-flex items-center gap-1 text-sm font-semibold hover:text-indigo-500"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowUpRight className="size-4" /> Demo
                    </Link>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
