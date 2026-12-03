import { lazy, Suspense, useState } from "react";
import { afterHours, afterHoursTagline } from "@/data/content";
import { sections } from "@/config/navigation";
import { useMotion } from "@/lib/motion";
import { Section } from "@/components/layout";
import { Reveal, SectionHeading } from "@/components/primitives";
import { PosterCard } from "./PosterCard";

// ~1,100 lines most visitors never open: fetched on hover/focus, mounted on click.
const loadGame = () => import("@/components/features/break-game");
const BreakGame = lazy(() => loadGame().then((m) => ({ default: m.BreakGame })));

export function AfterHours() {
  const { motion } = useMotion();
  const [gameOpen, setGameOpen] = useState(false);

  return (
    <Section id={sections.afterHours} className="border-t border-border">
      <SectionHeading index="06" kicker="After hours" title="Off-air" aside={afterHoursTagline} />

      <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
        {afterHours.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 0.07}
            className="w-[200px] shrink-0 snap-start md:w-auto"
          >
            <PosterCard item={item} />
          </Reveal>
        ))}
      </ul>

      {motion && (
        <div className="mt-12">
          {gameOpen ? (
            <Suspense
              fallback={<p className="mono text-[11px] uppercase text-bone-dim">Loading…</p>}
            >
              <BreakGame onClose={() => setGameOpen(false)} />
            </Suspense>
          ) : (
            <button
              type="button"
              onClick={() => setGameOpen(true)}
              onPointerEnter={() => void loadGame()}
              onFocus={() => void loadGame()}
              data-cursor="Play"
              className="group inline-flex items-center gap-3 rounded-full border border-magenta/50 px-5 py-3 mono text-[11px] uppercase tracking-[0.18em] text-magenta transition-colors hover:bg-magenta hover:text-void"
            >
              <span
                className="size-1.5 rounded-full bg-magenta animate-pulse-dot group-hover:bg-void"
                aria-hidden
              />
              Take a 10-second break
            </button>
          )}
        </div>
      )}
    </Section>
  );
}
