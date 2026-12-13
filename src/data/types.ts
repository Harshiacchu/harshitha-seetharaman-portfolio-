export type ProjectCategory = "ai" | "data" | "ml" | "web";

export type OutcomeKind =
  | "Measured"
  | "Deployed"
  | "Proof of concept"
  | "Design goal"
  | "Hackathon result"
  | "Still being evaluated";

export type ProjectLink = {
  label: string;
  url: string;
  kind: "github" | "live" | "video" | "docs";
};

export type Project = {
  id: string;
  name: string;
  /** Full descriptive title, e.g. "Shipping Disruption Intelligence Platform". */
  title: string;
  emoji: string;
  category: ProjectCategory[];
  /** e.g. "Course project · DAMG 7370" */
  context: string;
  team: string;
  /** One line on what I did, shown on the card. */
  role: string;
  /** A placing or prize, shown as a badge on the card. */
  award?: string;
  year: number;
  period: string;
  /** Short badge, e.g. "Live demo", "Proof of concept". */
  status: string;
  oneLine: string;
  /** The single number a recruiter should remember. */
  headline: { value: string; label: string };
  /** Rubber stamp on the card, e.g. "Checked". Use sparingly. */
  stamp?: string;
  /** Handwritten margin note beside the headline number. Jokes live here, not in the copy. */
  note?: string;
  why: string;
  built: string[];
  /** Clarifies ownership on team projects. */
  ownership?: string;
  howItWorksText?: string;
  flow: string[];
  exampleOutput?: string;
  keyDecision: string;
  outcome: { kind: OutcomeKind; text: string; points?: string[] };
  learned: string;
  improve?: string;
  stack: string[];
  links?: ProjectLink[];
  /** Real screenshot of the app's front page (public/covers). Used by the intro reel. */
  cover?: string;
  /** Set when an NDA limits what can be shown. Rendered on the card, the case file and in the assistant's context. */
  nda?: string;
  /** Honest limits — shown on the case file, never hidden. */
  caveat?: string;
  aiAssisted?: boolean;
};

export type TrackItem = {
  when: string;
  title: string;
  where?: string;
  range?: string;
  detail: string;
  /** Optional bullet points, shown under the detail. */
  points?: string[];
  kind: "education" | "work" | "research" | "leadership" | "award" | "now";
};

export type ToolGroup = { group: string; items: string[] };

export type PipelineStage = {
  key: string;
  title: string;
  body: string;
  tools: string[];
  project: string;
};
