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
      transition={{ duration: 0.4, delay: (index % 3) * 0.05, ease: easing.out }}
      className={cn("p-6", className)}
    >
      <h3 className="relative kicker">{group.group}</h3>
      <ul className="relative mt-5 flex flex-wrap gap-x-4 gap-y-1">
        {group.items.map((item) => {
          const count = countProjectsUsing(item);
          const label = <ScrambleText text={item} onView={false} />;
          return (
            <li
              key={item}
              className="font-display text-2xl font-extrabold uppercase leading-tight md:text-3xl"
            >
              {count > 0 ? (
                <button
                  type="button"
                  onClick={() => runAndShow(stackQuery(item))}
                  data-cursor="Query"
                  title={`Show the projects that use ${item}`}
                  className="uppercase underline-offset-4 transition-colors hover:text-acid hover:underline"
                >
                  {label}
                </button>
              ) : (
                <span>{label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </GlassCard>
  );
}
