import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { projects, profile } from "@/data/content";
import { ThrowChoreographer, type CardPath } from "@/lib/engine";
import { AppCover } from "./AppCover";
import { HELLO_DURATION, HelloAvatar } from "./HelloAvatar";
import { useIntro } from "./IntroContext";
import { clearPendingCover } from "./introStorage";

type Phase = "throw" | "swoosh" | "hello";

/** Best-looking real UIs, top of the pile first. */
const SHOWCASE = ["back-of-house", "paperscape", "accessmap"];
const rank = (id: string) => {
  const i = SHOWCASE.indexOf(id);
  return i === -1 ? SHOWCASE.length : i;
};
/** Cards with a real screenshot are thrown last, so they land on top in a clean fan. */
const covered = projects.filter((p) => p.cover).sort((a, b) => rank(b.id) - rank(a.id));
const deck = [...projects.filter((p) => !p.cover), ...covered];

const THROW_EASE = [0.2, 0.9, 0.25, 1.06] as const; // slight overshoot = it "lands"
const SWOOSH_EASE = [0.6, 0, 0.9, 0.3] as const;
const WIPE_EASE = [0.76, 0, 0.24, 1] as const;

/**
 * First-visit intro: every app's front page is thrown onto the screen,
 * one swoosh sweeps the pile away, the avatar jumps in to say hi, then it
 * wipes to the site (~5 s).
 * Click, Esc or "Skip" ends it at once.
 */
export function IntroReel() {
  const { playing, finish } = useIntro();
  return <AnimatePresence>{playing && <Reel key="reel" onDone={finish} />}</AnimatePresence>;
}

