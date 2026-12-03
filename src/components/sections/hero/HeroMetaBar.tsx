import { motion } from "motion/react";
import { easing } from "@/config/theme";

const META = [
  { label: "Vol.", value: "2026" },
  { label: "Issue", value: "01 — Portfolio" },
  { label: "Coord", value: "42.3601° N, 71.0589° W" },
];

/** Magazine-masthead style strip across the top of the hero. */
export function HeroMetaBar() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.1, ease: easing.out }}
      className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-y border-border py-3 kicker"
    >
      {META.map((m) => (
        <span key={m.label}>
          <span className="text-acid">{m.label}</span> {m.value}
        </span>
      ))}
      <span className="hidden items-center gap-2 sm:flex">
        <span className="size-1.5 rounded-full bg-magenta animate-pulse-dot" aria-hidden />
        Live signal
      </span>
    </motion.div>
  );
}
