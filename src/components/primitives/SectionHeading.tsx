import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";
import { cn } from "@/lib/utils";

type Props = {
  index: string;
  kicker: string;
  title: string;
  /** Optional italic serif accent rendered after the title. */
  accent?: string;
  aside?: ReactNode;
  className?: string;
};

/** Editorial section header: "02 / KICKER ——" then a giant split-text title. */
export function SectionHeading({ index, kicker, title, accent, aside, className }: Props) {
  return (
    <header className={cn("mb-10 md:mb-14", className)}>
      <Reveal className="flex items-center gap-4 kicker">
        <span className="text-spark-ink">{index}</span>
        <span>/ {kicker}</span>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </Reveal>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[clamp(2.75rem,8vw,7rem)] leading-[0.85]">
          <SplitText text={title} />
          {accent && " "}
          {accent && (
            <span className="serif ml-3 block text-[0.55em] italic text-acid md:inline">
              {accent}
            </span>
          )}
        </h2>
        {aside && (
          <Reveal delay={0.2} className="max-w-sm text-bone-dim">
            {aside}
          </Reveal>
        )}
      </div>
    </header>
  );
}
