import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

const variants: Record<Variant, string> = {
  solid: "bg-acid text-void border-acid",
  ghost: "bg-transparent text-bone border-bone/25 hover:border-acid hover:text-void",
};

/** Pill CTA with a fill sweep on hover. */
export function NeonButton({ href, children, variant = "solid", external, className }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full border px-6 mono text-xs uppercase tracking-[0.16em] transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0",
          variant === "solid" ? "bg-bone" : "bg-acid",
        )}
      />
      <span className="relative">{children}</span>
      <ArrowUpRight
        aria-hidden
        className="relative size-4 transition-transform duration-300 group-hover:rotate-45"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
