import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  items: ReactNode[];
  /** Seconds per loop. */
  duration?: number;
  reverse?: boolean;
  separator?: ReactNode;
  className?: string;
  itemClassName?: string;
};

/** Infinite horizontal ticker. Content is rendered twice for a seamless loop. */
export function Marquee({
  items,
  duration = 30,
  reverse,
  separator = "✦",
  className,
  itemClassName,
}: Props) {
  const track = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className={cn("flex items-center whitespace-nowrap", itemClassName)}>
          {item}
          <span className="mx-6 opacity-60 md:mx-10">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("relative flex overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as CSSProperties
        }
      >
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
