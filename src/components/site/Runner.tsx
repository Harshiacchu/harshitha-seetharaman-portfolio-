import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/lib/motion";

/**
 * Small abstract runner companion. Follows pointer horizontally along
 * a baseline near the bottom of the viewport. Never covers content.
 */
export function Runner() {
  const { runnerEnabled } = useMotion();
  const [x, setX] = useState(60);
  const [dir, setDir] = useState<1 | -1>(1);
  const [moving, setMoving] = useState(false);
  const [jumping, setJumping] = useState(false);
  const [pausedUp, setPausedUp] = useState(false);
  const stopT = useRef<number | null>(null);
  const jumpT = useRef<number | null>(null);
  const lastX = useRef(60);

  // Expose a tiny event API so other components can trigger jumps.
  useEffect(() => {
    const jump = () => {
      setJumping(true);
      if (jumpT.current) window.clearTimeout(jumpT.current);
      jumpT.current = window.setTimeout(() => setJumping(false), 480);
    };
    const lookUp = (e: Event) => {
      const on = (e as CustomEvent).detail?.on;
      setPausedUp(!!on);
    };
    window.addEventListener("runner:jump", jump);
    window.addEventListener("runner:look", lookUp as EventListener);
    return () => {
      window.removeEventListener("runner:jump", jump);
      window.removeEventListener("runner:look", lookUp as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!runnerEnabled) return;
    const onMove = (e: PointerEvent) => {
      const nx = Math.max(24, Math.min(window.innerWidth - 24, e.clientX));
      if (nx > lastX.current + 1) setDir(1);
      else if (nx < lastX.current - 1) setDir(-1);
      lastX.current = nx;
      setX(nx);
      setMoving(true);
      if (stopT.current) window.clearTimeout(stopT.current);
      stopT.current = window.setTimeout(() => setMoving(false), 120);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [runnerEnabled]);

  if (!runnerEnabled) return null;

  const running = moving && !pausedUp;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 right-0 bottom-2 z-40 select-none"
      style={{ height: 30 }}
    >
      {/* baseline */}
      <div
        className="absolute left-0 right-0 bottom-0 h-px"
        style={{ background: "color-mix(in oklab, var(--steel) 25%, transparent)" }}
      />
      <div
        className="absolute bottom-1"
        style={{
          transform: `translate3d(${x - 11}px, ${jumping ? -14 : 0}px, 0) scaleX(${dir})`,
          transition: "transform 90ms linear",
          willChange: "transform",
        }}
      >
        <RunnerSVG running={running} lookUp={pausedUp} />
      </div>
    </div>
  );
}

function RunnerSVG({ running, lookUp }: { running: boolean; lookUp: boolean }) {
  return (
    <svg
      width="22"
      height="26"
      viewBox="0 0 22 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      {/* head */}
      <circle cx="11" cy="5" r="3" fill="var(--ivory)" opacity="0.9" />
      {/* body / suit */}
      <path d="M7 8 L15 8 L14 18 L8 18 Z" fill="var(--ink)" stroke="var(--ivory)" strokeWidth="0.6" />
      {/* tie */}
      <path d="M11 9 L10.2 13 L11 15 L11.8 13 Z" fill="var(--burgundy)" />
      {/* arms */}
      <g style={{ transformOrigin: "11px 10px" }}>
        <line
          x1="8"
          y1="10"
          x2={running ? 5 : 7}
          y2={running ? 14 : 15}
          stroke="var(--ivory)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="14"
          y1="10"
          x2={running ? 17 : 15}
          y2={running ? 14 : 15}
          stroke="var(--ivory)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      {/* legs */}
      <line
        x1="10"
        y1="18"
        x2={running ? 7 : 10}
        y2="24"
        stroke="var(--ivory)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="12"
        y1="18"
        x2={running ? 15 : 12}
        y2="24"
        stroke="var(--ivory)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* look-up marker */}
      {lookUp && (
        <circle cx="11" cy="2" r="0.9" fill="var(--brass)" />
      )}
    </svg>
  );
}
