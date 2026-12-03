import { useState } from "react";

/**
 * "Load more" pagination over an in-memory list. Resets to the first page
 * whenever the list itself changes (e.g. a new query result).
 */
export function usePagination<T>(items: T[], pageSize: number) {
  const [state, setState] = useState({ items, pages: 1 });
  // Reset during render when the source list changes (no extra effect pass).
  if (state.items !== items) setState({ items, pages: 1 });

  const limit = state.items === items ? state.pages * pageSize : pageSize;
  const visible = items.slice(0, limit);
  const remaining = Math.max(0, items.length - visible.length);

  return {
    visible,
    remaining,
    hasMore: remaining > 0,
    showMore: () => setState((s) => ({ ...s, pages: s.pages + 1 })),
  };
}
