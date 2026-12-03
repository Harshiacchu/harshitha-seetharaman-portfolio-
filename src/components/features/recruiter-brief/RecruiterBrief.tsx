import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { profile, projects, recruiterBrief } from "@/data/content";
import { useWork } from "@/lib/query";
import { easing } from "@/config/theme";

type Props = { open: boolean; onClose: () => void };

/** The 30-second version: who, what roles, three proofs, stack, links. */
export function RecruiterBrief({ open, onClose }: Props) {
  const { openProject } = useWork();
  const highlights = recruiterBrief.highlightIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[78] grid place-items-start justify-center overflow-y-auto overscroll-contain p-3 pb-10 pt-20 md:pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close brief"
            onClick={onClose}
            className="fixed inset-0 bg-void/40 backdrop-blur-md"
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="brief-title"
            className="glass relative w-full max-w-2xl rounded-3xl p-6 md:p-8"
            initial={{ y: -30, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -20, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.45, ease: easing.out }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="kicker">⚡ The 30-second brief</p>
                <h2 id="brief-title" className="mt-3 text-4xl leading-[0.9] md:text-5xl">
                  {profile.name}
                </h2>
                <p className="mt-2 serif text-xl italic text-acid">{recruiterBrief.headline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Close"
                className="glass grid size-10 shrink-0 place-items-center rounded-full hover:text-acid"
              >
                <X className="size-4" />
              </button>
            </div>

            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="kicker">Looking for</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {recruiterBrief.lookingFor.map((r) => (
                    <span key={r} className="chip !text-bone">
                      {r}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="kicker">Status</dt>
                <dd className="mt-2">
                  <span className="text-acid">●</span> {profile.availability}
                  <br />
                  <span className="text-bone-dim">{recruiterBrief.education}</span>
                </dd>
              </div>
            </dl>

            <p className="kicker mt-8">Strongest proof</p>
            <ul className="mt-3 space-y-2">
              {highlights.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openProject(p.id);
                    }}
                    className="glass group flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
                  >
                    <span className="text-2xl" aria-hidden>
                      {p.emoji}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl font-extrabold uppercase leading-none">
                        {p.name}
                      </span>
                      <span className="mt-1 block text-xs text-bone-dim">{p.title}</span>
                    </span>
                    <span className="max-w-[45%] shrink-0 text-right">
                      <span className="block font-display text-2xl font-black leading-none text-acid">
                        {p.headline.value}
                      </span>
                      <span className="mt-1 block mono text-[10px] leading-snug text-bone-dim">
                        {p.headline.label}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="kicker mt-8">Core stack</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {recruiterBrief.coreStack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <BriefLink href={profile.resumeUrl} primary>
                Résumé
              </BriefLink>
              <BriefLink href={`mailto:${profile.email}`}>Email</BriefLink>
              <BriefLink href={profile.linkedin}>LinkedIn</BriefLink>
              <BriefLink href={profile.github}>GitHub</BriefLink>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BriefLink({
  href,
  children,
  primary,
}: {
  href: string;
  children: string;
  primary?: boolean;
}) {
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={
        primary
          ? "inline-flex items-center gap-1.5 rounded-full bg-acid px-5 py-2.5 mono text-xs uppercase tracking-[0.14em] text-void"
          : "glass inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 mono text-xs uppercase tracking-[0.14em] hover:text-acid"
      }
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}
