import { useEffect, useRef, useState } from "react";
import { pipelineStages } from "@/data/content";

export function HowIBuild() {
  const wrapRef = useRef<HTMLOListElement | null>(null);
  const [visibleStages, setVisibleStages] = useState<Set<number>>(new Set());

  useEffect(() => {
    const els = wrapRef.current?.querySelectorAll("[data-stage]");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => {
        setVisibleStages((prev) => {
          const next = new Set(prev);
          entries.forEach((e) => {
            const idx = Number((e.target as HTMLElement).dataset.stage);
            if (e.isIntersecting) {
              next.add(idx);
            } else {
              next.delete(idx);
            }
          });
          return next;
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -30px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const maxStage = visibleStages.size > 0 ? Math.max(...visibleStages) + 1 : 0;

  return (
    <section id="build" className="border-t border-border/70 bg-panel-2/40">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="label-mono">§ How I Build</div>
        <h2 className="mt-4 text-4xl md:text-5xl text-ivory leading-[1.05] font-display">
          How I Build
        </h2>
        <p className="mt-4 max-w-2xl text-ivory-dim text-lg">
          How I usually take a project from a rough idea to something usable.
        </p>

        <ol ref={wrapRef} className="mt-8 relative border-l border-border pl-8 space-y-7">
          {/* progress line overlay */}
          <span
            aria-hidden
            className="absolute left-0 top-0 w-px bg-burgundy origin-top"
            style={{
              height: `${(maxStage / pipelineStages.length) * 100}%`,
              transition: "height 500ms cubic-bezier(0.2, 0.7, 0.2, 1)",
            }}
          />
          {pipelineStages.map((s, i) => {
            const active = visibleStages.has(i) || (visibleStages.size > 0 && i < maxStage);
            return (
              <li
                key={s.key}
                data-stage={i}
                className="relative"
                style={{
                  opacity: active ? 1 : 0.3,
                  transform: active ? "translateY(0)" : "translateY(10px)",
                  transition: "opacity 450ms ease, transform 450ms ease",
                }}
              >
                <span
                  className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-panel-2"
                  style={{
                    background: active ? "var(--burgundy)" : "var(--steel-dim)",
                    transition: "background 400ms ease",
                  }}
                />
                <div className="flex items-baseline gap-3">
                  <span className="mono text-[11px] tracking-[0.2em] text-steel">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl text-ivory">{s.title}</h3>
                </div>
                <p className="mt-2 text-ivory-dim leading-relaxed max-w-2xl">{s.body}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="flex items-center gap-2">
                    <span className="label-mono">Tools</span>
                    <div className="flex flex-wrap gap-1.5">
                      {s.tools.slice(0, 2).map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="label-mono">In</span>
                    <span className="mono text-[11px] tracking-[0.14em] text-ivory">
                      {s.project}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

