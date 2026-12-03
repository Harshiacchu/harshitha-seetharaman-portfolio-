import { motion } from "motion/react";
import type { AfterHoursItem } from "@/data/content";
import { useTilt } from "@/hooks/use-tilt";

/** Poster with pointer-driven 3D tilt and a moving glare. */
export function PosterCard({ item }: { item: AfterHoursItem }) {
  const tilt = useTilt<HTMLDivElement>(12);

  return (
    <figure className="group">
      <motion.div
        ref={tilt.ref}
        {...tilt.handlers}
        style={tilt.style}
        className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-panel transition-[border-color,box-shadow] duration-300 group-hover:border-acid/60 group-hover:glow-acid"
      >
        {item.poster ? (
          <img
            src={item.poster}
            alt={item.alt}
            loading="lazy"
            width={400}
            height={600}
            style={{ objectPosition: item.objectPosition }}
            className="h-full w-full object-cover grayscale-[0.6] transition-[filter,transform] duration-500 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <div className="flex h-full items-end p-4 font-display text-2xl font-black uppercase">
            {item.title}
          </div>
        )}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,0.25), transparent 50%)",
            ["--gx" as string]: tilt.glare.x,
            ["--gy" as string]: tilt.glare.y,
          }}
        />
      </motion.div>
      <figcaption className="mt-4">
        <div className="mono text-[10px] uppercase tracking-[0.18em] text-acid">
          {item.category}
        </div>
        <div className="mt-1 font-display text-xl font-extrabold uppercase leading-tight">
          {item.title}
        </div>
        {item.subtitle && (
          <div className="mono text-[10px] uppercase tracking-[0.14em] text-bone-dim">
            {item.subtitle}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
