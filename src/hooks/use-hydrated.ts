import { useEffect, useState } from "react";

/** False during SSR and the first client render; true after mount. Use for values that differ per environment. */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
