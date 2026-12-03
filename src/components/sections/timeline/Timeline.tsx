import { track } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { SectionHeading } from "@/components/primitives";
import { LogEntry } from "./LogEntry";

export function Timeline() {
  return (
    <Section id={sections.record} className="border-t border-border">
      <SectionHeading index="04" kicker="Track record" title="Log" accent="of transmissions" />
      <div className="glass overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-3 kicker">
          <span>~/harshitha/history.log</span>
          <span>{track.length} entries</span>
        </div>
        <ol>
          {track.map((item, i) => (
            <LogEntry key={item.title} item={item} index={i} />
          ))}
        </ol>
        <div className="px-5 py-4 mono text-xs text-acid">
          &gt; next entry loading<span className="animate-blink">_</span>
        </div>
      </div>
    </Section>
  );
}
