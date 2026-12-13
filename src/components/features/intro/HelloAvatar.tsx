import { motion } from "motion/react";
import { profile } from "@/data/content";

/** Run-in → crouch → jump → land timeline, shared by all parts (seconds). */
export const HELLO_DURATION = 1.45;
const ARRIVE = 0.75;
const TIMES = [0, 0.4, 0.62, 0.84, 1];

/**
 * Closing beat of the intro: the avatar runs in, jumps, lands and says hi.
 * Uses profile.avatar (e.g. a Bitmoji) when set, otherwise the built-in mascot.
 */
export function HelloAvatar() {
  const first = profile.name.split(" ")[0];
  return (
    <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-[18vh]">
      <div className="relative">
        <motion.div
          className="origin-bottom"
          initial={{ x: "70vw" }}
          animate={{
            x: ["70vw", "0vw", "0vw", "0vw", "0vw"],
            y: [0, 0, -150, 0, 0],
            scaleX: [1, 1.12, 0.9, 1.12, 1],
            scaleY: [1, 0.84, 1.1, 0.86, 1],
          }}
          transition={{ duration: ARRIVE, times: TIMES, ease: "easeOut" }}
        >
          {profile.avatar ? (
            <img src={profile.avatar} alt="" className="h-44 w-auto drop-shadow-2xl md:h-56" />
          ) : (
            <Mascot />
          )}
        </motion.div>

        {/* Shadow that shrinks while airborne. */}
        <motion.div
          aria-hidden
          className="mx-auto mt-1 h-3 w-24 rounded-[50%] bg-bone/15 blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1, 1], scaleX: [1, 1.1, 0.5, 1.15, 1] }}
          transition={{ duration: ARRIVE, times: TIMES }}
        />

        <motion.div
          className="absolute bottom-[calc(100%+0.5rem)] left-1/2 w-max origin-bottom-left rounded-2xl rounded-bl-sm border border-border bg-panel px-5 py-3 shadow-xl"
          initial={{ opacity: 0, scale: 0.4, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: ARRIVE - 0.1, type: "spring", stiffness: 420, damping: 18 }}
        >
          <p className="font-display text-3xl font-black uppercase leading-none md:text-4xl">
            Hi, I'm {first}{" "}
            <span className="inline-block animate-[wave_0.6s_ease-in-out_2]">👋</span>
          </p>
          <p className="mt-1 mono text-[10px] uppercase tracking-[0.18em] text-bone-dim">
            Welcome to my work
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/** Original mascot: a lime bean with a face, waving once it lands. */
function Mascot() {
  return (
    <svg viewBox="0 0 120 150" className="h-44 w-auto md:h-56" aria-hidden>
      {/* legs: alternate while running in */}
      <motion.rect
        x="38"
        y="118"
        width="14"
        height="28"
        rx="7"
        fill="var(--bone)"
        style={{ originX: 0.5, originY: 0 }}
        animate={{ rotate: [25, -25, 25, -25, 0] }}
        transition={{ duration: 0.5, ease: "linear" }}
      />
      <motion.rect
        x="68"
        y="118"
        width="14"
        height="28"
        rx="7"
        fill="var(--bone)"
        style={{ originX: 0.5, originY: 0 }}
        animate={{ rotate: [-25, 25, -25, 25, 0] }}
        transition={{ duration: 0.5, ease: "linear" }}
      />
      {/* left arm */}
      <rect
        x="6"
        y="66"
        width="14"
        height="36"
        rx="7"
        fill="var(--acid)"
        transform="rotate(18 13 66)"
      />
      {/* body */}
      <rect x="14" y="10" width="92" height="116" rx="46" fill="var(--acid)" />
      {/* right arm: waves after landing */}
      <motion.rect
        x="100"
        y="38"
        width="14"
        height="36"
        rx="7"
        fill="var(--acid)"
        style={{ originX: 0.5, originY: 1 }}
        initial={{ rotate: 160 }}
        animate={{ rotate: [160, 160, 20, 45, 15, 45, 20] }}
        transition={{ duration: 2, times: [0, 0.55, 0.65, 0.75, 0.85, 0.93, 1] }}
      />
      {/* face */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 2, times: [0, 0.8, 0.85, 0.9] }}
        style={{ originY: 0.5 }}
      >
        <ellipse cx="45" cy="54" rx="6" ry="8" fill="var(--void)" />
        <ellipse cx="75" cy="54" rx="6" ry="8" fill="var(--void)" />
      </motion.g>
      <circle cx="34" cy="70" r="6" fill="var(--void)" opacity="0.12" />
      <circle cx="86" cy="70" r="6" fill="var(--void)" opacity="0.12" />
      <path
        d="M46 76 Q60 90 74 76"
        stroke="var(--void)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <text
        x="60"
        y="110"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontWeight="900"
        fontSize="18"
        fill="var(--void)"
        opacity="0.55"
      >
        HS
      </text>
    </svg>
  );
}
