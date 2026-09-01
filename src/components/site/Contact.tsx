import { profile } from "@/data/content";
import { useReveal } from "@/lib/motion";

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  const step = (i: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(8px)",
    transition: `opacity 500ms ease ${i * 90}ms, transform 500ms ease ${i * 90}ms`,
  });

  return (
    <section id="contact" className="border-t border-border/70 bg-panel-2/40">
      <div ref={ref} className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="label-mono" style={step(0)}>§ Contact</div>
        <h2
          className="mt-4 text-4xl md:text-6xl text-ivory leading-[1.02] font-display"
          style={step(1)}
        >
          Contact
        </h2>

        <div
          className="mt-7 max-w-2xl space-y-4 text-lg text-ivory-dim leading-relaxed"
          style={step(2)}
        >
          <p>
            I am currently exploring Fall 2026 internships and relevant early-career
            opportunities across data, analytics, solutions, product and other
            technology-facing roles.
          </p>
          <p>
            I am most interested in work where I can combine technical
            problem-solving with business understanding, communication and building
            useful systems.
          </p>
          <p>
            I am exploring opportunities aligned with my Computer Science background
            and student work authorisation.
          </p>
          <p>Fastest way to reach me is by email.</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3" style={step(4)}>
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Email me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Résumé
          </a>
        </div>

        <div
          className="mt-8 pt-6 border-t border-border grid sm:grid-cols-2 gap-6 max-w-2xl"
          style={step(5)}
        >
          <div>
            <div className="label-mono">Email</div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 inline-block relative text-ivory"
            >
              {profile.email}
              <span
                aria-hidden
                className="block h-px bg-burgundy mt-1"
                style={{
                  width: visible ? "100%" : 0,
                  transition: "width 700ms ease 500ms",
                }}
              />
            </a>
          </div>
          <div>
            <div className="label-mono">Location</div>
            <div className="mt-2 text-ivory">{profile.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
