import { scoping } from "@/data/content";

/** Honest "in progress" strip — scoping work is never presented as built. */
export function ScopingNote() {
  return (
    <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
      <span className="kicker flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-magenta animate-pulse-dot" aria-hidden />
        Now scoping
      </span>
      {scoping.map((s) => (
        <p key={s.name} className="text-sm text-bone-dim">
          <span className="text-bone">{s.name}</span> — {s.detail}
        </p>
      ))}
    </div>
  );
}
