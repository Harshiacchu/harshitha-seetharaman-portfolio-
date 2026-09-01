import { profile } from "@/data/content";
import { useMotion, useReveal } from "@/lib/motion";

export function Hero() {
  const { reduced } = useMotion();
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.05 });

  const stepStyle = (delayMs: number) => ({
    opacity: visible || reduced ? 1 : 0,
    transform: visible || reduced ? "translateY(0)" : "translateY(14px)",
    transition: reduced
      ? "none"
      : `opacity 600ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delayMs}ms, transform 600ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delayMs}ms`,
  });

  const lineStyle = {
    transform: visible || reduced ? "scaleX(1)" : "scaleX(0)",
    transformOrigin: "left",
    transition: reduced ? "none" : "transform 500ms ease 320ms",
  };

  return (
    <section ref={ref} id="top" className="relative overflow-hidden border-b border-border/70">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] grid-lines" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />

      <div className="mx-auto max-w-6xl px-6 pt-24 pb-16 md:pt-32 md:pb-20 relative">
        <div className="flex items-center gap-3" style={stepStyle(60)}>
          <span className="burgundy-tick" />
          <span className="label-mono">Portfolio · 2026</span>
        </div>

        <h1
          className="mt-8 max-w-5xl font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-ivory"
          style={stepStyle(160)}
        >
          {profile.name}
        </h1>

        <div className="mt-6 h-px w-24 bg-burgundy" style={lineStyle} aria-hidden />

        <p
          className="mt-6 max-w-2xl font-display italic text-xl md:text-2xl text-brass"
          style={stepStyle(280)}
        >
          {profile.tagline}
        </p>

        <p
          className="mt-6 max-w-2xl text-base md:text-lg text-ivory-dim leading-relaxed"
          style={stepStyle(380)}
        >
          {profile.intro}
        </p>

        <p
          className="mt-6 mono text-[11px] tracking-[0.18em] uppercase text-ivory-dim/80"
          style={stepStyle(460)}
        >
          {profile.availability}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3" style={stepStyle(540)}>
          <a href="#work" className="btn-primary">
            View projects <span aria-hidden>→</span>
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Résumé
          </a>
        </div>
      </div>
    </section>
  );
}

