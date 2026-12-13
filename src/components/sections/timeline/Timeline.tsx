import { track, type TrackItem } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { LogEntry } from "./LogEntry";

const GROUPS: { label: string; kinds: TrackItem["kind"][] }[] = [
  { label: "Experience & leadership", kinds: ["work", "leadership", "now"] },
  { label: "Awards & research", kinds: ["award", "research"] },
  { label: "Education", kinds: ["education"] },
];

export function Timeline() {
  return (
    <Section id={sections.record} className="border-t border-border">
      <SectionHeading index="04" kicker="Track record" title="Experience" />
      <div className="space-y-8">
        {GROUPS.map((g) => {
          const items = track.filter((t) => g.kinds.includes(t.kind));
          if (items.length === 0) return null;
          return (
            <div key={g.label} className="glass overflow-hidden rounded-2xl">
              <h3 className="border-b border-border px-5 py-3 kicker">{g.label}</h3>
              <ol>
                {items.map((item, i) => (
                  <LogEntry key={item.title} item={item} index={i} />
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
