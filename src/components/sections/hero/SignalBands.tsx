import { toolkit } from "@/data/content";
import { Marquee } from "@/components/primitives";

/** Two crossing tickers — acid band of disciplines, outlined band of tools. */
export function SignalBands() {
  const tools = toolkit.flatMap((g) => g.items);
  const disciplines = [
    "Data Engineering",
    "AI Agents",
    "Full-Stack",
    "Applied ML",
    "NLP",
    "Pipelines",
    "Databases",
  ];

  return (
    <div aria-label="Skills" className="relative -my-4 overflow-hidden py-10">
      <Marquee
        items={disciplines}
        duration={28}
        className="relative z-10 -rotate-2 scale-105 bg-acid py-4 text-void"
        itemClassName="font-display text-3xl font-black uppercase md:text-5xl"
      />
      <Marquee
        items={tools}
        duration={40}
        reverse
        separator="/"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-2 scale-105 bg-spark py-3 text-on-spark"
        itemClassName="mono text-sm uppercase tracking-[0.2em]"
      />
    </div>
  );
}
