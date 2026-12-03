const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")";

/**
 * Film grain across the whole page. Decorative only. (No scanlines: on
 * scroll they shimmer and read as a rendering glitch.)
 * No blend mode: a blended fixed layer forces a full-page recomposite on every
 * scroll frame, which is the most expensive thing a page like this can do.
 */
export function GrainOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: NOISE }} />
    </div>
  );
}
