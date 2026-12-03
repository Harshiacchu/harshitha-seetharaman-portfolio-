import { useRef, type PointerEvent } from "react";
import { useMotionValue, useSpring } from "motion/react";
import { useMotion } from "@/lib/motion";

/** Pulls an element toward the pointer while hovered. */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const { animated, finePointer } = useMotion();
  const ref = useRef<T | null>(null);
  const spring = { stiffness: 220, damping: 18, mass: 0.4 };
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const enabled = animated && finePointer;

  const onPointerMove = (e: PointerEvent<T>) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, style: { x, y }, handlers: { onPointerMove, onPointerLeave } };
}
