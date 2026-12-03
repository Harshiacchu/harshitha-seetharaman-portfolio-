import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

type MotionState = {
  /** User preference from the Motion toggle. */
  motion: boolean;
  setMotion: (v: boolean) => void;
  /** OS-level prefers-reduced-motion. */
  reduced: boolean;
  /** Fine pointer (mouse/trackpad) — gates cursor & hover-only effects. */
  finePointer: boolean;
  /** Final verdict: should decorative animation run? */
  animated: boolean;
};

const STORAGE_KEY = "motion-pref";

const MotionCtx = createContext<MotionState>({
  motion: true,
  setMotion: () => {},
  reduced: false,
  finePointer: false,
  animated: true,
});

function readPref(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motion, setMotionState] = useState(true);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const animated = motion && !reduced;

  useEffect(() => setMotionState(readPref()), []);

  useEffect(() => {
    document.documentElement.classList.toggle("motion-off", !animated);
  }, [animated]);

  const setMotion = (v: boolean) => {
    setMotionState(v);
    try {
      sessionStorage.setItem(STORAGE_KEY, v ? "on" : "off");
    } catch {
      /* storage unavailable — preference lasts for this page view */
    }
  };

  return (
    <MotionCtx.Provider value={{ motion, setMotion, reduced, finePointer, animated }}>
      <MotionConfig reducedMotion={animated ? "never" : "always"}>{children}</MotionConfig>
    </MotionCtx.Provider>
  );
}

export function useMotion() {
  return useContext(MotionCtx);
}
