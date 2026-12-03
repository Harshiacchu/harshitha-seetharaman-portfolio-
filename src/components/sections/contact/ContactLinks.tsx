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
            className="group flex min-w-0 flex-1 items-center justify-between gap-4 py-5"
          >
            <span className="kicker w-20 shrink-0">{l.label}</span>
            <span className="flex-1 truncate text-base transition-colors group-hover:text-acid md:text-lg">
              {l.value}
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-acid"
            />
          </a>
          {l.copy && <CopyEmail email={l.value} />}
        </li>
      ))}
    </ul>
  );
}
