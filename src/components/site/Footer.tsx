import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mono text-[11px] tracking-[0.18em] text-ivory-dim uppercase">
          © 2026 {profile.name}
        </div>
      </div>
    </footer>
  );
}
