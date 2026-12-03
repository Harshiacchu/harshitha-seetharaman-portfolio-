import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { useScramble } from "@/hooks/use-scramble";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  /** Decode once when scrolled into view. */
  onView?: boolean;
  /** Re-decode on hover. */
  onHover?: boolean;
};

/** Text that decodes from glyph noise. Screen readers get the final text. */
export function ScrambleText({ text, className, onView = true, onHover = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const { value, play } = useScramble(text);

  useEffect(() => {
    if (onView && inView) play();
  }, [onView, inView, play]);

  return (
    <span
      ref={ref}
      className={cn("inline-block", className)}
      onPointerEnter={onHover ? play : undefined}
      aria-label={text}
    >
      <span aria-hidden>{value}</span>
    </span>
  );
}
