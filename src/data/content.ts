export type ProjectStatus = string;

export type OutcomeKind =
  | "Measured"
  | "Prototype result"
  | "Design goal"
  | "Simulated"
  | "Still being evaluated";

export type Project = {
  id: string;
  name: string;
  oneLine: string;
  status: ProjectStatus;
  why: string;
  built: string;
  howItWorksText: string;
  flow: string[];
  keyDecision: string;
  outcome: { kind: OutcomeKind; text: string };
  learned: string;
  improve: string;
  stack: string[];
  links?: { label: string; url: string }[];
};

import oneArrangedMurder from "@/assets/after-hours/one-arranged-murder.jpg";
import teachYouALesson from "@/assets/after-hours/teach-you-a-lesson.jpg";
import aaryan from "@/assets/after-hours/aaryan.jpg";
import iKnowWhatYouDidLastSummer from "@/assets/after-hours/i-know-what-you-did-last-summer.jpg";
import subwaySurfers from "@/assets/after-hours/subway-surfers.jpg";

export const profile = {
  name: "Harshitha Seetharaman",
  tagline: "I work with data until it starts making sense.",
  intro:
    "MS Computer Science student at Northeastern University, interested in building useful systems at the intersection of data, technology and business.",
  location: "Boston, MA",
  availability: "Boston, MA · Open to Fall 2026 opportunities",
  email: "seetharaman.ha@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/harshitha-seetharaman-97098a213/",
  github: "https://github.com/",
  resumeUrl:
    "https://drive.google.com/file/d/1eSORUCF8P0HqMtXqZWrMw4oiE5q5rlbV/view?usp=sharing",
};


export const projects: Project[] = [
  {
    id: "hormuzpulse",
    name: "HormuzPulse",
    oneLine:
      "HormuzPulse brings shipping, port and trade-lane information into one place so congestion patterns are easier to understand.",
    status: "Academic origin · Independently extended",
    why: "Information about vessels, ports and trade routes often comes from different sources. Comparing these sources manually takes time and can lead to inconsistent reporting.",
    built:
      "I built a pipeline that collects information from several public sources, cleans and organises it, stores it in a structured data warehouse, and prepares port-level and trade-lane metrics for analysis.",
    howItWorksText:
      "Data is pulled from public feeds on a schedule, checked for obvious problems, loaded into a warehouse, then rolled up into simple metrics that can be read from a reporting layer.",
    flow: [
      "Public data sources",
      "Python collection & cleaning",
      "BigQuery",
      "Airflow scheduling",
      "Reporting layer",
    ],
    keyDecision:
      "I kept operational port-event data separate from the aggregated lane-level metrics used for reporting. Each has a different level of detail and refresh cadence, so mixing them into a single table would have made both harder to use.",
    outcome: {
      kind: "Design goal",
      text: "The system was designed to support same-day reporting instead of manually combining data each week.",
    },
    learned:
      "Choosing the right level of detail for a table matters as much as the tool used to build it.",
    improve:
      "Add basic anomaly detection on lane throughput and a small read API so analysts can pull slices without opening a dashboard.",
    stack: ["Python", "SQL", "BigQuery", "Apache Airflow"],
  },
  {
    id: "accessmap",
    name: "AccessMap+",
    oneLine:
      "AccessMap+ organises accessibility information about places, routes, reported issues and responsible authorities in one structured system.",
    status: "Academic database project",
    why: "Accessibility information is often incomplete or spread across different sources. A structured system can make it easier to store, update and query information about places and accessibility features.",
    built:
      "I designed a relational database covering users, places, reviews, accessibility features, issue reports, authorities and maintenance responsibilities, along with the queries and stored logic that a future accessibility application could sit on top of.",
    howItWorksText:
      "Entities and relationships are modelled first, then indexed and queried against the workloads that matter most — looking up a place, listing accessibility features, filing an issue and routing it to the right authority.",
    flow: [
      "Entity modelling",
      "Normalized MySQL schema",
      "Indexes on hot queries",
      "EXPLAIN-guided tuning",
    ],
    keyDecision:
      "I normalised the schema so new obstacle types, user attributes and authority roles could be added without reshaping existing tables, and leaned on composite indexes for the queries that ran most often.",
    outcome: {
      kind: "Prototype result",
      text: "Indexes were added to improve commonly used queries, and their execution plans were compared before and after optimisation.",
    },
    learned:
      "Reading execution plans changed how I think about schema decisions — the shape of the data drives the shape of the query.",
    improve:
      "Formalise a migration workflow and add a small read API before the schema grows past this size.",
    stack: ["MySQL", "SQL", "Schema design"],
  },
  {
    id: "braincost",
    name: "BrainCost",
    oneLine:
      "BrainCost explores whether short, unstructured clinical intake notes can help estimate healthcare resource cost.",
    status: "Academic origin · Personal research extension",
    why: "Clinical notes may contain useful information about a patient's needs, but the text is unstructured and difficult to use directly. This project examines whether text-based models can identify patterns that help estimate resource cost.",
    built:
      "I compared a simpler baseline method against a more advanced language-model approach on the same task, using the same cleaning, feature representation and evaluation steps for both so the comparison would be fair.",
    howItWorksText:
      "Raw intake notes are cleaned and represented as features, a simple baseline is trained first to set a reference point, then a transformer model is trained on the same inputs and compared on held-out cases.",
    flow: [
      "Raw intake notes",
      "spaCy cleanup",
      "Feature representation",
      "scikit-learn baseline",
      "PyTorch transformer",
      "Evaluation & error analysis",
    ],
    keyDecision:
      "I built the linear baseline first, then only justified the transformer against it. This kept the comparison honest about whether the extra complexity was actually earning its keep.",
    outcome: {
      kind: "Still being evaluated",
      text: "Baseline and transformer results are being compared on held-out cases; calibration and patient-level splits are the next things to work through before drawing conclusions.",
    },
    learned:
      "Small text datasets are unforgiving — a bad split can flatter a model far more than the model itself.",
    improve:
      "Add calibration, uncertainty estimates and a small human-review loop before any wider evaluation.",
    stack: ["PyTorch", "scikit-learn", "spaCy"],
  },
];

