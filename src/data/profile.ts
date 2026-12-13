export const profile = {
  /**
   * Optional avatar for the intro's "hi" moment (e.g. your Bitmoji, saved as
   * public/avatar.png → "/avatar.png"). Leave undefined to use the built-in mascot.
   */
  avatar: undefined as string | undefined,
  name: "Harshitha Seetharaman",
  tagline: "I build data systems, AI agents and the apps people actually use.",
  intro:
    "MS Computer Science student at Northeastern University. I work end to end — pipelines and warehouses, applied ML, governed AI agents, and the full-stack products that sit on top of them.",
  location: "Boston, MA",
  /** One line of proof under the hero tagline. */
  proof: "MLOps Engineer apprentice at Non Stop Health · 3rd place, Northeastern MLOps Expo",
  availability: "Open to Spring 2027 co-ops and internships",
  email: "seetharaman.ha@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/harshitha-seetharaman-97098a213/",
  github: "https://github.com/Harshiacchu",
  resumeUrl: "/Harshitha_Seetharaman_Resume.pdf",
};

export const aboutParagraphs: string[] = [
  "I am pursuing my MS in Computer Science at Northeastern University. I like taking a messy, real problem, organising the information behind it, and building something people can actually trust and use.",
  "My work sits where data meets software: pipelines and warehouses, applied machine learning, AI agents wrapped in deterministic checks, and full-stack apps with React and Node. I care about honest numbers — every figure traced, every limit stated.",
  "Outside work: crime thrillers, K-dramas, cooking, and volunteering with animals.",
];

/** The 30-second version for recruiters. */
export const recruiterBrief = {
  headline: "Data + AI engineer who ships the whole stack.",
  lookingFor: ["Data engineering", "AI / LLM engineering", "Full-stack", "Analytics"],
  highlightIds: ["nonstop-reports", "hormuzpulse", "back-of-house"],
  coreStack: [
    "Python",
    "SQL",
    "TypeScript",
    "React",
    "Node.js",
    "BigQuery",
    "Airflow",
    "dbt",
    "Cloud Run",
    "Docker",
  ],
  education: "MS Computer Science · Northeastern (Khoury) · expected Dec 2027",
};
