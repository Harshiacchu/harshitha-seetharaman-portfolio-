import { MotionToggle } from "@/components/effects";
import { ReplayIntroButton } from "@/components/features/intro";

/** Bottom-left controls: replay the intro, pause motion. */
export function CornerDock() {
  return (
    <div className="fixed bottom-5 left-5 z-50 hidden items-center gap-2 md:flex">
      <ReplayIntroButton />
      <MotionToggle />
    </div>
  );
}
