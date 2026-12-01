import { motion } from "motion/react";
import { hero } from "@/content/story";
import { RosePetals } from "@/components/RosePetals";
import { HeartSparkles } from "@/components/HeartSparkles";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-32 text-center"
    >
      <div className="absolute inset-0" style={{ background: "var(--hero-backdrop)" }} aria-hidden="true" />
      <HeartSparkles hearts={7} sparkles={12} />
      <RosePetals count={14} />

      <div className="relative z-10 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.9em" }}
          animate={{ opacity: 1, letterSpacing: "0.42em" }}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="mb-6 max-w-xl text-[0.6rem] uppercase text-muted-foreground sm:text-xs"
        >
          {hero.kicker}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.6, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-display text-6xl leading-[1.02] text-gold-metal sm:text-7xl lg:text-8xl"
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.45 }}
          className="mt-6 max-w-xl text-sm font-light leading-relaxed tracking-[0.08em] text-foreground/80 sm:text-base"
        >
          {hero.message}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-5 font-display text-xl italic text-gold-soft sm:text-2xl"
        >
          {hero.signature}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 42, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-9"
        >
          <div className="rounded-[2rem] p-[5px]" style={{ backgroundImage: "var(--gradient-gold)", boxShadow: "var(--shadow-glow-gold), var(--shadow-soft)" }}>
            <img
              src={hero.image}
              alt={hero.imageAlt}
              width={1024}
              height={640}
              fetchPriority="high"
              className="aspect-[4/3] w-[min(28rem,82vw)] rounded-[1.75rem] object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="mt-9"
        >
          <a href="#letter" className="btn-3d">
            {hero.cta}
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-7 left-0 right-0 z-10 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[0.55rem] uppercase tracking-[0.4em]">With love</span>
        <ChevronDown size={16} className="animate-bounce text-primary" />
      </motion.div>
    </section>
  );
}