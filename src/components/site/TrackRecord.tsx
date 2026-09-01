import { useEffect, useRef, useState } from "react";
import { track } from "@/data/content";

export function TrackRecord() {
  const listRef = useRef<HTMLOListElement | null>(null);
  const [visibleIdx, setVisibleIdx] = useState<Set<number>>(new Set());

  useEffect(() => {
    const items = listRef.current?.querySelectorAll("[data-tl]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        setVisibleIdx((prev) => {
          const next = new Set(prev);
          entries.forEach((e) => {
            const idx = Number((e.target as HTMLElement).dataset.tl);
            if (e.isIntersecting) {
              next.add(idx);
            } else {
              next.delete(idx);
            }
          });
          return next;
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const maxVisible = visibleIdx.size ? Math.max(...visibleIdx) + 1 : 0;

  return (
    <section id="background" className="border-t border-border/70 bg-panel-2/40">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <div className="label-mono">§ Background</div>
        <h2 className="mt-4 text-4xl md:text-5xl text-ivory leading-[1.05] font-display">
          Background
        </h2>

        <ol ref={listRef} className="mt-8 relative border-l border-border ml-2">
          <span
            aria-hidden
            className="absolute left-[-1px] top-0 w-px bg-steel origin-top"
            style={{
              height: `${(maxVisible / track.length) * 100}%`,
              transition: "height 500ms cubic-bezier(0.2, 0.7, 0.2, 1)",
            }}
          />
          {track.map((t, i) => {
            const on = visibleIdx.has(i);
            return (
              <li
                key={i}
                data-tl={i}
                className="pl-8 pb-7 relative"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on ? "translateY(0)" : "translateY(12px)",
                  transition: `opacity 450ms ease ${i * 60}ms, transform 450ms ease ${i * 60}ms`,
                }}
              >
                <span
                  className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-panel-2"
                  style={{
                    background: on ? "var(--steel)" : "var(--steel-dim)",
                    transition: "background 400ms ease",
                  }}
                />
                <div className="mono text-[11px] tracking-[0.16em] text-ivory-dim">
                  {t.when}
                </div>
                <div className="mt-2 text-xl md:text-2xl text-ivory font-display">
                  {t.title}
                </div>
                {t.where && <div className="text-steel italic">{t.where}</div>}
                {t.range && (
                  <div className="mono text-[11px] tracking-[0.16em] text-ivory-dim mt-1">
                    {t.range}
                  </div>
                )}
                <p className="mt-2 text-ivory-dim max-w-2xl leading-relaxed">
                  {t.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

