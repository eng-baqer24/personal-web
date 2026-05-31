import { Code2, Mail, MessageCircle, Network } from "lucide-react";
import Link from "next/link";
import type { SocialItem } from "@/lib/data";
import { cn } from "@/lib/utils";

const platformStyles: Record<string, { bar: string; icon: string; label: string }> = {
  whatsapp: {
    bar: "bg-[#25D366]",
    icon: "bg-[#25D366]",
    label: "WhatsApp",
  },
  email: {
    bar: "bg-[#6366f1]",
    icon: "bg-[#6366f1]",
    label: "Email",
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
  whatsapp: MessageCircle,
  email: Mail,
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
        <h2 className="section-title">Connect With Me</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile) => {
            const style = platformStyles[profile.platform] ?? platformStyles.github;
            const Icon =
              platformIcons[profile.platform as keyof typeof platformIcons] ??
              Code2;
            const opensNewTab = profile.url.startsWith("http");

            return (
              <Link
                key={profile.id}
                href={profile.url}
                target={opensNewTab ? "_blank" : undefined}
                rel={opensNewTab ? "noopener noreferrer" : undefined}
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
                <p className="mt-1 break-all text-sm text-muted-foreground">
                  {profile.handle}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
