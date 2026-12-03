import { aboutParagraphs, profile } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { Reveal, ScrollRevealText, SectionHeading } from "@/components/primitives";

export function About() {
  const [lead, ...rest] = aboutParagraphs;
  return (
    <Section id={sections.about} className="border-t border-border">
      <SectionHeading index="05" kicker="About" title="Signal" accent="behind the noise" />
      <div className="grid gap-12 md:grid-cols-12">
        <ScrollRevealText
          text={lead}
          className="text-3xl leading-[1.15] md:col-span-9 md:text-5xl"
        />
        <div className="space-y-6 md:col-span-6 md:col-start-7">
          {rest.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-relaxed text-bone-dim">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <p className="kicker">
              <span className="text-acid">●</span> {profile.availability}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
