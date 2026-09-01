import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "#work", label: "Projects" },
  { href: "#build", label: "How I Build" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#background", label: "Background" },
  { href: "#about", label: "About" },
  { href: "#after-hours", label: "After Hours" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="mono text-[11px] tracking-[0.28em] text-ivory">H · S</span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative mono text-[11px] tracking-[0.18em] uppercase transition-colors ${
                  isActive ? "text-ivory" : "text-ivory-dim hover:text-ivory"
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-steel" />
                )}
              </a>
            );
          })}
        </nav>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 mono text-[11px] tracking-[0.18em] uppercase text-ivory border border-border rounded-sm px-3 py-2 hover:border-steel hover:text-steel transition-colors min-h-11"
        >
          Résumé ↗
        </a>


        <button
          className="lg:hidden mono text-[11px] tracking-[0.18em] uppercase text-ivory min-h-11 min-w-11"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/70 bg-ink">
          <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="mono text-[12px] tracking-[0.18em] uppercase text-ivory-dim hover:text-ivory py-3"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[12px] tracking-[0.18em] uppercase text-ivory py-3 border-t border-border mt-2"
            >
              Résumé ↗
            </a>

          </div>
        </div>
      )}
    </header>
  );
}
