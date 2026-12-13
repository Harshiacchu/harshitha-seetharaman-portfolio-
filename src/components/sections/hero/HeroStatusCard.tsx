import { profile } from "@/data/content";
import { GlassCard } from "@/components/primitives";

const ROWS = [
  { k: "Now", v: "MLOps Engineer apprentice · Non Stop Health" },
  { k: "Study", v: "MS CS · Northeastern · Dec 2027" },
  { k: "Based", v: profile.location },
  { k: "Open to", v: "Spring 2027 co-ops and internships", hot: true },
];

/** Short "at a glance" card beside the hero copy. */
export function HeroStatusCard() {
  return (
    <GlassCard className="p-5">
      <dl className="space-y-2 text-sm">
        {ROWS.map((r) => (
          <div
            key={r.k}
            className="flex justify-between gap-4 border-b border-border/60 pb-2 last:border-0"
          >
            <dt className="mono text-xs uppercase tracking-[0.12em] text-bone-dim">{r.k}</dt>
            <dd className={r.hot ? "text-right text-acid" : "text-right text-bone"}>{r.v}</dd>
          </div>
        ))}
      </dl>
    </GlassCard>
  );
}
