import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** A rubber "✓ CHECKED"-style stamp that slams onto the page the first time it scrolls into view. */
export function Stamp({ label, className }: { label: string; className?: string }) {
  return (
    <motion.span
      initial={{ scale: 2.4, opacity: 0, rotate: -20 }}
      whileInView={{ scale: 1, opacity: 0.92, rotate: -8 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ type: "spring", stiffness: 520, damping: 20 }}
      className={cn(
        "pointer-events-none inline-block rounded border-2 border-acid px-2 py-0.5 mono text-[11px] font-bold uppercase tracking-widest text-acid",
        className,
      )}
    >
      ✓ {label}
    </motion.span>
  );
}
