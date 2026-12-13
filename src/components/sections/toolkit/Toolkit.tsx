import { toolkit } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { ToolGroupCard } from "./ToolGroupCard";

export function Toolkit() {
  return (
    <Section id={sections.toolkit} className="border-t border-border">
      <SectionHeading
        index="03"
        kicker="Toolkit"
        title="Skills"
        aside="Every tool here is backed by a project or role. Click one to see the projects that use it."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {toolkit.map((group, i) => (
          <ToolGroupCard key={group.group} group={group} index={i} />
        ))}
      </div>
    </Section>
  );
}
