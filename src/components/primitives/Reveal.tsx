import type { ReactNode } from "react";
import { motion } from "motion/react";
import { easing } from "@/config/theme";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 16, className, as = "div" }: Props) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.45, delay, ease: easing.out }}
    >
      {children}
    </Comp>
  );
}
