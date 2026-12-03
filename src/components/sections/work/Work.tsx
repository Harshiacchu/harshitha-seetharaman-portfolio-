import { sections } from "@/config/navigation";
import { useWork } from "@/lib/query";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { QueryConsole } from "./QueryConsole";
import { ProjectGrid } from "./ProjectGrid";
import { ScopingNote } from "./ScopingNote";
import { lazy, Suspense, useEffect } from "react";
import { useLatch } from "@/hooks/use-latch";

// The case-file modal is only needed once someone opens a project. It is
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
        accent="— query it"
        aside="Data pipelines, AI agents, ML and full-stack apps. Don't scroll — ask. The console below runs real SQL over my projects."
      />
      <QueryConsole />
      <ProjectGrid />
      <ScopingNote />
      {mountDetail && (
        <Suspense fallback={null}>
          <ProjectDetail project={selected} onClose={closeProject} />
        </Suspense>
      )}
    </Section>
  );
}
