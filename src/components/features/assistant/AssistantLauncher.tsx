import { lazy, Suspense, useState } from "react";
import { MessageCircle } from "lucide-react";

const loadAssistant = () => import("./Assistant");
const Assistant = lazy(() => loadAssistant().then((m) => ({ default: m.Assistant })));

const buttonClass =
  "fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-border bg-panel-2 px-4 py-3 text-sm text-ivory shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy";

/**
 * The chat code (AI SDK, prompt input, etc.) isn't needed until someone opens
 * it. This renders a look-alike button, starts downloading the panel on hover
 * or focus, and swaps in the real assistant on the first click.
 */
export function AssistantLauncher() {
  const [loaded, setLoaded] = useState(false);

  const placeholder = (
    <button
      type="button"
      onPointerEnter={() => void loadAssistant()}
      onFocus={() => void loadAssistant()}
      onClick={() => setLoaded(true)}
      aria-label="Ask about Harshitha"
      className={buttonClass}
    >
      <MessageCircle className="size-4" />
      <span className="hidden sm:inline">Ask about Harshitha</span>
    </button>
  );

  if (!loaded) return placeholder;
  return (
    <Suspense fallback={placeholder}>
      <Assistant defaultOpen />
    </Suspense>
  );
}
