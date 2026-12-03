import type { MouseEvent, ReactNode } from "react";
import { motion } from "motion/react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  external?: boolean;
  cursorLabel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

/** Anchor that drifts toward the pointer; inner content drifts further for depth. */
export function MagneticButton({
  href,
  children,
  className,
  strength = 0.35,
  external,
  cursorLabel,
  onClick,
}: Props) {
  const outer = useMagnetic<HTMLAnchorElement>(strength);
  return (
    <motion.a
      ref={outer.ref}
      href={href}
      style={outer.style}
      {...outer.handlers}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-cursor={cursorLabel}
      onClick={onClick}
      className={cn("inline-flex items-center justify-center", className)}
    >
      {children}
    </motion.a>
  );
}
