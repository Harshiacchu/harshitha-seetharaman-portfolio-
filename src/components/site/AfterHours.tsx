import { useState } from "react";
import { afterHours, afterHoursTagline } from "@/data/content";
import { useMotion, useReveal } from "@/lib/motion";
import { BreakGame } from "./BreakGame";

export function AfterHours() {
  const { motion } = useMotion();
  const [gameOpen, setGameOpen] = useState(false);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="after-hours" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="label-mono">§ After Hours</div>
        <h2 className="mt-4 text-4xl md:text-5xl text-ivory leading-[1.05] font-display">
          After Hours
        </h2>
        <p className="mt-4 max-w-2xl text-ivory-dim text-lg">
          {afterHoursTagline}
        </p>

        <div
          ref={ref}
          className="mt-8 -mx-6 px-6 overflow-x-auto md:overflow-visible md:snap-none snap-x snap-mandatory"
        >
          <ul className="flex md:grid md:grid-cols-5 gap-5 min-w-max md:min-w-0">
            {afterHours.map((c, i) => (
              <li
                key={c.title}
                className="w-[180px] md:w-auto shrink-0 snap-start"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(12px)",
                  transition: `opacity 500ms ease ${i * 70}ms, transform 500ms ease ${i * 70}ms`,
                }}
              >
                <PosterCard item={c} />
              </li>
            ))}
          </ul>
        </div>

        {motion && (
          <div className="mt-8">
            {!gameOpen ? (
              <button
                type="button"
                onClick={() => setGameOpen(true)}
                className="mono text-[10px] tracking-[0.18em] uppercase text-ivory-dim hover:text-ivory border border-border hover:border-steel rounded-sm px-3 py-2 transition-colors"
              >
                Take a 10-second break
              </button>
            ) : (
              <BreakGame onClose={() => setGameOpen(false)} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function PosterCard({
  item,
}: {
  item: {
    category: string;
    title: string;
    subtitle: string;
    poster: string | null;
    alt?: string;
    objectPosition?: string;
  };
}) {
  return (
    <figure className="group">
      <div
        className="relative aspect-[2/3] w-full overflow-hidden rounded-sm border border-border bg-panel-2 transition-all duration-300 group-hover:-translate-y-1.5 group-focus-within:-translate-y-1.5 group-hover:border-steel group-hover:shadow-lg"
        style={{ contain: "layout paint" }}
      >
        {item.poster ? (
          <img
            src={item.poster}
            alt={item.alt ?? `${item.title} — ${item.subtitle}`}
            loading="lazy"
            width={400}
            height={600}
            style={{ objectPosition: item.objectPosition ?? "center" }}
            className="h-full w-full object-cover brightness-90 saturate-90 transition-all duration-500 group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100 group-focus-within:scale-[1.04] group-focus-within:brightness-100"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-b from-panel to-panel-2">
            <div className="mono text-[9px] tracking-[0.2em] uppercase text-steel">
              {item.category}
            </div>
            <div>
              <div className="font-display text-lg leading-tight text-ivory">
                {item.title}
              </div>
              {item.subtitle && (
                <div className="mt-1 mono text-[9px] tracking-[0.16em] uppercase text-ivory-dim/70">
                  {item.subtitle}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-3">
        <div className="mono text-[10px] tracking-[0.18em] uppercase text-steel">
          {item.category}
        </div>
        <div className="mt-1 font-display text-base text-ivory leading-tight">
          {item.title}
        </div>
        {item.subtitle && (
          <div className="mono text-[10px] tracking-[0.14em] uppercase text-ivory-dim/70 mt-0.5">
            {item.subtitle}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
