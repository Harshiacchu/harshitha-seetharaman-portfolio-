import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project, ProjectLink } from "@/data/types";
import { easing } from "@/config/theme";
import { CaseStamp } from "./CaseStamp";
import { FlowDiagram } from "./FlowDiagram";
import { OutcomeBadge } from "./OutcomeBadge";

type Props = { project: Project | null; onClose: () => void };

const linkIcon: Record<ProjectLink["kind"], string> = {
  live: "🟢",
  github: "⌥",
  video: "▶",
  docs: "📄",
};

/** Glass side sheet with the full case study for one project. */
export function ProjectDetail({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[75]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="absolute inset-0 bg-void/50 backdrop-blur-md"
          />
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${project.id}-title`}
            className="glass absolute inset-y-2 right-2 w-[calc(100%-1rem)] max-w-3xl overflow-y-auto rounded-3xl !bg-void/80"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ duration: 0.4, ease: easing.inOut }}
          >
            <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border/60 bg-void/70 px-6 py-4 backdrop-blur-xl md:px-10">
              <span className="kicker">
                Project / <span className="text-bone">{project.id}</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="glass grid size-10 place-items-center rounded-full transition-colors hover:text-acid"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </header>

            <div className="relative px-6 py-10 md:px-10">
              <CaseStamp
                kind={project.outcome.kind}
                className="absolute right-8 top-10 hidden md:inline-block"
              />

              <div className="text-6xl" aria-hidden>
                {project.emoji}
              </div>
              <p className="mt-4 mono text-[11px] uppercase tracking-[0.18em] text-acid">
                {project.context} · {project.team} · {project.period}
              </p>
              <h3 id={`${project.id}-title`} className="mt-3 text-6xl leading-[0.85] md:text-8xl">
                {project.name}
              </h3>
              <p className="mt-2 text-lg text-bone-dim">{project.title}</p>
              <p className="mt-6 text-xl leading-snug md:text-2xl">{project.oneLine}</p>

              {project.nda && (
                <p className="mt-6 flex gap-3 rounded-2xl border border-border bg-panel-2/60 p-4 text-sm text-bone-dim">
                  <span aria-hidden>🔒</span>
                  <span>{project.nda}</span>
                </p>
              )}

              {project.cover && (
                <img
                  src={project.cover}
                  alt={`${project.name} front page`}
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="mt-8 aspect-[16/9] w-full rounded-xl border border-border object-cover object-top"
                />
              )}

              <div className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>

              {project.links && project.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors hover:text-acid"
                    >
                      <span aria-hidden>{linkIcon[l.kind]}</span>
                      {l.label}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}

              <Block label="The problem">
                <p className="text-lg leading-relaxed text-bone-dim">{project.why}</p>
              </Block>

              <Block label={project.ownership ? "What I built — my parts" : "What I built"}>
                {project.ownership && (
                  <p className="mb-3 text-sm text-bone-dim">{project.ownership}</p>
                )}
                <ul className="space-y-2.5">
                  {project.built.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-acid" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block label="How it flows">
                {project.howItWorksText && (
                  <p className="mb-4 text-bone-dim">{project.howItWorksText}</p>
                )}
                <FlowDiagram steps={project.flow} />
              </Block>

              {project.exampleOutput && (
                <Block label="Example output">
                  <pre className="glass overflow-x-auto rounded-xl p-4 mono text-sm text-acid">
                    <span className="text-bone-dim">&gt; </span>
                    {project.exampleOutput}
                  </pre>
                </Block>
              )}

              <aside className="glass mt-12 rounded-2xl p-6">
                <div className="kicker text-acid">Key decision</div>
                <p className="mt-3 serif text-2xl italic leading-snug">{project.keyDecision}</p>
              </aside>

              <Block
                label={
                  <span className="flex items-center gap-3">
                    Outcome <OutcomeBadge kind={project.outcome.kind} />
                  </span>
                }
              >
                <p>{project.outcome.text}</p>
                {project.outcome.points && (
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.outcome.points.map((pt) => (
                      <li key={pt} className="glass rounded-xl p-4 text-sm">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                {project.caveat && (
                  <p className="mt-4 rounded-xl border border-magenta/40 bg-magenta/[0.06] p-4 text-sm">
                    <span className="mono text-[11px] uppercase tracking-[0.14em] text-magenta">
                      Honest limit ·{" "}
                    </span>
                    {project.caveat}
                  </p>
                )}
              </Block>

              <div className="mt-12 grid gap-4 md:grid-cols-2">
                <Card label="What I learned">{project.learned}</Card>
                {project.improve && <Card label="What I'd improve">{project.improve}</Card>}
              </div>

              {project.aiAssisted && (
                <p className="mt-8 mono text-[11px] uppercase tracking-[0.14em] text-bone-dim">
                  🤝 Built with AI-assisted development.
                </p>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h4 className="kicker mb-4 font-normal">{label}</h4>
      {children}
    </section>
  );
}

function Card({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="kicker">{label}</div>
      <p className="mt-3 text-sm leading-relaxed">{children}</p>
    </div>
  );
}
