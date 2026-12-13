import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/content";
import { CopyEmail } from "./CopyEmail";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    copy: true,
  },
  { label: "LinkedIn", value: "in/harshitha-seetharaman", href: profile.linkedin, external: true },
  { label: "GitHub", value: "@Harshiacchu", href: profile.github, external: true },
  { label: "Résumé", value: "View PDF", href: profile.resumeUrl, external: true },
];

export function ContactLinks() {
  return (
    <ul className="glass w-full max-w-xl rounded-2xl px-5">
      {links.map((l) => (
        <li
          key={l.label}
          className="flex items-center gap-3 border-b border-border/60 last:border-0"
        >
          <a
            href={l.href}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-w-0 flex-1 flex-col items-start gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5"
          >
            <span className="kicker shrink-0 sm:w-20">{l.label}</span>
            <span className="w-full truncate text-sm sm:w-auto sm:flex-1 transition-colors group-hover:text-acid sm:text-base md:text-lg">
              {l.value}
            </span>
            <ArrowUpRight
              aria-hidden
              className="hidden size-5 shrink-0 transition-transform sm:block duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-acid"
            />
          </a>
          {l.copy && (
            <span className="hidden sm:block">
              <CopyEmail email={l.value} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
