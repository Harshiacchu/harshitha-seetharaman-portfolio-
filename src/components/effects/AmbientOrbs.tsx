/**
 * Slow-drifting colour fields behind the page. Soft edges come from a radial
 * gradient, not filter: blur() — a 110px blur on a half-screen layer is costly.
 */
const ORBS = [
  { color: "var(--acid)", className: "left-[-10vw] top-[10vh] size-[45vw]", delay: "0s" },
  { color: "var(--spark)", className: "right-[-15vw] top-[40vh] size-[40vw]", delay: "-9s" },
  { color: "var(--acid)", className: "left-[20vw] bottom-[-20vh] size-[38vw]", delay: "-18s" },
];

export function AmbientOrbs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict]"
    >
      {ORBS.map((o, i) => (
        <div
          key={i}
          className={`absolute rounded-full animate-orb ${o.className}`}
          style={{
            background: `radial-gradient(circle, ${o.color} 0%, transparent 65%)`,
            opacity: "calc(var(--orb-opacity) * 1.8)",
            animationDelay: o.delay,
          }}
        />
      ))}
    </div>
  );
}
