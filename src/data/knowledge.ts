import { profile, projects, toolkit, track, aboutParagraphs, afterHours } from "@/data/content";

export type KnowledgeItem = {
  id: string;
  title: string;
  category:
    | "profile"
    | "education"
    | "experience"
    | "projects"
    | "skills"
    | "leadership"
    | "research"
    | "career"
    | "work-authorisation"
    | "availability"
    | "contact"
    | "interests"
    | "approach";
  content: string;
  tags: string[];
  sourceSection: string;
  sourceLink: string;
  completeness?: "full" | "partial";
};

const projectItems: KnowledgeItem[] = projects.flatMap((p) => {
  const nda = p.nda ? ` NDA: ${p.nda} Do not speculate beyond what is written here.` : "";
  const base = `${p.name}: ${p.title} (${p.context}; ${p.team}; ${p.period}; status: ${p.status}). ${p.oneLine}${nda}`;
  const tags = [p.id, p.name.toLowerCase(), ...p.category, ...p.stack.map((s) => s.toLowerCase())];
  return [
    {
      id: `project-${p.id}-overview`,
      title: `${p.name} — overview and what she built`,
      category: "projects" as const,
      content: `${base} Problem: ${p.why} ${p.ownership ? `Ownership: ${p.ownership} ` : ""}What she built: ${p.built.join("; ")}. Headline: ${p.headline.value} ${p.headline.label}.${p.aiAssisted ? " Built with AI-assisted development." : ""}`,
      tags: [...tags, "project", "built", "status"],
      sourceSection: `Open ${p.name}`,
      sourceLink: "/#work",
    },
    {
      id: `project-${p.id}-architecture`,
      title: `${p.name} — how it works and key decision`,
      category: "projects" as const,
      content: `${p.name} flow: ${p.flow.join(" → ")}. ${p.exampleOutput ? `Example output: ${p.exampleOutput}. ` : ""}Key technical decision: ${p.keyDecision} Technologies: ${p.stack.join(", ")}.`,
      tags: [...tags, "architecture", "design", "pipeline", "system", "decision", "trade-off"],
      sourceSection: `Open ${p.name}`,
      sourceLink: "/#work",
    },
    {
      id: `project-${p.id}-result`,
      title: `${p.name} — result, learning and limitations`,
      category: "projects" as const,
      content: `${p.name} outcome (${p.outcome.kind}): ${p.outcome.text}${p.outcome.points ? ` ${p.outcome.points.join("; ")}.` : ""}${p.caveat ? ` Limitation: ${p.caveat}` : ""} What she learned: ${p.learned}${p.improve ? ` What she would improve next: ${p.improve}` : ""}`,
      tags: [
        p.id,
        p.name.toLowerCase(),
        "result",
        "outcome",
        "metric",
        "evaluation",
        "limitation",
        "learned",
        "improve",
      ],
      sourceSection: `Open ${p.name}`,
      sourceLink: "/#work",
    },
  ];
});

