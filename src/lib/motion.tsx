import { createContext, useContext, useEffect, useRef, useState } from "react";

type Ctx = {
  motion: boolean;
  setMotion: (v: boolean) => void;
  reduced: boolean;
  runnerEnabled: boolean;
};

const MotionCtx = createContext<Ctx>({
  motion: true,
  setMotion: () => {},
  reduced: false,
  runnerEnabled: false,
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [motion, setMotionState] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("motion-pref");
    if (stored === "off") setMotionState(false);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);

    const touch = window.matchMedia("(hover: none)").matches;
    setIsTouch(touch);
    const small = window.matchMedia("(max-width: 767px)").matches;
    setIsSmall(small);

    return () => mq.removeEventListener("change", onChange);
  }, []);

  const setMotion = (v: boolean) => {
    setMotionState(v);
    sessionStorage.setItem("motion-pref", v ? "on" : "off");
  };

  const runnerEnabled = motion && !reduced && !isTouch && !isSmall;

  return (
    <MotionCtx.Provider value={{ motion, setMotion, reduced, runnerEnabled }}>
      {children}
    </MotionCtx.Provider>
  );
}

export function useMotion() {
  return useContext(MotionCtx);
}

export function useReveal<T extends HTMLElement>(opts?: {
  threshold?: number;
  rootMargin?: string;
}) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          setVisible(e.isIntersecting);
        }
      },
      {
        threshold: opts?.threshold ?? 0.12,
        rootMargin: opts?.rootMargin ?? "0px 0px -40px 0px",
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [opts?.threshold, opts?.rootMargin]);
  return { ref, visible };
}
