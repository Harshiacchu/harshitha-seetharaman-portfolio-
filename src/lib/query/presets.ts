export const DEFAULT_QUERY = "SELECT * FROM work ORDER BY year DESC";

export const queryPresets: { label: string; emoji: string; sql: string }[] = [
  { label: "Everything", emoji: "✨", sql: DEFAULT_QUERY },
  { label: "AI agents", emoji: "🤖", sql: "SELECT * FROM work WHERE category = 'ai'" },
  { label: "Data eng", emoji: "🛢️", sql: "SELECT * FROM work WHERE category = 'data'" },
  { label: "ML / NLP", emoji: "🧪", sql: "SELECT * FROM work WHERE category = 'ml'" },
  { label: "Full-stack", emoji: "🧩", sql: "SELECT * FROM work WHERE category = 'web'" },
  { label: "Shipped live", emoji: "🟢", sql: "SELECT * FROM work WHERE status = 'Live demo'" },
];

/** SQL for "projects that use this tool". */
export const stackQuery = (tool: string) =>
  `SELECT * FROM work WHERE stack HAS '${tool.replace(/'/g, "")}'`;
