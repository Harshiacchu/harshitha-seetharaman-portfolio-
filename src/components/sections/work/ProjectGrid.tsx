import { AnimatePresence } from "motion/react";
import { DEFAULT_QUERY, useWork } from "@/lib/query";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid() {
  const { rows, openProject, runAndShow } = useWork();

  if (rows.length === 0) {
    return (
      <div className="glass rounded-2xl p-10 text-center">
        <p className="text-lg">No projects match that query.</p>
        <button
          type="button"
          onClick={() => runAndShow(DEFAULT_QUERY)}
          className="mt-4 mono text-xs uppercase tracking-[0.16em] text-acid hover:underline"
        >
          Show all projects
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {rows.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={openProject} />
        ))}
      </AnimatePresence>
    </div>
  );
}
