/**
 * In-memory BM25 index over short documents, built once per server instance.
 *
 * Why not embeddings: every question would cost an extra network call and the
 * knowledge base is ~40 short documents. BM25 with stemming, typo tolerance and
 * a synonym table gets most of the recall for zero calls and sub-millisecond
 * queries.
 *
 * Fields are weighted (title and tags count more than body text) by repeating
 * their tokens, which is the standard BM25F shortcut.
 */

export type IndexedDoc = { id: string; fields: { text: string; weight: number }[] };

export type SearchHit = { id: string; score: number };

type Options = {
  stopWords?: ReadonlySet<string>;
  /** term -> related terms; each expansion counts at `synonymWeight`. */
  synonyms?: Readonly<Record<string, readonly string[]>>;
  synonymWeight?: number;
};

const K1 = 1.2;
const B = 0.75;

export class KnowledgeIndex {
  private readonly postings = new Map<string, Map<string, number>>(); // term -> doc -> tf
  private readonly lengths = new Map<string, number>();
  private readonly avgLength: number;
  private readonly vocabulary: string[];
  private readonly stop: ReadonlySet<string>;
  private readonly synonyms: Readonly<Record<string, readonly string[]>>;
  private readonly synonymWeight: number;

  constructor(docs: IndexedDoc[], opts: Options = {}) {
    this.stop = opts.stopWords ?? new Set();
    this.synonyms = opts.synonyms ?? {};
    this.synonymWeight = opts.synonymWeight ?? 0.6;

    let total = 0;
    for (const doc of docs) {
      let length = 0;
      for (const field of doc.fields) {
        for (const term of this.terms(field.text)) {
          const docs = this.postings.get(term) ?? new Map<string, number>();
          docs.set(doc.id, (docs.get(doc.id) ?? 0) + field.weight);
          this.postings.set(term, docs);
          length += field.weight;
        }
      }
      this.lengths.set(doc.id, length);
      total += length;
    }
    this.avgLength = docs.length ? total / docs.length : 1;
    this.vocabulary = [...this.postings.keys()];
  }

  search(query: string, limit = 4): SearchHit[] {
    const weights = this.queryTerms(query);
    const scores = new Map<string, number>();
    const n = this.lengths.size;

    for (const [term, qWeight] of weights) {
      const docs = this.postings.get(term);
      if (!docs) continue;
      const idf = Math.log(1 + (n - docs.size + 0.5) / (docs.size + 0.5));
      for (const [id, tf] of docs) {
        const len = this.lengths.get(id) ?? this.avgLength;
        const s = (idf * tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * len) / this.avgLength));
        scores.set(id, (scores.get(id) ?? 0) + s * qWeight);
      }
    }

    return [...scores]
      .map(([id, score]) => ({ id, score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  /** Query terms with weights: exact 1, synonym / typo-corrected lower. */
  private queryTerms(query: string): Map<string, number> {
    const out = new Map<string, number>();
    const add = (term: string, w: number) => out.set(term, Math.max(out.get(term) ?? 0, w));
    const lower = query.toLowerCase();

    // Multi-word synonym keys ("machine learning", "power bi").
    for (const key of Object.keys(this.synonyms)) {
      if (key.includes(" ") && lower.includes(key)) {
        for (const rel of this.synonyms[key])
          for (const t of this.terms(rel)) add(t, this.synonymWeight);
      }
    }

    for (const raw of KnowledgeIndex.words(query)) {
      if (this.stop.has(raw)) continue;
      const term = KnowledgeIndex.stem(raw);
      let fixed: string | undefined;
      if (this.postings.has(term)) add(term, 1);
      else {
        fixed = this.closest(term);
        if (fixed) add(fixed, 0.8);
      }
      const related = this.synonyms[raw] ?? this.synonyms[term] ?? (fixed && this.synonyms[fixed]);
      for (const rel of related ?? []) {
        for (const t of this.terms(rel)) add(t, this.synonymWeight);
      }
    }
    return out;
  }

  /** Nearest vocabulary term within one edit, for words of 5+ letters ("databse", "piplines"). */
  private closest(term: string): string | undefined {
    if (term.length < 5) return undefined;
    for (const v of this.vocabulary) {
      if (Math.abs(v.length - term.length) <= 1 && KnowledgeIndex.withinOneEdit(term, v)) return v;
    }
    return undefined;
  }

  private terms(text: string): string[] {
    return KnowledgeIndex.words(text)
      .filter((w) => !this.stop.has(w))
      .map(KnowledgeIndex.stem);
  }

  static words(text: string): string[] {
    return text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "") // résumé -> resume
      .replace(/[^a-z0-9+#\s-]/g, " ")
      .split(/[\s-]+/)
      .filter((t) => t.length > 1);
  }

  /** Small suffix stripper: enough to join "pipelines/pipeline", "indexing/index", "queries/query". */
  static stem(word: string): string {
    if (word.length <= 4) return word;
    const rules: [RegExp, string][] = [
      [/ies$/, "y"],
      [/(ss)es$/, "$1"],
      [/([^aeiou])es$/, "$1e"],
      [/ational$/, "ate"],
      [/isation$|ization$/, "ise"],
      [/ising$|izing$/, "ise"],
      [/ised$|ized$/, "ise"],
      [/ing$/, ""],
      [/ed$/, ""],
      [/([^s])s$/, "$1"],
    ];
    for (const [re, rep] of rules) {
      if (re.test(word)) {
        const out = word.replace(re, rep);
        return out.length >= 3 ? out : word;
      }
    }
    return word;
  }

  static withinOneEdit(a: string, b: string): boolean {
    if (a === b) return true;
    if (a.length === b.length) {
      let diff = -1;
      for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i]) continue;
        if (diff !== -1) {
          // allow one adjacent swap ("pyhton")
          return (
            diff === i - 1 &&
            a[diff] === b[i] &&
            a[i] === b[diff] &&
            a.slice(i + 1) === b.slice(i + 1)
          );
        }
        diff = i;
      }
      return true;
    }
    const [s, l] = a.length < b.length ? [a, b] : [b, a];
    for (let i = 0; i < l.length; i++) {
      if (s[i] !== l[i]) return s.slice(i) === l.slice(i + 1);
    }
    return true;
  }
}
