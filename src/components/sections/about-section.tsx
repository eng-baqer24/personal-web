"use client";

import { useEffect, useRef } from "react";
import type { SkillItem } from "@/lib/data";
import { cn } from "@/lib/utils";

type AboutSectionProps = {
  skills: SkillItem[];
};

export function AboutSection({ skills }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          el.querySelectorAll<HTMLElement>("[data-progress]").forEach((bar) => {
            const pct = bar.getAttribute("data-progress");
            if (pct) bar.style.width = pct;
          });
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-secondary/50 py-24">
      <div className="container mx-auto max-w-6xl px-6">
        <h2 className="section-title">About Me</h2>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1.4fr]">
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-[5%] rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-500 opacity-40 blur-2xl" />
            <div className="relative flex h-full items-center justify-center rounded-3xl border border-border bg-card text-8xl shadow-xl">
              💻
            </div>
          </div>

          <div className="space-y-5 text-muted-foreground">
            <p className="text-lg">
              I am <span className="font-semibold text-foreground">Baqer Qasim</span>,
              a dedicated frontend developer with a strong focus on crafting modern,
              performant, and premium web interfaces.
            </p>
            <p className="text-lg">
              My expertise lies in translating UI/UX designs into fully functional
              interactive layouts, building smooth micro-animations, and optimizing web
              experiences for maximum accessibility and performance.
            </p>

            <h3 className="pt-4 text-2xl font-bold text-foreground">Core Skills</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="rounded-2xl border border-border bg-card/80 p-5 shadow-md"
                >
                  <div className="mb-3 flex justify-between text-sm font-semibold">
                    <span>{skill.name}</span>
                    <span className="text-indigo-500">{skill.percentage}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      data-progress={`${skill.percentage}%`}
                      className={cn(
                        "h-full w-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-[width] duration-1000 ease-out",
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
