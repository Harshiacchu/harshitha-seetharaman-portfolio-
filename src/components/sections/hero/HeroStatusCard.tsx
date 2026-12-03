import { profile } from "@/data/content";
import { GlassCard } from "@/components/primitives";

const ROWS = [
  { k: "Role", v: "MS CS · Northeastern" },
  { k: "Builds", v: "Data · AI agents · Full-stack" },
  { k: "Shipping", v: "Nonstop Reports · SentinelDesk" },
  { k: "Based", v: profile.location },
  { k: "Status", v: "Open — Spring 2027", hot: true },
];

/** Terminal-style "now" card in the hero. */
export function HeroStatusCard() {
  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center justify-between kicker">
        <span>// status.json</span>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-magenta" />
          <span className="size-2 rounded-full bg-acid" />
          <span className="size-2 rounded-full bg-cyan" />
        </span>
      </div>
      <dl className="space-y-2 mono text-xs">
        {ROWS.map((r) => (
          <div
            key={r.k}
            className="flex justify-between gap-4 border-b border-border/60 pb-2 last:border-0"
          >
            <dt className="text-bone-dim">{r.k}</dt>
            <dd className={r.hot ? "text-acid" : "text-bone"}>{r.v}</dd>
          </div>
        ))}
      </dl>
    </GlassCard>
  );
}