function Reel({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("throw");
  const [landed, setLanded] = useState(0);
  const [impacts, setImpacts] = useState<number[]>([]);
  const shake = useAnimationControls();

  const { choreo, paths, cardWidth } = useMemo(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const c = new ThrowChoreographer({
      count: deck.length,
      width,
      height,
      featured: covered.length,
    });
    const w = width < 640 ? width * 0.66 : Math.min(440, Math.max(240, width * 0.32));
    return { choreo: c, paths: c.plan(), cardWidth: w };
  }, []);

  useEffect(() => {
    clearPendingCover();
    const timers = [
      window.setTimeout(() => setPhase("swoosh"), choreo.swooshAt * 1000),
      // The avatar arrives while the last cards are still leaving.
      window.setTimeout(() => setPhase("hello"), (choreo.doneAt - 0.25) * 1000),
      window.setTimeout(onDone, (choreo.doneAt - 0.25 + HELLO_DURATION) * 1000),
      // Each touchdown ticks the counter and jolts the camera; featured cards hit harder.
      ...paths.map((_, i) =>
        window.setTimeout(
          () => {
            setLanded((n) => n + 1);
            const big = i >= choreo.featuredFrom;
            if (big) setImpacts((list) => [...list, i]);
            const a = big ? 9 : 3;
            void shake.start({
              x: [0, -a, a * 0.8, -a * 0.4, 0],
              y: [0, a * 0.6, -a * 0.5, a * 0.2, 0],
              transition: { duration: big ? 0.38 : 0.22, ease: "easeOut" },
            });
          },
          choreo.impactAt(i) * 1000,
        ),
      ),
    ];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [choreo, paths, onDone, shake]);

  const allLanded = landed === deck.length;

  return (
    <motion.div
      className="fixed inset-0 z-[300] cursor-pointer overflow-hidden bg-void"
      initial={{ clipPath: "inset(0 0% 0 0)" }}
      exit={{ clipPath: "inset(0 100% 0 0)" }}
      transition={{ duration: 0.55, ease: WIPE_EASE }}
      onClick={onDone}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center"
        animate={phase === "throw" ? { x: 0, opacity: 1 } : { x: "-60%", opacity: 0 }}
        transition={{ duration: 0.5, ease: SWOOSH_EASE }}
      >
        {/* Pulses once when the last card lands. */}
        <motion.span
          className="select-none font-display text-[26vw] font-black uppercase leading-none text-outline"
          initial={{ opacity: 0.4 }}
          animate={allLanded ? { opacity: [0.4, 1, 0.55], scale: [1, 1.05, 1] } : { opacity: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {profile.name.split(" ")[0]}
        </motion.span>
      </motion.div>

      <motion.div aria-hidden className="absolute inset-0" animate={shake}>
        {deck.map((project, i) => (
          <ThrownCard key={project.id} path={paths[i]} phase={phase} width={cardWidth}>
            <AppCover project={project} />
          </ThrownCard>
        ))}
        {impacts.map((i) => (
          <ImpactRing key={i} path={paths[i]} width={cardWidth} />
        ))}
      </motion.div>

      {phase !== "throw" && <SwooshStreak />}

      {phase === "hello" && <HelloAvatar />}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-8">
        <div className="mono text-[11px] uppercase tracking-[0.18em] text-bone-dim">
          <motion.span
            key={landed}
            className="inline-block text-acid tabular-nums"
            initial={{ scale: 1.7, color: "var(--spark)" }}
            animate={{ scale: 1, color: "var(--acid)" }}
            transition={{ duration: 0.3 }}
          >
            {String(landed).padStart(2, "0")}
          </motion.span>{" "}
          / {String(deck.length).padStart(2, "0")} things I've built
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDone();
          }}
          className="rounded-full border border-border px-3 py-1.5 mono text-[10px] uppercase tracking-[0.18em] text-bone-dim transition-colors hover:border-acid hover:text-bone"
        >
          Skip →
        </button>
      </div>
    </motion.div>
  );
}

type CardProps = {
  path: CardPath;
  phase: Phase;
  width: number;
  children: React.ReactNode;
};

function ThrownCard({ path, phase, width, children }: CardProps) {
  const throwing = phase === "throw";
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 will-change-transform"
      style={{ width, marginLeft: -width / 2, marginTop: -(width * 0.625) / 2 - 16 }}
      initial={{ ...path.from, filter: "blur(4px)" }}
      animate={
        throwing
          ? { ...path.land, filter: "blur(0px)" }
          : { ...path.exit, filter: "blur(10px)", opacity: 0.6 }
      }
      transition={
        throwing
          ? { duration: ThrowChoreographer.FLIGHT, delay: path.throwDelay, ease: THROW_EASE }
          : { duration: ThrowChoreographer.SWOOSH, delay: path.exitDelay, ease: SWOOSH_EASE }
      }
    >
      {children}
    </motion.div>
  );
}

/** Shockwave outline where a featured card slams down. */
function ImpactRing({ path, width }: { path: CardPath; width: number }) {
  const height = width * 0.625 + 32;
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 rounded-2xl border-2 border-spark"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        x: path.land.x,
        y: path.land.y,
        rotate: path.land.rotate,
      }}
      initial={{ scale: path.land.scale, opacity: 0.9 }}
      animate={{ scale: path.land.scale * 1.3, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    />
  );
}

/** Light streaks that sell the swoosh. */
function SwooshStreak() {
  return (
    <>
      {[
        { h: "h-[38vh]", top: "top-[18vh]", color: "var(--spark)", delay: 0 },
        { h: "h-[6vh]", top: "top-[62vh]", color: "var(--acid)", delay: 0.06 },
      ].map((s, k) => (
        <motion.div
          key={k}
          aria-hidden
          className={`pointer-events-none absolute left-0 w-[60vw] -skew-x-[24deg] blur-2xl ${s.h} ${s.top}`}
          style={{ background: `linear-gradient(90deg, transparent, ${s.color}, transparent)` }}
          initial={{ x: "110vw", opacity: 0 }}
          animate={{ x: "-80vw", opacity: [0, 0.55, 0] }}
          transition={{ duration: 0.55, delay: s.delay, ease: SWOOSH_EASE }}
        />
      ))}
    </>
  );
}
