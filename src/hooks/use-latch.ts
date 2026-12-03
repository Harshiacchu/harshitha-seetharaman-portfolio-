import { useState } from "react";

/**
 * True from the first render where `value` is true, forever after. Used to mount
 * a lazily loaded modal on first open and keep it mounted, so its exit
 * animation still plays on close.
 */
export function useLatch(value: boolean): boolean {
  const [latched, setLatched] = useState(value);
  if (value && !latched) setLatched(true);
  return latched || value;
}
