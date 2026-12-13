import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/data/content";
import { sections } from "@/config/navigation";
import { easing } from "@/config/theme";
import { NeonButton, SplitText } from "@/components/primitives";
import { SignalField } from "@/components/effects";
import { useIntro } from "@/components/features/intro";
import { HeroStatusCard } from "./HeroStatusCard";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: easing.out },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { playing: introPlaying } = useIntro();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const { lead, accent } = splitAccent(profile.tagline);

  return (
    <section
      ref={ref}
      id={sections.top}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20"
    >
      <SignalField className="opacity-70" paused={introPlaying} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 20%, color-mix(in oklab, var(--acid) 10%, transparent), transparent 55%), radial-gradient(ellipse at 10% 90%, color-mix(in oklab, var(--acid) 8%, transparent), transparent 50%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void"
      />

      <div className="shell relative flex flex-1 flex-col">
        <motion.h1
          style={{ y: nameY, opacity: fade }}
          className="mt-auto pt-12 font-black uppercase leading-[0.85] tracking-[-0.02em] [overflow-wrap:anywhere]"
        >
          <span className="block text-[clamp(3.25rem,11vw,10.5rem)]">
            <SplitText text={first} immediate delay={0.05} />
          </span>{" "}
          <span className="block text-[clamp(2.1rem,7.4vw,7rem)] text-outline">
            <SplitText text={last} immediate delay={0.15} stagger={0.02} />
          </span>
        </motion.h1>

        <div className="mt-8 grid gap-10 pb-12 md:mt-10 md:pb-24 md:grid-cols-12 md:items-start">
          <motion.div {...fadeUp(0.3)} className="md:col-span-7">
            <p className="text-2xl leading-tight md:text-4xl">
              {lead} <span className="serif italic text-acid">{accent}</span>
            </p>
            <p className="mt-5 text-base font-medium text-bone md:text-lg">{profile.proof}</p>
            <p className="mt-3 max-w-xl text-bone-dim md:text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <NeonButton href={`#${sections.work}`}>See my work</NeonButton>
              <NeonButton href={profile.resumeUrl} variant="ghost" external>
                Résumé
              </NeonButton>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="md:col-span-4 md:col-start-9">
            <HeroStatusCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Last two words of a line become the italic serif accent. */
function splitAccent(line: string, accentWords = 2) {
  const words = line.split(" ");
  return {
    lead: words.slice(0, -accentWords).join(" "),
    accent: words.slice(-accentWords).join(" "),
  };
}
