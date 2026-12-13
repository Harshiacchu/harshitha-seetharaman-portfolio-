import { queryPresets, useWork } from "@/lib/query";
import { cn } from "@/lib/utils";

/** Filter chips over the project list. */
export function QueryPresets() {
  const { query, setQuery } = useWork();

  return (
    <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
      {queryPresets.map((p) => {
        const active = query === p.sql;
        return (
          <button
            key={p.label}
            type="button"
            onClick={() => setQuery(p.sql)}
            aria-pressed={active}
            className={cn(
              "inline-flex items-center rounded-full px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5",
              active ? "border border-acid bg-acid text-void" : "glass",
            )}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
