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
  availability: "Boston, MA · Open to Spring 2027 opportunities",
  email: "seetharaman.ha@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/harshitha-seetharaman-97098a213/",
  github: "https://github.com/Harshiacchu",
  resumeUrl: "https://drive.google.com/file/d/1eSORUCF8P0HqMtXqZWrMw4oiE5q5rlbV/view?usp=sharing",
};

export const aboutParagraphs: string[] = [
  "I am pursuing my MS in Computer Science at Northeastern University. I like taking a messy, real problem, organising the information behind it, and building something people can actually trust and use.",
  "My work sits where data meets software: pipelines and warehouses, applied machine learning, AI agents wrapped in deterministic checks, and full-stack apps with React and Node. I care about honest numbers — every figure traced, every limit stated.",
  "Outside academics, I like crime thrillers, K-dramas, horror movies, fiction, volunteering with animals and cooking when I need a break.",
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
    "PyTorch",
    "Claude API",
  ],
  education: "MS Computer Science · Northeastern (Khoury) · May 2027",
};
