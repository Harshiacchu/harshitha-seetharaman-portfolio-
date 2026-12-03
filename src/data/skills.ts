import type { PipelineStage, ToolGroup } from "./types";

export const toolkit: ToolGroup[] = [
  { group: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript"] },
  {
    group: "Data & warehouses",
    items: [
      "BigQuery",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "GCS",
      "Databricks",
      "Apache Spark",
    ],
  },
  { group: "Pipelines", items: ["Airflow", "dbt"] },
  { group: "AI & agents", items: ["Claude API", "Gemini", "FAISS", "Playwright"] },
  {
    group: "ML & NLP",
    items: ["PyTorch", "scikit-learn", "XGBoost", "spaCy", "Sentence-BERT"],
  },
  {
    group: "Web & APIs",
    items: ["React", "Node.js", "Express", "Vite", "FastAPI", "Flask", "Streamlit"],
  },
  { group: "Tooling & BI", items: ["Git", "Docker", "pytest", "Power BI"] },
];

export const pipelineStages: PipelineStage[] = [
  {
    key: "understand",
    title: "Understand the problem",
    body: "Before choosing tools, I pin down the question and who reads the answer. Diners don't want violation codes — they want to know if a kitchen is slipping.",
    tools: ["Notes", "Conversation"],
    project: "Back of House",
  },
  {
    key: "inspect",
    title: "Find and inspect the data",
    body: "I check what exists, how complete it is and where it lies. When oxygen data didn't exist, I built a proxy from signals that did.",
    tools: ["Python", "SQL"],
    project: "Code Blue Boston",
  },
  {
    key: "clean",
    title: "Clean and organise it",
    body: "Speed outliers, duplicate IDs, schema drift — handled in layers, so raw, cleaned and reporting data never blur together.",
    tools: ["dbt", "BigQuery"],
    project: "HormuzPulse",
  },
  {
    key: "build",
    title: "Build the system",
    body: "Pipelines, schemas, models, agents and the app on top. Models may pick and fill; plain code computes and validates.",
    tools: ["Airflow", "React", "Claude API"],
    project: "Nonstop Reports",
  },
  {
    key: "test",
    title: "Try to break the result",
    body: "I hunt for the number that looks too good. I found a leakage bug in my own ablation and re-ran everything before reporting.",
    tools: ["pytest", "scikit-learn"],
    project: "BrainCost",
  },
  {
    key: "explain",
    title: "Explain what it means",
    body: "Every figure traced to its source, every limit stated — in words a non-technical reader can act on.",
    tools: ["Streamlit", "Dashboards"],
    project: "Nonstop Reports",
  },
];
