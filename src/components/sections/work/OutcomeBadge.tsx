import type { OutcomeKind } from "@/data/types";
import { cn } from "@/lib/utils";

const tone: Record<OutcomeKind, string> = {
  Measured: "text-acid border-acid/50",
  Deployed: "text-acid border-acid/50",
  "Proof of concept": "text-cyan border-cyan/50",
  "Design goal": "text-cyan border-cyan/50",
  "Hackathon result": "text-magenta border-magenta/50",
  "Still being evaluated": "text-magenta border-magenta/50",
};

/** Honest label for how an outcome was established. */
export function OutcomeBadge({ kind, className }: { kind: OutcomeKind; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 mono text-[10px] uppercase tracking-[0.14em]",
        tone[kind],
        className,
      )}
    >
      {kind}
    </span>
  );
}
