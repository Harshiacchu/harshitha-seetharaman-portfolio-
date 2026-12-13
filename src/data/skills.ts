import type { PipelineStage, ToolGroup } from "./types";

/** Matches the résumé's skills section. Only tools backed by a project or role. */
export const toolkit: ToolGroup[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java"] },
  {
    group: "Data & pipelines",
    items: ["Airflow", "dbt", "BigQuery", "PostgreSQL", "MySQL", "MongoDB", "Power BI"],
  },
  {
    group: "AI / ML",
    items: [
      "Text-to-query",
      "LLM evaluation",
      "Vertex AI",
      "Ollama",
      "scikit-learn",
      "XGBoost",
      "spaCy",
      "Sentence-BERT",
      "FAISS",
    ],
  },
  {
    group: "Web & cloud",
    items: [
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "Passport",
      "Playwright",
      "Cloud Run",
      "Docker",
      "GitHub Actions",
    ],
  },
];

export const pipelineStages: PipelineStage[] = [
  {
    key: "understand",
    title: "Start with who reads the answer",
    body: "Before choosing tools, I pin down the question and the reader. Diners don't want violation codes, they want to know if a kitchen is slipping, so Back of House shows a trend, not a code.",
    tools: ["React", "MongoDB"],
    project: "Back of House",
  },
  {
    key: "build",
    title: "Keep raw, clean and reporting data apart",
    body: "Speed outliers, duplicate vessel IDs and schema drift are handled in layers, so raw, cleaned and reporting data never blur together before a forecast uses them.",
    tools: ["Airflow", "dbt", "BigQuery"],
    project: "HormuzPulse",
  },
  {
    key: "test",
    title: "Try to break the result",
    body: "A safety suite (slice, perturbation, refusal and bias tests, plus a result checker against an answer key) gates every release. Nothing ships unless it passes.",
    tools: ["CI", "Airflow", "Playwright"],
    project: "Nonstop Reports",
  },
];
