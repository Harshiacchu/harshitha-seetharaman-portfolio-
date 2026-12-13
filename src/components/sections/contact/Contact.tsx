import { Mail } from "lucide-react";
import { profile } from "@/data/content";
import { sections } from "@/config/navigation";
import { Section } from "@/components/layout";
import { Reveal, SectionHeading } from "@/components/primitives";
import { ContactLinks } from "./ContactLinks";

export function Contact() {
  return (
    <Section id={sections.contact} className="border-t border-border">
      <SectionHeading index="06" kicker="Contact" title="Get in touch" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
        <Reveal className="flex flex-col items-start gap-6">
          <p className="max-w-md text-lg text-bone-dim">
            {profile.availability}. Email is the fastest way to reach me.
          </p>
          <p aria-hidden className="hand -rotate-2 text-2xl md:text-3xl">
            okay, you read everything. let&apos;s talk →
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-acid px-6 py-3 mono text-xs font-bold uppercase tracking-[0.16em] text-void transition-transform duration-300 hover:scale-105"
          >
            <Mail aria-hidden className="size-4" />
            Email me
          </a>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <ContactLinks />
        </Reveal>
      </div>
    </Section>
  );
}