export const knowledgeBase: KnowledgeItem[] = [
  {
    id: "profile",
    title: "Who Harshitha is",
    category: "profile",
    content: `${profile.name}. ${profile.tagline} ${profile.intro} Based in ${profile.location}. ${aboutParagraphs.join(" ")}`,
    tags: ["about", "who", "introduction", "summary", "background", "person", "profile"],
    sourceSection: "View About",
    sourceLink: "/#about",
  },
  {
    id: "education",
    title: "Education",
    category: "education",
    content:
      "Harshitha is pursuing a Master of Science in Computer Science at Northeastern University (Khoury College), September 2025 to May 2027 (expected graduation May 2027), focused on data systems, software development, analytics and applied computing. She completed a Bachelor of Engineering in Computer Science at St. Joseph's College of Engineering between 2021 and 2025.",
    tags: [
      "education",
      "degree",
      "masters",
      "ms",
      "bachelors",
      "northeastern",
      "khoury",
      "university",
      "college",
      "study",
      "school",
      "graduation",
    ],
    sourceSection: "View Background",
    sourceLink: "/#record",
  },
  {
    id: "experience",
    title: "Work experience",
    category: "experience",
    content:
      "The portfolio lists one industry role: Web Development Intern at ANJUSOFT (2023), working on internal and client-facing web development tasks. Her other listed work is academic and independently extended project work rather than employment.",
    tags: [
      "experience",
      "internship",
      "job",
      "work",
      "employment",
      "industry",
      "company",
      "intern",
      "anjusoft",
    ],
    sourceSection: "View Background",
    sourceLink: "/#record",
    completeness: "partial",
  },
  {
    id: "leadership",
    title: "Leadership, teamwork and communication",
    category: "leadership",
    content:
      "Documented leadership and teamwork: Event Manager for Cryptrix'24, where she led more than 20 volunteers organising a national technical symposium attended by more than 500 participants; Joint Secretary of the CSI Chennai Chapter during her undergraduate degree; and Smart India Hackathon national finalist in 2022 and 2024, working on problem statements with a team. Her About section notes she is interested in roles combining technical work with problem-solving, communication and understanding what users or businesses need.",
    tags: [
      "leadership",
      "team",
      "teamwork",
      "people",
      "soft skills",
      "communication",
      "event",
      "volunteer",
      "lead",
      "manage",
      "collaboration",
      "hackathon",
      "strength",
      "client-facing",
      "presenting",
    ],
    sourceSection: "View Background",
    sourceLink: "/#record",
  },
  {
    id: "research",
    title: "Research",
    category: "research",
    content:
      "She presented IoT research at ICSTSDG 2024: a gravity-fed pet hydration system with a sensor-triggered lid that alerts the owner when water runs low (presented, not published). BrainCost is a personal research project predicting text cognitive load from linguistic theory (Dependency Locality Theory) with interpretable spaCy features and Sentence-BERT embeddings.",
    tags: ["research", "paper", "publication", "conference", "iot", "icstsdg", "academic"],
    sourceSection: "View Background",
    sourceLink: "/#record",
  },
  {
    id: "skills",
    title: "Technical skills and tools",
    category: "skills",
    content: `Tools and technologies she has actually used, grouped: ${toolkit
      .map((g) => `${g.group}: ${g.items.join(", ")}`)
      .join(
        ". ",
      )}. Cloud and warehouse-style tools in that list include BigQuery and Databricks. Machine learning and NLP tools include scikit-learn, PyTorch and spaCy. Orchestration and transformation include Apache Airflow and dbt. Reporting includes Power BI.`,
    tags: [
      "skills",
      "tools",
      "technologies",
      "stack",
      "python",
      "sql",
      "cloud",
      "bigquery",
      "databricks",
      "spark",
      "airflow",
      "dbt",
      "power bi",
      "docker",
      "git",
      "machine learning",
      "ml",
      "nlp",
      "pytorch",
      "scikit-learn",
      "spacy",
      "database",
      "postgresql",
      "mysql",
      "streamlit",
      "dialogflow",
    ],
    sourceSection: "View Toolkit",
    sourceLink: "/#toolkit",
  },
  {
    id: "approach",
    title: "How she approaches problems",
    category: "approach",
    content:
      "Her stated way of working, in order: understand the problem and who will use the result before choosing tools; find and inspect the available data; clean and organise it; build the system; test the result by comparing outputs and inspecting errors; then explain what it means to technical and non-technical audiences. In BrainCost she found a data-leakage bug in her own ablation study and re-ran everything with a proper train/test split before reporting results. In Nonstop Reports (built with NonStop Health under an NDA), agents only pick and fill while deterministic code computes and validates every number.",
    tags: [
      "approach",
      "process",
      "method",
      "how she works",
      "unclear",
      "ambiguous",
      "problem solving",
      "thinking",
      "workflow",
      "different",
      "strength",
    ],
    sourceSection: "View How I Build",
    sourceLink: "/#how-i-build",
  },
  {
    id: "career",
    title: "Career interests and role fit",
    category: "career",
    content:
      "She is exploring Spring 2027 internships and relevant early-career opportunities across data, analytics, solutions, product and other technology-facing roles. She is most interested in work where she can combine technical problem-solving with business understanding, communication and building useful systems. Her project work spans data engineering, databases and applied machine learning; the portfolio does not state a preference for one of these over the others.",
    tags: [
      "career",
      "roles",
      "interests",
      "fit",
      "looking for",
      "product",
      "solutions",
      "analytics",
      "data engineering",
      "consulting",
      "client-facing",
      "opportunities",
      "internship",
    ],
    sourceSection: "View Contact",
    sourceLink: "/#contact",
  },
  {
    id: "work-authorisation",
    title: "Work authorisation",
    category: "work-authorisation",
    content:
      "Harshitha is currently an F-1 student. For eligible internships, she may work through university-authorised CPT. For eligible post-graduation roles, she expects to use OPT and may qualify for the STEM OPT extension. These authorised periods generally allow eligible employment without an employer filing an H-1B petition for her to begin work, although longer-term sponsorship may be required later. Work authorisation is subject to university and government approval. The portfolio does not include legal advice, guarantees, or specific authorisation dates.",
    tags: [
      "visa",
      "work authorisation",
      "authorization",
      "sponsorship",
      "h1b",
      "opt",
      "cpt",
      "stem",
      "f-1",
      "f1",
      "immigration",
      "eligible",
      "united states",
      "usa",
      "legally",
    ],
    sourceSection: "View Contact",
    sourceLink: "/#contact",
  },
  {
    id: "availability",
    title: "Availability and location",
    category: "availability",
    content: `${profile.availability}. She is based in ${profile.location} and is exploring Spring 2027 internships and relevant early-career opportunities. The portfolio does not state relocation preferences, salary expectations or exact start dates.`,
    tags: [
      "availability",
      "location",
      "boston",
      "start",
      "when",
      "spring 2027",
      "relocation",
      "remote",
    ],
    sourceSection: "View Contact",
    sourceLink: "/#contact",
    completeness: "partial",
  },
  {
    id: "contact",
    title: "Contact, résumé and LinkedIn",
    category: "contact",
    content: `Email: ${profile.email} (fastest way to reach her). LinkedIn: ${profile.linkedin}. Résumé (downloadable / viewable): ${profile.resumeUrl}.`,
    tags: [
      "contact",
      "email",
      "reach",
      "resume",
      "résumé",
      "cv",
      "download",
      "linkedin",
      "profile link",
      "get in touch",
    ],
    sourceSection: "Email Harshitha",
    sourceLink: `mailto:${profile.email}`,
  },
  {
    id: "interests",
    title: "Personal interests",
    category: "interests",
    content: `Outside academics she likes crime thrillers, K-dramas, horror movies, fiction, volunteering with animals and cooking. Her After Hours picks: ${afterHours
      .map((a) => `${a.category} — ${a.title}`)
      .join("; ")}.`,
    tags: ["interests", "hobbies", "personal", "outside work", "fun", "after hours", "reading"],
    sourceSection: "View After Hours",
    sourceLink: "/#after-hours",
  },
  {
    id: "timeline",
    title: "Full background timeline",
    category: "education",
    content: track
      .map((t) => `${t.when}: ${t.title}${t.where ? ` (${t.where})` : ""} — ${t.detail}`)
      .join(" "),
    tags: ["timeline", "history", "chronology", "background", "when", "dates"],
    sourceSection: "View Background",
    sourceLink: "/#record",
  },
  ...projectItems,
];

export const starterPrompts = [
  "What roles is Harshitha exploring?",
  "Which project best shows SQL skills?",
  "Has she built AI agents?",
  "What did she build in HormuzPulse?",
  "What is her work-authorisation status?",
  "What are her strongest technical skills?",
  "Does she have leadership experience?",
];
