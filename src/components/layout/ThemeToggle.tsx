import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { themeMeta, useTheme } from "@/lib/theme";

/**
 * Switches dark ↔ light mode. The page reveals in a circle from the
 * button; inside it the moon sets and the sun rises on one arc (and back),
 * timed to the reveal so nothing pops in.
 */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={`Switch to ${themeMeta[next].label}`}
      title={`Switch to ${themeMeta[next].label}`}
      className="glass relative size-9 overflow-hidden rounded-full text-base"
    >
      {/* Both icons sit on one wheel that pivots on the button's bottom edge. */}
      <motion.span
        aria-hidden
        className="absolute inset-0"
        style={{ originX: 0.5, originY: 1 }}
        initial={false}
        animate={{ rotate: theme === "dark" ? 0 : 180 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      >
        <span className="absolute inset-0 grid place-items-center">
          <Moon className="size-4" />
        </span>
        <span className="absolute inset-x-0 top-full grid h-full rotate-180 place-items-center">
          <Sun className="size-4" />
        </span>
      </motion.span>
    </button>
  );
}
