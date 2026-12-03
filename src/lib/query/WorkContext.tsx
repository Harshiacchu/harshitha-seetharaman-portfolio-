import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { projects } from "@/data/content";
import type { Project } from "@/data/types";
import { sections } from "@/config/navigation";
import { ProjectQueryEngine, type QueryResult } from "./ProjectQueryEngine";
import { DEFAULT_QUERY } from "./presets";

type WorkState = {
  query: string;
  setQuery: (q: string) => void;
  result: QueryResult;
  /** Rows to display — keeps the last good result while a query has an error (mid-typing). */
  rows: Project[];
  /** Run a query and bring the Work section into view (used by Toolkit, brief, hero). */
  runAndShow: (q: string) => void;
  selected: Project | null;
  openProject: (id: string) => void;
  closeProject: () => void;
};

const WorkCtx = createContext<WorkState | null>(null);
const engine = new ProjectQueryEngine(projects);

/** Shared state for the queryable Work section — any part of the page can drive it. */
export function WorkProvider({ children }: { children: ReactNode }) {
  const [query, setRawQuery] = useState(DEFAULT_QUERY);
  const [selected, setSelected] = useState<Project | null>(null);
  const result = useMemo(() => engine.run(query), [query]);
  const lastGood = useRef<Project[]>(projects);
  if (!result.error) lastGood.current = result.rows;
  const rows = result.error ? lastGood.current : result.rows;

  const setQuery = setRawQuery;

  const runAndShow = useCallback(
    (q: string) => {
      setQuery(q);
      document.getElementById(sections.work)?.scrollIntoView({ behavior: "smooth" });
    },
    [setQuery],
  );

  const openProject = useCallback(
    (id: string) => setSelected(projects.find((p) => p.id === id) ?? null),
    [],
  );
  const closeProject = useCallback(() => setSelected(null), []);

  return (
    <WorkCtx.Provider
      value={{ query, setQuery, result, rows, runAndShow, selected, openProject, closeProject }}
    >
      {children}
    </WorkCtx.Provider>
  );
}

export function useWork(): WorkState {
  const ctx = useContext(WorkCtx);
  if (!ctx) throw new Error("useWork must be used inside <WorkProvider>");
  return ctx;
}

/** How many projects use a given tool — powers the Toolkit counters. */
export function countProjectsUsing(tool: string): number {
  const t = tool.toLowerCase();
  return projects.filter((p) => p.stack.some((s) => s.toLowerCase().includes(t))).length;
}
