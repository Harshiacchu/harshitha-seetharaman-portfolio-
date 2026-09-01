import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Work() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next && next !== prev) {
        window.dispatchEvent(new CustomEvent("runner:jump"));
      }
      return next;
    });
  };

  return (
    <section id="work" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="label-mono">§ Projects</div>
        <h2 className="mt-4 text-4xl md:text-5xl text-ivory leading-[1.05] font-display">
          Projects
        </h2>
        <p className="mt-4 max-w-2xl text-ivory-dim text-lg">
          Three projects across data systems, databases and applied machine learning.
        </p>

        <div className="mt-8 space-y-5">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              open={openId === p.id}
              dim={openId !== null && openId !== p.id}
              onToggle={() => toggle(p.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export const CaseFiles = Work;

function ProjectCard({
  project,
  open,
  dim,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  dim: boolean;
  onToggle: () => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>();
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!detailsRef.current) return;
    setHeight(open ? detailsRef.current.scrollHeight : 0);
  }, [open, project]);

  return (
    <article
      ref={ref}
      onMouseEnter={() =>
        window.dispatchEvent(new CustomEvent("runner:look", { detail: { on: true } }))
      }
      onMouseLeave={() =>
        window.dispatchEvent(new CustomEvent("runner:look", { detail: { on: false } }))
      }
      className={`card-editorial p-6 md:p-9 reveal-up ${visible ? "is-visible" : ""}`}
      style={{
        opacity: dim ? 0.55 : 1,
        transition: "opacity 300ms ease, transform 300ms ease, border-color 300ms ease",
      }}
    >
      <button onClick={onToggle} className="w-full text-left" aria-expanded={open}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="mono text-[10px] tracking-[0.2em] uppercase text-steel">
            {project.status}
          </span>
          <span className="ml-auto mono text-[11px] tracking-[0.18em] uppercase text-ivory-dim">
            {open ? "Close —" : "Open +"}
          </span>
        </div>

        <h3 className="mt-5 font-display text-3xl md:text-4xl text-ivory">
          {project.name}
        </h3>
        <p className="mt-4 text-ivory-dim text-lg leading-relaxed max-w-3xl">
          {project.oneLine}
        </p>

        {/* Summary architecture preview */}
        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1">
          {project.flow.slice(0, 4).map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span className="mono text-[10px] tracking-[0.14em] uppercase text-ivory-dim/80">
                {s}
              </span>
              {i < Math.min(3, project.flow.length - 1) && (
                <span className="text-steel-dim">→</span>
              )}
            </span>
          ))}
          {project.flow.length > 4 && (
            <span className="mono text-[10px] text-steel-dim">…</span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </button>

      <div
        style={{
          height,
          overflow: "hidden",
          transition: "height 400ms cubic-bezier(0.2, 0.7, 0.2, 1)",
        }}
        aria-hidden={!open}
      >
        <div ref={detailsRef}>
          <div className="mt-6 pt-6 border-t border-border grid gap-6">
            <Row label="Why I worked on it">{project.why}</Row>
            <Row label="What I built">{project.built}</Row>

            <div>
              <div className="label-mono mb-3">How it works</div>
              <p className="text-ivory leading-relaxed max-w-3xl">
                {project.howItWorksText}
              </p>
              <FlowDiagram steps={project.flow} active={open} />
            </div>

            <Row label="Main technical decision">{project.keyDecision}</Row>

            <div className="grid md:grid-cols-12 gap-4 md:gap-8">
              <div className="md:col-span-3">
                <div className="label-mono">Result</div>
              </div>
              <div className="md:col-span-9">
                <div className="flex items-center gap-3 mb-2">
                  <span className="burgundy-tick" />
                  <span className="mono text-[11px] tracking-[0.18em] uppercase text-burgundy">
                    {project.outcome.kind}
                  </span>
                </div>
                <p className="text-ivory leading-relaxed">{project.outcome.text}</p>
              </div>
            </div>

            <Row label="What I learned">{project.learned}</Row>
            <Row label="What I would improve">{project.improve}</Row>

            <div>
              <div className="label-mono mb-3">Technologies</div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {project.links && project.links.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {project.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    className="link-underline mono text-[12px] uppercase tracking-[0.16em]"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function FlowDiagram({ steps, active }: { steps: string[]; active: boolean }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <ol className="flex items-center gap-3 min-w-max">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span
              className="inline-flex items-center px-3 py-2 rounded-sm border border-border bg-panel-2 mono text-[11px] tracking-[0.12em] text-ivory"
              style={{
                opacity: active ? 1 : 0,
                transform: active ? "translateY(0)" : "translateY(4px)",
                transition: "opacity 300ms ease, transform 300ms ease",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <span className="text-steel-dim mr-2">0{i + 1}</span>
              {s}
            </span>
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="h-px bg-steel-dim"
                style={{
                  width: active ? 28 : 0,
                  transition: "width 300ms ease",
                  transitionDelay: `${i * 80 + 40}ms`,
                }}
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-12 gap-4 md:gap-8">
      <div className="md:col-span-3">
        <div className="label-mono">{label}</div>
      </div>
      <div className="md:col-span-9 text-ivory leading-relaxed">{children}</div>
    </div>
  );
}
