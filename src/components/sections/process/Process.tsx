import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { pipelineStages } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { StageCard } from "./StageCard";

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <Section id={sections.process} className="border-t border-border">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="02"
              kicker="How I build"
              title="Process"
              className="mb-8 md:mb-10"
            />
            <p className="max-w-md text-lg text-bone-dim">
              The same six moves, every project — whether it ends as a pipeline, a schema or a
              model.
            </p>
          </div>
        </div>

        <ol ref={listRef} className="relative space-y-6 pl-8 lg:col-span-7 md:pl-12">
          <span aria-hidden className="absolute left-2 top-0 h-full w-px bg-border md:left-4" />
          <motion.span
            aria-hidden
            className="absolute left-2 top-0 h-full w-px origin-top bg-acid glow-acid md:left-4"
            style={{ scaleY: progress }}
          />
          {pipelineStages.map((stage, i) => (
            <StageCard key={stage.key} stage={stage} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
