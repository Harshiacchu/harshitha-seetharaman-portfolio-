import { useMotion } from "@/lib/motion";

/** Lets visitors pause decorative motion. */
export function MotionToggle() {
  const { motion, setMotion } = useMotion();
  return (
    <button
      type="button"
      onClick={() => setMotion(!motion)}
      aria-pressed={motion}
      className="flex items-center gap-2 rounded-full border border-border bg-void/80 px-3 py-2 mono text-[10px] uppercase tracking-[0.18em] text-bone-dim backdrop-blur transition-colors hover:border-acid hover:text-bone"
    >
      <span
        className={
          motion
            ? "size-1.5 rounded-full bg-acid animate-pulse-dot"
            : "size-1.5 rounded-full bg-bone-dim"
        }
      />
      Motion {motion ? "on" : "off"}
    </button>
  );
}
