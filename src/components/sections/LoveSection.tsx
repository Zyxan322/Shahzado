import { loveNotes } from "@/content/story";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Sun, Camera, Heart, Star, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  sun: Sun,
  camera: Camera,
  heart: Heart,
  star: Star,
};

export function LoveSection() {
  return (
    <section id="our-love" className="relative overflow-hidden bg-background py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--section-glow)" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <span className="mx-auto flex w-fit items-center justify-center text-primary">
            <Sparkles size={20} />
          </span>
          <p className="mt-6 text-[0.6rem] uppercase tracking-[0.5em] text-gold-deep">{loveNotes.kicker}</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-6xl">{loveNotes.heading}</h2>
          <p className="mt-4 text-sm font-light tracking-[0.12em] text-muted-foreground">{loveNotes.subheading}</p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loveNotes.items.map((note, i) => {
            const Icon = ICONS[note.icon] ?? Heart;
            return (
              <Reveal key={note.title} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="surface-glass flex h-full flex-col rounded-3xl px-8 py-10">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary text-primary">
                      <Icon size={18} />
                    </span>
                    <h3 className="mt-6 font-display text-2xl leading-snug text-foreground">{note.title}</h3>
                    <div className="gold-hairline my-5 w-14" />
                    <p className="text-sm font-light leading-relaxed tracking-[0.04em] text-muted-foreground">{note.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}