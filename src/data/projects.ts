import type { Project, ProjectCategory } from "./types";

const GH = "https://github.com/Harshiacchu";

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: "AI agents",
  data: "Data eng",
  ml: "ML / NLP",
  web: "Full-stack",
};

/** The six featured projects, in the order a recruiter should see them. */
export const projects: Project[] = [
  {
    id: "nonstop-reports",
    name: "Nonstop Reports",
    title: "AI Reporting Platform",
    emoji: "🛡️",
    category: ["ai", "web", "data"],
    context: "Apprenticeship · Non Stop Health",
    team: "Team",
    role: "MLOps Engineer (Apprenticeship): query engine, safety suite, result checker, full-stack app",
    year: 2026,
    period: "Sep–Dec 2026",
    status: "Proof of concept",
    award: "3rd Place, Northeastern MLOps Expo",
    nda: "Built with Non Stop Health under an NDA. This page covers my role and general approach only. The platform itself (its data, results, internal design and screenshots) stays private.",
    oneLine:
      "Plain-English questions become verified reports: code computes every number, and every answer is checked before it reaches a user.",
    headline: { value: "3rd", label: "Place · Northeastern MLOps Expo" },
    why: "Reports usually wait on an analyst. Letting a language model answer freely is risky: it can invent numbers or show someone data they shouldn't see. The system had to be both flexible and safe with sensitive data.",
    ownership: "Team project. The parts below are mine.",
    built: [
      "A text-to-query engine that turns plain-English questions into validated database queries, returning only aggregates, never individual records",
      "Safe failure: every metric is checked before a query runs, unsupported requests get the closest valid alternatives, and empty results explain what the data holds",
      "The model safety suite (slice, invariant, perturbation and refusal tests, bias analysis, a canary, a pinned model version), enforced as CI release gates",
      "An automated result checker against a ground-truth answer key",
      "The full-stack app: React 19 + TypeScript front end, a Node/Express gateway to the Python engine, Playwright end-to-end tests",
      "Invite-only sign-in, one-time email codes and role-based access checked on every API call",
      "The release pipeline: CI with secret scanning, Docker, Cloud Run deploy scripts with rollback and monitoring, a retrain trigger",
    ],
    flow: [
      "Question in plain English",
      "Metric check",
      "Validated, aggregate-only query",
      "Runs within the user's access",
      "Result checked",
      "Report",
    ],
    keyDecision:
      "The model only picks and fills. It never computes a number or runs anything unchecked: plain code validates every step and computes every figure.",
    outcome: {
      kind: "Proof of concept",
      text: "Placed 3rd at Northeastern's MLOps Expo. Not deployed to production; specific results stay private under the NDA.",
    },
    caveat: "Not deployed to production. Details are limited by an NDA with Non Stop Health.",
    learned:
      "Making AI output safe to use is mostly not AI work. It's the deterministic checks around the model, and treating every check as a release gate.",
    stack: [
      "Python",
      "Airflow",
      "React",
      "TypeScript",
      "Cloud Run",
      "Node.js",
      "Docker",
      "Playwright",
    ],
  },
  {
    id: "hormuzpulse",
    name: "HormuzPulse",
    title: "Shipping Disruption Intelligence Platform",
    emoji: "🚢",
    category: ["data", "ai"],
    context: "Course project · DAMG 7370",
    team: "Solo",
    role: "Solo: pipeline, data model, forecast engine and app",
    year: 2026,
    period: "Summer 2026 – now",
    status: "Pipeline · every 6 h",
    oneLine:
      "Forecasts port congestion after the Strait of Hormuz reopens — when the surge hits, how bad it gets and how long recovery takes, by trade lane.",
    headline: {
      value: "192",
      label: "congestion forecasts per run · 16 ports · 695K+ vessel records",
    },
    why: "Vessel positions, port activity and trade volumes come from separate sources. Comparing them by hand is slow and inconsistent, and it can't answer the forward-looking question: which ports will choke when traffic floods back, and where should ships go instead?",
    built: [
      "Ingestion of live AIS vessel-tracking data and UNCTAD trade volumes into a GCS data lake",
      "Airflow-orchestrated ELT moving 695K+ vessel records into BigQuery every 6 hours",
      "dbt Bronze → Silver → Gold transformations into a 14-table star schema with lineage tracking",
      "Data-quality checks: speed outliers, MMSI deduplication, completeness and schema validation, dbt tests",
      "A Python surge engine producing a 12-week forecast: 192 records (16 ports × 12 weeks) for a 2,000-vessel disruption pool",
      "Per port and week: congestion %, risk level, expected delay and a lower-risk alternative port",
      "A Streamlit app with a Gemini assistant that answers operational questions in plain English",
    ],
    flow: [
      "AIS + UNCTAD feeds",
      "GCS data lake",
      "Airflow ELT (every 6 h)",
      "BigQuery Bronze → Silver → Gold (dbt)",
      "Surge engine forecast",
      "Streamlit + Gemini assistant",
    ],
    exampleOutput:
      "Fujairah → 121.2% congestion · HIGH risk · ~4.7-day expected delay → reroute to Sohar",
    keyDecision:
      "I kept operational port-event data separate from the aggregated lane-level metrics used for reporting. They have different grain and refresh rates, so one shared table would have made both harder to use. The medallion layers enforce that split: raw in Bronze, cleaned events in Silver, reporting facts in Gold.",
    outcome: {
      kind: "Design goal",
      text: "Same-day reporting instead of combining data by hand every week. The pipeline refreshes every 6 hours and feeds the forecast and the assistant automatically.",
    },
    learned:
      "Choosing the right grain for each table matters as much as the tool used to build it. Data-quality rules like speed outliers and duplicate MMSIs have to exist before a forecast can be trusted.",
    improve:
      "Add anomaly detection on lane throughput, and a small read API so analysts can pull slices without opening the dashboard.",
    stack: ["Python", "SQL", "Airflow", "dbt", "BigQuery", "GCS", "Streamlit", "Gemini"],
    links: [{ label: "GitHub", url: `${GH}/HormuzPulse`, kind: "github" }],
  },
  {
    id: "back-of-house",
    name: "Back of House",
    title: "Boston Restaurant Inspection Reports",
    emoji: "🍽️",
    cover: "/covers/back-of-house.jpg",
    category: ["web", "data"],
    context: "Course project · CS5610 Web Development",
    team: "Team of 2",
    role: "Team of 2: I built Kitchen Reports and the Visit Log",
    year: 2026,
    period: "Dec 2026",
    status: "Live demo",
    oneLine:
      "Turns Boston's health-inspection records into reports anyone can read, so diners can see how a kitchen is really doing.",
    headline: { value: "Live", label: "deployed full-stack app · CI lint checks" },
    why: "The city publishes inspection results as violation codes. They're public, but nobody outside the industry can read them — and a single inspection says nothing about whether a restaurant is getting better or worse.",
    ownership: "Team of 2. I built Kitchen Reports and the Visit Log.",
    built: [
      "Kitchen Reports: decodes violation codes into plain English",
      "A severity score and trajectory per restaurant — Improving, Steady or Slipping",
      "Search by name, neighborhood or trajectory",
      "Visit Log: a private log for signed-in users, with Passport sessions and bcrypt-hashed passwords",
    ],
    flow: [
      "Analyze Boston inspections",
      "Seeded into MongoDB",
      "Express API (Node)",
      "React front end",
      "Passport auth for private features",
    ],
    keyDecision:
      "I show a trajectory instead of only the latest score. One inspection is a snapshot; the trend tells a diner whether to trust the kitchen today.",
    outcome: { kind: "Deployed", text: "Live demo on Render. Lint and Prettier checks run in CI." },
    learned:
      "The value was in translating the data, not collecting it. Turning codes into plain language and a trend is what made public data usable.",
    improve: "Alerts when a saved restaurant's trajectory changes, and a map view by neighborhood.",
    stack: ["React", "React Router", "Vite", "Node.js", "Express", "MongoDB", "Passport"],
    links: [
      { label: "Live demo", url: "https://back-of-house.onrender.com", kind: "live" },
      { label: "Video", url: "https://youtu.be/nxsLy9KKVM4", kind: "video" },
      { label: "GitHub", url: `${GH}/Back_of_House`, kind: "github" },
    ],
  },
  {
    id: "paperscape",
    name: "Paperscape",
    title: "Research Submission Planner & Literature Review Workspace",
    emoji: "📚",
    cover: "/covers/paperscape.jpg",
    category: ["web", "data"],
    context: "Course project · CS5610 Web Development",
    team: "Team of 2",
    role: "Team of 2: I built the Review Workspace",
    year: 2026,
    period: "Fall 2026",
    status: "Live demo",
    oneLine:
      "Plan ML and networking paper submissions and run a literature review in one place — question first, with an orbit map of how your papers connect.",
    headline: { value: "1,262", label: "papers from OpenAlex · 17 API endpoints I built" },
    why: "Grad students juggle two jobs in separate tools: hitting scattered conference deadlines, and understanding a field from thirty open tabs and a spreadsheet. It's hard to see which papers matter for your question, what you've read, and how they connect.",
    ownership:
      "Team of 2, split into two halves each owned end to end. I built the Review Workspace.",
    built: [
      "Question-first review composer: title, area and keywords suggested as you type from 600 phrases mined from the paper library — in the browser, no extra requests",
      "Paper search over 1,262 OpenAlex papers: a fill-in-the-blanks search sentence, server-side paging and “find papers that cite this”",
      "Reading list with status, half-star relevance, margin notes that save themselves, and key findings",
      "Threads, a citations view (who cites whom, the review's foundations) and an SVG orbit map — distance is relevance, colour is reading status",
      "17 Express endpoints on MongoDB with a text index, transactions for cascading deletes, and stale-tab recovery",
      "The design document, personas, wireframes and mockups",
    ],
    flow: [
      "Research question",
      "Suggested title, area, keywords",
      "Search OpenAlex library (MongoDB text index)",
      "Reading list + notes",
      "Threads & citations",
      "Orbit map",
    ],
    keyDecision:
      "Suggestions come from our own data, in the browser: a 600-phrase vocabulary mined from the seeded papers, sent once (~20 KB, cached a day). Useful suggestions with no AI service, no API key and no request per keystroke.",
    outcome: {
      kind: "Deployed",
      text: "Live demo on Render. ESLint and Prettier clean; checked at 360–1600 px in both themes.",
    },
    caveat: "Hosted on Render's free tier, so the first load after idle can take up to a minute.",
    learned:
      "One request per page load plus optimistic local updates kept it fast on a free-tier server — the architecture mattered more than the hosting.",
    improve: "Shared reviews for lab groups, and alerts when a cited paper gets new citations.",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB", "HTML", "CSS", "SVG"],
    links: [
      { label: "Live demo", url: "https://paperscape-odl1.onrender.com", kind: "live" },
      { label: "GitHub", url: "https://github.com/ayushp2207/paperscape", kind: "github" },
    ],
  },
  {
    id: "braincost",
    name: "BrainCost",
    title: "Cognitive Load Prediction System",
    emoji: "🧠",
    category: ["ml"],
    context: "Personal project",
    team: "Solo",
    role: "Solo: data, features, models and app",
    year: 2026,
    period: "Feb 2026",
    status: "Measured",
    oneLine:
      "Predicts how hard a text is to read using linguistic theory instead of syllable counting — and explains each prediction in plain English.",
    headline: { value: "R² 0.61", label: "vs SMOG baseline 0.31" },
    why: "Readability formulas like Flesch and SMOG count syllables and sentence length. They miss what actually makes text hard to process — deep nesting, long distances between related words — and they can't explain their scores.",
    built: [
      "A model trained on 4,724 CommonLit CLEAR Corpus excerpts, grounded in Dependency Locality Theory",
      "10 interpretable spaCy features: parse depth, dependency distance, subordinate-clause ratio, type-token ratio, POS ratios, lexical frequency",
      "Sentence-BERT embeddings reduced with PCA from 384 to 50 dimensions",
      "5 models compared with GridSearchCV: Linear, Ridge, Random Forest, Gradient Boosting, MLP",
      "Per-prediction explanations mapping feature contributions to plain-English reasons",
      "A Streamlit app: paste text → Easy / Medium / Hard with a feature-level explanation",
    ],
    flow: [
      "CLEAR Corpus text",
      "spaCy parsing → 10 features",
      "Sentence-BERT → PCA (384→50)",
      "GridSearchCV model comparison",
      "Explanation layer",
      "Streamlit app",
    ],
    keyDecision:
      "I kept two models. The hybrid one is for accuracy (R² 0.61); the interpretable Linear Regression (R² 0.39) is for explanations. Explanations have to come from a model whose reasoning you can actually read.",
    outcome: {
      kind: "Measured",
      text: "Held-out evaluation after fixing a leakage bug.",
      points: [
        "Hybrid linguistic + Sentence-BERT: R² 0.61 vs SMOG 0.31",
        "Interpretable model: R² 0.39, about 26% better than SMOG",
      ],
    },
    learned:
      "I found a data-leakage bug in my own ablation study, fixed it, and re-ran everything with a proper train/test split before reporting results. A score that looks too good is the first thing to question.",
    improve:
      "Test on texts from outside the corpus, and calibrate the Easy/Medium/Hard cutoffs with real readers.",
    stack: ["Python", "spaCy", "scikit-learn", "Sentence-BERT", "Streamlit"],
  },
  {
    id: "sentineldesk",
    name: "SentinelDesk",
    title: "Multilingual Incident Triage Copilot",
    emoji: "🛟",
    category: ["ai", "web", "ml"],
    context: "Team project",
    team: "Team of 5 · top contributor",
    role: "Team of 5: I built the IT console, escalation gate and cross-lingual precedents",
    year: 2026,
    period: "Nov 2026",
    status: "Team build",
    oneLine:
      "Classifies IT tickets in English or German, decides whether to escalate, finds similar resolved tickets and drafts a reply that cites them.",
    headline: {
      value: "14 ms",
      label:
        "PII email check on a 40,000-character ticket, down from 3.3 s after I rewrote the regex",
    },
    why: "Support teams triage tickets by hand, across languages, and rewrite answers that already exist in old tickets.",
    ownership: "Team of 5. The parts below are mine.",
    built: [
      "The IT console: React client (ticket view, reply panel, console) and a Node/Express server with ticket and triage modules",
      "Escalation gate and grounded reply drafting",
      "Cross-lingual precedents — German tickets can cite English resolutions and vice versa (verified: a German VPN ticket now cites an English case)",
      "Sped up a PII email regex from 3.3 s to 14 ms on a 40,000-character input",
      "Fixed a FAISS crash on macOS when PyTorch is loaded, and merged teammates' branches",
    ],
    flow: [
      "Raw ticket (EN / DE)",
      "Language detection",
      "Type, queue & priority classifiers",
      "Escalation gate",
      "FAISS search over resolved tickets",
      "PII masking",
      "Claude draft citing past ticket IDs",
      "IT console",
    ],
    keyDecision:
      "Leakage rules: answers are indexed only from the 80% knowledge-base split, and the pipeline sees only subject and body. Holdout labels are used only for scoring.",
    outcome: {
      kind: "Measured",
      text: "Cross-lingual retrieval verified on the real ticket set; regex speed-up measured on a 40K-character input.",
    },
    learned:
      "Retrieval quality decides whether a drafted reply is useful — and the guardrails against leakage have to be designed before the first metric is reported.",
    stack: ["Python", "FAISS", "Claude API", "Streamlit", "React", "Node.js", "Express"],
    links: [{ label: "GitHub", url: `${GH}/SentinelDesk`, kind: "github" }],
  },
];
