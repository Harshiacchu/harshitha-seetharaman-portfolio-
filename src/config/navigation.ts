export type NavItem = { id: string; label: string };

/** Single source of truth for section ids — used by Nav, sections and the assistant. */
export const sections = {
  top: "top",
  work: "work",
  process: "process",
  toolkit: "toolkit",
  record: "record",
  about: "about",
  afterHours: "after-hours",
  contact: "contact",
} as const;

export const navItems: NavItem[] = [
  { id: sections.work, label: "Work" },
  { id: sections.process, label: "Process" },
  { id: sections.toolkit, label: "Toolkit" },
  { id: sections.record, label: "Log" },
  { id: sections.about, label: "About" },
  { id: sections.contact, label: "Contact" },
];
