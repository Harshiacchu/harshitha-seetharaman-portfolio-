import { countProjectsUsing, stackQuery, useWork } from "@/lib/query";
import { GlassCard, ScrambleText } from "@/components/primitives";
import { easing } from "@/config/theme";
import type { ToolGroup } from "@/data/types";
import { cn } from "@/lib/utils";

type Props = { group: ToolGroup; index: number; className?: string };

/** A tool group. Tools used in projects are clickable and run a stack query on Work. */
export function ToolGroupCard({ group, index, className }: Props) {
  const { runAndShow } = useWork();

  return (
    <GlassCard
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: easing.out }}
      className={cn("p-6", className)}
    >
      <div className="relative flex items-center justify-between kicker">
        <span>{group.group}</span>
        <span className="text-acid">{String(group.items.length).padStart(2, "0")}</span>
      </div>
      <ul className="relative mt-8 flex flex-wrap gap-x-5 gap-y-2">
        {group.items.map((item) => {
          const count = countProjectsUsing(item);
          const label = (
            <>
              <ScrambleText text={item} onView={false} />
              {count > 0 && (
                <sup className="ml-1 mono text-[10px] font-normal text-acid">{count}</sup>
              )}
            </>
          );
          return (
            <li
              key={item}
              className="font-display text-3xl font-extrabold uppercase leading-tight md:text-4xl"
            >
              {count > 0 ? (
                <button
                  type="button"
                  onClick={() => runAndShow(stackQuery(item))}
                  data-cursor="Query"
                  title={`Show the ${count} project${count === 1 ? "" : "s"} that use ${item}`}
                  className="uppercase transition-colors hover:text-acid"
                >
                  {label}
                </button>
              ) : (
                <span className="text-bone/80">{label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </GlassCard>
  );
}
