import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Skip the inner width-constrained container (for full-bleed sections). */
  bleed?: boolean;
};

/** Standard section wrapper — consistent spacing, anchor offset and container. */
export function Section({ id, children, className, bleed }: Props) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-20 overflow-x-clip py-16 md:py-24", className)}
    >
      {bleed ? children : <div className="shell">{children}</div>}
    </section>
  );
}
