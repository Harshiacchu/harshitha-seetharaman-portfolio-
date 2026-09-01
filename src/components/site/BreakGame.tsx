import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  adaptThird,
  commitRun,
  Question,
  readBest,
  resetHistory,
  selectRun,
  writeBest,
} from "@/lib/breakGameBank";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type ObstacleKind = "duplicate" | "null" | "gap" | "schema" | "querygate";
type PickupKind = "record" | "key" | "batch" | "kpi" | "doc" | "index";

type Obstacle = {
  id: number;
  kind: ObstacleKind;
  x: number; // world x
  w: number;
  hit: boolean;
  /** For the moving query gate. */
  phase?: number;
};

type Pickup = {
  id: number;
  kind: PickupKind;
  x: number;
  y: number; // height above ground
  taken: boolean;
};

type Stage = "practice" | "ingest" | "transform" | "deliver" | "done";

type Gate = {
  question: Question;
  x: number; // world x of the doors
  resolved: boolean;
  openedAt: number;
};

type Hud = {
  score: number;
  time: number;
  health: number;
  cleanliness: number;
  stage: Stage;
  streak: number;
  bestStreak: number;
  right: number;
  total: number;
  toast: string | null;
};

const MAX_HEALTH = 3;
const PRACTICE_MS = 3000;
const RUN_MS = 30000;
const GROUND = 46; // px above canvas bottom
const BASE_SPEED = 250; // world px / second
const GATE_MAX_MS = 5000;

const PICKUP_VALUE: Record<PickupKind, number> = {
  record: 10,
  key: 20,
  batch: 30,
  kpi: 25,
  doc: 15,
  index: 0,
};

const PICKUP_LABEL: Record<PickupKind, string> = {
  record: "REC",
  key: "PK",
  batch: "BATCH",
  kpi: "KPI",
  doc: "DOC",
  index: "IDX",
};

