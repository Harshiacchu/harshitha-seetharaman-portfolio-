import { useEffect, useRef } from "react";
import { SignalFieldRenderer, type SignalFieldOptions } from "@/lib/engine";
import { useMotion } from "@/lib/motion";
import { cssVar, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Props = Partial<SignalFieldOptions> & { className?: string };

/** React host for SignalFieldRenderer. Pauses off-screen and when motion is off. */
export function SignalField({ className, ...options }: Props) {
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

    if (!animated) {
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
  }, [animated, theme]);

  return (
    <canvas ref={ref} aria-hidden className={cn("absolute inset-0 h-full w-full", className)} />
  );
}
