import { aboutParagraphs } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Brief() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="about" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14 grid md:grid-cols-12 gap-8">
        <div
          className="md:col-span-4"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 450ms ease, transform 450ms ease",
          }}
        >
          <div className="label-mono">§ About</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-ivory leading-[1.05] font-display">
            About
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4 text-lg leading-relaxed text-ivory-dim">
          {aboutParagraphs.map((p, i) => (
            <p
              key={i}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 500ms ease ${100 + i * 80}ms, transform 500ms ease ${100 + i * 80}ms`,
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

