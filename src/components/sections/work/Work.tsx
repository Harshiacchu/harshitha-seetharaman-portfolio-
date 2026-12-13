import { lazy, Suspense, useEffect } from "react";
import { sections } from "@/config/navigation";
import { useWork } from "@/lib/query";
import { useLatch } from "@/hooks/use-latch";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { QueryPresets } from "./QueryPresets";
import { ProjectGrid } from "./ProjectGrid";
import { QueryConsole } from "./QueryConsole";

// The detail panel is only needed once someone opens a project. It is
// fetched when the browser is idle, so the first open is still instant.
const loadDetail = () => import("./ProjectDetail");
const ProjectDetail = lazy(() => loadDetail().then((m) => ({ default: m.ProjectDetail })));

export function Work() {
  const { selected, closeProject } = useWork();
  const mountDetail = useLatch(selected !== null);

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    idle(() => void loadDetail());
  }, []);

  return (
    <Section id={sections.work}>
      <SectionHeading
        index="01"
        kicker="Selected work"
        title="Work"
        aside="Data pipelines, AI systems, ML and full-stack apps. Open any project for the problem, my part, the key decision and its limits."
      />
      <QueryPresets />
      <ProjectGrid />
      <details className="group mt-10">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 mono text-xs uppercase tracking-[0.16em] text-bone-dim hover:text-acid">
          <span aria-hidden className="transition-transform group-open:rotate-90">
            ▸
          </span>
          Prefer SQL? Query the projects
        </summary>
        <div className="mt-4">
          <QueryConsole />
        </div>
      </details>
      {mountDetail && (
        <Suspense fallback={null}>
          <ProjectDetail project={selected} onClose={closeProject} />
        </Suspense>
      )}
    </Section>
  );
}
