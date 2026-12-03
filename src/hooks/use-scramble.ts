import { useCallback, useEffect, useRef, useState } from "react";
import { TextScrambler } from "@/lib/engine";
import { useMotion } from "@/lib/motion";

/** React binding for TextScrambler. Returns the live string and a trigger. */
export function useScramble(text: string) {
  const { animated } = useMotion();
  const [value, setValue] = useState(text);
  const scrambler = useRef<TextScrambler | null>(null);

  useEffect(() => {
    scrambler.current = new TextScrambler(setValue);
    return () => scrambler.current?.cancel();
  }, []);

  useEffect(() => setValue(text), [text]);

  const play = useCallback(() => {
    if (!animated || !scrambler.current) return;
    void scrambler.current.scramble(text, text);
  }, [animated, text]);

  return { value, play };
}