export const pipelineStages: {
  key: string;
  title: string;
  body: string;
  tools: string[];
  project: string;
}[] = [
  {
    key: "understand",
    title: "Understand the problem",
    body: "Before choosing tools, I identify what question the project needs to answer and who would use the result.",
    tools: ["Notes", "Conversation"],
    project: "HormuzPulse",
  },
  {
    key: "inspect",
    title: "Find and inspect the data",
    body: "I check what information is available, how complete it is and what problems need to be handled before using it.",
    tools: ["Python", "SQL"],
    project: "AccessMap+",
  },
  {
    key: "clean",
    title: "Clean and organise it",
    body: "I correct inconsistent formats, handle missing values and structure the data so it can be queried or modelled.",
    tools: ["Python", "SQL"],
    project: "HormuzPulse",
  },
  {
    key: "build",
    title: "Build the system",
    body: "I connect the database, pipeline, analysis or model components needed for the project.",
    tools: ["BigQuery", "Airflow"],
    project: "HormuzPulse",
  },
  {
    key: "test",
    title: "Test the result",
    body: "I compare outputs, inspect errors and verify whether the system answers the original question.",
    tools: ["scikit-learn", "SQL checks"],
    project: "BrainCost",
  },
  {
    key: "explain",
    title: "Explain what it means",
    body: "I present the result in a way that technical and non-technical users can understand.",
    tools: ["Power BI", "Notebooks"],
    project: "HormuzPulse",
  },
];

