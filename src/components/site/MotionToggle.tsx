import { useMotion } from "@/lib/motion";

export function MotionToggle() {
  const { motion, setMotion } = useMotion();
  return (
    <button
      type="button"
      onClick={() => setMotion(!motion)}
      className="fixed bottom-4 left-4 z-50 mono text-[10px] tracking-[0.18em] uppercase px-3 py-2 rounded-sm border border-border bg-panel/80 backdrop-blur text-ivory-dim hover:text-ivory hover:border-steel transition-colors"
      aria-pressed={motion}
      aria-label="Toggle motion"
    >
      Motion {motion ? "on" : "off"}
    </button>
  );
}
