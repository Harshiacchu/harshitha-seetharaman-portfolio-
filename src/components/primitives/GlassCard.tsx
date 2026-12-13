import { useCallback, useRef, type PointerEvent, type ReactNode, type Ref } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

type Props = Omit<HTMLMotionProps<"div">, "ref"> & {
  ref?: Ref<HTMLDivElement>;
  /** Show the moving specular highlight (default false: surfaces are paper now). */
  specular?: boolean;
};

/**
 * Frosted-glass surface with a light sheen that follows the pointer.
 * The pointer position is written to CSS variables — no React re-renders.
 */
export function GlassCard({
  ref: externalRef,
  className,
  children,
  specular = false,
  onPointerMove,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      ref.current = node;
      if (typeof externalRef === "function") externalRef(node);
      else if (externalRef) externalRef.current = node;
    },
    [externalRef],
  );

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <motion.div
      ref={setRef}
      onPointerMove={handleMove}
      className={cn("group/glass glass relative overflow-hidden rounded-2xl", className)}
      {...rest}
    >
      {specular && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), color-mix(in oklab, var(--glass-tint) 22%, transparent), transparent 60%)",
          }}
        />
      )}
      {children as ReactNode}
    </motion.div>
  );
}
