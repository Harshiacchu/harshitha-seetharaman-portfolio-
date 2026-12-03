import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { clearPendingCover, markIntroSeen, shouldAutoPlay } from "./introStorage";

type IntroState = {
  playing: boolean;
  /** Replay the intro (from the replay button). */
  play: () => void;
  /** Called by the reel when it finishes or is skipped. */
  finish: () => void;
};

const IntroCtx = createContext<IntroState>({ playing: false, play: () => {}, finish: () => {} });

/** Plays the intro on a first visit only; afterwards it runs on request. */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (shouldAutoPlay()) setPlaying(true);
    else clearPendingCover();
  }, []);

  useEffect(() => {
    if (!playing) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [playing]);

  const play = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setPlaying(true);
  }, []);

  const finish = useCallback(() => {
    markIntroSeen();
    setPlaying(false);
  }, []);

  return <IntroCtx.Provider value={{ playing, play, finish }}>{children}</IntroCtx.Provider>;
}

export const useIntro = () => useContext(IntroCtx);
