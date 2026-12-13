import { useEffect, useRef } from "react";
import { SignalFieldRenderer, type SignalFieldOptions } from "@/lib/engine";
import { useMotion } from "@/lib/motion";
import { cssVar, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Props = Partial<SignalFieldOptions> & {
  className?: string;
  /** Hold the loop (e.g. while the intro covers the page). */
  paused?: boolean;
};

/** React host for SignalFieldRenderer. Pauses off-screen, when paused, and when motion is off. */
export function SignalField({ className, paused = false, ...options }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { animated } = useMotion();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const renderer = new SignalFieldRenderer(canvas, {
      baseColor: cssVar("--bone"),
      hotColor: cssVar("--acid"),
      ...options,
    }).mount();

    if (!animated || paused) {
      renderer.renderStill();
      return () => renderer.destroy();
    }

    const io = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? renderer.start() : renderer.stop(),
    );
    io.observe(canvas);
    return () => {
      io.disconnect();
      renderer.destroy();
    };
    // options are static per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animated, theme, paused]);

  return (
    <canvas ref={ref} aria-hidden className={cn("absolute inset-0 h-full w-full", className)} />
  );
}
