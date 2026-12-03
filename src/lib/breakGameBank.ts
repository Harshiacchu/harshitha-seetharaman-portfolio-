// Local, curated question bank for Data Dash.
// No network calls; selection is client-side and replay-aware.

export type Difficulty = "easy" | "medium" | "challenge";
export type Category =
  | "Data ingestion"
  | "Data quality"
  | "SQL and databases"
  | "Data modelling"
  | "Analytics and dashboards"
  | "Machine-learning evaluation";

export type GameEffect = {
  points: number;
  healthDelta?: number;
  cleanlinessDelta?: number;
  multiplierMs?: number;
  slowMs?: number;
  speedMs?: number;
  extraObstacleDelta?: number;
};

export type Choice = { id: string; label: string };

export type Question = {
  id: string;
  category: Category;
  difficulty: Difficulty;
  prompt: string;
  choices: Choice[]; // canonical order; shuffled at runtime
  correctAnswerId: string;
  correctFeedback: string[]; // rotated
  incorrectFeedback: string[]; // rotated
  correctEffect: GameEffect;
  incorrectEffect: GameEffect;
};

export const QUESTIONS: Question[] = [
  // Data ingestion
  {
    id: "ing-dup-api",
    category: "Data ingestion",
    difficulty: "easy",
    prompt: "An API sends the same page of records twice. What is the safest response?",
    choices: [
      { id: "a", label: "Insert both pages and dedupe downstream later" },
      { id: "b", label: "Detect previously processed records before inserting them again" },
      { id: "c", label: "Stop the ingestion job entirely" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Already processed. Skipped safely.", "Idempotent load. Clean route opened."],
    incorrectFeedback: [
      "The warehouse now double counts.",
      "A quick fix created a longer problem.",
    ],
    correctEffect: { points: 40 },
    incorrectEffect: { points: -10, cleanlinessDelta: -10 },
  },
  {
    id: "ing-late-arriving",
    category: "Data ingestion",
    difficulty: "medium",
    prompt: "Events sometimes arrive hours late. How should the pipeline handle them?",
    choices: [
      { id: "a", label: "Drop anything older than the current batch window" },
      { id: "b", label: "Reprocess affected partitions using the event time" },
      { id: "c", label: "Store them in a separate table nobody reads" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Event time respected.", "Late data now lands where it belongs."],
    incorrectFeedback: [
      "Silent gaps in yesterday's numbers.",
      "That assumption needs another look.",
    ],
    correctEffect: { points: 45, multiplierMs: 5000 },
    incorrectEffect: { points: -15, cleanlinessDelta: -12 },
  },
  {
    id: "ing-schema-drift",
    category: "Data ingestion",
    difficulty: "challenge",
    prompt: "An upstream source silently adds a new required field. What is the safer default?",
    choices: [
      { id: "a", label: "Fail loud on unknown schema and alert" },
      { id: "b", label: "Auto-cast everything to string and continue" },
      { id: "c", label: "Ignore new fields and keep the old contract" },
    ],
    correctAnswerId: "a",
    correctFeedback: ["Contract enforced.", "Loud failure beats quiet corruption."],
    incorrectFeedback: [
      "The dashboard has follow-up questions.",
      "That choice adds another problem downstream.",
    ],
    correctEffect: { points: 50 },
    incorrectEffect: { points: -15, cleanlinessDelta: -15 },
  },

  // Data quality
  {
    id: "dq-date-format",
    category: "Data quality",
    difficulty: "easy",
    prompt: "A source suddenly sends dates in a new format. What should happen first?",
    choices: [
      { id: "a", label: "Publish rows as-is and let consumers deal with it" },
      { id: "b", label: "Validate and isolate the unexpected records before publishing" },
      { id: "c", label: "Delete every affected row" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Unexpected format contained.", "Issue contained."],
    incorrectFeedback: [
      "The route still contains bad data.",
      "Downstream just inherited the mess.",
    ],
    correctEffect: { points: 40, cleanlinessDelta: 8 },
    incorrectEffect: { points: -10, cleanlinessDelta: -12 },
  },
  {
    id: "dq-missing-required",
    category: "Data quality",
    difficulty: "medium",
    prompt: "A required port code is missing in several rows. What should happen?",
    choices: [
      { id: "a", label: "Publish every row anyway" },
      { id: "b", label: "Flag the issue and quarantine the affected rows" },
      { id: "c", label: "Pause the entire pipeline indefinitely" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Bad rows isolated. The rest can move.", "Simple and defensible."],
    incorrectFeedback: [
      "Reporting has follow-up questions.",
      "The dashboard has follow-up questions.",
    ],
    correctEffect: { points: 40, healthDelta: 1 },
    incorrectEffect: { points: -10, extraObstacleDelta: 1 },
  },
  {
    id: "dq-outliers",
    category: "Data quality",
    difficulty: "medium",
    prompt: "A sensor sends a value 100x the usual range. What is the responsible first step?",
    choices: [
      { id: "a", label: "Delete the row and move on" },
      { id: "b", label: "Investigate before deciding to keep, flag, or drop" },
      { id: "c", label: "Cap it to the previous maximum silently" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Investigated before acted on.", "Good call."],
    incorrectFeedback: ["The anomaly may have been real signal.", "A silent cap hides the story."],
    correctEffect: { points: 40 },
    incorrectEffect: { points: -10, cleanlinessDelta: -8 },
  },

  // SQL and databases
  {
    id: "sql-index-hot-column",
    category: "SQL and databases",
    difficulty: "easy",
    prompt: "A query repeatedly filters on the same large-table column. What may help?",
    choices: [
      { id: "a", label: "Rewrite the query to SELECT *" },
      { id: "b", label: "Evaluate whether an index improves that query pattern" },
      { id: "c", label: "Move the table to a smaller server" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["The query found a faster route.", "Predicate served by an index."],
    incorrectFeedback: ["The plan still does a full scan.", "That assumption needs another look."],
    correctEffect: { points: 40, speedMs: 4000 },
    incorrectEffect: { points: -10 },
  },
  {
    id: "sql-join-explode",
    category: "SQL and databases",
    difficulty: "medium",
    prompt: "A join returns far more rows than expected. What is the most useful first check?",
    choices: [
      { id: "a", label: "Add DISTINCT and ship it" },
      { id: "b", label: "Confirm the join keys and the grain of each table" },
      { id: "c", label: "Switch to a LEFT JOIN and hope for less" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Grain confirmed. Row count makes sense.", "The pipeline stays consistent."],
    incorrectFeedback: ["DISTINCT hid the real bug.", "A quick fix created a longer problem."],
    correctEffect: { points: 45 },
    incorrectEffect: { points: -15, cleanlinessDelta: -10 },
  },
  {
    id: "sql-transaction",
    category: "SQL and databases",
    difficulty: "challenge",
    prompt:
      "Two writers occasionally overwrite each other's updates. What addresses the root cause?",
    choices: [
      { id: "a", label: "Retry the failing write more times" },
      { id: "b", label: "Use a transaction with the right isolation for the update" },
      { id: "c", label: "Add a sleep before each write" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Writes serialised where it matters.", "Clean route opened."],
    incorrectFeedback: [
      "The race condition is still there, just quieter.",
      "That choice adds another problem downstream.",
    ],
    correctEffect: { points: 50 },
    incorrectEffect: { points: -15 },
  },

  // Data modelling
  {
    id: "mod-grain-mix",
    category: "Data modelling",
    difficulty: "medium",
    prompt: "Two tables describe information at different levels of detail. What should you avoid?",
    choices: [
      { id: "a", label: "Keeping them separate and joining as needed" },
      { id: "b", label: "Forcing both into one table without respecting their grain" },
      { id: "c", label: "Aggregating one to match the other where required" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Different grain. Separate structure.", "Simple and defensible."],
    incorrectFeedback: [
      "Row counts no longer mean what they used to.",
      "That assumption needs another look.",
    ],
    correctEffect: { points: 45 },
    incorrectEffect: { points: -15, cleanlinessDelta: -10 },
  },
  {
    id: "mod-scd",
    category: "Data modelling",
    difficulty: "challenge",
    prompt:
      "A customer's region changes. Historical reports must still reflect the old region. What fits?",
    choices: [
      { id: "a", label: "Overwrite the region in place" },
      { id: "b", label: "Track history with an effective-dated record" },
      { id: "c", label: "Store both regions in one comma-separated column" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["History preserved.", "Reports stay reproducible."],
    incorrectFeedback: [
      "Yesterday's report can no longer be reproduced.",
      "The route still contains bad data.",
    ],
    correctEffect: { points: 50 },
    incorrectEffect: { points: -15 },
  },
  {
    id: "mod-normalise",
    category: "Data modelling",
    difficulty: "easy",
    prompt: "The same customer address is repeated across many rows. What is usually cleaner?",
    choices: [
      { id: "a", label: "Extract addresses into their own table with a key" },
      { id: "b", label: "Leave duplicates and rely on find-and-replace" },
      { id: "c", label: "Store the address as JSON in every row" },
    ],
    correctAnswerId: "a",
    correctFeedback: ["Reference data lives in one place.", "Simple and defensible."],
    incorrectFeedback: [
      "Now every fix must run everywhere.",
      "A quick fix created a longer problem.",
    ],
    correctEffect: { points: 40 },
    incorrectEffect: { points: -10 },
  },

  // Analytics and dashboards
  {
    id: "an-metric-overload",
    category: "Analytics and dashboards",
    difficulty: "easy",
    prompt:
      "A dashboard contains 40 metrics, but users rely on only five. What is the better next step?",
    choices: [
      { id: "a", label: "Prioritise the metrics tied to actual user decisions" },
      { id: "b", label: "Add more metrics so nobody feels left out" },
      { id: "c", label: "Reorder the tiles alphabetically" },
    ],
    correctAnswerId: "a",
    correctFeedback: ["Less noise. Better signal.", "Good call."],
    incorrectFeedback: [
      "Users still ignore most of the page.",
      "That assumption needs another look.",
    ],
    correctEffect: { points: 40, cleanlinessDelta: 6 },
    incorrectEffect: { points: -10 },
  },
  {
    id: "an-definition-drift",
    category: "Analytics and dashboards",
    difficulty: "medium",
    prompt: "Two teams report different values for 'active user'. What resolves this properly?",
    choices: [
      { id: "a", label: "Average the two numbers on the exec dashboard" },
      { id: "b", label: "Agree on one definition and reference it everywhere" },
      { id: "c", label: "Let each team keep its own version privately" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["One definition. One number.", "The pipeline stays consistent."],
    incorrectFeedback: [
      "Meetings will keep debating the number.",
      "The dashboard has follow-up questions.",
    ],
    correctEffect: { points: 45 },
    incorrectEffect: { points: -15, cleanlinessDelta: -10 },
  },
  {
    id: "an-vanity-metric",
    category: "Analytics and dashboards",
    difficulty: "medium",
    prompt:
      "A large metric looks impressive but does not tie to any decision. What is the honest move?",
    choices: [
      { id: "a", label: "Keep it because leadership likes the number" },
      { id: "b", label: "Replace it with a smaller metric people actually act on" },
      { id: "c", label: "Show it larger with a nicer colour" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Metric earns its space.", "Simple and defensible."],
    incorrectFeedback: [
      "The dashboard is still decorative.",
      "That choice adds another problem downstream.",
    ],
    correctEffect: { points: 45 },
    incorrectEffect: { points: -10 },
  },

  // Machine-learning evaluation
  {
    id: "ml-subgroup",
    category: "Machine-learning evaluation",
    difficulty: "medium",
    prompt: "A model performs well overall but poorly for one important group. What should happen?",
    choices: [
      { id: "a", label: "Ship it — the average looks good" },
      { id: "b", label: "Investigate the subgroup errors before calling it successful" },
      { id: "c", label: "Remove that group from the evaluation set" },
    ],
    correctAnswerId: "b",
    correctFeedback: [
      "Aggregate scores do not tell the full story.",
      "Investigated before shipped.",
    ],
    incorrectFeedback: [
      "The failure surfaces later, louder.",
      "That assumption needs another look.",
    ],
    correctEffect: { points: 50, cleanlinessDelta: 8 },
    incorrectEffect: { points: -15, cleanlinessDelta: -12 },
  },
  {
    id: "ml-baseline",
    category: "Machine-learning evaluation",
    difficulty: "easy",
    prompt: "A new model beats a complex baseline by 0.4%. What is the reasonable choice?",
    choices: [
      { id: "a", label: "Ship the new model because it is technically better" },
      { id: "b", label: "Keep the simpler model unless the gain justifies the complexity" },
      { id: "c", label: "Ensemble both and let it run twice as slow" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Complexity earns its place.", "Simple and defensible."],
    incorrectFeedback: [
      "More moving parts, same outcome.",
      "A quick win created a longer problem.",
    ],
    correctEffect: { points: 45, multiplierMs: 6000 },
    incorrectEffect: { points: -10, slowMs: 3500 },
  },
  {
    id: "ml-leakage",
    category: "Machine-learning evaluation",
    difficulty: "challenge",
    prompt: "Validation accuracy is unusually high. What should you check first?",
    choices: [
      { id: "a", label: "Ship it before something breaks" },
      { id: "b", label: "Check for target leakage or overlap between train and validation" },
      { id: "c", label: "Retrain with a bigger model" },
    ],
    correctAnswerId: "b",
    correctFeedback: ["Leakage ruled out.", "Good call."],
    incorrectFeedback: [
      "Production numbers will not match validation.",
      "That choice adds another problem downstream.",
    ],
    correctEffect: { points: 50 },
    incorrectEffect: { points: -20, cleanlinessDelta: -15 },
  },
];

const HISTORY_KEY = "bg-recent-q-ids";
const HISTORY_CAP = 10;
const BEST_KEY = "bg-best-session-score";
const SEEN_KEY = "bg-seen-q-ids";

export function readRecent(): string[] {
  try {
    const raw = sessionStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function writeRecent(ids: string[]) {
  try {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(ids.slice(-HISTORY_CAP)));
  } catch {
    /* ignore */
  }
}

export function readSeen(): string[] {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function markSeen(ids: string[]) {
  try {
    const s = new Set(readSeen());
    ids.forEach((i) => s.add(i));
    localStorage.setItem(SEEN_KEY, JSON.stringify(Array.from(s)));
  } catch {
    /* ignore */
  }
}

export function readBest(): number {
  try {
    const raw = sessionStorage.getItem(BEST_KEY);
    return raw ? Number(raw) || 0 : 0;
  } catch {
    return 0;
  }
}

export function writeBest(score: number) {
  try {
    const prev = readBest();
    if (score > prev) sessionStorage.setItem(BEST_KEY, String(score));
  } catch {
    /* ignore */
  }
}

export function resetHistory() {
  try {
    sessionStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(SEEN_KEY);
  } catch {
    /* ignore */
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickByDifficulty(
  pool: Question[],
  diff: Difficulty[],
  exclude: Set<string>,
): Question | null {
  const candidates = pool.filter((q) => diff.includes(q.difficulty) && !exclude.has(q.id));
  if (candidates.length === 0) return null;
  return shuffle(candidates)[0];
}

/**
 * Select three questions from at least two categories, avoiding recent IDs when
 * possible, with an easy → medium → medium-or-challenge difficulty curve.
 */
export function selectRun(): { questions: Question[]; newCount: number } {
  const recent = new Set(readRecent());
  const seen = new Set(readSeen());

  // Prefer unseen; then not-recent; then anything.
  const tiers = [
    QUESTIONS.filter((q) => !seen.has(q.id) && !recent.has(q.id)),
    QUESTIONS.filter((q) => !recent.has(q.id)),
    QUESTIONS,
  ];

  const chosen: Question[] = [];
  const chosenIds = new Set<string>();
  const targets: Difficulty[][] = [["easy"], ["medium"], ["medium", "challenge"]];

  for (const diff of targets) {
    let picked: Question | null = null;
    for (const tier of tiers) {
      picked = pickByDifficulty(tier, diff, chosenIds);
      if (picked) break;
    }
    if (!picked) {
      // fall back to anything not already chosen
      const rest = QUESTIONS.filter((q) => !chosenIds.has(q.id));
      picked = shuffle(rest)[0] ?? null;
    }
    if (picked) {
      chosen.push(picked);
      chosenIds.add(picked.id);
    }
  }

  // Ensure at least two categories.
  const cats = new Set(chosen.map((q) => q.category));
  if (cats.size < 2 && chosen.length >= 2) {
    const swapIdx = chosen.length - 1;
    const other = QUESTIONS.find((q) => !chosenIds.has(q.id) && !cats.has(q.category));
    if (other) {
      chosen[swapIdx] = other;
      chosenIds.clear();
      chosen.forEach((q) => chosenIds.add(q.id));
    }
  }

  const finalQs = shuffle(chosen).map((q) => ({
    ...q,
    choices: shuffle(q.choices),
  }));

  const newCount = finalQs.filter((q) => !seen.has(q.id)).length;
  return { questions: finalQs, newCount };
}

export function commitRun(ids: string[]) {
  const recent = readRecent();
  writeRecent([...recent, ...ids]);
  markSeen(ids);
}

/**
 * Adaptive swap: after two of the first two are correct, upgrade the third to
 * a challenge if the current pick isn't already. After two wrong, downgrade
 * to easy. Never repeats an already-used question.
 */
export function adaptThird(
  currentThird: Question,
  firstTwoCorrect: number,
  usedIds: Set<string>,
): Question {
  const wantHarder = firstTwoCorrect === 2 && currentThird.difficulty !== "challenge";
  const wantEasier = firstTwoCorrect === 0 && currentThird.difficulty !== "easy";
  if (!wantHarder && !wantEasier) return currentThird;

  const target: Difficulty = wantHarder ? "challenge" : "easy";
  const candidates = QUESTIONS.filter((q) => q.difficulty === target && !usedIds.has(q.id));
  if (candidates.length === 0) return currentThird;
  const picked = shuffle(candidates)[0];
  return { ...picked, choices: shuffle(picked.choices) };
}
