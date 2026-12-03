/**
 * Slow-drifting blurred colour fields behind the page.
 * They give the glass surfaces something to refract.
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
          className={`absolute rounded-full blur-[110px] animate-orb will-change-transform ${o.className}`}
          style={{ background: o.color, opacity: "var(--orb-opacity)", animationDelay: o.delay }}
        />
      ))}
    </div>
  );
}
