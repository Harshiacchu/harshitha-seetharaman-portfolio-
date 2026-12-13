import { forwardRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels } from "@/data/content";
import type { Project } from "@/data/types";
import { useEmojiBurst } from "@/hooks/use-emoji-burst";
import { easing } from "@/config/theme";
import { GlassCard, GlitchText, Stamp } from "@/components/primitives";

const MAX_CHIPS = 5;

type Props = { project: Project; onOpen: (id: string) => void };

/** Project card: title, problem, my role, one metric, tags, links. The whole card opens the detail panel. */
export const ProjectCard = forwardRef<HTMLDivElement, Props>(function ProjectCard(
  { project: p, onOpen },
  ref,
) {
  const { burstFrom } = useEmojiBurst();
  const live = p.links?.find((l) => l.kind === "live");
  const code = p.links?.find((l) => l.kind === "github");

  return (
    <GlassCard
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: easing.out }}
      whileHover={{ y: -4, rotate: -0.5 }}
      className="flex flex-col p-6 md:p-7"
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <button
          type="button"
          onClick={(e) => burstFrom(e.currentTarget, [p.emoji, "✨"], 14)}
          aria-label={`${p.name} emoji — click for confetti`}
          data-cursor="Pop"
          className="grid size-14 place-items-center rounded-2xl text-3xl glass transition-transform duration-300 hover:scale-110 active:scale-90 group-hover/glass:animate-float"
        >
          {p.emoji}
        </button>
        <div className="flex flex-wrap justify-end gap-1.5">
          {p.category.map((c) => (
            <span
              key={c}
              className="rounded-full border border-border px-2.5 py-1 mono text-[10px] uppercase tracking-[0.12em] text-bone-dim"
            >
              {categoryLabels[c]}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="kicker">
          {p.period} · {p.context}
          {p.nda && <span className="ml-2 text-bone">· 🔒 NDA</span>}
        </p>
        <h3 className="mt-2 text-4xl leading-[0.9] md:text-5xl">
          <GlitchText text={p.name} />
        </h3>
        <p className="mt-1 text-sm font-medium text-bone-dim">{p.title}</p>
        {p.award && (
          <p className="mt-3 inline-flex rounded-full border border-acid px-3 py-1 mono text-[10px] uppercase tracking-[0.12em] text-acid">
            🏆 {p.award}
          </p>
        )}
      </div>

      <p className="mt-4 text-sm text-bone/90">{p.oneLine}</p>
      <p className="mt-3 text-sm">
        <span className="mono text-[10px] uppercase tracking-[0.14em] text-acid">My role </span>
        <span className="text-bone-dim">{p.role}</span>
      </p>

      <div className="mt-6 flex items-end gap-3 border-t border-border/60 pt-5">
        <span className="font-display text-4xl font-black leading-none text-spark-ink md:text-5xl">
          {p.headline.value}
        </span>
        <span className="pb-1 mono text-[11px] leading-tight text-bone-dim">
          {p.headline.label}
        </span>
        {p.stamp && <Stamp label={p.stamp} className="ml-auto shrink-0 self-center" />}
      </div>
      {p.note && (
        <p aria-hidden className="hand mt-1 -rotate-1 text-xl">
          {p.note}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.stack.slice(0, MAX_CHIPS).map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {live && <CardLink href={live.url}>Live</CardLink>}
        {code && <CardLink href={code.url}>Code</CardLink>}
        <button
          type="button"
          onClick={() => onOpen(p.id)}
          data-cursor="Open"
          className="ml-auto inline-flex items-center gap-1.5 border border-transparent py-1.5 mono text-[11px] uppercase tracking-[0.14em] text-bone after:absolute after:inset-0 after:content-[''] hover:text-acid"
        >
          Read more
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover/glass:rotate-45"
          />
        </button>
      </div>
    </GlassCard>
  );
});

/** Sits above the card's full-size "Read more" hit area. */
function CardLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-20 inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 mono text-[11px] uppercase tracking-[0.14em] text-bone transition-colors hover:border-acid hover:text-acid"
    >
      {children}
      <ArrowUpRight aria-hidden className="size-3.5" />
    </a>
  );
}
