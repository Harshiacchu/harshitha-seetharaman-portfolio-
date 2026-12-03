import { motion } from "motion/react";
import type { TrackItem } from "@/data/content";

const kindEmoji: Record<TrackItem["kind"], string> = {
  education: "🎓",
  work: "💼",
  research: "🔬",
  leadership: "🎤",
  award: "🏆",
  now: "🧭",
};
import { easing } from "@/config/theme";

export function LogEntry({ item, index }: { item: TrackItem; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: easing.out }}
      className="group grid gap-2 border-b border-border/60 px-5 py-6 transition-colors hover:bg-acid/[0.04] md:grid-cols-12 md:gap-6"
    >
      <span className="flex items-center gap-2 mono text-xs text-acid md:col-span-2">
        <span
          aria-hidden
          className="text-base transition-transform duration-300 group-hover:scale-125"
        >
          {kindEmoji[item.kind]}
        </span>
        [{item.when}]
      </span>
      <div className="md:col-span-6">
        <h3 className="text-2xl leading-tight transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
          {item.title}
        </h3>
        {item.where && (
          <p className="mt-1 mono text-xs uppercase tracking-[0.12em] text-bone-dim">
            {item.where}
          </p>
        )}
      </div>
      <p className="text-sm text-bone-dim md:col-span-4">{item.detail}</p>
    </motion.li>
  );
}
