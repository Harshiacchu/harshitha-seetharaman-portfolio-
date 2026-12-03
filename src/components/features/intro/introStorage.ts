const SEEN_KEY = "intro-seen";
const PENDING_CLASS = "intro-pending";

/**
 * Runs in <head> before paint. On a first visit it adds a class that covers
 * the page with the background colour, so the site doesn't flash before the
 * intro mounts. A CSS failsafe removes the cover after 8 s if JS never runs.
 */
export const introBootScript = `(function(){try{if(localStorage.getItem("${SEEN_KEY}")==="1")return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(sessionStorage.getItem("motion-pref")==="off")return;document.documentElement.classList.add("${PENDING_CLASS}")}catch(e){}})();`;

export function shouldAutoPlay(): boolean {
  return document.documentElement.classList.contains(PENDING_CLASS);
}

export function clearPendingCover(): void {
  document.documentElement.classList.remove(PENDING_CLASS);
}

export function markIntroSeen(): void {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* private mode: the intro just plays again next time */
  }
}
