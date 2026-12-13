import type { ReactNode } from "react";
import { motion } from "motion/react";

/** A red-pen underline that draws itself under its children the first time they scroll into view. */
export function Scribble({ children, delay = 0.6 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-acid"
      >
        <motion.path
          d="M2 12 C 40 2, 80 18, 130 8 S 220 4, 298 11"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}
