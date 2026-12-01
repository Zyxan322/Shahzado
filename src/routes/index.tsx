import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Nav } from "@/components/Nav";
import { Cursor } from "@/components/Cursor";
import { MusicToggle } from "@/components/MusicToggle";
import { Hero } from "@/components/sections/Hero";
import { LoveSection } from "@/components/sections/LoveSection";
import { LetterSection } from "@/components/sections/LetterSection";
import { MomentsSection } from "@/components/sections/MomentsSection";
import { Finale } from "@/components/sections/Finale";
import { couple, footer } from "@/content/story";

const title = "For Shahzado — A Love Note";
const description = "A quiet romantic love story, written with all my heart for Shahzado.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    let lenis: { destroy: () => void; raf: (t: number) => void } | null = null;
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    import("lenis").then(({ default: Lenis }) => {
      const instance = new Lenis({ duration: 1.25, smoothWheel: true });
      lenis = instance;
      const loop = (time: number) => {
        instance.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return (
    <main className="relative bg-background">
      <Cursor />
      <Nav />
      <MusicToggle />
      <Hero />
      <LoveSection />
      <LetterSection />
      <MomentsSection />
      <Finale />

      <footer className="border-t border-border bg-background py-12 text-center">
        <p className="font-display text-xl tracking-[0.4em] text-gold-metal">{couple.monogram}</p>
        <p className="mt-4 text-xs tracking-[0.18em] text-muted-foreground">{footer.line1}</p>
        <p className="mt-2 text-[0.6rem] uppercase tracking-[0.4em] text-muted-foreground/70">{footer.line2}</p>
      </footer>
    </main>
  );
}
