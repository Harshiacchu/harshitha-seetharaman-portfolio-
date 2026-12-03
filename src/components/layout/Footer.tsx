import { profile } from "@/data/content";
import { sections } from "@/config/navigation";
import { useIntro } from "@/components/features/intro";

export function Footer() {
  const year = new Date().getFullYear();
  const { play } = useIntro();
  return (
    <footer className="relative overflow-hidden border-t border-border pt-16 pb-24">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 kicker md:flex-row">
          <span>
            © {year} {profile.name}
          </span>
          <button type="button" onClick={play} className="text-left uppercase hover:text-bone">
            ↺ Replay the intro
          </button>
          <a href={`#${sections.top}`} className="text-acid hover:underline">
            Back to top ↑
          </a>
        </div>
      </div>
      <div
        aria-hidden
        className="mt-12 select-none whitespace-nowrap text-center font-display text-[22vw] font-black uppercase leading-[0.75] text-outline opacity-30"
      >
        {profile.name.split(" ")[0]}
      </div>
    </footer>
  );
}
