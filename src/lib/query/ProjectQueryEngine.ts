import type { Project } from "@/data/types";

type Operator = "=" | "!=" | "has" | "like" | ">" | "<" | ">=" | "<=";
type Condition = { field: string; op: Operator; value: string };

export type QueryResult = {
  rows: Project[];
  /** How the input was interpreted. */
  mode: "sql" | "search";
  ms: number;
  error?: string;
};

type FieldValue = string | number | string[];

/**
 * A deliberately tiny SQL dialect over the project list:
 *
 *   SELECT * FROM work
 *     [WHERE <field> (= | != | HAS | LIKE | > | < | >= | <=) '<value>' [AND ...]]
 *     [ORDER BY <field> [ASC|DESC]]
 *     [LIMIT <n>]
 *
 * Anything that doesn't start with SELECT falls back to free-text search.
 */
export class ProjectQueryEngine {
  static readonly fields = [
    "category",
    "stack",
    "year",
    "name",
    "team",
    "status",
    "emoji",
  ] as const;

  private static readonly CONDITION =
    /^\s*(\w+)\s*(>=|<=|!=|=|>|<|\bhas\b|\blike\b)\s*'?([^']*?)'?\s*$/i;

  constructor(private readonly rows: Project[]) {}

  run(input: string): QueryResult {
    const start = performance.now();
    const trimmed = input.trim().replace(/;$/, "");
    try {
      const rows = /^select\b/i.test(trimmed) ? this.runSql(trimmed) : this.search(trimmed);
      return {
        rows,
        mode: /^select\b/i.test(trimmed) ? "sql" : "search",
        ms: performance.now() - start,
      };
    } catch (e) {
      return {
        rows: [],
        mode: "sql",
        ms: performance.now() - start,
        error: e instanceof Error ? e.message : String(e),
      };
    }
  }

  // ---- SQL ---------------------------------------------------------------

  private runSql(sql: string): Project[] {
    if (!/^select\s+\*\s+from\s+(work|projects)\b/i.test(sql)) {
      throw new Error("syntax: try SELECT * FROM work …");
    }
    let rows = [...this.rows];

    const where = sql.match(/\bwhere\b([\s\S]*?)(?=\border\s+by\b|\blimit\b|$)/i)?.[1];
    if (where) {
      const conditions = where.split(/\band\b/i).map((c) => this.parseCondition(c));
      rows = rows.filter((p) => conditions.every((c) => this.matches(p, c)));
    }

    const order = sql.match(/\border\s+by\s+(\w+)(?:\s+(asc|desc))?/i);
    if (order) {
      const field = this.assertField(order[1]);
      const dir = order[2]?.toLowerCase() === "desc" ? -1 : 1;
      rows.sort((a, b) => this.compare(this.read(a, field), this.read(b, field)) * dir);
    }

    const limit = sql.match(/\blimit\s+(\d+)/i);
    if (limit) rows = rows.slice(0, Number(limit[1]));

    return rows;
  }

  private parseCondition(raw: string): Condition {
    const m = raw.match(ProjectQueryEngine.CONDITION);
    if (!m) throw new Error(`can't parse condition “${raw.trim()}”`);
    return { field: this.assertField(m[1]), op: m[2].toLowerCase() as Operator, value: m[3] };
  }

  private assertField(name: string): string {
    const field = name.toLowerCase();
    if (!(ProjectQueryEngine.fields as readonly string[]).includes(field)) {
      throw new Error(`unknown column “${name}”. columns: ${ProjectQueryEngine.fields.join(", ")}`);
    }
    return field;
  }

  private read(p: Project, field: string): FieldValue {
    switch (field) {
      case "category":
        return p.category;
      case "stack":
        return p.stack;
      case "year":
        return p.year;
      case "name":
        return p.name;
      case "team":
        return p.team;
      case "status":
        return p.status;
      case "emoji":
        return p.emoji;
      default:
        return "";
    }
  }

  private matches(p: Project, { field, op, value }: Condition): boolean {
    const actual = this.read(p, field);
    const v = value.toLowerCase();

    if (Array.isArray(actual)) {
      const list = actual.map((a) => a.toLowerCase());
      switch (op) {
        case "=":
          return list.includes(v);
        case "!=":
          return !list.includes(v);
        case "has":
          return list.some((a) => a.includes(v));
        case "like":
          return list.some((a) => this.like(a, v));
        default:
          throw new Error(`“${op}” doesn't work on list column ${field}`);
      }
    }

    if (typeof actual === "number") {
      const n = Number(value);
      if (Number.isNaN(n)) throw new Error(`${field} expects a number`);
      const ops: Record<string, boolean> = {
        "=": actual === n,
        "!=": actual !== n,
        ">": actual > n,
        "<": actual < n,
        ">=": actual >= n,
        "<=": actual <= n,
      };
      if (!(op in ops)) throw new Error(`“${op}” doesn't work on ${field}`);
      return ops[op];
    }

    const s = actual.toLowerCase();
    switch (op) {
      case "=":
        return s === v;
      case "!=":
        return s !== v;
      case "has":
        return s.includes(v);
      case "like":
        return this.like(s, v);
      default:
        throw new Error(`“${op}” doesn't work on text column ${field}`);
    }
  }

  private like(subject: string, pattern: string): boolean {
    const escaped = pattern
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/%/g, ".*")
      .replace(/_/g, ".");
    return new RegExp(`^${escaped}$`, "i").test(subject);
  }

  private compare(a: FieldValue, b: FieldValue): number {
    if (typeof a === "number" && typeof b === "number") return a - b;
    return String(a).localeCompare(String(b));
  }

  // ---- Free-text ---------------------------------------------------------

  private search(term: string): Project[] {
    if (!term) return [...this.rows];
    const words = term.toLowerCase().split(/\s+/);
    return this.rows.filter((p) => {
      const haystack = [p.name, p.title, p.oneLine, p.status, ...p.stack, ...p.category]
        .join(" ")
        .toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }
}
