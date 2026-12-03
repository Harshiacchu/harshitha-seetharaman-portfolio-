import { useCallback, useEffect, useMemo, useRef, type ReactNode } from "react";
import { EmojiBurstRenderer } from "@/lib/engine";
import { useMotion } from "@/lib/motion";
import { EmojiBurstContext, type EmojiBurstApi } from "@/hooks/use-emoji-burst";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
const KONAMI_EMOJI = ["🎉", "✨", "🧠", "📊", "🚀", "🛢️", "🤖", "💚"];

/** Full-viewport emoji particle layer + provider. Also listens for the Konami code. */
export function EmojiBurstLayer({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<EmojiBurstRenderer | null>(null);
  const { animated } = useMotion();

  useEffect(() => {
    if (!canvasRef.current) return;
    renderer.current = new EmojiBurstRenderer(canvasRef.current).mount();
    return () => renderer.current?.destroy();
  }, []);

  const burst = useCallback<EmojiBurstApi["burst"]>(
    (x, y, emojis, count) => animated && renderer.current?.burst(x, y, emojis, count),
    [animated],
  );
  const rain = useCallback<EmojiBurstApi["rain"]>(
    (emojis, count) => animated && renderer.current?.rain(emojis, count),
    [animated],
  );
  const burstFrom = useCallback<EmojiBurstApi["burstFrom"]>(
    (el, emojis, count) => {
      const r = el.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, emojis, count);
    },
    [burst],
  );

  useEffect(() => {
    let progress = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        rain(KONAMI_EMOJI, 90);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rain]);

  const api = useMemo(() => ({ burst, burstFrom, rain }), [burst, burstFrom, rain]);

  return (
    <EmojiBurstContext.Provider value={api}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[96] h-full w-full"
      />
    </EmojiBurstContext.Provider>
  );
}
