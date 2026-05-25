import {
  ArrowUpRight,
  Briefcase,
  ChartPie,
  Code2,
  Layout,
  ShoppingCart,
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

const iconMap = {
  "chart-pie": ChartPie,
  "shopping-cart": ShoppingCart,
  briefcase: Briefcase,
  layout: Layout,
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
            return (
              <Card
                key={project.id}
                className="group overflow-hidden transition-transform hover:-translate-y-2 hover:border-indigo-500/30"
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
                <CardContent className="flex gap-4 pb-6">
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      className="inline-flex items-center gap-1 text-sm font-semibold hover:text-indigo-500"
                      target={project.githubUrl.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      <Code2 className="size-4" /> Source
                    </Link>
                  )}
                  {project.demoUrl && (
                    <Link
                      href={project.demoUrl}
                      className="inline-flex items-center gap-1 text-sm font-semibold hover:text-indigo-500"
                      target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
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
