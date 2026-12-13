import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { DEFAULT_QUERY, useWork } from "@/lib/query";
import { useMotion } from "@/lib/motion";
import { GlassCard } from "@/components/primitives";

const TYPE_MS = 28;
const DEBOUNCE_MS = 280;

/** Optional: a prompt that runs real (tiny) SQL, or plain search, over the project list. */
export function QueryConsole() {
  const { query, setQuery, result, rows } = useWork();
  const { animated } = useMotion();
  const [draft, setDraft] = useState(query);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const typed = useRef(false);

  // Keep the prompt in sync when something else (toolkit, brief) runs a query.
  useEffect(() => setDraft(query), [query]);

  // Type the default query out the first time the console scrolls into view.
  useEffect(() => {
    if (!inView || typed.current || !animated) return;
    typed.current = true;
    setTyping(true);
    let i = 0;
    const id = window.setInterval(() => {
      i++;
      setDraft(DEFAULT_QUERY.slice(0, i));
      if (i >= DEFAULT_QUERY.length) {
        window.clearInterval(id);
        setTyping(false);
      }
    }, TYPE_MS);
    return () => window.clearInterval(id);
  }, [inView, animated]);

  // Live-run as the visitor types.
  useEffect(() => {
    if (typing || draft === query) return;
    const id = window.setTimeout(() => setQuery(draft), DEBOUNCE_MS);
    return () => window.clearTimeout(id);
  }, [draft, typing, query, setQuery]);

  return (
    <div ref={ref} className="space-y-4">
      <GlassCard specular={false} className="rounded-2xl">
        <div className="flex items-center justify-between border-b border-[color:var(--glass-border)] px-5 py-3 kicker">
          <span className="flex items-center gap-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-magenta" />
              <span className="size-2.5 rounded-full bg-acid" />
              <span className="size-2.5 rounded-full bg-cyan" />
            </span>
            Query the projects with SQL
          </span>
          <span className="hidden md:inline">
            columns: category · stack · year · name · team · status
          </span>
        </div>

        <label
          className="flex items-center gap-3 px-5 py-5 mono text-sm md:text-base"
          onClick={() => inputRef.current?.focus()}
        >
          <span className="shrink-0 text-acid" aria-hidden>
            &gt;
          </span>
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => {
              setTyping(false);
              setDraft(e.target.value);
            }}
            onKeyDown={(e) => e.key === "Enter" && setQuery(draft)}
            spellCheck={false}
            autoComplete="off"
            aria-label="Query projects with SQL or plain search"
            className="w-full min-w-0 bg-transparent text-bone caret-acid outline-none placeholder:text-bone-dim"
            placeholder="SELECT * FROM work WHERE stack HAS 'React'"
          />
          {typing && <span className="animate-blink text-acid">▍</span>}
        </label>

        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t border-[color:var(--glass-border)] px-5 py-3 mono text-xs"
          aria-live="polite"
        >
          {result.error ? (
            <span className="text-magenta">✗ {result.error} — showing last result</span>
          ) : (
            <span className="text-bone-dim">
              <span className="text-acid">✓</span> {rows.length} row{rows.length === 1 ? "" : "s"} ·{" "}
              {result.mode === "sql" ? "sql" : "full-text search"}
            </span>
          )}
          <span className="text-bone-dim">↵ to run · plain words work too</span>
        </div>
      </GlassCard>
    </div>
  );
}
