import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { navItems, sections } from "@/config/navigation";
import { easing } from "@/config/theme";
import { profile } from "@/data/content";
import { useLocalTime } from "@/hooks/use-local-time";
import { ScrambleText } from "@/components/primitives";
import { useLatch } from "@/hooks/use-latch";
import { ThemeToggle } from "./ThemeToggle";

const loadBrief = () => import("@/components/features/recruiter-brief");
const RecruiterBrief = lazy(() => loadBrief().then((m) => ({ default: m.RecruiterBrief })));

/** Floating glass pill. Hides on scroll down, returns on scroll up. */
export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const mountBrief = useLatch(briefOpen);
  const [hidden, setHidden] = useState(false);
  const time = useLocalTime("America/New_York");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !menuOpen);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-3 z-[70] px-3"
        animate={{ y: hidden ? "-140%" : "0%" }}
        transition={{ duration: 0.45, ease: easing.out }}
      >
        <nav
          className="glass glass-frost mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full pl-2 pr-2 md:pr-3"
          aria-label="Primary"
        >
          <a
            href={`#${sections.top}`}
            className="group flex items-center gap-2"
            aria-label="Back to top"
          >
            <span className="grid size-10 place-items-center rounded-full bg-acid font-display text-sm font-black text-void transition-transform duration-500 group-hover:rotate-[360deg]">
              HS
            </span>
            <span className="hidden items-center gap-2 mono text-[11px] tabular-nums text-bone-dim xl:flex">
              <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" aria-hidden />
              BOS {time}
            </span>
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex items-baseline gap-1.5 mono text-[11px] uppercase tracking-[0.16em] text-bone-dim transition-colors hover:text-bone"
                >
                  <span className="text-[9px] text-acid">0{i + 1}</span>
                  <ScrambleText text={item.label} onView={false} />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              onPointerEnter={() => void loadBrief()}
              onFocus={() => void loadBrief()}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-acid px-3.5 mono text-[11px] font-bold uppercase tracking-[0.12em] text-void transition-transform hover:scale-105"
            >
              <span aria-hidden>⚡</span>
              <span className="hidden sm:inline">30-sec brief</span>
              <span className="sm:hidden">Brief</span>
            </button>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass hidden h-9 items-center rounded-full px-3.5 mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:text-acid sm:inline-flex"
            >
              Résumé
            </a>
            <ThemeToggle />
            <button
              type="button"
              className="glass grid size-9 place-items-center rounded-full mono text-[10px] uppercase lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[65] flex flex-col justify-end bg-void/90 px-4 pb-10 pt-24 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: easing.inOut }}
          >
            <ul className="space-y-2">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.03, ease: easing.out }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-3 font-display text-6xl font-black uppercase leading-none"
                  >
                    <span className="mono text-xs text-acid">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-6 inline-flex w-fit rounded-full bg-acid px-5 py-2.5 mono text-xs uppercase tracking-[0.14em] text-void"
            >
              Résumé
            </a>
            <p className="mt-10 mono text-[11px] uppercase tracking-[0.18em] text-bone-dim">
              {profile.availability}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {mountBrief && (
        <Suspense fallback={null}>
          <RecruiterBrief open={briefOpen} onClose={() => setBriefOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
