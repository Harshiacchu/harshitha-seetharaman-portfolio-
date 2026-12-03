import type { Project } from "@/data/types";
import { categoryLabels } from "@/data/content";

/**
 * One "front page" in the intro pile: a browser window showing the app's real
 * screenshot when there is one, or a typographic cover built from its data.
 */
export function AppCover({ project }: { project: Project }) {
  return (
    <div className="@container overflow-hidden rounded-xl border border-bone/15 bg-panel shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-bone-dim/40" />
        ))}
        <span className="ml-2 flex-1 truncate rounded-md bg-void/70 px-2 py-0.5 mono text-[9px] text-bone-dim">
          {project.name.toLowerCase()}
        </span>
      </div>
      <div className="relative aspect-[16/10]">
        {project.cover ? (
          <img
            src={project.cover}
            alt=""
            width={960}
            height={600}
            decoding="async"
            fetchPriority="high"
            draggable={false}
            className="size-full object-cover object-top"
          />
        ) : (
          <Poster project={project} />
        )}
      </div>
    </div>
  );
}

function Poster({ project }: { project: Project }) {
  return (
    <div className="flex size-full flex-col justify-between bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:12cqw_12cqw] p-[5cqw]">
      <div className="flex justify-between mono text-[2.6cqw] uppercase tracking-[0.16em] text-bone-dim">
        <span>{project.category.map((c) => categoryLabels[c]).join(" · ")}</span>
        <span>{project.year}</span>
      </div>
      <div>
        <div className="text-[9cqw] leading-none">{project.emoji}</div>
        <div className="mt-[2cqw] font-display text-[11cqw] font-black uppercase leading-[0.85] text-bone">
          {project.name}
        </div>
      </div>
      <div className="flex items-baseline gap-[2cqw]">
        <span className="font-display text-[7cqw] font-black leading-none text-acid">
          {project.headline.value}
        </span>
        <span className="truncate text-[2.8cqw] text-bone-dim">{project.headline.label}</span>
      </div>
    </div>
  );
}