const STAGE_LABEL: Record<Stage, string> = {
  practice: "Warm-up",
  ingest: "Ingest",
  transform: "Transform",
  deliver: "Deliver",
  done: "Complete",
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function BreakGame({ onClose }: { onClose: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const initial = useMemo(() => selectRun(), []);
  const questionsRef = useRef<Question[]>(initial.questions);
  const newCount = useRef(initial.newCount);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [bestSession, setBestSession] = useState<number>(() => readBest());
  const [gateView, setGateView] = useState<{
    question: Question;
    feedback: { ok: boolean; text: string } | null;
  } | null>(null);

  const [hud, setHud] = useState<Hud>({
    score: 0,
    time: RUN_MS,
    health: MAX_HEALTH,
    cleanliness: 100,
    stage: "practice",
    streak: 0,
    bestStreak: 0,
    right: 0,
    total: 0,
    toast: null,
  });

  // Mutable game world lives in a ref so the rAF loop never re-renders.
  const g = useRef({
    camera: 0,
    speed: BASE_SPEED,
    speedMul: 1,
    boostUntil: 0,
    playerX: 110,
    y: 0, // height above ground
    vy: 0,
    sliding: false,
    slideUntil: 0,
    stumbleUntil: 0,
    invulnUntil: 0,
    lane: 1 as 0 | 1 | 2,
    laneAnim: 1,
    runTime: 0, // ms of scored run elapsed
    practiceTime: 0,
    movedLeftRight: false,
    jumped: false,
    slid: false,
    stage: "practice" as Stage,
    obstacles: [] as Obstacle[],
    pickups: [] as Pickup[],
    gate: null as Gate | null,
    gateIndex: 0,
    nextId: 1,
    spawnX: 700,
    score: 0,
    health: MAX_HEALTH,
    cleanliness: 100,
    streak: 0,
    bestStreak: 0,
    right: 0,
    total: 0,
    correctBeforeThird: 0,
    toast: null as string | null,
    toastUntil: 0,
    keys: new Set<string>(),
    running: false,
  });

  useEffect(() => {
    commitRun(questionsRef.current.map((q) => q.id));
  }, []);

  /* ---------------- helpers ---------------- */

  const toast = (text: string) => {
    g.current.toast = text;
    g.current.toastUntil = performance.now() + 1400;
  };

  const jump = useCallback(() => {
    const s = g.current;
    if (!s.running) return;
    if (s.y <= 0.01) {
      s.vy = 470;
      s.jumped = true;
    }
  }, []);

  const slide = useCallback(() => {
    const s = g.current;
    if (!s.running) return;
    s.sliding = true;
    s.slideUntil = performance.now() + 550;
    s.slid = true;
  }, []);

  const chooseRoute = useCallback((route: 0 | 1 | 2) => {
    const s = g.current;
    if (!s.gate || s.gate.resolved) return;
    s.lane = route;
    resolveGate(route);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- gate resolution ---------------- */

  const resolveGate = (route: 0 | 1 | 2) => {
    const s = g.current;
    const gate = s.gate;
    if (!gate || gate.resolved) return;
    gate.resolved = true;

    const q = gate.question;
    const choice = q.choices[route] ?? q.choices[0];
    const ok = choice.id === q.correctAnswerId;
    const text = ok
      ? q.correctFeedback[Math.floor(Math.random() * q.correctFeedback.length)]
      : q.incorrectFeedback[Math.floor(Math.random() * q.incorrectFeedback.length)];

    const e = ok ? q.correctEffect : q.incorrectEffect;
    s.score = Math.max(0, s.score + e.points);
    if (e.healthDelta) {
      s.health = Math.max(0, Math.min(MAX_HEALTH, s.health + e.healthDelta));
    }
    if (e.cleanlinessDelta) {
      s.cleanliness = Math.max(0, Math.min(100, s.cleanliness + e.cleanlinessDelta));
    }
    if (e.speedMs) s.boostUntil = performance.now() + e.speedMs;
    s.total += 1;
    if (ok) {
      s.right += 1;
      s.streak += 1;
      s.bestStreak = Math.max(s.bestStreak, s.streak);
      if (s.gateIndex < 2) s.correctBeforeThird += 1;
      // Reward: a small run of bonus collectibles on the smoother path.
      for (let i = 0; i < 4; i++) {
        s.pickups.push({
          id: s.nextId++,
          kind: "batch",
          x: s.camera + 620 + i * 90,
          y: 26,
          taken: false,
        });
      }
    } else {
      s.streak = 0;
      // Penalty: a harder stretch right after the gate.
      for (let i = 0; i < (e.extraObstacleDelta ?? 1); i++) {
        s.obstacles.push({
          id: s.nextId++,
          kind: i % 2 === 0 ? "duplicate" : "null",
          x: s.camera + 700 + i * 260,
          w: 44,
          hit: false,
        });
      }
    }

    setGateView({ question: q, feedback: { ok, text } });
    window.setTimeout(() => {
      s.gate = null;
      s.gateIndex += 1;
      s.spawnX = s.camera + 760;
      setGateView(null);
    }, 900);
  };

  /* ---------------- spawning ---------------- */

  const spawnAhead = (s: typeof g.current, worldRight: number) => {
    while (s.spawnX < worldRight + 900) {
      if (s.stage === "practice") {
        s.obstacles.push({ id: s.nextId++, kind: "duplicate", x: s.spawnX, w: 40, hit: false });
        s.obstacles.push({ id: s.nextId++, kind: "null", x: s.spawnX + 300, w: 60, hit: false });
        s.obstacles.push({ id: s.nextId++, kind: "schema", x: s.spawnX + 640, w: 46, hit: false });
        s.pickups.push({
          id: s.nextId++,
          kind: "record",
          x: s.spawnX + 150,
          y: 30,
          taken: false,
        });
        s.spawnX += 900;
        continue;
      }

      const byStage: Record<string, ObstacleKind[]> = {
        ingest: ["duplicate", "null", "duplicate", "schema"],
        transform: ["gap", "schema", "null", "querygate"],
        deliver: ["querygate", "duplicate", "gap", "null"],
      };
      const pool = byStage[s.stage] ?? byStage.ingest;
      const kind = pool[Math.floor(Math.random() * pool.length)];
      s.obstacles.push({
        id: s.nextId++,
        kind,
        x: s.spawnX,
        w: kind === "gap" ? 78 : kind === "null" ? 64 : 44,
        hit: false,
        phase: Math.random() * Math.PI * 2,
      });

      const pickPool: PickupKind[] =
        s.stage === "ingest"
          ? ["record", "record", "doc", "index"]
          : s.stage === "transform"
            ? ["key", "batch", "record", "index"]
            : ["kpi", "kpi", "doc", "batch"];
      const n = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < n; i++) {
        s.pickups.push({
          id: s.nextId++,
          kind: pickPool[Math.floor(Math.random() * pickPool.length)],
          x: s.spawnX + 120 + i * 60,
          y: kind === "gap" || Math.random() > 0.5 ? 62 : 24,
          taken: false,
        });
      }
      // Generous spacing so every obstacle is reactable.
      s.spawnX += 330 + Math.random() * 150;
    }
  };

  /* ---------------- main loop ---------------- */

  useEffect(() => {
    if (!started || finished) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = g.current;
    s.running = true;

    let raf = 0;
    let last = performance.now();
    let hudAcc = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const step = (now: number) => {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const groundY = H - GROUND;

      /* --- timing / stages --- */
      if (s.stage === "practice") {
        s.practiceTime += dt * 1000;
        const usedControls = s.movedLeftRight && s.jumped && s.slid;
        if (s.practiceTime > PRACTICE_MS && usedControls) {
          s.stage = "ingest";
          s.obstacles = [];
          s.spawnX = s.camera + 900;
        }
      } else if (s.stage !== "done") {
        if (!s.gate) s.runTime += dt * 1000;
        const t = s.runTime;
        s.stage = t < RUN_MS / 3 ? "ingest" : t < (RUN_MS * 2) / 3 ? "transform" : "deliver";
        if (t >= RUN_MS) {
          s.stage = "done";
          s.running = false;
          setFinished(true);
        }
      }

      /* --- speed --- */
      const boost = now < s.boostUntil ? 1.25 : 1;
      const stumble = now < s.stumbleUntil ? 0.45 : 1;
      const gateSlow = s.gate && !s.gate.resolved ? 0.55 : 1;
      s.speed = BASE_SPEED * boost * stumble * gateSlow;
      s.camera += s.speed * dt;

      /* --- input --- */
      const k = s.keys;
      const wantsRight = k.has("ArrowRight") || k.has("d");
      const wantsLeft = k.has("ArrowLeft") || k.has("a");
      if (wantsRight) {
        s.playerX = Math.min(W * 0.62, s.playerX + 190 * dt);
        s.movedLeftRight = true;
      } else if (wantsLeft) {
        s.playerX = Math.max(40, s.playerX - 190 * dt);
        s.movedLeftRight = true;
      } else {
        s.playerX += (110 - s.playerX) * Math.min(1, dt * 1.6);
      }

      /* --- vertical physics --- */
      s.vy -= 1500 * dt;
      s.y = Math.max(0, s.y + s.vy * dt);
      if (s.y === 0) s.vy = 0;
      if (s.sliding && now > s.slideUntil) s.sliding = false;

      /* --- lane easing (used during gates) --- */
      s.laneAnim += (s.lane - s.laneAnim) * Math.min(1, dt * 10);

      /* --- spawn / gates --- */
      if (!s.gate && s.stage !== "practice" && s.stage !== "done") {
        const marks = [RUN_MS * 0.27, RUN_MS * 0.57, RUN_MS * 0.84];
        const idx = s.gateIndex;
        if (idx < 3 && s.runTime >= marks[idx]) {
          let q = questionsRef.current[idx];
          if (idx === 2) {
            const used = new Set(questionsRef.current.map((x) => x.id));
            const adapted = adaptThird(q, s.correctBeforeThird, used);
            if (adapted.id !== q.id) {
              const next = questionsRef.current.slice();
              next[2] = adapted;
              questionsRef.current = next;
              q = adapted;
            }
          }
          // Clear the immediate path so the doors are reachable.
          s.obstacles = s.obstacles.filter((o) => o.x < s.camera + 200 || o.x > s.camera + 1400);
          s.gate = {
            question: q,
            x: s.camera + W * 0.85,
            resolved: false,
            openedAt: now,
          };
          s.lane = 1;
          setGateView({ question: q, feedback: null });
        }
      }
      if (s.gate && !s.gate.resolved) {
        if (now - s.gate.openedAt > GATE_MAX_MS) resolveGate(1);
        else if (s.camera + s.playerX >= s.gate.x) {
          // Runner reached the doors — commit to whichever route it is on.
          resolveGate(s.lane);
        }
      }
      if (!s.gate) spawnAhead(s, s.camera + W);

      /* --- collisions --- */
      const px = s.camera + s.playerX;
      const pw = 20;
      const ph = s.sliding ? 16 : 30;
      const py = s.y;

      for (const o of s.obstacles) {
        if (o.hit || s.gate || now < s.invulnUntil) continue;
        if (o.x + o.w < px - pw || o.x > px + pw) continue;
        let collide = false;
        if (o.kind === "duplicate") collide = py < 24;
        else if (o.kind === "null") collide = !s.sliding && py < 40;
        else if (o.kind === "gap") collide = py < 18;
        else if (o.kind === "schema") collide = s.playerX > 74 && py < 34;
        else if (o.kind === "querygate") {
          const open = Math.sin(now / 420 + (o.phase ?? 0)) > 0;
          collide = !open && !s.sliding && py < 40;
        }
        if (collide) {
          o.hit = true;
          s.health = Math.max(0, s.health - 1);
          s.score = Math.max(0, s.score - 15);
          s.cleanliness = Math.max(0, s.cleanliness - 8);
          s.streak = 0;
          s.stumbleUntil = now + 550;
          s.invulnUntil = now + 1200;
          toast("Bad row. Recovering.");
          if (s.health === 0) {
            // The run always lasts the full 30s; a wipe just costs quality.
            s.health = 1;
            s.cleanliness = Math.max(0, s.cleanliness - 10);
            s.invulnUntil = now + 2000;
            toast("Pipeline restarted.");
          }
        }
        if (o.x + o.w < px - pw) o.hit = true; // cleanly passed
      }
      s.obstacles = s.obstacles.filter((o) => o.x > s.camera - 200);

      for (const p of s.pickups) {
        if (p.taken) continue;
        if (Math.abs(p.x - px) < 22 && Math.abs(p.y - (py + ph / 2)) < 34) {
          p.taken = true;
          if (p.kind === "index") {
            s.boostUntil = now + 3500;
            toast("Index boost");
          } else {
            s.score += PICKUP_VALUE[p.kind];
            s.cleanliness = Math.min(100, s.cleanliness + 1);
          }
        }
      }
      s.pickups = s.pickups.filter((p) => !p.taken && p.x > s.camera - 120);

      /* --- draw --- */
      draw(ctx, W, H, groundY, s, now);

      /* --- HUD (throttled) --- */
      hudAcc += dt;
      if (hudAcc > 0.1) {
        hudAcc = 0;
        setHud({
          score: Math.round(s.score),
          time: Math.max(0, RUN_MS - s.runTime),
          health: s.health,
          cleanliness: Math.round(s.cleanliness),
          stage: s.stage,
          streak: s.streak,
          bestStreak: s.bestStreak,
          right: s.right,
          total: s.total,
          toast: now < s.toastUntil ? s.toast : null,
        });
      }

      if (s.running) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      s.running = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, finished]);

  /* ---------------- keyboard ---------------- */

  useEffect(() => {
    const blocked = new Set([
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      " ",
      "Spacebar",
    ]);

    const down = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (!started || finished) return;
      if (blocked.has(e.key)) e.preventDefault();
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      g.current.keys.add(key);

      const gate = g.current.gate;
      if (gate && !gate.resolved) {
        if (key === "1") return chooseRoute(0);
        if (key === "2") return chooseRoute(1);
        if (key === "3") return chooseRoute(2);
        if (key === "ArrowLeft" || key === "a") {
          g.current.lane = 0;
          g.current.movedLeftRight = true;
          return;
        }
        if (key === "ArrowRight" || key === "d") {
          g.current.lane = 2;
          g.current.movedLeftRight = true;
          return;
        }
        if (key === "ArrowUp" || key === "w" || key === " ") {
          g.current.lane = 1;
          return;
        }
      }

      if (key === "ArrowUp" || key === "w" || key === " " || key === "Spacebar") jump();
      if (key === "ArrowDown" || key === "s") slide();
    };
    const up = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      g.current.keys.delete(key);
    };

    window.addEventListener("keydown", down, { passive: false });
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [started, finished, jump, slide, chooseRoute, onClose]);

  // Lock page scrolling only while the run is active.
  useEffect(() => {
    if (!started || finished) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [started, finished]);

  useEffect(() => {
    if (!finished) return;
    writeBest(g.current.score);
    setBestSession((b) => Math.max(b, g.current.score));
  }, [finished]);

  const start = () => {
    setStarted(true);
    window.setTimeout(() => wrapRef.current?.focus(), 0);
  };

  const secondsLeft = Math.ceil(hud.time / 1000);
  const gateQ = gateView?.question ?? null;

  /* ---------------- render ---------------- */

  return (
    <div
      ref={wrapRef}
      tabIndex={-1}
      className="mt-6 rounded-sm border border-border bg-panel p-4 relative outline-none"
    >
      <div className="flex items-center justify-between mb-3 gap-4 flex-wrap">
        <span className="mono text-[10px] tracking-[0.18em] uppercase text-steel">
          Data Dash · {STAGE_LABEL[hud.stage]}
        </span>
        <div className="flex items-center gap-3 mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim">
          <span>Score {hud.score}</span>
          <span>×{hud.streak}</span>
          <span className="hidden sm:inline">
            {"◆".repeat(hud.health)}
            {"◇".repeat(MAX_HEALTH - hud.health)}
          </span>
          <span className="hidden sm:inline">Clean {hud.cleanliness}%</span>
          <span>{secondsLeft}s</span>
          <button
            type="button"
            onClick={onClose}
            className="text-ivory-dim hover:text-ivory"
            aria-label="Close"
          >
            ×
          </button>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full rounded-sm border border-border block"
          style={{ height: 240, background: "var(--panel-2)" }}
          aria-label="Data Dash runner"
        />

        {!started && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/85 rounded-sm text-center px-4">
            <div className="font-display text-xl text-ivory">
              Run · Jump · Slide · Choose the clean route
            </div>
            <div className="flex gap-2 mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim">
              <KeyHint>← →</KeyHint>
              <KeyHint>↑ / Space</KeyHint>
              <KeyHint>↓</KeyHint>
            </div>
            <p className="text-xs text-ivory-dim max-w-sm">
              Short warm-up first: try one jump, one slide and a left/right move. Scoring
              starts after that.
            </p>
            <button
              type="button"
              onClick={start}
              className="mono text-[11px] tracking-[0.18em] uppercase text-ivory border border-border hover:border-steel rounded-sm px-4 py-2"
            >
              Start run
            </button>
          </div>
        )}

        {started && !finished && hud.stage === "practice" && (
          <div className="absolute left-3 top-3 mono text-[10px] tracking-[0.16em] uppercase text-steel">
            Warm-up · jump, slide, move
          </div>
        )}

        {hud.toast && (
          <div className="absolute right-3 top-3 mono text-[10px] tracking-[0.16em] uppercase text-burgundy">
            {hud.toast}
          </div>
        )}

        {gateQ && (
          <div className="absolute inset-x-0 top-0 p-3 pointer-events-none">
            <div className="mx-auto max-w-md rounded-sm border border-border bg-ink/80 px-3 py-2 backdrop-blur-sm">
              <div className="mono text-[9px] tracking-[0.2em] uppercase text-steel">
                Decision gate · {gateQ.category}
              </div>
              {gateView?.feedback ? (
                <div
                  className="mt-1 mono text-[10px] tracking-[0.16em] uppercase"
                  style={{
                    color: gateView.feedback.ok ? "var(--ivory)" : "var(--burgundy)",
                  }}
                >
                  {gateView.feedback.text}
                </div>
              ) : (
                <>
                  <div className="mt-1 text-sm text-ivory leading-snug">
                    {gateQ.prompt}
                  </div>
                  <div className="mt-1 mono text-[9px] tracking-[0.16em] uppercase text-ivory-dim">
                    ← route 1 · ↑ route 2 · → route 3 (or 1 / 2 / 3)
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Touch controls */}
      {started && !finished && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:hidden">
          <TouchBtn
            label="◀"
            onDown={() => {
              g.current.keys.add("ArrowLeft");
              if (g.current.gate) chooseRoute(0);
            }}
            onUp={() => g.current.keys.delete("ArrowLeft")}
          />
          <TouchBtn
            label="▶"
            onDown={() => {
              g.current.keys.add("ArrowRight");
              if (g.current.gate) chooseRoute(2);
            }}
            onUp={() => g.current.keys.delete("ArrowRight")}
          />
          <TouchBtn
            label="Jump"
            onDown={() => (g.current.gate ? chooseRoute(1) : jump())}
            onUp={() => {}}
          />
          <TouchBtn label="Slide" onDown={slide} onUp={() => {}} />
        </div>
      )}

      {finished && (
        <ResultScreen
          score={g.current.score}
          right={g.current.right}
          total={g.current.total}
          cleanliness={Math.round(g.current.cleanliness)}
          bestStreak={g.current.bestStreak}
          timeLeft={Math.max(0, RUN_MS - g.current.runTime)}
          questions={questionsRef.current}
          newCount={newCount.current}
          bestSession={bestSession}
          onClose={onClose}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */

function css(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function draw(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  groundY: number,
  s: any,
  now: number,
) {
  const ivory = css("--ivory", "#ECE6D3");
  const steel = css("--steel", "#6B7F94");
  const burgundy = css("--burgundy", "#7A2E36");
  const panel = css("--panel-2", "#131B27");

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = panel;
  ctx.fillRect(0, 0, W, H);

  // Parallax grid — communicates movement even when the runner holds position.
  ctx.strokeStyle = steel;
  ctx.lineWidth = 1;
  const spacing = 64;
  const off = (s.camera * 0.45) % spacing;
  for (let x = -off; x < W; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.lineTo(x, groundY);
    ctx.globalAlpha = 0.25;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Ground with a scrolling dash pattern.
  ctx.strokeStyle = steel;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(W, groundY);
  ctx.stroke();
  ctx.globalAlpha = 1;
  const dashOff = (s.camera % 40) as number;
  ctx.strokeStyle = steel;
  ctx.globalAlpha = 0.35;
  for (let x = -dashOff; x < W; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, groundY + 6);
    ctx.lineTo(x + 18, groundY + 6);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const sx = (worldX: number) => worldX - s.camera;

  // Obstacles
  for (const o of s.obstacles) {
    const x = sx(o.x);
    if (x < -120 || x > W + 60) continue;
    ctx.save();
    if (o.kind === "duplicate") {
      ctx.strokeStyle = burgundy;
      ctx.fillStyle = burgundy;
      ctx.globalAlpha = 0.3;
      ctx.fillRect(x, groundY - 22, o.w, 22);
      ctx.strokeRect(x + 5, groundY - 28, o.w, 22);
    } else if (o.kind === "null") {
      ctx.strokeStyle = steel;
      ctx.fillStyle = steel;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(x, groundY - 78, o.w, 40);
      ctx.strokeRect(x, groundY - 78, o.w, 40);
      ctx.fillStyle = ivory;
      ctx.font = "9px monospace";
      ctx.fillText("NULL", x + 8, groundY - 54);
    } else if (o.kind === "gap") {
      ctx.fillStyle = css("--ink", "#0B111C");
      ctx.fillRect(x, groundY + 1, o.w, 30);
      ctx.strokeStyle = burgundy;
      ctx.beginPath();
      ctx.moveTo(x, groundY);
      ctx.lineTo(x + o.w, groundY);
      ctx.stroke();
    } else if (o.kind === "schema") {
      ctx.strokeStyle = burgundy;
      ctx.fillStyle = burgundy;
      ctx.globalAlpha = 0.22;
      ctx.fillRect(x, groundY - 34, o.w, 34);
      ctx.strokeRect(x, groundY - 34, o.w, 34);
      ctx.fillStyle = ivory;
      ctx.font = "8px monospace";
      ctx.fillText("SCHEMA", x - 2, groundY - 40);
    } else {
      const open = Math.sin(now / 420 + (o.phase ?? 0)) > 0;
      ctx.strokeStyle = open ? steel : burgundy;
      const h = open ? 22 : 46;
      ctx.fillStyle = open ? steel : burgundy;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(x, groundY - 84, o.w, h);
      ctx.strokeRect(x, groundY - 84, o.w, h);
    }
    ctx.restore();
  }

  // Pickups
  for (const p of s.pickups) {
    const x = sx(p.x);
    if (x < -40 || x > W + 40) continue;
    const y = groundY - p.y - 10;
    ctx.save();
    ctx.strokeStyle = p.kind === "index" ? burgundy : ivory;
    ctx.globalAlpha = 0.9;
    ctx.strokeRect(x - 9, y - 9, 18, 18);
    ctx.fillStyle = ivory;
    ctx.font = "7px monospace";
    ctx.textAlign = "center";
    ctx.fillText(PICKUP_LABEL[p.kind as PickupKind], x, y + 3);
    ctx.restore();
  }
  ctx.textAlign = "left";

  // Gate doors (three stacked routes)
  if (s.gate) {
    const gx = sx(s.gate.x);
    const q = s.gate.question;
    const rows = [groundY - 118, groundY - 74, groundY - 30];
    ctx.save();
    q.choices.slice(0, 3).forEach((c: { label: string }, i: number) => {
      const y = rows[i];
      const active = Math.round(s.laneAnim) === i;
      ctx.strokeStyle = active ? ivory : steel;
      ctx.fillStyle = active ? ivory : steel;
      ctx.globalAlpha = 0.12;
      ctx.fillRect(gx, y, 14, 40);
      ctx.globalAlpha = 1;
      ctx.strokeRect(gx, y, 14, 40);
      ctx.fillStyle = active ? ivory : steel;
      ctx.font = "9px monospace";
      const label = `${i + 1}. ${String(c.label).slice(0, 46)}`;
      ctx.fillText(label, gx - Math.min(gx - 6, 280), y + 16);
    });
    ctx.restore();
  }


  // Runner
  drawRunner(ctx, s, groundY, now, ivory, burgundy);
}

function drawRunner(
  ctx: CanvasRenderingContext2D,
  s: any,
  groundY: number,
  now: number,
  ivory: string,
  burgundy: string,
) {
  const laneLift = s.gate ? [88, 44, 0][Math.round(s.laneAnim)] ?? 0 : 0;
  const x = s.playerX;
  const baseY = groundY - s.y - laneLift;
  const airborne = s.y > 1;
  const sliding = s.sliding;
  const stumbling = now < s.stumbleUntil;

  ctx.save();
  ctx.translate(x, baseY);
  if (stumbling) ctx.rotate(Math.sin(now / 40) * 0.12);
  if (sliding) ctx.rotate(-0.5);

  const bodyH = sliding ? 14 : 22;
  const bob = airborne || sliding ? 0 : Math.sin(now / 70) * 1.5;

  // torso
  ctx.fillStyle = css("--ink", "#0B111C");
  ctx.strokeStyle = ivory;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.rect(-6, -bodyH - 8 + bob, 12, bodyH);
  ctx.fill();
  ctx.stroke();

  // head
  ctx.beginPath();
  ctx.arc(0, -bodyH - 13 + bob, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = ivory;
  ctx.fill();

  // tie
  ctx.fillStyle = burgundy;
  ctx.fillRect(-1.5, -bodyH - 6 + bob, 3, 8);

  // limbs
  const cycle = Math.sin(now / 60);
  ctx.strokeStyle = ivory;
  ctx.lineCap = "round";
  ctx.lineWidth = 1.6;
  const legSwing = airborne ? 5 : sliding ? 9 : cycle * 8;
  ctx.beginPath();
  ctx.moveTo(-2, -8 + bob);
  ctx.lineTo(-2 - legSwing, 0 + bob);
  ctx.moveTo(2, -8 + bob);
  ctx.lineTo(2 + legSwing, 0 + bob);
  ctx.stroke();

  const armSwing = airborne ? -8 : sliding ? 8 : -cycle * 8;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-5, -bodyH - 3 + bob);
  ctx.lineTo(-5 + armSwing, -bodyH + 5 + bob);
  ctx.moveTo(5, -bodyH - 3 + bob);
  ctx.lineTo(5 - armSwing, -bodyH + 5 + bob);
  ctx.stroke();

  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function KeyHint({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-sm border border-border px-2 py-1 animate-pulse">
      {children}
    </span>
  );
}

function TouchBtn({
  label,
  onDown,
  onUp,
}: {
  label: string;
  onDown: () => void;
  onUp: () => void;
}) {
  return (
    <button
      type="button"
      onPointerDown={(e) => {
        e.preventDefault();
        onDown();
      }}
      onPointerUp={(e) => {
        e.preventDefault();
        onUp();
      }}
      onPointerLeave={onUp}
      className="mono text-[11px] tracking-[0.16em] uppercase text-ivory border border-border rounded-sm py-4 select-none touch-none active:border-steel"
    >
      {label}
    </button>
  );
}

function ResultScreen({
  score,
  right,
  total,
  cleanliness,
  bestStreak,
  timeLeft,
  questions,
  newCount,
  bestSession,
  onClose,
}: {
  score: number;
  right: number;
  total: number;
  cleanliness: number;
  bestStreak: number;
  timeLeft: number;
  questions: Question[];
  newCount: number;
  bestSession: number;
  onClose: () => void;
}) {
  const summary =
    score >= 400 && right >= 2
      ? "Clean pipeline. Clear judgement."
      : score >= 150
        ? "It shipped. We will discuss the joins later."
        : "The dashboard has questions.";

  const categories = Array.from(new Set(questions.map((q) => q.category))).join(" · ");
  const best = Math.max(bestSession, score);

  return (
    <div className="mt-4 rounded-sm border border-border bg-ink/70 p-5 animate-fade-in">
      <div className="mono text-[10px] tracking-[0.2em] uppercase text-steel">
        Pipeline complete
      </div>
      <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
        <Stat label="Score" value={String(Math.round(score))} />
        <Stat label="Decisions" value={`${right}/${total}`} />
        <Stat label="Cleanliness" value={`${cleanliness}%`} />
        <Stat label="Best streak" value={`×${bestStreak}`} />
        <Stat label="Time remaining" value={`${Math.ceil(timeLeft / 1000)}s`} />
      </div>
      <div className="mt-4 mono text-[10px] tracking-[0.18em] uppercase text-ivory-dim">
        Topics: {categories}
      </div>
      <div className="mt-1 mono text-[10px] tracking-[0.18em] uppercase text-ivory-dim">
        New questions: {newCount} · Best session score: {Math.round(best)}
      </div>
      <div className="mt-5 font-display text-xl text-ivory">{summary}</div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onClose}
          className="mono text-[10px] tracking-[0.18em] uppercase text-ivory-dim hover:text-ivory border border-border hover:border-steel rounded-sm px-3 py-2 transition-colors"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            resetHistory();
            onClose();
          }}
          className="mono text-[10px] tracking-[0.18em] uppercase text-ivory-dim hover:text-ivory border border-border hover:border-steel rounded-sm px-3 py-2 transition-colors"
          title="Clear recent question history for this browser"
        >
          Reset question history
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mono text-[10px] tracking-[0.18em] uppercase text-steel">
        {label}
      </div>
      <div className="mt-1 font-display text-2xl text-ivory">{value}</div>
    </div>
  );
}