export const toolkit: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL"] },
  {
    group: "Data & databases",
    items: ["PostgreSQL", "MySQL", "BigQuery", "Databricks", "Apache Spark"],
  },
  { group: "Data workflows", items: ["Apache Airflow", "dbt"] },
  {
    group: "Analytics & reporting",
    items: ["Power BI", "Data analysis", "Dashboard design", "KPI design"],
  },
  {
    group: "Machine learning & NLP",
    items: ["scikit-learn", "PyTorch", "spaCy", "Streamlit", "Dialogflow"],
  },
  { group: "Engineering tools", items: ["Git", "Docker"] },
];

export type TrackItem = {
  when: string;
  title: string;
  where?: string;
  range?: string;
  detail: string;
};

export const track: TrackItem[] = [
  {
    when: "2025 — Present",
    title: "MS in Computer Science",
    where: "Northeastern University, Khoury College",
    range: "September 2025 — May 2027",
    detail:
      "Focused on data systems, software development, analytics and applied computing.",
  },
  {
    when: "2024",
    title: "IoT Research Paper — ICSTSDG 2024",
    detail: "Co-authored and presented research at an academic conference.",
  },
  {
    when: "2024",
    title: "Event Manager — Cryptrix'24",
    detail:
      "Led more than 20 volunteers while organising a national technical symposium attended by more than 500 participants.",
  },
  {
    when: "2022 & 2024",
    title: "Smart India Hackathon Finalist",
    detail:
      "Reached the national finals in two editions and worked on technology-based problem statements with a team.",
  },
  {
    when: "2023",
    title: "Web Development Intern",
    where: "ANJUSOFT",
    detail: "Worked on internal and client-facing web development tasks.",
  },
  {
    when: "2021 — 2025",
    title: "BE in Computer Science and Engineering",
    where: "St. Joseph's College of Engineering",
    detail: "Joint Secretary, CSI Chennai Chapter.",
  },
];

export const aboutParagraphs: string[] = [
  "I am pursuing my MS in Computer Science at Northeastern University. My interests sit across data, technology and business. I enjoy understanding a problem, organising the information behind it and building something useful from it.",
  "Most of my work has involved databases, data analysis, software projects and applied machine learning. I am especially interested in roles where I can combine technical work with problem-solving, communication and understanding what users or businesses actually need.",
  "Outside academics, I like crime thrillers, K-dramas, horror movies, fiction, volunteering with animals and cooking when I need a break.",
];

// Poster URLs are intentionally left null when a verified official image is
// not available. The card falls back to a clean typographic placeholder.
// Drop a verified official poster/cover URL into `poster` to display the image.
export type AfterHoursItem = {
  category: string;
  title: string;
  subtitle: string;
  poster: string | null;
  alt: string;
  objectPosition: string;
};

export const afterHours: AfterHoursItem[] = [
  {
    category: "Currently reading",
    title: "One Arranged Murder",
    subtitle: "Novel by Chetan Bhagat",
    poster: oneArrangedMurder,
    alt: "One Arranged Murder book cover by Chetan Bhagat",
    objectPosition: "center",
  },
  {
    category: "Current K-drama",
    title: "Teach You a Lesson",
    subtitle: "",
    poster: teachYouALesson,
    alt: "Teach You a Lesson series poster",
    objectPosition: "center top",
  },
  {
    category: "Favourite crime thriller",
    title: "Aaryan",
    subtitle: "Tamil film",
    poster: aaryan,
    alt: "Aaryan Tamil film poster",
    objectPosition: "center top",
  },
  {
    category: "Horror recommendation",
    title: "I Know What You Did Last Summer",
    subtitle: "",
    poster: iKnowWhatYouDidLastSummer,
    alt: "I Know What You Did Last Summer horror poster",
    objectPosition: "center",
  },
  {
    category: "Brain reset",
    title: "Subway Surfers",
    subtitle: "",
    poster: subwaySurfers,
    alt: "Subway Surfers promotional artwork",
    objectPosition: "center top",
  },
];

export const afterHoursTagline =
  "Stories, suspense and the occasional endless Subway Surfers run.";

