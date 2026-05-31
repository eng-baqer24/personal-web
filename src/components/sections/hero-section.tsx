import { ArrowRight, Send } from "lucide-react";
import Link from "next/link";
import { TypingText } from "@/components/typing-text";
import { Button } from "@/components/ui/button";
import { typingRoles } from "@/lib/data";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100dvh-4rem)] overflow-hidden pt-36 pb-28 md:pt-44 md:pb-32"
    >
      <div className="pointer-events-none absolute -top-10 right-[10%] size-72 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-[10%] size-64 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="container mx-auto max-w-6xl px-6 text-center">
        <h1 className="bg-gradient-to-br from-foreground via-foreground to-indigo-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
          Baqer Qasim
        </h1>
        <p className="mt-6 text-lg text-muted-foreground md:text-2xl">
          I am a <TypingText words={typingRoles} />
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="#projects">
              View Projects <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#contact">
              Get In Touch <Send className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 pb-1 text-sm text-muted-foreground md:bottom-4">
        <span>Scroll Down</span>
        <div className="relative h-11 w-6 rounded-full border-2 border-muted-foreground">
          <span className="absolute left-1/2 top-2 size-1 -translate-x-1/2 animate-bounce rounded-full bg-indigo-500" />
        </div>
      </div>
    </section>
  );
}
