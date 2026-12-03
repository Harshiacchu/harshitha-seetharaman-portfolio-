import { useIntro } from "./IntroContext";

export function ReplayIntroButton({ className = "" }: { className?: string }) {
  const { play, playing } = useIntro();
  return (
    <button
      type="button"
      onClick={play}
      disabled={playing}
      className={`flex items-center gap-2 rounded-full border border-border bg-void/80 px-3 py-2 mono text-[10px] uppercase tracking-[0.18em] text-bone-dim backdrop-blur transition-colors hover:border-acid hover:text-bone ${className}`}
    >
      <span aria-hidden>↺</span> Replay intro
    </button>
  );
}
