import { AnimatePresence } from "motion/react";
import { useWork } from "@/lib/query";
import { usePagination } from "@/hooks/use-pagination";
import { ProjectCard } from "./ProjectCard";

const PAGE_SIZE = 6;

export function ProjectGrid() {
  const { rows, openProject, runAndShow } = useWork();
  const { visible, remaining, hasMore, showMore } = usePagination(rows, PAGE_SIZE);

  if (rows.length === 0) {
    return (
      <div className="glass rounded-2xl p-10 text-center">
        <p className="text-4xl" aria-hidden>
          🕵️
        </p>
        <p className="mt-3 text-lg">0 rows. Nothing matches — yet.</p>
        <button
          type="button"
          onClick={() => runAndShow("SELECT * FROM work ORDER BY year DESC")}
          className="mt-4 mono text-xs uppercase tracking-[0.16em] text-acid hover:underline"
        >
          Reset query
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              wide={i === 0 && rows.length > 2}
              onOpen={openProject}
            />
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center justify-between gap-4 mono text-[11px] uppercase tracking-[0.16em] text-bone-dim">
        <span>
          Showing {visible.length} of {rows.length}
        </span>
        {hasMore && (
          <button
            type="button"
            onClick={showMore}
            className="glass rounded-full px-5 py-2.5 text-bone transition-colors hover:text-acid"
          >
            Load {Math.min(remaining, PAGE_SIZE)} more case files ↓
          </button>
        )}
      </div>
    </>
  );
}
