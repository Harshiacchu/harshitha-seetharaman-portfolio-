import { motion } from "motion/react";
import { easing } from "@/config/theme";

/** Horizontal (wraps on mobile) chain of pipeline stages connected by a live signal line. */
export function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
      {steps.map((step, i) => (
        <motion.li
          key={step}
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.08, ease: easing.out }}
        >
          <span className="rounded-md border border-border bg-panel px-3 py-2 mono text-xs">
            <span className="mr-2 text-acid">{String(i + 1).padStart(2, "0")}</span>
            {step}
          </span>
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="relative hidden h-px w-8 overflow-hidden bg-border md:block"
            >
              <span className="absolute inset-y-0 left-0 w-3 animate-[travel_1.2s_linear_infinite] bg-acid" />
            </span>
          )}
        </motion.li>
      ))}
    </ol>
  );
}
