import { motion, useScroll, useSpring } from "motion/react";

/** Thin neon bar at the top of the viewport tracking page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-[linear-gradient(90deg,var(--acid),var(--spark))]"
      style={{ scaleX }}
    />
  );
}
