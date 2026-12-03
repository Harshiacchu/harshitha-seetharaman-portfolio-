import { useRef, type PointerEvent } from "react";
import { useMotionValue, useSpring, useTransform } from "motion/react";
import { useMotion } from "@/lib/motion";

/** 3D perspective tilt that follows the pointer across a card. */
export function useTilt<T extends HTMLElement>(maxDeg = 10) {
  const { animated, finePointer } = useMotion();
  const ref = useRef<T | null>(null);
  const px = useSpring(useMotionValue(0.5), { stiffness: 200, damping: 20 });
  const py = useSpring(useMotionValue(0.5), { stiffness: 200, damping: 20 });
  const rotateY = useTransform(px, [0, 1], [-maxDeg, maxDeg]);
  const rotateX = useTransform(py, [0, 1], [maxDeg, -maxDeg]);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const enabled = animated && finePointer;

  const onPointerMove = (e: PointerEvent<T>) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return {
    ref,
    style: { rotateX, rotateY, transformPerspective: 900 },
    glare: { x: glareX, y: glareY },
    handlers: { onPointerMove, onPointerLeave },
  };
}
