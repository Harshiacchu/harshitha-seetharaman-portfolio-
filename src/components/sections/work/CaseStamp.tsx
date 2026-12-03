import type { OutcomeKind } from "@/data/types";
import { cn } from "@/lib/utils";

const stamp: Record<OutcomeKind, { text: string; tone: string }> = {
  Measured: { text: "Verified", tone: "text-acid border-acid" },
  Deployed: { text: "Shipped", tone: "text-acid border-acid" },
  "Proof of concept": { text: "Prototype", tone: "text-cyan border-cyan" },
  "Design goal": { text: "By design", tone: "text-cyan border-cyan" },
  "Hackathon result": { text: "Field test", tone: "text-magenta border-magenta" },
  "Still being evaluated": { text: "Under review", tone: "text-magenta border-magenta" },
};

/** Rubber-stamp verdict on a case file — how the outcome was established. */
export function CaseStamp({ kind, className }: { kind: OutcomeKind; className?: string }) {
  const s = stamp[kind];
  return (
    <span
      className={cn(
        "inline-block -rotate-12 rounded-md border-[3px] border-double px-3 py-1 font-display text-2xl font-black uppercase tracking-wider opacity-80",
        s.tone,
        className,
      )}
    >
      {s.text}
    </span>
  );
}
