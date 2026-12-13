import { motion } from "motion/react";
import { easing } from "@/config/theme";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of on scroll-into-view. */
  immediate?: boolean;
};

/** Characters slide up from behind a mask, staggered. */
export function SplitText({
  text,
  className,
  charClassName,
  delay = 0,
  stagger = 0.025,
  immediate,
}: Props) {
  const trigger = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } };

  // One copy of the text, so search engines and screen readers read it once.
  // Callers put a real space between adjacent SplitTexts.
  return (
    <>
      <motion.span
        className={cn("inline-flex overflow-hidden", className)}
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {Array.from(text).map((ch, i) => (
          <motion.span
            key={i}
            className={cn("inline-block", charClassName)}
            variants={{
              hidden: { y: "110%", rotate: 6 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.55, ease: easing.out } },
            }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </motion.span>
    </>
  );
}
