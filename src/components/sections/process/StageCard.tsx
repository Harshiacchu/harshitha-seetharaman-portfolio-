import { motion } from "motion/react";
import type { pipelineStages } from "@/data/content";
import { easing } from "@/config/theme";

type Stage = (typeof pipelineStages)[number];

export function StageCard({ stage, index }: { stage: Stage; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.7, ease: easing.out }}
      className="glass group relative rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8"
    >
      <span
        aria-hidden
        className="absolute -left-[1.6rem] top-8 size-3 rounded-full border-2 border-void bg-bone-dim transition-colors group-hover:bg-acid md:-left-[2.1rem]"
      />
      <div className="flex items-start justify-between gap-6">
        <div>
          <span className="mono text-xs text-acid">Step {String(index + 1).padStart(2, "0")}</span>
          <h3 className="mt-2 text-3xl md:text-4xl">{stage.title}</h3>
        </div>
        <span className="font-display text-6xl font-black leading-none text-outline opacity-20 transition-opacity group-hover:opacity-60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-4 text-bone-dim">{stage.body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {stage.tools.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
        <span className="ml-auto mono text-[10px] uppercase tracking-[0.16em] text-bone-dim">
          seen in → <span className="text-bone">{stage.project}</span>
        </span>
      </div>
    </motion.li>
  );
}
