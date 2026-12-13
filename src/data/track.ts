import type { TrackItem } from "./types";

/** Roles first, then awards and research, then education. Matches the résumé. */
export const track: TrackItem[] = [
  {
    when: "Sep — Dec 2026",
    title: "MLOps Engineer (Apprenticeship)",
    where: "Non Stop Health · Boston, MA",
    detail:
      "An AI reporting platform that turns plain-English business questions into verified reports over sensitive data. It placed 3rd at Northeastern's MLOps Expo.",
    points: [
      "Built a text-to-query engine that turns plain-English questions into validated queries returning only aggregates, with every metric checked before a query runs.",
      "Owned the model safety suite and a result checker against a ground-truth answer key, enforced as CI release gates; cut validation runtime 39% (31 s → 19 s) with parallel Airflow tasks.",
      "Built the full-stack app (React 19/TypeScript, Node/Express gateway, Playwright tests) with invite-only sign-in and role-based access on every API call; cut auth latency from ~400 ms to ~1 ms.",
    ],
    kind: "work",
  },
  {
    when: "May — Jun 2023",
    title: "Web Development Intern",
    where: "ANJUSOFT (India) Pvt. Ltd. · Chennai",
    detail:
      "Upgraded the Laravel framework on the company server and built a Dockerized, GitHub-based deployment workflow, documented as runbooks the team reused.",
    kind: "work",
  },
  {
    when: "Sep — Dec 2024",
    title: "Campus Ambassador",
    where: "E-Cell, IIT Bombay · Remote",
    detail:
      "Founded my college's E-Cell chapter and ran its workshops and competitions. Ranked 33rd of 1,000+ campus ambassadors nationwide.",
    kind: "leadership",
  },
  {
    when: "2024",
    title: "Event Manager — Cryptrix'24",
    detail:
      "Led 20+ volunteers for a national technical symposium with 500+ attendees; built its registration site (1,000+ registrations).",
    kind: "leadership",
  },
  {
    when: "2026",
    title: "3rd Place — Northeastern MLOps Expo",
    detail: "With Nonstop Reports, the AI reporting platform built for Non Stop Health.",
    kind: "award",
  },
  {
    when: "2022 & 2024",
    title: "Smart India Hackathon — National Finalist ×2",
    detail:
      "2022: 3D monument reconstruction (Blender + Unity). 2024: a patent-management portal for the Gujarat government.",
    kind: "award",
  },
  {
    when: "2023",
    title: "2nd Runner-Up — CSI National Product Development Hackathon",
    detail: "AgriCart, a farmer-to-seller platform.",
    kind: "award",
  },
  {
    when: "2024",
    title: "Peer-reviewed paper — ICSTSDG 2024",
    detail:
      "Co-author and presenter. An IoT pet hydration system: a gravity-fed dispenser with a sensor-triggered lid that alerts the owner when water runs low.",
    kind: "research",
  },
  {
    when: "2025 — 2027",
    title: "MS in Computer Science",
    where: "Northeastern University, Khoury College",
    range: "September 2025 — December 2027 (expected)",
    detail:
      "Coursework: Machine Learning Operations, Web Development, Foundations of AI, Database Management Systems, Data Architecture for BI, Algorithms.",
    kind: "education",
  },
  {
    when: "2021 — 2025",
    title: "BE in Computer Science and Engineering",
    where: "St. Joseph's College of Engineering, Chennai",
    detail: "First Class with Distinction. Joint Secretary, CSI Chennai Chapter.",
    kind: "education",
  },
];
