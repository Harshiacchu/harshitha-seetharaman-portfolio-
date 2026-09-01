import { knowledgeBase, type KnowledgeItem } from "@/data/knowledge";

/**
 * Lightweight local retrieval: token overlap + alias expansion + tag/title
 * boosting. No embeddings, no network — runs before the model call so the
 * model only ever sees relevant portfolio content.
 */

const STOP = new Set([
  "a","an","the","is","are","was","were","do","does","did","she","her","hers","he","his","they",
  "i","you","we","it","its","of","to","in","on","for","with","and","or","but","about","what",
  "which","who","whom","how","when","where","why","can","could","would","should","has","have",
  "had","any","some","me","my","that","this","there","their","harshitha","harshithas","please",
  "tell","show","give","best","most","more","than","at","as","be","been","from","if","so","up",
]);

// Alias expansion gives keyword scoring a semantic-ish reach.
const ALIASES: Record<string, string[]> = {
  db: ["database", "sql", "mysql", "postgresql", "schema", "accessmap"],
  database: ["sql", "mysql", "postgresql", "schema", "index", "query", "accessmap"],
  optimisation: ["index", "indexing", "query", "explain", "tuning", "performance"],
  optimization: ["index", "indexing", "query", "explain", "tuning", "performance"],
  sql: ["mysql", "postgresql", "query", "database", "accessmap", "bigquery"],
  cloud: ["bigquery", "databricks", "warehouse", "docker", "airflow"],
  warehouse: ["bigquery", "databricks"],
  pipeline: ["airflow", "etl", "ingestion", "hormuzpulse", "orchestration", "dbt"],
  etl: ["pipeline", "airflow", "ingestion", "hormuzpulse"],
  shipping: ["vessel", "port", "trade", "lane", "hormuzpulse", "maritime", "congestion"],
  vessel: ["shipping", "port", "hormuzpulse"],
  maritime: ["shipping", "port", "hormuzpulse"],
  nlp: ["spacy", "text", "transformer", "pytorch", "braincost", "language"],
  ml: ["machine learning", "scikit-learn", "pytorch", "model", "braincost", "transformer"],
  ai: ["machine learning", "model", "pytorch", "braincost"],
  "machine learning": ["scikit-learn", "pytorch", "model", "braincost"],
  healthcare: ["clinical", "braincost", "patient", "cost"],
  clinical: ["braincost", "notes", "healthcare"],
  accessibility: ["accessmap", "places", "issue", "authority"],
  dashboard: ["power bi", "reporting", "analytics", "kpi"],
  analytics: ["power bi", "reporting", "dashboard", "kpi", "data analysis"],
  visa: ["work authorisation", "opt", "cpt", "f-1", "sponsorship", "h1b", "stem"],
  sponsor: ["sponsorship", "work authorisation", "h1b", "opt", "cpt"],
  sponsorship: ["work authorisation", "opt", "cpt", "h1b", "f-1"],
  authorised: ["work authorisation", "opt", "cpt"],
  authorized: ["work authorisation", "opt", "cpt"],
  eligible: ["work authorisation", "opt", "cpt"],
  usa: ["united states", "work authorisation", "boston"],
  us: ["united states", "work authorisation"],
  hire: ["career", "roles", "availability", "work authorisation"],
  role: ["career", "roles", "interests", "fit"],
  roles: ["career", "interests", "fit"],
  fit: ["career", "roles", "interests", "skills", "leadership"],
  product: ["career", "roles", "business", "interests"],
  solutions: ["career", "client-facing", "communication", "roles"],
  consulting: ["client-facing", "communication", "career"],
  "client-facing": ["communication", "leadership", "career", "presenting"],
  people: ["leadership", "team", "communication", "soft skills"],
  strengths: ["skills", "leadership", "approach", "communication"],
  strength: ["skills", "leadership", "approach", "communication"],
  different: ["approach", "leadership", "skills"],
  leadership: ["team", "event", "volunteer", "hackathon", "secretary"],
  teams: ["team", "teamwork", "collaboration", "hackathon"],
  cv: ["resume", "résumé", "download", "contact"],
  resume: ["résumé", "download", "contact"],
  "résumé": ["resume", "download", "contact"],
  contact: ["email", "linkedin", "reach"],
  reach: ["contact", "email"],
  linkedin: ["contact", "profile link"],
  study: ["education", "degree", "university", "northeastern"],
  school: ["education", "university", "degree"],
  degree: ["education", "masters", "northeastern", "bachelors"],
  graduate: ["education", "masters", "northeastern"],
  paper: ["research", "publication", "conference", "iot"],
  publication: ["research", "paper", "conference"],
  intern: ["internship", "experience", "availability"],
  internship: ["experience", "availability", "career"],
  job: ["experience", "career", "employment"],
  experience: ["employment", "internship", "projects"],
  continued: ["independently extended", "personal research extension", "status"],
  continue: ["independently extended", "personal research extension", "status"],
  extended: ["independently extended", "status"],
  contributed: ["built", "owned", "personally", "responsibility"],
  contribution: ["built", "owned", "personally"],
  personally: ["built", "owned", "responsibility"],
  first: ["projects", "overview"],
  read: ["projects", "overview"],
  learning: ["learned", "improve", "approach"],
  weakness: ["improve", "limitation", "learned"],
  limitation: ["improve", "result", "outcome"],
  results: ["result", "outcome", "evaluation"],
  hobbies: ["interests", "personal", "after hours"],
  location: ["boston", "availability"],
  start: ["availability", "fall 2026"],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[-.]+|[-.]+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

function expand(tokens: string[], raw: string): string[] {
  const out = new Set(tokens);
  const lower = raw.toLowerCase();
  for (const t of tokens) {
    for (const a of ALIASES[t] ?? []) out.add(a);
  }
  for (const key of Object.keys(ALIASES)) {
    if (key.includes(" ") && lower.includes(key)) {
      out.add(key);
      for (const a of ALIASES[key]) out.add(a);
    }
  }
  return [...out];
}

export type Retrieved = { item: KnowledgeItem; score: number };

// Retrieval priority across structured categories.
const CATEGORY_WEIGHT: Record<KnowledgeItem["category"], number> = {
  projects: 1.15,
  skills: 1.12,
  education: 1.1,
  experience: 1.08,
  leadership: 1.05,
  career: 1.04,
  "work-authorisation": 1.04,
  contact: 1.02,
  interests: 1,
  approach: 1,
  research: 1,
  profile: 1,
  availability: 1.02,
};


export function retrieve(
  query: string,
  history: string[] = [],
  limit = 4,
): Retrieved[] {
  // Follow-ups such as "what did she use it for?" carry little signal on their
  // own, so recent turns are blended in at a lower weight.
  const primary = expand(tokenize(query), query);
  const contextual = expand(tokenize(history.join(" ")), history.join(" "));

  const scored = knowledgeBase.map((item) => {
    const haystack = `${item.title} ${item.tags.join(" ")} ${item.content}`.toLowerCase();
    const tagText = `${item.title} ${item.tags.join(" ")} ${item.category}`.toLowerCase();

    let score = 0;
    for (const term of primary) {
      if (tagText.includes(term)) score += 3;
      else if (haystack.includes(term)) score += 1.4;
    }
    for (const term of contextual) {
      if (tagText.includes(term)) score += 0.9;
      else if (haystack.includes(term)) score += 0.35;
    }
    // Category priority nudge so the strongest structured category wins ties.
    score *= CATEGORY_WEIGHT[item.category] ?? 1;
    return { item, score };
  });

  const ranked = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  const top = ranked.slice(0, limit);

  // Only attach contact details when the visitor is actually heading there.
  const wantsContact = /contact|email|reach|hire|resume|résumé|cv|linkedin|touch/i.test(
    query,
  );
  if (wantsContact && !top.some((t) => t.item.id === "contact")) {
    const contact = knowledgeBase.find((k) => k.id === "contact");
    if (contact) top.push({ item: contact, score: 0 });
  }
  return top;
}


export function formatContext(results: Retrieved[]): string {
  return results
    .map(
      (r) =>
        `### ${r.item.title} [category: ${r.item.category}]\n${r.item.content}\nLink: ${r.item.sourceSection} -> ${r.item.sourceLink}`,
    )
    .join("\n\n");
}

export function synthesizeReply(question: string, history: string[] = []): string {
  const q = question.trim().toLowerCase();

  // 1. Check for greetings or identity questions
  if (/^(hi|hello|hey|greetings|howdy|hola|good\s*(morning|afternoon|evening))\b/i.test(q)) {
    return `Hello! I am Harshitha's portfolio assistant. I can answer questions about her experience, projects, skills, background, and career availability. What would you like to know?\n\n::nofollowup`;
  }
  if (/who are you|what are you|what do you do/i.test(q)) {
    return `I am the portfolio assistant for Harshitha Seetharaman. I help answer questions about her data systems, database engineering, machine learning work, background, technical skills, and career availability.\n\n::nofollowup`;
  }

  // 2. Out of scope queries (trivia, general coding homework, weather, etc.)
  const outOfScopePatterns = [
    /\b(capital of|weather in|who is the president|recipe for|write (a |an )?(python |javascript |c\+\+ )?code for (fibonacci|binary search|sorting)|solve this equation)\b/i,
  ];
  if (outOfScopePatterns.some((pat) => pat.test(q))) {
    return `I can help with questions about Harshitha's experience, projects, skills, availability and background.\n\n::nofollowup`;
  }

  // 3. Common questions & starter prompts

  // - Roles / career fit / availability
  if (/\b(role|roles|exploring|looking for|career|job|internship|hire|opportunities)\b/i.test(q)) {
    return `Harshitha is currently exploring Fall 2026 internships and early-career opportunities across data, analytics, solutions, product and other technology-facing roles. She is most interested in work where she can combine technical problem-solving with business understanding, communication and building useful systems.\n\n::action Contact & Opportunities | Explore open roles or get in touch directly. | Email Harshitha | mailto:seetharaman.ha@northeastern.edu`;
  }

  // - SQL skills / database projects
  if (/\b(sql|database|databases|db|mysql|postgresql|query|indexing|indexes|schema)\b/i.test(q)) {
    return `AccessMap+ (Academic database project) best showcases her SQL and database design expertise. She designed a normalized relational schema with indexes on high-frequency queries and used EXPLAIN-guided query optimization to evaluate and refine execution plans.\n\n::action AccessMap+ | Explore schema design and query optimization details. | Open project | /#work`;
  }

  // - HormuzPulse
  if (/\b(hormuzpulse|shipping|vessel|vessels|port|ports|trade|congestion)\b/i.test(q)) {
    return `In HormuzPulse (Academic origin · Independently extended), Harshitha built an end-to-end data pipeline that collects vessel, port, and trade-lane information from public feeds, cleans the data, stores it in BigQuery, and schedules updates with Apache Airflow to support same-day reporting on congestion metrics.\n\n::action HormuzPulse | See pipeline architecture and key technical decisions. | Open project | /#work`;
  }

  // - BrainCost
  if (/\b(braincost|clinical|intake notes|healthcare|nlp|transformer|pytorch|spacy)\b/i.test(q)) {
    return `BrainCost (Academic origin · Personal research extension) investigates whether unstructured clinical intake notes can help estimate healthcare resource cost. She built a scikit-learn baseline first, then evaluated a PyTorch transformer model on the same spaCy-cleaned features on held-out cases.\n\n::action BrainCost | View model comparison and evaluation methodology. | Open project | /#work`;
  }

  // - Work authorization / visa / sponsorship
  if (/\b(visa|authorisation|authorization|cpt|opt|f-1|f1|stem|sponsorship|sponsor|eligible|legally)\b/i.test(q)) {
    return `Harshitha is an F-1 student at Northeastern University. For eligible internships, she may work through university-authorized CPT. For eligible post-graduation roles, she expects to use OPT and may qualify for the STEM OPT extension. Work authorisation is subject to university and government approval.\n\n::action Contact Harshitha | Inquire about work authorisation and availability. | View contact info | /#contact`;
  }

  // - Technical skills / toolkit
  if (/\b(skills|skill|technologies|tools|stack|languages|python|bigquery|databricks|airflow|dbt|power bi)\b/i.test(q)) {
    return `Harshitha's core toolkit spans Languages (Python, SQL), Data & Databases (PostgreSQL, MySQL, BigQuery, Databricks, Apache Spark), Workflows (Apache Airflow, dbt), Analytics & Reporting (Power BI, KPI design), Machine Learning & NLP (scikit-learn, PyTorch, spaCy, Streamlit), and Engineering Tools (Git, Docker).\n\n::action Toolkit | View all tools and technologies. | Open toolkit | /#toolkit`;
  }

  // - Leadership / teamwork
  if (/\b(leadership|lead|leader|team|teamwork|cryptrix|symposium|volunteer|csi|hackathon)\b/i.test(q)) {
    return `Harshitha served as Event Manager for Cryptrix'24, leading 20+ volunteers for a national technical symposium with 500+ attendees. She was also Joint Secretary of the CSI Chennai Chapter and a two-time national finalist in the Smart India Hackathon (2022 & 2024).\n\n::action Background | View her full timeline and achievements. | Open background | /#background`;
  }

  // - Education / background
  if (/\b(education|study|degree|masters|ms|northeastern|khoury|bachelors|graduate|graduation|college|university)\b/i.test(q)) {
    return `Harshitha is pursuing an MS in Computer Science at Northeastern University's Khoury College (September 2025 – May 2027, expected graduation May 2027), focused on data systems, software development, analytics, and applied computing. She completed her BE in Computer Science and Engineering at St. Joseph's College of Engineering (2021 – 2025).\n\n::action Education & Background | See academic history and timeline. | Open background | /#background`;
  }

  // - Contact / Resume / LinkedIn / Email
  if (/\b(contact|email|reach|resume|résumé|cv|linkedin|download)\b/i.test(q)) {
    return `You can reach Harshitha by email at seetharaman.ha@northeastern.edu. You can also view her LinkedIn profile or access her complete résumé directly.\n\n::action Harshitha's Résumé | View education, skills, and full background. | Open résumé | https://drive.google.com/file/d/1eSORUCF8P0HqMtXqZWrMw4oiE5q5rlbV/view?usp=sharing`;
  }

  // - Hobbies / After hours / Reading / K-drama
  if (/\b(hobby|hobbies|after hours|reading|books|book|chetan bhagat|k-drama|kdrama|movie|subway surfers|cooking)\b/i.test(q)) {
    return `Outside academics, Harshitha enjoys crime thrillers, K-dramas, horror movies, fiction, volunteering with animals, and cooking. Her current After Hours picks include "One Arranged Murder" by Chetan Bhagat, the K-drama "Teach You a Lesson", and the film "Aaryan".\n\n::action After Hours | View books, films, and the Data Dash game. | Open after hours | /#after-hours`;
  }

  // 4. Fallback on ranked retrieval:
  const retrieved = retrieve(question, history, 2);
  if (retrieved.length > 0 && retrieved[0].score > 0) {
    const top = retrieved[0].item;
    const second = retrieved[1];
    let answer = top.content;
    if (second && second.score > 0 && second.item.id !== top.id) {
      answer += ` ${second.item.content}`;
    }

    const sentences = answer.match(/[^.!?]+[.!?]+/g) || [answer];
    const cleanAnswer = sentences.slice(0, 3).join(" ").trim();

    const actionLine = top.sourceLink
      ? `\n\n::action ${top.title} | Read more details in the portfolio. | ${top.sourceSection} | ${top.sourceLink}`
      : "";
    return `${cleanAnswer}${actionLine}`;
  }

  // 5. Ultimate fallback
  return `That information is not specifically detailed in Harshitha's portfolio. You can email her directly at seetharaman.ha@northeastern.edu to discuss further.\n\n::action Contact Harshitha | Send an inquiry via email. | Email Harshitha | mailto:seetharaman.ha@northeastern.edu`;
}

