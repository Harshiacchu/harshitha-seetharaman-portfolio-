import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useEmojiBurst } from "@/hooks/use-emoji-burst";

/** Recruiters copy emails into ATS tools — make that one click. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const { burstFrom } = useEmojiBurst();

  const copy = async (el: HTMLElement) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      burstFrom(el, ["✅", "📋"], 8);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={(e) => copy(e.currentTarget)}
      className="glass relative z-10 rounded-full px-3 py-1.5 mono text-[10px] uppercase tracking-[0.14em] hover:text-acid"
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "done" : "copy"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="block"
        >
          {copied ? "Copied ✓" : "Copy"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
