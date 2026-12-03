import { profile } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { MagneticButton, Reveal, SplitText } from "@/components/primitives";
import { useEmojiBurst } from "@/hooks/use-emoji-burst";
import { ContactLinks } from "./ContactLinks";

export function Contact() {
  const { burstFrom } = useEmojiBurst();
  return (
    <Section id={sections.contact} className="overflow-hidden border-t border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid/10 blur-[120px]"
      />
      <Reveal className="relative kicker">
        <span className="text-acid">07</span> / Open channel
      </Reveal>

      <h2 className="relative mt-8 text-[clamp(3.5rem,13vw,13rem)] leading-[0.82]">
        <SplitText text="Let's build" />
        <br />
        <span className="serif italic normal-case text-acid">something</span>{" "}
        <SplitText text="useful" delay={0.2} className="text-outline" />
      </h2>

      <div className="relative mt-16 flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
        <MagneticButton
          href={`mailto:${profile.email}`}
          cursorLabel="Email"
          onClick={(e) => burstFrom(e.currentTarget, ["👋", "💌", "✨", "💚"], 26)}
          strength={0.4}
          className="size-44 rounded-full bg-acid text-void transition-transform duration-300 hover:scale-105 md:size-56"
        >
          <span className="mono text-xs font-bold uppercase tracking-[0.2em]">👋 Say hello</span>
        </MagneticButton>
        <ContactLinks />
      </div>
    </Section>
  );
}
