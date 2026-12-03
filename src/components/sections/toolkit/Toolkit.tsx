import { toolkit } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { ToolGroupCard } from "./ToolGroupCard";

/** Bento layout: wider tiles for the larger groups. */
const SPANS = [
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-6",
];

export function Toolkit() {
  return (
    <Section id={sections.toolkit} className="border-t border-border">
      <SectionHeading
        index="03"
        kicker="Toolkit"
        title="Stack"
        accent="& instruments"
        aside="The small number is how many projects prove it. Click a tool to query them."
      />
      <div className="grid gap-4 md:grid-cols-6">
        {toolkit.map((group, i) => (
          <ToolGroupCard
            key={group.group}
            group={group}
            index={i}
            className={SPANS[i % SPANS.length]}
          />
        ))}
      </div>
    </Section>
  );
}
