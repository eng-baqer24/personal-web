import { Bird, Camera, Code2, Network } from "lucide-react";
import Link from "next/link";
import type { SocialItem } from "@/lib/data";
import { cn } from "@/lib/utils";

const platformStyles: Record<string, { bar: string; icon: string; label: string }> = {
  twitter: {
    bar: "bg-[#1da1f2]",
    icon: "bg-[#1da1f2]",
    label: "Twitter / X",
  },
  instagram: {
    bar: "bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888]",
    icon: "bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888]",
    label: "Instagram",
  },
  linkedin: {
    bar: "bg-[#0077b5]",
    icon: "bg-[#0077b5]",
    label: "LinkedIn",
  },
  github: {
    bar: "bg-[#24292e]",
    icon: "bg-[#24292e]",
    label: "GitHub",
  },
};

const platformIcons = {
  twitter: Bird,
  instagram: Camera,
  linkedin: Network,
  github: Code2,
} as const;

type SocialSectionProps = {
  profiles: SocialItem[];
};

export function SocialSection({ profiles }: SocialSectionProps) {
  return (
    <section id="accounts" className="bg-secondary/50 py-24">
      <div className="container mx-auto max-w-6xl px-6">
        <h2 className="section-title">Social Profiles</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile) => {
            const style = platformStyles[profile.platform] ?? platformStyles.github;
            const Icon =
              platformIcons[profile.platform as keyof typeof platformIcons] ??
              Code2;
            return (
              <Link
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/85 p-8 text-center shadow-lg transition-transform hover:-translate-y-1"
              >
                <span
                  className={cn("absolute inset-x-0 top-0 h-1", style.bar)}
                  aria-hidden
                />
                <div
                  className={cn(
                    "mx-auto mb-4 flex size-16 items-center justify-center rounded-full text-white shadow-lg",
                    style.icon,
                  )}
                >
                  <Icon className="size-7" />
                </div>
                <h3 className="text-lg font-bold">{style.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{profile.handle}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
