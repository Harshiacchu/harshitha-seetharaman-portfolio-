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
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.2), ease: easing.out }}
      className="group grid gap-2 border-b border-border/60 px-5 py-6 transition-colors hover:bg-acid/[0.04] md:grid-cols-12 md:gap-6"
    >
      <span className="flex items-center gap-2 self-start pt-1.5 mono text-xs text-acid md:col-span-2">
        <span
          aria-hidden
          className="text-base transition-transform duration-300 group-hover:scale-125"
        >
          {kindEmoji[item.kind]}
        </span>
        [{item.when}]
      </span>
      <div className="md:col-span-4">
        <h3 className="text-2xl leading-tight transition-transform duration-300 group-hover:translate-x-2">
          {item.title}
        </h3>
        {item.where && (
          <p className="mt-1 mono text-xs uppercase tracking-[0.12em] text-bone-dim">
            {item.where}
          </p>
        )}
      </div>
      <div className="text-sm text-bone-dim md:col-span-6">
        <p>{item.detail}</p>
        {item.points && (
          <ul className="mt-3 space-y-1.5">
            {item.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden className="text-acid">
                  ▸
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  );
}
