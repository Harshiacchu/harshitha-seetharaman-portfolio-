import { toolkit } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Toolkit() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="toolkit" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <div
          className="label-mono"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 400ms ease, transform 400ms ease",
          }}
        >
          § Toolkit
        </div>
        <h2
          className="mt-4 text-4xl md:text-5xl text-ivory leading-[1.05] font-display"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 400ms ease 80ms, transform 400ms ease 80ms",
          }}
        >
          Toolkit
        </h2>

        <div className="mt-7 grid md:grid-cols-2 gap-x-10 gap-y-6">
          {toolkit.map((g, i) => (
            <div
              key={g.group}
              className="border-t border-border pt-4"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 500ms ease ${120 + i * 60}ms, transform 500ms ease ${120 + i * 60}ms`,
              }}
            >
              <div className="label-mono">{g.group}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="chip">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

