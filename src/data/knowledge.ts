import { profile, projects, toolkit, track, aboutParagraphs } from "@/data/content";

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
      "Harshitha is pursuing a Master of Science in Computer Science at Northeastern University (Khoury College), September 2025 to December 2027 (expected graduation December 2027), focused on data systems, software development, analytics and applied computing. She completed a Bachelor of Engineering in Computer Science at St. Joseph's College of Engineering between 2021 and 2025.",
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
      "Industry roles: (1) MLOps Engineer (Apprenticeship) at Non Stop Health (Sep–Dec 2026, Boston) — the platform placed 3rd at Northeastern's MLOps Expo — on an AI reporting platform that turns plain-English business questions into verified reports over sensitive data. She built the text-to-query engine (aggregates only, never individual records), owned the model safety suite enforced as a CI release gate, built an automated result checker and cut validation runtime 39% (31 s to 19 s) by parallelizing Airflow tasks, built the React 19/TypeScript + Node/Express full-stack app with Playwright tests, secured it with invite-only sign-in, one-time email codes and role-based access (auth latency ~400 ms to ~1 ms), and built the release pipeline (CI with secret scanning, Docker, Cloud Run deploy scripts with rollback, retrain trigger, private GPU-hosted LLM). (2) Web Development Intern at ANJUSOFT, Chennai (May–Jun 2023): upgraded production Laravel, built a Dockerized GitHub-based deployment workflow, wrote runbooks the team reused, and built Laravel/PHP/MySQL modules. Leadership: Campus Ambassador for E-Cell, IIT Bombay (Sep–Dec 2024): founded her college chapter, ran workshops and competitions, was treasurer for the summit competition, and ranked 33rd of 1,000+ ambassadors nationwide.",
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
      "nonstop",
      "mlops",
      "apprenticeship",
      "e-cell",
      "ambassador",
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
      "Documented leadership and teamwork: Event Manager for Cryptrix'24, where she led more than 20 volunteers organising a national technical symposium attended by more than 500 participants; Joint Secretary of the CSI Chennai Chapter during her undergraduate degree; Smart India Hackathon national finalist in 2022 and 2024; 2nd Runner-Up at the 2023 CSI National Product Development Hackathon; 3rd Place at Northeastern's MLOps Expo (2026); and Campus Ambassador for E-Cell, IIT Bombay, where she founded her college's chapter and ranked 33rd of 1,000+ ambassadors. Her About section notes she is interested in roles combining technical work with problem-solving, communication and understanding what users or businesses need.",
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
      "She co-authored and presented a peer-reviewed paper at ICSTSDG 2024: an IoT gravity-fed pet hydration system with a sensor-triggered lid that alerts the owner when water runs low. BrainCost is a project predicting text cognitive load from linguistic theory (Dependency Locality Theory) with interpretable spaCy features and Sentence-BERT embeddings.",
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
      )}. Cloud tools include BigQuery, Google Cloud Run and Vertex AI. Machine learning and NLP tools include scikit-learn, XGBoost and spaCy. Orchestration and transformation include Apache Airflow and dbt. Reporting includes Power BI.`,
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
      "Her stated way of working: start with who reads the answer before choosing tools (Back of House shows a trend, not violation codes); keep raw, cleaned and reporting data apart (HormuzPulse's layered pipeline); and try to break the result before shipping (the safety suite that gates every Nonstop Reports release). In BrainCost she found a data-leakage bug in her own ablation study and re-ran everything with a proper train/test split before reporting results. In Nonstop Reports (built with Non Stop Health under an NDA), the model only picks and fills while deterministic code computes and validates every number.",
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
    content:
      "Outside work she likes crime thrillers, K-dramas, cooking, and volunteering with animals.",
    tags: ["interests", "hobbies", "personal", "outside work", "fun"],
    sourceSection: "View About",
    sourceLink: "/#about",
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
